/* ===== EDIT YOUR CONTENT HERE. Facts below come from your GitHub READMEs. ===== */
const FOIS =
  "https://raw.githubusercontent.com/kamalisribera-pixel/AI-Flight-Operations-Intelligence-System/main/docs/images/";
const FDP =
  "https://raw.githubusercontent.com/kamalisribera-pixel/Flight-Delay-Prediction/main/docs/images/";
const GH = "https://github.com/kamalisribera-pixel/";

const DATA = {
  roles: [
    "aerospace decision support.",
    "flight data pipelines.",
    "AI + backend + cloud systems."
  ],
  craft: "plane",
  projects: [
    {
      id: "space-vision",
      code: "SVA",
      status: "Flagship · In Progress",
      title: "Space Vision AI",
      img: "",
      repo: "",
      live: "",
      desc: "Computer vision application for astronomical images, with an API backend deployed on Azure.",
      tags: ["Python", "PyTorch", "FastAPI", "Docker", "Azure"],
      features: [
        "Image classification of astronomical objects",
        "API backend",
        "Cloud deployment on Azure"
      ]
    },
    {
      id: "ai-fois",
      code: "AI_FOIS",
      status: "Completed",
      title: "AI_FOIS: Flight Operations Intelligence System",
      img: FOIS + "home.png",
      repo: GH + "AI-Flight-Operations-Intelligence-System",
      live: "",
      desc: "Agentic AI platform for aerospace engineering. It ingests technical documents, retrieves grounded evidence with semantic search, and runs engineering tools that end in structured reports.",
      tags: [
        "Python",
        "RAG",
        "ChromaDB",
        "SentenceTransformers",
        "Ollama",
        "PyMuPDF",
        "Streamlit",
        "SQLite"
      ],
      features: [
        "Document ingestion and semantic retrieval",
        "Ten engineering tools: failure analysis, risk assessment, maintenance advice",
        "Grounded answers and structured engineering reports"
      ]
    },
    {
      id: "skylog",
      code: "SKYLOG",
      status: "Completed",
      title: "SkyLog: Flight Logging Backend",
      img: "",
      repo: GH + "SkyLog",
      live: "",
      desc: "Flight logging application with a backend service, a web frontend and a local database.",
      tags: [],
      features: ["Backend application", "Frontend interface", "Persistent flight records"]
    },
    {
      id: "fdp",
      code: "FDP",
      status: "Completed",
      title: "Flight Delay Prediction",
      img: FDP + "home.png",
      repo: GH + "Flight-Delay-Prediction",
      live: "",
      desc: "Machine learning application that predicts whether a U.S. domestic flight will arrive 15 or more minutes late, trained on Bureau of Transportation Statistics data.",
      tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "SQLite"],
      features: [
        "Data validation, cleaning and feature engineering",
        "Four models compared, with hyperparameter optimization",
        "Streamlit dashboard with prediction history"
      ]
    },
    {
      id: "gpt-prototype",
      code: "GPT",
      status: "Prototype",
      title: "Transformer Language Model Prototype",
      img: "",
      repo: "",
      live: "",
      desc: "Built a GPT-style language model prototype exploring transformer architecture, tokenization, and text generation. Training at scale was limited by available compute resources.",
      tags: [],
      features: ["Transformer architecture", "Tokenization", "Text generation"]
    },
    {
      id: "note-digitalizer",
      code: "AND",
      status: "Experimental",
      title: "AI Note Digitalizer",
      hidden: true,
      desc: "Turns notes into digital text. Currently under construction.",
      tags: [],
      features: []
    }
  ],

  principles: [
    ["Built in layers", "Service, repository and agent layers keep AI code modular and testable."],
    ["Grounded answers", "LLM output comes from retrieved documents, not guesses."],
    ["Reproducible", "Modular pipelines, configuration, centralized logging and integration tests."]
  ],

  skills: {
    Languages: ["Python", "SQL"],
    "AI & ML": [
      "Scikit-learn",
      "PyTorch",
      "Neural Networks",
      "Transformers",
      "NumPy",
      "Pandas"
    ],
    "Generative AI & RAG": [
      "LangChain",
      "Hugging Face",
      "RAG Architectures",
      "ChromaDB",
      "Ollama",
      "Prompt Engineering"
    ],
    "Computer Vision & OCR": [
      "OpenCV",
      "OCR",
      "Document Parsing",
      "Image Processing",
      "Unstructured Data Processing"
    ],
    "Backend & APIs": [
      "FastAPI",
      "REST APIs",
      "API Design",
      "SQLite",
      "Backend Architecture",
      "Modular Application Design"
    ],
    "Software Engineering": [
      "Git",
      "Docker",
      "Linux",
      "Unit Testing",
      "Integration Testing",
      "Centralized Logging",
      "Clean Code Practices"
    ],
    "Cloud & Deployment": [
      "Microsoft Azure",
      "Azure App Service",
      "Azure Storage",
      "GitHub Actions",
      "Cloud Deployment",
      "CI/CD"
    ],
    "Frontend & Tools": ["HTML/CSS", "JavaScript", "Streamlit"]
  },

  cases: [
    {
      id: "space-vision",
      title: "Space Vision AI",
      plan: true,
      meta: {
        Status: "Flagship, planned",
        Focus: "AI + Backend + Cloud",
        Stack: "Python, PyTorch, FastAPI, Docker, Azure"
      },
      summary:
        "My flagship project: a cloud-deployed computer vision service for astronomical images. This is the design I'm building toward, and I'll replace it with real results as I go.",
      problem: "Classifying astronomical images by hand is slow and needs expert knowledge.",
      goal: "A user uploads an astronomical image and gets the recognized object type back through a documented API running on Azure.",
      scope: [
        "Dataset: collect and document an astronomical image dataset",
        "Exploration: inspect class balance and image quality",
        "Model comparison: a baseline against improved PyTorch models",
        "Metrics: accuracy, per-class results and a confusion matrix on held-out images",
        "API: FastAPI endpoints for upload and prediction",
        "Demo: a web frontend and a short walkthrough video",
        "Deployment: a Docker container on Azure"
      ],
      arch: ["User", "Frontend", "FastAPI backend", "ML model (PyTorch)", "Azure cloud", "Database"],
      archNote:
        "The frontend sends an image to the API, the backend runs inference, and results are stored. Everything ships as one Docker container.",
      tech: [
        ["FastAPI", "Quick to build, validates requests and generates API docs."],
        ["PyTorch", "Flexible framework for training and serving vision models."],
        ["Docker", "The same container runs locally and in the cloud."],
        ["Azure", "Real cloud deployment experience: hosting, storage and a public endpoint."]
      ],
      challenges: [
        [
          "Accuracy may drop on unseen images.",
          "Improve preprocessing and augmentation, and always evaluate on held-out data."
        ]
      ],
      future: ["CI/CD with GitHub Actions", "Monitoring and logging in the cloud"]
    },
    {
      id: "ai-fois",
      title: "AI_FOIS: Flight Operations Intelligence System",
      repo: GH + "AI-Flight-Operations-Intelligence-System",
      shots: ["home", "Ask_AI_FOIS", "failure_analysis", "maintenance_advisor", "engineering_reports", "history"].map(
        (n) => FOIS + n + ".png"
      ),
      meta: {
        Status: "Completed",
        Role: "Design and development",
        Stack: "Python, SentenceTransformers, ChromaDB, Ollama (llama3 by default), PyMuPDF, Streamlit, SQLite"
      },
      summary:
        "An agentic AI platform for aerospace engineering. It turns static technical documents into a retrieval pipeline and a set of engineering tools that produce grounded, structured reports.",
      problem:
        "Aircraft maintenance manuals run to thousands of pages. Engineers lose time finding the right procedure, understanding how systems interact and interpreting documentation before maintenance decisions.",
      goal:
        "Retrieve the relevant knowledge automatically, reason over it with specialized engineering tools, and produce structured reports in which every answer is grounded in the source documents.",
      scope: [
        "Ingest PDFs and extract metadata",
        "Chunk, embed and index them for semantic search",
        "Retrieve top-K context for each question",
        "Route questions to engineering tools through an agent",
        "Generate structured reports and keep a history",
        "Evaluate retrieval quality with scripts"
      ],
      arch: [
        "Technical documents",
        "Ingestion",
        "Chunking + embeddings",
        "ChromaDB",
        "Semantic retrieval",
        "Context construction",
        "Local LLM (Ollama)",
        "Aerospace agent",
        "Engineering tools",
        "Engineering report"
      ],
      archNote:
        "PDFs are parsed with PyMuPDF, chunked with metadata and embedded with SentenceTransformers. ChromaDB serves top-K retrieval. The agent analyzes intent, retrieves context, reasons with the local LLM and selects a tool. Reports combine LLM reasoning with deterministic analysis.",
      components: [
        ["Failure classification", "Identifies the aircraft system involved."],
        ["Failure and root-cause analysis", "Analyzes conditions and likely causes using retrieved documentation."],
        ["Risk assessment", "Evaluates operational severity and safety impact."],
        ["Maintenance and troubleshooting advisors", "Recommend maintenance actions and diagnostic steps."],
        ["Flight impact and system dependency analyzers", "Show how a failure affects performance and connected systems."],
        ["Procedure advisor and report generator", "Recommend procedures and assemble the structured report."]
      ],
      tech: [
        ["Ollama", "Runs the LLM locally. The model is set by an environment variable (llama3 by default)."],
        ["SentenceTransformers", "Dense embeddings, so search matches meaning rather than keywords."],
        ["ChromaDB", "Vector store for similarity search and metadata."],
        ["PyMuPDF", "Reliable PDF text extraction."],
        ["Streamlit", "Eight-page interface: upload, ask, failure analysis, maintenance, reports, history."]
      ],
      impl: [
        "Chunks keep metadata, so a retrieved passage can be traced back to its source.",
        "Embeddings are generated in batches.",
        "The knowledge base is built from aviation references such as the FAA Pilot's Handbook of Aeronautical Knowledge and Aircraft Systems by Moir and Seabridge.",
        "Query and report history is persisted in a database."
      ],
      testing: [
        "A tests/ suite and integration testing across the layers.",
        "Centralized logging to a logs/ directory.",
        "Scripts to test and evaluate retrieval."
      ],
      challenges: [
        [
          "ChromaDB limits how many records can be inserted at once.",
          "Indexed vectors in batches."
        ],
        [
          "LLMs can hallucinate technical details.",
          "Grounded every response in retrieved documentation."
        ],
        [
          "Free-form LLM output is hard to rely on in an engineering report.",
          "Combined deterministic engineering analysis with LLM reasoning."
        ]
      ],
      results: [
        "Processed thousands of pages of aerospace documentation into semantic chunks.",
        "Ten engineering tools behind an eight-page Streamlit app."
      ],
      future: [
        "Hybrid semantic and keyword retrieval",
        "Multi-agent collaboration",
        "FastAPI REST API",
        "Docker containerization and cloud deployment",
        "A fine-tuned aerospace language model"
      ]
    },
    {
      id: "skylog",
      title: "SkyLog: Flight Logging Backend",
      repo: GH + "SkyLog",
      meta: {
        Status: "Completed",
        Role: "Design and development"
      },
      summary: "A flight logging application with a backend service, a web frontend and a local database.",
      arch: ["Frontend", "Backend (app/)", "Database"],
      archNote: "The frontend talks to the backend, which persists data in a local database file."
    },
    {
      id: "fdp",
      title: "Flight Delay Prediction",
      repo: GH + "Flight-Delay-Prediction",
      shots: ["home", "prediction", "history", "performance"].map((n) => FDP + n + ".png"),
      meta: {
        Status: "Completed",
        Role: "Design and development",
        Stack: "Python, Scikit-learn, Pandas, NumPy, Streamlit, SQLite"
      },
      summary:
        "A machine learning application that predicts whether a scheduled U.S. domestic flight will arrive 15 minutes or more late.",
      problem: "Flight delays are costly, and the patterns behind them are buried in large historical records.",
      goal: "Turn raw on-time performance data into a reproducible pipeline and an app that returns a prediction for a flight.",
      scope: [
        "Validate and profile the dataset",
        "Clean cancelled, diverted, duplicate and missing records",
        "Engineer route, schedule, time, airport and distance features",
        "Train and compare several classifiers",
        "Tune hyperparameters with checkpoints",
        "Serve predictions and history through Streamlit"
      ],
      arch: [
        "Raw BTS data",
        "Validation + profiling",
        "Cleaning",
        "Feature engineering",
        "Preprocessing",
        "Train/test split",
        "Model training",
        "Hyperparameter optimization",
        "Evaluation",
        "Streamlit app + SQLite history"
      ],
      archNote:
        "Each stage is its own script and module, so a step can be rerun alone or the whole pipeline can run from main.py.",
      components: [
        [
          "Dataset",
          "Bureau of Transportation Statistics On-Time Performance data. The target is ARR_DEL15: 1 means the flight arrived 15 or more minutes late."
        ],
        ["Models", "Logistic Regression, Decision Tree, Random Forest and Gradient Boosting."],
        ["Metrics", "Accuracy, precision, recall, F1, ROC AUC, classification reports and confusion matrices."],
        ["Prediction history", "Stored in SQLite."]
      ],
      tech: [
        [
          "Scikit-learn",
          "Training, tuning and evaluation, plus sparse scaling and one-hot encoding for categorical fields."
        ],
        ["Pandas / NumPy", "Cleaning and feature work."],
        ["Streamlit + SQLite", "Prediction form, performance dashboard and saved history."]
      ],
      impl: [
        "Checkpoint-based optimization saves progress, so long tuning runs can resume.",
        "Trained models are saved to models/, and metrics and confusion matrices to results/."
      ],
      challenges: [
        [
          "Raw flight records include cancelled, diverted, duplicate and incomplete rows.",
          "Added explicit validation and cleaning stages before feature engineering."
        ]
      ],
      results: [
        "Four models evaluated with accuracy, precision, recall, F1 and ROC AUC, with confusion matrices saved for each."
      ],
      future: [
        "Automated tests",
        "FastAPI REST API and Docker deployment",
        "Weather and live flight data",
        "SHAP explainability",
        "XGBoost, LightGBM and CatBoost"
      ]
    },
    {
      id: "gpt-prototype",
      title: "Transformer Language Model Prototype",
      meta: { Status: "Prototype" },
      summary:
        "A GPT-style language model prototype exploring transformer architecture, tokenization and text generation.",
      goal: "Learn how GPT-style models work by building one, instead of only calling one.",
      scope: ["Transformer architecture", "Tokenization", "Text generation"],
      arch: ["Text", "Tokenizer", "Transformer", "Generated text"],
      challenges: [
        [
          "Training at scale needs more compute than I have available.",
          "Kept the project as a prototype focused on understanding the architecture."
        ]
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Manipal University Jaipur",
      when: "2026–2029 (Expected)",
      focus: ["Software Development", "Artificial Intelligence", "Computer Science Fundamentals"]
    },
    {
      degree: "Class XII (Senior Secondary)",
      school: "Sri Aadya Junior College",
      when: "2026 · 97.9%"
    },
    {
      degree: "Class X (Secondary)",
      school: "Vikas The Concept School",
      when: "2024 · 90.6%"
    }
  ],

  timeline: [
    ["2020", "Started programming", "Explored computer science fundamentals and wrote first Python projects."],
    ["2021", "Built foundations in algorithms", "Problem solving and DSA concepts, including sorting algorithms."],
    [
      "2024",
      "Moved into Python development and AI experimentation",
      "Went deeper into Python and wrote a complete Python book and short notes (see NoteLog)."
    ],
    ["2025", "Started building AI applications", "Flight delay prediction and a flight logging backend."],
    [
      "2026",
      "End-to-end AI systems",
      "Built AI_FOIS, a RAG and agentic system for aerospace. Planning Space Vision AI, combining ML, a backend API and Azure deployment."
    ]
  ],

  blog: [
    {
      title: "Understanding RAG systems",
      date: "",
      summary: "How retrieval and generation fit together, explained through AI_FOIS.",
      link: ""
    },
    {
      title: "Layering an AI app: service, repository, agent",
      date: "",
      summary: "Why structure matters once a prototype grows.",
      link: ""
    },
    {
      title: "What building a flight delay model taught me",
      date: "",
      summary: "Validation, cleaning, features and evaluation.",
      link: ""
    },
    {
      title: "From Python to HTML and back again",
      date: "",
      summary: "My coding journey since 2020.",
      link: ""
    }
  ],

  notes: [
    {
      title: "Python: The Complete Book",
      type: "Book",
      file: "assets/notes/python-book.pdf",
      desc: "The full Python book I wrote, from basics to advanced topics."
    },
    {
      title: "Python Short Notes",
      type: "Notes",
      file: "assets/notes/python-short-notes.pdf",
      desc: "Quick-reference notes for revision."
    }
  ],

  certs: [],

  facts: [
    [
      "About",
      "Arin Jade Bera is an AI and software engineering student and a US citizen, willing to relocate. She is open to software engineering internships and AI engineering opportunities."
    ],
    [
      "Contact",
      "Email kamalisribera@gmail.com. GitHub github.com/kamalisribera-pixel. LinkedIn linkedin.com/in/kamalisri-bera-642264416."
    ],
    [
      "NoteLog",
      "She wrote a complete Python book and short notes. Both are PDFs in the NoteLog section."
    ],
    [
      "Currently building",
      "Space Vision AI is her flagship project, combining AI, a backend API and Azure. The AI Note Digitalizer is also in progress."
    ],
    [
      "Interests",
      "Aviation, astronomy and space. Everything she builds relates to them."
    ]
  ],

  resume: {
    Summary:
      "<p>AI and software engineering student building modular AI applications with RAG, document intelligence and layered software architecture. Proficient in Python, LangChain, Ollama, ChromaDB, SQLite, centralized logging and integration testing.</p>",
    Experience:
      "<h3>Independent AI & Software Engineering Projects</h3><p class='muted'>March 2026 – Present</p><ul><li>Design and develop modular AI systems involving ML, RAG, document intelligence and engineering decision support.</li><li>Apply service, repository and agent patterns with modular, testable code.</li><li>Implement integration testing, centralized logging and exception handling.</li></ul>",
    Projects:
      "<h3>AI_FOIS: Flight Operations Intelligence System</h3><p class='muted'>Python, Streamlit, Ollama, ChromaDB, SQLite</p><ul><li>RAG-based aerospace decision support with PDF parsing, semantic chunking, embeddings and vector retrieval.</li><li>Workflows for failure analysis, maintenance recommendations, troubleshooting and report generation.</li><li>SQLite query/report history; automated PDF, JSON and Markdown reports.</li></ul><h3>FDP: Flight Delay Prediction System</h3><p class='muted'>Python, Scikit-learn, Pandas, NumPy</p><ul><li>End-to-end pipeline: preprocessing, feature engineering, training, evaluation and inference.</li><li>Reusable modules, configuration management and reproducible pipelines.</li></ul>",
    Education:
      "<h3>BCA, Manipal University Jaipur</h3><p class='muted'>2026–2029 (Expected)</p><h3>Class XII, Sri Aadya Junior College</h3><p class='muted'>2026 · 97.9%</p><h3>Class X, Vikas The Concept School</h3><p class='muted'>2024 · 90.6%</p>",
    Skills: ""
  }
};

