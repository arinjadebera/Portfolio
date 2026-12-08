<p align="center"><img src="assets/social-preview.png" alt="Arin Jade, AI systems engineer building for aviation, aerospace and machine learning; featured AI_FOIS system" width="100%"></p>

<h1 align="center">Arin Jade · Portfolio</h1>
<p align="center"><b>AI Systems Engineer · Aviation · Aerospace · Machine Learning</b><br>
Building intelligent systems at the intersection of AI, aviation, and space.</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-0b1426?style=for-the-badge&logo=html5&logoColor=f5a524">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-0b1426?style=for-the-badge&logo=css3&logoColor=4db2ff">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-0b1426?style=for-the-badge&logo=javascript&logoColor=f5a524">
  <img alt="No build step" src="https://img.shields.io/badge/no%20build%20step-0b1426?style=for-the-badge&logoColor=white">
</p>

## What it is

A single-page portfolio whose first screen is an animated **solar system**. Every planet, station and comet is a link: hover for its name, click to warp ("APPROACHING PROJECTS…"), pass through the docking doors and land on that section. Below that it scrolls like a normal site.

**Sections:** Featured System · Projects · Skills · About · Mission · Engineering Approach · Vision · Behind the Projects · Resume · Education · Timeline · Contact

## Highlights

- 🪐 Solar-system navigation with warp and docking-door transitions
- 🛰️ Night sky with a plane flying along a flight path (respects *reduced motion*)
- 📖 Project case studies covering motivation, scope, architecture, technology choices, challenges and next steps
- 🌌 Mission section connecting aviation, aerospace and scientific discovery
- ⚙️ Engineering approach centered on architecture, evidence and domain context
- 🤖 **Mission Control**: an "ask my portfolio" assistant that retrieves passages from this site's own content and shows its sources
- 🌗 Night / day theme, keyboard-friendly, responsive
- 📄 Interactive resume with a print-friendly export

## Featured system and projects

<p align="center">
  <img src="https://raw.githubusercontent.com/arinjadebera/AI_FOIS/main/docs/images/home.png" alt="AI Flight Operations Intelligence System home screen" width="49%">
  <img src="https://raw.githubusercontent.com/arinjadebera/FDP/main/docs/images/home.png" alt="Flight Delay Prediction home screen" width="49%">
</p>

**Featured System — AI Flight Operations Intelligence System (AI_FOIS)**<br>
An agentic AI engineering assistant combining RAG, semantic search, LLMs and aerospace knowledge to support maintenance analysis and engineering decision workflows. **Deployment:** runs locally.

[GitHub](https://github.com/arinjadebera/AI_FOIS) · [Documentation](https://github.com/arinjadebera/AI_FOIS#readme) · [Demo](https://www.youtube.com/watch?v=JAz5dEgv81w)

### Other projects

- **SkyLog** — Completed full-stack electronic flight logbook with authenticated flight records, aircraft management and CSV exports. **Deployment:** runs locally. [GitHub](https://github.com/arinjadebera/SkyLog) · [Documentation](https://github.com/arinjadebera/SkyLog#readme) · [Demo](https://www.youtube.com/watch?v=GSwbT7617To)
- **Flight Delay Prediction** — Completed machine-learning application estimating whether a U.S. domestic flight will arrive at least 15 minutes late. **Deployment:** runs locally. [GitHub](https://github.com/arinjadebera/FDP) · [Documentation](https://github.com/arinjadebera/FDP#readme) · [Demo](https://youtu.be/VKCQst_4SuU)
- **Space Vision AI** — In progress. FastAPI/PyTorch image-analysis API currently using pretrained ImageNet ResNet50; Galaxy10 fine-tuning and cloud deployment are not complete. Docker is configured; there is no public source repository or demo yet. Its portfolio card uses a Galaxy10 sample image, not an application screenshot.
- **Astral GPT** — Local prototype, distinct from the Transformer Language Model. Its public GitHub repository is empty, so source code and a demo are not available. **Deployment:** local prototype; no public deployment.
- **Transformer Language Model** — Built for text generation; source code, technical documentation and a public demo are not available yet. **Deployment:** local; no public deployment.
- **AI Note Digitalizer** — In progress; implementation details and a public demo are not available yet. **Deployment:** not deployed.

These projects connect aviation, aerospace and scientific discovery through a focus on making complex systems easier to understand.


## Run it locally

No build tools needed.

```bash
git clone https://github.com/arinjadebera/Portfolio.git
cd Portfolio
python -m http.server 8000     # then open http://localhost:8000
```

or open the folder in VS Code and use the **Live Server** extension.

## Make it yours

Project, case-study, resume and assistant knowledge lives in the `DATA` object near the top of [`script.js`](script.js). Static page copy and section structure live in [`index.html`](index.html).

| To change | Edit |
|---|---|
| Featured project, project cards, case studies, skills, timeline, education | `DATA.projects`, `DATA.cases`, `DATA.skills`, `DATA.timeline`, `DATA.education` |
| Mission, hero and static section copy | `index.html` |
| Resume text | `DATA.resume` |
| What Mission Control knows | everything above, plus `DATA.facts` |
| Project screenshots and social banner | `assets/` and the image URLs in `DATA.projects` |
| Plane or rocket | `DATA.craft` (`"plane"` or `"rocket"`) |

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Open **Settings > Pages**.
3. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
4. Update the Open Graph image URL in `index.html` to the deployed URL for `assets/social-preview.png` if needed.

## Structure

```
.
├── index.html            page markup
├── style.css             theme, solar system, transitions
├── script.js             content (DATA) and behavior
└── assets/               social banner and local project assets
```

## Notes

- Mission Control here is retrieval-based and runs fully in the browser. To plug in a real LLM, replace the answer step in `script.js` with a call to your own backend. Never put an API key in front-end code.
- Don't commit anything private (phone numbers, ID documents, secrets). Everything in this repo is public once pushed.
- No license is set yet. Add one if you want others to reuse the code, but keep personal content out of it.
