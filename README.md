# Arin Jade Bera | Portfolio

Personal portfolio for AI and software engineering projects, with a focus on aviation, aerospace, and space.

> I build intelligent systems that make complex technical information easier to understand and use.

**Live sections:** Projects, Skills, About, Vision, Behind the Projects, Resume, Education, Timeline, and Contact.

## Highlights

- Project cards with available GitHub repositories, documentation, demos, architecture notes, and deployment status.
- Case studies covering the problem, engineering decisions, implementation challenges, and next steps.
- A portfolio assistant with suggested questions about projects and contact information.
- Interactive solar-system navigation, responsive layout, and night/day themes.
- A scroll-responsive timeline indicator.
- No build step or package dependencies.

## Projects

| Project | Status | Links |
|---|---|---|
| Space Vision AI | In progress | Docker-ready API; cloud deployment and Galaxy10 fine-tuning are not complete. The current API uses pretrained ImageNet ResNet50 inference. |
| AI_FOIS | Completed | [GitHub](https://github.com/arinjadebera/AI_FOIS) · [Demo](https://www.youtube.com/watch?v=JAz5dEgv81w) |
| SkyLog | Completed | [GitHub](https://github.com/arinjadebera/SkyLog) · [Demo](https://www.youtube.com/watch?v=GSwbT7617To) |
| Flight Delay Prediction | Completed | [GitHub](https://github.com/arinjadebera/FDP) · [Demo](https://youtu.be/VKCQst_4SuU) |
| Astral GPT | Prototype | Separate from the Transformer Language Model. Public project materials are not available yet. |
| Transformer Language Model | Built | Source code and technical documentation are not available in the public repositories yet. |
| AI Note Digitalizer | In progress | Public project materials are not available yet. |

The AI_FOIS, SkyLog, and Flight Delay Prediction cards use screenshots from their public repositories. Space Vision AI uses a [Galaxy10 DECaLS example image](https://github.com/henrysky/Galaxy10) as a dataset visual, not as an application screenshot.

## Run locally

Use the VS Code Live Server extension or serve this folder with Python:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Edit the portfolio

Project, case-study, skill, education, and timeline content is in the `DATA` object near the top of [`script.js`](script.js). Page structure is in `index.html`; styling and responsive behavior are in `style.css`.

## Deploy with GitHub Pages

1. Push this folder to a GitHub repository.
2. Open **Settings > Pages**.
3. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
4. Update the Open Graph image URL in `index.html` to the deployed URL for `assets/social-preview.png` if needed.

## Contact

- Email: [arinjadebera@gmail.com](mailto:arinjadebera@gmail.com)
- GitHub: [github.com/arinjadebera](https://github.com/arinjadebera)
- LinkedIn: [linkedin.com/in/arinjadebera](https://www.linkedin.com/in/arinjadebera)

The portfolio intentionally does not publish a phone number or personal portrait.