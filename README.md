# Robs Favourite Skills

A collection of skills I use with AI assistants.

## [HTML Review](html-review/)

Add comments to a rendered HTML document and export the changes you want as a Markdown file. The original stays untouched.

**With an assistant**, install the [whole skill folder](html-review/) in a compatible agent, attach your HTML file and ask it to make a review copy.

> Use @html-review to add review mode to this document.

**Without an assistant**, use Python 3 from the repository root. No extra packages are needed.

```sh
python3 html-review/scripts/review.py report.html
```

1. Open `report.review.html` in a browser and select **Review**.
2. Highlight a passage and choose **Comment on text**. You can also **Pin** a chart, draw a **Box** around an area or use **Page** for general feedback.
3. Save each note, then choose **Notes → Export Markdown**. If downloads are blocked, use **Copy all**.
4. Give the original file and `report.feedback.md` to your assistant. Ask it to apply the notes and flag anything ambiguous.

The export records the document version, section and relevant text or element for each request. Technical details appear beneath each comment.

### Keeping your work

The toolbar saves notes in the current browser when local storage is available. Export before switching devices, moving the file or clearing browser data. The HTML file itself does not contain your saved notes.

Open only HTML you trust. Existing scripts still run, and the page’s security policy may prevent the toolbar from loading. Keep any linked assets beside the review copy in their original relative locations.

If you only have the review copy, recover the original as `report.clean.html` with the following command.

```sh
python3 html-review/scripts/review.py --clean report.review.html
```
