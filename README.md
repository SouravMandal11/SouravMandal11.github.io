# Sourav Mandal — Product Portfolio

A standalone static website for GitHub Pages. No installation, dependency, build tool or paid hosting is required. The content is based on the supplied eight-page portfolio; JioGames is written in past tense. The abstract hero is an original CSS illustration, inspired by the soft glass design reference.

## Preview on your computer
Extract the ZIP. Double-click index.html. For a full preview including an optional resume link, run `python -m http.server 8000` from the extracted folder (if Python is installed) and open http://localhost:8000.

## Upload to GitHub Pages (browser-only)

1. Extract the ZIP. You should see index.html, style.css, script.js, README.md and the assets folder.
2. Open https://github.com/SouravMandal11/souravmandal11.github.io.
3. If you are still in the blank new-file editor, return to the repository Code tab. You do not need to create each file separately.
4. Click **Add file → Upload files**. Select or drag the extracted files and the assets folder into the upload area. Do not upload the ZIP itself or an enclosing portfolio folder. The index.html file must be at the root of the repository.
5. If GitHub asks you to replace an existing README, review the change. Commit the uploads to the main branch using a message such as "Add product portfolio".
6. Go to **Settings → Pages**. Under Build and deployment, select **Deploy from a branch**. Choose **main** and **/(root)**, then click Save.
7. Wait for GitHub Pages to deploy. Check the Pages settings or Actions tab for deployment status. Visit https://souravmandal11.github.io/ when deployment succeeds.

## Add screenshots
Only publish screenshots you own or have permission to share. Remove confidential data, internal URLs, credentials, personal information, unpublished features and private metrics. The site uses labelled placeholders until actual screenshots exist.

1. Convert the approved screenshot to WebP (a screenshot saved as PNG and merely renamed to .webp is not converted). Aim for roughly 1200–1600px wide for desktop images and preserve the source aspect ratio.
2. Save the file in the assets/images folder using an exact filename below.
3. In GitHub, open assets/images. Choose Add file → Upload files, upload the screenshot(s), and commit to main. After deployment, the website automatically loads the screenshots and enables click-to-enlarge.
4. Repeat whenever you want to add another screenshot.

| Project | First screenshot | Second screenshot (inside expanded details) |
| --- | --- | --- |
| STB UI Revamp | stb-01.webp | stb-02.webp |
| Universal Shareable Links | links-01.webp | links-02.webp |
| Recommendation System | recommendations-01.webp | recommendations-02.webp |
| Creator Portal | creator-01.webp | creator-02.webp |
| Web Watch | web-01.webp | web-02.webp |
| Android | android-01.webp | android-02.webp |
| CriticalX Esports | criticalx-01.webp | criticalx-02.webp |
| BlueStacks | bluestacks-01.webp | bluestacks-02.webp |

If you prefer PNG/JPG, modify the matching data-shot path in index.html to the actual extension before uploading, and keep the filename consistent.

## Optional resume
The separate resume was not supplied for this build; no fictitious file or outdated portfolio PDF is included. Upload your approved, current public resume as assets/resume.pdf. The download links will automatically appear on the hosted website after deployment. For a local double-click preview, the links remain hidden; use the local HTTP preview above to see them.

## Customise
- Edit index.html for wording, email, LinkedIn, screenshot labels and project descriptions.
- Edit the CSS variables at the top of style.css to adjust the light and dark palette.
- The light theme is the default; the theme switch remembers your preference in the browser.
- Project details are native expandable sections, and the main navigation has a mobile menu.
- Email uses a normal mailto link, not a server-side contact form.
- The PDF's personal phone number has been omitted from the public website. Before publishing, review the public email and LinkedIn URL and all content for accuracy and confidentiality.