DATA.resume.Skills = Object.entries(DATA.skills)
  .map(([key, value]) => `<p><b>${key}:</b> ${value.join(", ")}</p>`)
  .join("");

/* ========================================================================================= */

const $ = (selector, el = document) => el.querySelector(selector);
const html = (el, content) => {
  el.innerHTML = content;
};
const tags = (items) => items.map((item) => `<span class="tag">${item}</span>`).join("");
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

// Nav + scroll spy
const NAV = [
  ["home", "🏠 Home"],
  ["about", "👤 About"],
  ["projects", "🚀 Projects"],
  ["skills", "💻 Skills"],
  ["cases", "📖 Case Studies"],
  ["education", "🎓 Education"],
  ["timeline", "📅 Timeline"],
  ["blog", "✍️ Blog"],
  ["certs", "🏆 Certifications"],
  ["resume", "📄 Resume"],
  ["contact", "📬 Contact"],
  ["notelog", "📒 NoteLog"]
];

html(
  $("#navList"),
  NAV.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join("")
);

$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$("#navList").onclick = () => $("#nav").classList.remove("open");

const links = [...document.querySelectorAll("#navList a")];
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach(
      (entry) =>
        entry.isIntersecting &&
        links.forEach((link) =>
          link.classList.toggle("on", link.hash === `#${entry.target.id}`)
        )
    ),
  { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section").forEach((section) => spy.observe(section));

// Theme
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || "night";
$("#themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "day" ? "night" : "day";
  localStorage.setItem("theme", root.dataset.theme);
};

(() => {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const el = $("#typed");

  (function tick() {
    const word = DATA.roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex === word.length) {
      deleting = true;
      return setTimeout(tick, 1600);
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % DATA.roles.length;
    }

    setTimeout(tick, deleting ? 35 : 80);
  })();
})();

