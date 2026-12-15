#!/bin/sh
# Rebuilds content/subjects/papers-repeated.json: the questions that came back across each subject's
# papers. Needs the paper PDFs on this computer (default ~/Desktop/ou-all-in-one/backups/*-pdfs) and
# Python with PyMuPDF:  python3 -m venv .cache/venv && .cache/venv/bin/pip install pymupdf
# Run from the website folder after a build (it reads .cache/firestore):  sh scripts/repeated/build.sh
set -e
PY=${PY:-.cache/venv/bin/python}
node --experimental-strip-types --no-warnings scripts/repeated/map.mjs "$1" > .cache/repeated-map.json
"$PY" -I scripts/repeated/extract.py .cache/repeated-map.json .cache/repeated-all.json
"$PY" -I scripts/repeated/publish.py .cache/repeated-all.json content/subjects/papers-repeated.json
