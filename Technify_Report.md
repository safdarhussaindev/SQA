# Technify Website: Auto Test Report

Result: 18 runs, 9 passed, 9 failed (Chromium, Firefox, WebKit)

| Test | Result | Note |
|---|---|---|
| Home / | Pass | No console errors or wrong email |
| /index.html | Pass | No console errors or wrong email |
| /about.html | FAIL | Reason to be checked |
| /services.html | FAIL | Reason to be checked |
| Internal links | FAIL | 404: /privacy, /terms, /faqs |
| Mobile side scroll | Pass | 375 px width |

## Fix first
1. Create the /privacy, /terms and /faqs pages, or remove their links.
2. Check why about.html and services.html fail.