const done = DATA.projects.filter((p) => ["Completed", "Prototype"].includes(p.status)).length;
const wip = DATA.projects.length - done;
const stat = (value, label, id = "") =>
  `<div><b ${id ? `id="${id}"` : ""}>${value}</b><small>${label}</small></div>`;

html(
  $("#stats"),
  stat(done, "Projects built") +
    stat(wip, "In progress or planned") +
    stat("2020", "Coding since") +
    stat("…", "Public GitHub repos", "repoCount")
);

fetch("https://api.github.com/users/kamalisribera-pixel")
  .then((response) => response.json())
  .then((user) => {
    if (typeof user.public_repos === "number") {
      $("#repoCount").textContent = user.public_repos;
    }
  })
  .catch(() => {
    $("#repoCount").textContent = "–";
  });

html(
  $("#principles"),
  DATA.principles
    .map(([title, description]) => `<div class="card"><h3>${title}</h3><p>${description}</p></div>`)
    .join("")
);

const hasCase = (id) => DATA.cases.some((item) => item.id === id);

html(
  $("#now"),
  DATA.projects
    .filter((project) => !["Completed", "Prototype"].includes(project.status))
    .map(
      (project) =>
        `<${hasCase(project.id) ? `a href="#case-${project.id}"` : "div"} class="card"><span class="badge plan">${project.status}</span><h3>${project.title}</h3><p>${project.desc}</p></${hasCase(project.id) ? "a" : "div"}>`
    )
    .join("")
);

