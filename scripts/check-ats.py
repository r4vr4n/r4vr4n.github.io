"""
Checks that resume parsers (ATS) read the exported PDF correctly.

Extracts the PDF text two ways, the same two families real ATS use:
  - stream order (pypdf): text in the order it was written into the PDF
  - layout order (pdfminer.six): text regrouped by its position on the page
and checks each against data/resume-data.js: contact details in the header,
every job's title -> company -> dates -> its own bullets in order, every
skill under Skills, and the degree & certification under Education.

Setup (once, any machine):
  python3 -m venv .venv-ats && .venv-ats/bin/pip install pypdf pdfminer.six
  (Windows: .venv-ats\\Scripts\\pip install pypdf pdfminer.six)
Usage:
  .venv-ats/bin/python scripts/check-ats.py [path/to/resume.pdf]
  RESUME_TITLE="Senior Full Stack Developer" .venv-ats/bin/python scripts/check-ats.py variant.pdf
  (RESUME_TITLE: the headline the PDF was exported with, see export-pdf.mjs)
Exits 1 if any check fails. Warnings (e.g. a bullet wrapping onto a second
line) don't fail the run.
"""

import html
import json
import logging
import os
import re
import subprocess
import sys
from pathlib import Path

from pdfminer.high_level import extract_text
from pypdf import PdfReader

logging.disable(logging.WARNING)  # pdfminer font warnings are noise here

REPO = Path(__file__).resolve().parent.parent
DEFAULT_PDF = REPO / "Rajeev Ranjan - Full-Stack Engineer (Frontend-focused) Resume.pdf"


def load_resume_data():
    """Imports data/resume-data.js through node, so the checks never drift from the data."""
    data_url = (REPO / "data" / "resume-data.js").as_uri()
    script = f"import('{data_url}').then(m => console.log(JSON.stringify(m.RESUME_DATA)))"
    out = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        capture_output=True, text=True, check=True,
    )
    data = json.loads(out.stdout)
    if os.environ.get("RESUME_TITLE"):
        data["personalInfo"]["title"] = os.environ["RESUME_TITLE"]
    return data


def plain(value):
    """HTML from resume-data.js -> the plain text a reader sees."""
    return html.unescape(re.sub(r"<[^>]+>", "", value))


def squash(text):
    """Lowercase, no whitespace: tolerant of line wraps & spacing differences."""
    return re.sub(r"\s+", "", text).lower()


def collapse(text):
    """Single spaces only: used to catch tokens a parser splits (e.g. 'https:/ /')."""
    return re.sub(r"\s+", " ", text).lower()


