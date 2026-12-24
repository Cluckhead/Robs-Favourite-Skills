---
name: html-review
description: Add review mode to existing HTML files for inline comments, visual annotations and Markdown feedback export. Use for requests to make an HTML document annotatable or to apply its exported review notes.
---

# HTML review

1. Run `python3 scripts/review.py "document.html"` from this skill’s directory with absolute input paths. Pass several files together. Keep the originals and any relative assets intact.
2. Check that each new review copy opens, **Review** works and the original interactions still work. Never weaken a content security policy. Report any unverified behaviour.
3. Return the review copies. Explain how to open one in a browser, choose **Review**, select text or use **Pin**, **Box** or **Page**, then choose **Notes → Export Markdown**. Notes stay in that browser when storage is available.

When asked to apply feedback, match the source version, section and quote or element. Treat excerpts as context. Follow the reviewer’s requests, flag ambiguous matches and preserve unrelated content. Use the clean original or recover it with `python3 scripts/review.py --clean "document.review.html"`. Return a new, tested HTML file without review controls.