const thumb = (project) =>
  project.img
    ? `<img class="thumb" src="${project.img}" alt="${project.title} screenshot" loading="lazy" onerror="this.outerHTML='<div class=thumb>${project.code}</div>'">`
    : `<div class="thumb">${project.code}</div>`;

html(
  $("#projectGrid"),
  DATA.projects
    .filter((project) => !project.hidden)
    .map(
      (project) => `
        <div class="card proj">
          ${thumb(project)}
          <div>
            <span class="badge ${project.status === "Completed" ? "" : "plan"}">${project.status}</span>
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
            ${tags(project.tags)}
            ${
              project.features.length
                ? `<ul class="feat">${project.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>`
                : ""
            }
            ${hasCase(project.id) ? `<a class="btn" href="#case-${project.id}">Case study</a>` : ""}
            ${project.live ? `<a class="btn ghost" href="${project.live}">Live demo</a>` : ""}
            ${project.repo ? `<a class="btn ghost" href="${project.repo}">GitHub</a>` : ""}
          </div>
        </div>
      `
    )
    .join("")
);

html(
  $("#skillList"),
  Object.entries(DATA.skills)
    .map(([group, values]) => `<div class="card"><h3>${group}</h3>${tags(values)}</div>`)
    .join("")
);

const has = (value) => value && value.length;

function caseHTML(caseItem) {
  let sectionNumber = 0;
  const section = (title, body) =>
    body ? `<div class="cs-sec"><h4>${++sectionNumber}. ${title}</h4>${body}</div>` : "";

  return `
    <details id="case-${caseItem.id}">
      <summary>${caseItem.title}${caseItem.plan ? " (planned)" : ""}</summary>
      <div class="meta">
        ${Object.entries(caseItem.meta)
          .map(([key, value]) => `<span><b>${key}:</b> ${value}</span>`)
          .join("")}
        ${caseItem.repo ? `<span><a href="${caseItem.repo}">GitHub repository</a></span>` : ""}
      </div>
      <p>${caseItem.summary}</p>
      ${caseItem.video ? `<iframe src="${caseItem.video}" title="${caseItem.title} demo" allowfullscreen></iframe>` : ""}
      ${
        has(caseItem.shots)
          ? `<div class="shots">${caseItem.shots
              .map(
                (url) =>
                  `<a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${caseItem.title} screenshot" loading="lazy" onerror="this.parentNode.remove()"></a>`
              )
              .join("")}</div>`
          : ""
      }
      ${section("Problem", caseItem.problem && `<p>${caseItem.problem}</p>`)}
      ${section("Goal", caseItem.goal && `<p>${caseItem.goal}</p>`)}
      ${section(caseItem.plan ? "Planned scope" : "Scope", has(caseItem.scope) && list(caseItem.scope))}
      ${section(
        "Architecture",
        has(caseItem.arch) &&
          `<div class="flow">${caseItem.arch.map((step) => `<span>${step}</span>`).join("<i>↓</i>")}</div>${caseItem.archNote ? `<p>${caseItem.archNote}</p>` : ""}`
      )}
      ${section(
        "Key components",
        has(caseItem.components) &&
          `<ul>${caseItem.components.map(([title, detail]) => `<li><b>${title}:</b> ${detail}</li>`).join("")}</ul>`
      )}
      ${section(
        "Technology choices",
        has(caseItem.tech) && `<ul>${caseItem.tech.map(([name, detail]) => `<li><b>${name}:</b> ${detail}</li>`).join("")}</ul>`
      )}
      ${section("Implementation highlights", has(caseItem.impl) && list(caseItem.impl))}
      ${section("Testing and reliability", has(caseItem.testing) && list(caseItem.testing))}
      ${section(
        caseItem.plan ? "Expected challenges" : "Challenges",
        has(caseItem.challenges) &&
          `<ul>${caseItem.challenges
            .map(
              ([challenge, fix]) =>
                `<li><b>Challenge:</b> ${challenge}<br><b>${caseItem.plan ? "Plan" : "Solution"}:</b> ${fix}</li>`
            )
            .join("")}</ul>`
      )}
      ${section("Results", has(caseItem.results) && list(caseItem.results))}
      ${section("Future improvements", has(caseItem.future) && list(caseItem.future))}
    </details>
  `;
}

html($("#caseList"), DATA.cases.map(caseHTML).join(""));

const openCase = (hash) => {
  const detail = hash.startsWith("#case-") && $(hash);
  if (detail) detail.open = true;
};

document.addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#case-"]');
  if (anchor) openCase(anchor.hash);
});

