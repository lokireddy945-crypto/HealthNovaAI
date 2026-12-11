# HealthNova AI — HTML, CSS & JavaScript

**Tagline:** Your Health, Smarter. Your Care, Connected.

This is a GitHub-ready, responsive Phase 1 website built with plain HTML, CSS and JavaScript. It does not require React, Node.js, npm or a build process.

## Files

```text
healthnova-ai-html/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run the website

1. Download and extract the ZIP.
2. Open the folder.
3. Double-click `index.html` to open it in your browser.

Recommended: use Visual Studio Code and the Live Server extension for automatic refresh while editing.

## Upload to GitHub

1. Sign in at https://github.com/
2. Select **New repository**.
3. Name it `healthnova-ai`.
4. Create the repository.
5. Upload `index.html`, `style.css`, `script.js` and `README.md`, or use Git:

```bash
git init
git add .
git commit -m "Create HealthNova AI website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/healthnova-ai.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Publish with GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Click **Save**. Wait for GitHub Pages to publish your site.

## Included in this Phase 1 frontend

- Responsive homepage and mobile navigation
- Feature sections for AI assessment, medical report analysis, symptom checker and HealthNova Assistant
- Patient, doctor and hospital overview
- How it works, principles, FAQ and contact form
- FAQ accordion and contact form browser validation

## Not connected yet

This is a frontend website, not a complete working healthcare system. It does not currently provide real AI image analysis, report OCR, diagnosis, patient login, database storage, appointments, doctor verification, payments or secure record sharing. The contact form is a demo and does not send messages.

These features need a secure backend, approved AI integrations, authentication, database and file storage, privacy controls, testing and appropriate clinical validation. Do not enter real patient details or upload real medical reports to this demo.

## Healthcare safety

HealthNova AI provides general health information only. It is not a substitute for professional medical advice, diagnosis or treatment. Never use demo data as clinical evidence. Before handling real health information or launching in India, assess applicable privacy, security, healthcare and medical-device requirements. Keep API secrets on a secure server, not in public JavaScript files.