def check_text(name, text, data):
    flat = squash(text)
    failures, warnings, passed = [], [], 0

    def expect(ok, message):
        nonlocal passed
        if ok:
            passed += 1
        else:
            failures.append(message)

    def find(needle, start=0, end=None):
        pos = flat.find(squash(needle), start, end if end is not None else len(flat))
        return pos

    exp_at = find("EXPERIENCE")
    skills_at = find("SKILLS", max(exp_at, 0))
    edu_at = find("EDUCATION", max(skills_at, 0))
    expect(0 <= exp_at < skills_at < edu_at,
           "sections EXPERIENCE -> SKILLS -> EDUCATION not found in that order")

    # Header: name & contact details before the first section
    info = data["personalInfo"]
    contact = info["contact"]
    # Links are shown without "https://www." (see renderPersonalInfo.js)
    def shown(url):
        return re.sub(r"^https?://(www\.)?", "", url)

    header = [
        ("name", info["name"]),
        ("title", info["title"]),
        ("email", contact["email"]),
        ("phone", contact["phone"]),
        ("LinkedIn URL", shown(contact["linkedin"])),
        ("location", contact["location"]),
    ]
    if contact.get("github"):
        header.append(("GitHub URL", shown(contact["github"])))
    for label, value in header:
        pos = find(value)
        expect(0 <= pos < exp_at, f"header: {label} '{value}' missing or not before EXPERIENCE")
    for label, value in header[2:]:
        if label != "location" and collapse(value) not in collapse(text):
            warnings.append(f"header: {label} is split by a space in the extracted text")

    # Summary: before EXPERIENCE, every word kept
    if data.get("summary"):
        pos = find(plain(data["summary"]))
        expect(0 <= pos < exp_at, "summary missing or not before EXPERIENCE")

    # Dates on a line of their own: heuristic parsers (e.g. OpenResume) read
    # dates that share a line with the company as part of the company name
    own_lines = {collapse(line).strip() for line in text.split("\n")}
    for entry in data["workExperience"] + data["education"] + data["certifications"]:
        expect(collapse(entry["period"]).strip() in own_lines,
               f"dates '{entry['period']}' are not on a line of their own")

    # Jobs: title -> company -> period -> own bullets, in data order
    jobs = data["workExperience"]
    cursor = exp_at
    for i, job in enumerate(jobs):
        label = f"{job['company']} ({job['position']})"
        title_at = find(plain(job["position"]), cursor, skills_at)
        company_at = find(job["company"], max(title_at, 0), skills_at)
        period_at = find(job["period"], max(company_at, 0), skills_at)
        next_at = skills_at
        if i + 1 < len(jobs) and period_at >= 0:
            nxt = find(plain(jobs[i + 1]["position"]), period_at, skills_at)
            next_at = nxt if nxt >= 0 else skills_at
        expect(title_at >= 0, f"{label}: title not found")
        expect(company_at >= 0, f"{label}: company not found after its title")
        bullet_positions = [find(plain(b), max(period_at, 0), next_at) for b in job["responsibilities"]]
        first_bullet = min([p for p in bullet_positions if p >= 0], default=next_at)
        expect(0 <= period_at <= first_bullet,
               f"{label}: dates '{job['period']}' not between its company & its bullets")
        loc = job["location"].split("·")[0].strip()
        expect(find(loc, max(company_at, 0), next_at) >= 0, f"{label}: location '{loc}' not with the job")
        for bullet, pos in zip(job["responsibilities"], bullet_positions):
            expect(pos >= 0, f"{label}: bullet not under this job: '{plain(bullet)[:60]}...'")
        cursor = max(period_at, cursor)

    # Skills under SKILLS
    for category, skills in data["skills"].items():
        for skill in skills:
            expect(find(skill, skills_at, edu_at) >= 0, f"skills: '{skill}' ({category}) not under SKILLS")

    # Education & certifications under EDUCATION, each with its dates
    for edu in data["education"]:
        deg_at = find(edu["degree"], edu_at)
        expect(deg_at >= 0, f"education: degree '{edu['degree']}' not found")
        expect(find(edu["institution"], max(deg_at, 0)) >= 0, "education: institution not after degree")
        expect(find(edu["period"], max(deg_at, 0)) >= 0, "education: dates not after degree")
    for cert in data["certifications"]:
        cert_at = find(cert["name"], edu_at)
        expect(cert_at >= 0, f"certification: '{cert['name']}' not found")
        expect(find(cert["id"], max(cert_at, 0)) >= 0, "certification: credential ID not after its name")

    return passed, failures, warnings


def wrapped_bullets(lines, data):
    """Bullets that a parser sees split over 2+ lines (the repo wants one line each)."""
    one_line = {collapse(line).strip(" •") for line in lines}
    out = []
    for job in data["workExperience"]:
        for bullet in job["responsibilities"]:
            text = collapse(plain(bullet)).strip()
            if not any(text in line for line in one_line):
                out.append(plain(bullet)[:70])
    return out


def main():
    pdf = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    data = load_resume_data()
    reader = PdfReader(str(pdf))
    stream_text = "\n".join(page.extract_text() for page in reader.pages)
    layout_text = extract_text(str(pdf))

    print(f"{pdf.name}: {len(reader.pages)} page(s)")
    any_failed = len(reader.pages) != 1
    if any_failed:
        print("  FAIL: not exactly one page")

    for name, text in [("stream order (pypdf)", stream_text), ("layout order (pdfminer)", layout_text)]:
        passed, failures, warnings = check_text(name, text, data)
        total = passed + len(failures)
        print(f"\n{name}: {passed}/{total} checks passed ({round(100 * passed / total)}%)")
        for message in failures:
            print(f"  FAIL: {message}")
        for message in warnings:
            print(f"  warn: {message}")
        any_failed = any_failed or bool(failures)

    for bullet in wrapped_bullets(stream_text.split("\n"), data):
        print(f"  warn: bullet wraps onto a second line: '{bullet}...'")

    print("\nRESULT:", "FAIL" if any_failed else "PASS")
    sys.exit(1 if any_failed else 0)


if __name__ == "__main__":
    main()