openCase(location.hash);

html(
  $("#eduList"),
  DATA.education
    .map(
      (entry) => `
        <div class="card">
          <h3>${entry.degree}</h3>
          <p>${entry.school}<br><span class="muted">${entry.when}</span></p>
          ${entry.focus ? `<p class="muted">Program focus</p>${tags(entry.focus)}` : ""}
        </div>
      `
    )
    .join("")
);

html(
  $("#timelineList"),
  DATA.timeline.map(([year, title, description]) => `<li><b>${year}: ${title}</b><br>${description}</li>`).join("")
);

html(
  $("#blogGrid"),
  DATA.blog
    .map((post) => {
      const inner = `<small class="muted">${post.link ? post.date || "Read post" : "Coming soon"}</small><h3>${post.title}</h3><p>${post.summary}</p>`;
      return post.link ? `<a class="card" href="${post.link}">${inner}</a>` : `<div class="card">${inner}</div>`;
    })
    .join("")
);

html(
  $("#certGrid"),
  DATA.certs.length
    ? DATA.certs
        .map(
          (cert) => `<div class="card"><h3>${cert.name}</h3><p>${cert.issuer}, ${cert.year}</p><a href="${cert.link}">View credential</a></div>`
        )
        .join("")
    : '<p class="muted">No certifications yet. Add them to DATA.certs as you earn them.</p>'
);

const tabs = Object.keys(DATA.resume);

function drawResume(tab = tabs[0]) {
  html(
    $("#resumeTabs"),
    tabs.map((key) => `<button class="chip ${key === tab ? "on" : ""}" data-t="${key}">${key}</button>`).join("")
  );
  html($("#resumeBody"), `<h3>${tab}</h3>${DATA.resume[tab]}`);
}

$("#resumeTabs").onclick = (event) => {
  const tab = event.target.dataset.t;
  if (tab) drawResume(tab);
};

drawResume();

addEventListener("beforeprint", () => {
  html(
    $("#resumeBody"),
    `<h2>Arin Jade Bera</h2><p>kamalisribera@gmail.com · github.com/kamalisribera-pixel · linkedin.com/in/kamalisri-bera-642264416</p>${tabs
      .map((key) => `<h3>${key}</h3>${DATA.resume[key]}`)
      .join("")}`
  );
});

addEventListener("afterprint", () => drawResume());

$("#contactForm").onsubmit = (event) => {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(event.target));
  location.href = `mailto:kamalisribera@gmail.com?subject=${encodeURIComponent(
    "Portfolio message from " + formData.name
  )}&body=${encodeURIComponent(formData.message + "\n\n" + formData.email)}`;
  $("#formMsg").textContent = "Opening your email app…";
};

html(
  $("#docGrid"),
  DATA.notes
    .map(
      (note, index) => `
        <div class="card">
          <span class="badge plan">${note.type}</span>
          <h3>${note.title}</h3>
          <p>${note.desc}</p>
          <button class="btn" data-i="${index}">Read here</button>
          <a class="btn ghost" href="${note.file}" download>Download</a>
        </div>
      `
    )
    .join("")
);

const dlg = $("#pdfDlg");
$("#docGrid").onclick = (event) => {
  const index = event.target.dataset.i;
  if (index === undefined) return;

  const note = DATA.notes[index];
  $("#pdfTitle").textContent = note.title;
  $("#pdfFrame").src = note.file;
  $("#pdfOpen").href = note.file;
  $("#pdfDl").href = note.file;
  dlg.showModal();
};

const closePdf = () => {
  dlg.close();
  $("#pdfFrame").src = "about:blank";
};

$("#pdfClose").onclick = closePdf;
dlg.addEventListener("cancel", () => {
  $("#pdfFrame").src = "about:blank";
});

const strip = (htmlString) =>
  htmlString.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const KB = [];

DATA.projects.forEach((project) => {
  KB.push({
    src: `Project: ${project.title}`,
    text: `${project.title}. ${project.desc} Status: ${project.status}. Tech: ${project.tags.join(", ")}. ${project.features.join(". ")}`
  });
});

DATA.cases.forEach((caseItem) => {
  const add = (key, text) => {
    if (text) {
      KB.push({ src: `Case study: ${caseItem.title} (${key})`, text });
    }
  };

  add("overview", `${caseItem.title}. ${caseItem.summary} ${Object.entries(caseItem.meta).map(([key, value]) => `${key}: ${value}`).join(". ")}`);
  add("problem and goal", [caseItem.problem, caseItem.goal].filter(Boolean).join(" "));
  add("scope", has(caseItem.scope) && caseItem.scope.join(". "));
  add("architecture", has(caseItem.arch) && `${caseItem.arch.join(" to ")}. ${caseItem.archNote || ""}`);
  add("components", has(caseItem.components) && caseItem.components.map(([name, detail]) => `${name}: ${detail}`).join(". "));
  add("technology", has(caseItem.tech) && caseItem.tech.map(([name, detail]) => `${name}: ${detail}`).join(". "));
  add("implementation", has(caseItem.impl) && caseItem.impl.join(" "));
  add("testing", has(caseItem.testing) && caseItem.testing.join(" "));
  add("challenges", has(caseItem.challenges) && caseItem.challenges.map(([challenge, fix]) => `${challenge} ${fix}`).join(" "));
  add("results", has(caseItem.results) && caseItem.results.join(" "));
  add("future", has(caseItem.future) && caseItem.future.join(". "));
});

Object.entries(DATA.resume).forEach(([key, value]) => {
  KB.push({ src: `Resume: ${key}`, text: strip(value) });
});

Object.entries(DATA.skills).forEach(([group, value]) => {
  KB.push({ src: "Skills", text: `${group}: ${value.join(", ")}` });
});

DATA.timeline.forEach(([year, title, description]) => {
  KB.push({ src: "Timeline", text: `${year}: ${title}. ${description}` });
});

DATA.education.forEach((item) => {
  KB.push({
    src: "Education",
    text: `${item.degree}, ${item.school}, ${item.when}. ${(item.focus || []).join(", ")}`
  });
});

DATA.facts.forEach(([key, text]) => {
  KB.push({ src: key, text });
});

const STOP = new Set(
  "the and for are was what who how does did you your her she with that this have has from about tell can any".split(" ")
);

const toks = (text) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9_]+/)
    .filter((word) => word.length > 2 && !STOP.has(word))
    .map((word) => word.replace(/s$/, ""));

KB.forEach((entry) => {
  entry.t = new Set(toks(entry.text + " " + entry.src));
});

const df = {};
KB.forEach((entry) => {
  entry.t.forEach((word) => {
    df[word] = (df[word] || 0) + 1;
  });
});

function answer(question) {
  const queryTerms = toks(question);
  if (!queryTerms.length) return null;

  const topMatches = KB.map((entry) => ({
    entry,
    score: queryTerms.reduce(
      (total, word) => total + (entry.t.has(word) ? Math.log(1 + KB.length / df[word]) : 0),
      0
    )
  }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  return topMatches.length
    ? topMatches.map(({ entry }) => ({
        text: entry.text.length > 420 ? entry.text.slice(0, 420) + "…" : entry.text,
        src: entry.src
      }))
    : null;
}

const log = $("#chatLog");

const say = (text, isMe = false, source = "") => {
  const message = document.createElement("div");
  message.className = "msg" + (isMe ? " me" : "");
  message.textContent = text;

  if (source) {
    const sourceEl = document.createElement("small");
    sourceEl.className = "muted";
    sourceEl.textContent = "Source: " + source;
    message.append(document.createElement("br"), sourceEl);
  }

  log.append(message);
  log.scrollTop = log.scrollHeight;
};

$("#chatToggle").onclick = () => {
  $("#chat").hidden = !$("#chat").hidden;
  if (!log.children.length) {
    say(
      "Ask about Arin Jade Bera's projects, case studies, skills or resume. Answers are retrieved from this site, with sources."
    );
  }
};

$("#chatClose").onclick = () => {
  $("#chat").hidden = true;
};

$("#chatForm").onsubmit = (event) => {
  event.preventDefault();
  const input = $("#chatInput");
  const query = input.value.trim();

  if (!query) return;

  say(query, true);
  input.value = "";

  const results = answer(query);

  if (results) {
    results.forEach((result) => say(result.text, false, result.src));
  } else {
    say(
      "I couldn't find that in the projects, case studies or resume. Try asking about AI_FOIS, SkyLog, Flight Delay Prediction, Space Vision AI or skills."
    );
  }
};

const cv = $("#sky");
const cx = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let stars = [];

function resize() {
  cv.width = innerWidth;
  cv.height = innerHeight;
  stars = Array.from({ length: Math.round((innerWidth * innerHeight) / 9000) }, () => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    r: Math.random() * 1.2 + 0.2,
    p: Math.random() * 6
  }));
  drawSky();
}

function craft() {
  cx.fillStyle = "#f5a524";
  cx.shadowColor = "#f5a524";
  cx.shadowBlur = 10;

  if (DATA.craft === "rocket") {
    cx.beginPath();
    cx.moveTo(16, 0);
    cx.quadraticCurveTo(8, -5.5, -8, -4.5);
    cx.lineTo(-8, 4.5);
    cx.quadraticCurveTo(8, 5.5, 16, 0);
    cx.fill();

    for (const sign of [1, -1]) {
      cx.save();
      cx.scale(1, sign);
      cx.beginPath();
      cx.moveTo(-3, -4.5);
      cx.lineTo(-11, -10);
      cx.lineTo(-10, -3);
      cx.fill();
      cx.restore();
    }

    cx.fillStyle = "#ff6a3d";
    cx.beginPath();
    cx.moveTo(-9, -3);
    cx.lineTo(-22, 0);
    cx.lineTo(-9, 3);
    cx.fill();
  } else {
    for (const sign of [1, -1]) {
      cx.save();
      cx.scale(1, sign);
      cx.beginPath();
      cx.moveTo(15, 0);
      cx.lineTo(6, -2.5);
      cx.lineTo(-2, -13);
      cx.lineTo(-6, -13);
      cx.lineTo(-3, -2.5);
      cx.lineTo(-11, -2);
      cx.lineTo(-13, -6);
      cx.lineTo(-15, -6);
      cx.lineTo(-14, 0);
      cx.fill();
      cx.restore();
    }
  }

  cx.shadowBlur = 0;
}

function drawSky(time = 0) {
  cx.clearRect(0, 0, cv.width, cv.height);
  if (root.dataset.theme === "day") return;

  stars.forEach((star) => {
    cx.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * Math.sin(time / 900 + star.p)})`;
    cx.beginPath();
    cx.arc(star.x, star.y, star.r, 0, 7);
    cx.fill();
  });

  const width = cv.width;
  const height = cv.height;
  const path = (k) => {
    const u = 1 - k;
    return [
      u * u * width * 0.05 + 2 * u * k * width * 0.5 + k * k * width * 0.98,
      u * u * height * 0.95 + 2 * u * k * height * 0.1 + k * k * height * 0.2
    ];
  };

  const k = still ? 0.6 : (time / 40000) % 1;

  cx.strokeStyle = "rgba(143,184,222,.2)";
  cx.setLineDash([6, 8]);
  cx.beginPath();
  for (let i = 0; i <= 1; i += 0.02) {
    const point = path(i);
    if (i === 0) {
      cx.moveTo(...point);
    } else {
      cx.lineTo(...point);
    }
  }
  cx.stroke();
  cx.setLineDash([]);

  cx.strokeStyle = "rgba(245,165,36,.5)";
  cx.lineWidth = 2;
  cx.beginPath();
  for (let i = Math.max(0, k - 0.1); i <= k; i += 0.01) {
    const point = path(i);
    if (i === Math.max(0, k - 0.1)) {
      cx.moveTo(...point);
    } else {
      cx.lineTo(...point);
    }
  }
  cx.stroke();
  cx.lineWidth = 1;

  const [x, y] = path(k);
  const [nextX, nextY] = path(Math.min(1, k + 0.005));

  cx.save();
  cx.translate(x, y);
  cx.rotate(Math.atan2(nextY - y, nextX - x));
  craft();
  cx.restore();
}

addEventListener("resize", resize);
resize();

if (!still) {
  (function loop(time) {
    drawSky(time);
    requestAnimationFrame(loop);
  })(0);
}
