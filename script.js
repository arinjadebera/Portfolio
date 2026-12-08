/* ===== EDIT YOUR CONTENT HERE. Facts below come from your GitHub READMEs. ===== */
const FOIS = "https://raw.githubusercontent.com/arinjadebera/AI_FOIS/main/docs/images/", FDP = "https://raw.githubusercontent.com/arinjadebera/FDP/main/docs/images/";
const SKYLOG = "https://raw.githubusercontent.com/arinjadebera/SkyLog/6072c63d2dadf35c5386172de6d08ec0bf9e8562/docs/images/";
const GH = "https://github.com/arinjadebera/";
const DATA = {
  roles: ["aerospace decision support.", "flight data pipelines.", "AI + backend + cloud systems."],
  craft: "plane", // "plane" or "rocket"
  projects: [
    { id:"space-vision", code:"SVA", status:"In progress", title:"Space Vision AI", img:"https://raw.githubusercontent.com/henrysky/Galaxy10/master/galaxy10_examples.png", imageAlt:"Galaxy10 DECaLS example classes (Henry Leung and Jo Bovy, 2021); sample data, not an application screenshot.", repo:"", live:"", deployment:"Docker configured; cloud deployment not live",
      desc:"FastAPI/PyTorch service for astronomical image uploads and classification; current inference uses pretrained ImageNet ResNet50.",
      tags:["Python","PyTorch","FastAPI","Docker"], features:["Validated image upload and health endpoints","ImageNet label and confidence responses","Galaxy10 fine-tuning is not active in the API"] },
    { id:"ai-fois", code:"AI_FOIS", status:"Completed", featured:true, featuredDescription:"An agentic AI engineering assistant combining RAG, semantic search, LLMs, and aerospace knowledge to support maintenance analysis and engineering decision workflows.", title:"AI Flight Operations Intelligence System", subtitle:"Agentic AI • RAG • Aerospace Knowledge Systems", img:FOIS+"home.png", repo:GH+"AI_FOIS", docs:GH+"AI_FOIS#readme", live:"https://www.youtube.com/watch?v=JAz5dEgv81w", deployment:"Running locally",
      desc:"AI_FOIS is an agentic aviation operations platform that retrieves aerospace manuals and supports grounded engineering analysis.",
      tags:["Python","Streamlit","LangChain","Ollama","ChromaDB","SQLite"],
      features:["Grounded retrieval over aerospace PDFs","Specialized failure-analysis and maintenance workflows","Persistent history and structured reports"] },
    { id:"skylog", code:"SKYLOG", status:"Completed", title:"SkyLog", subtitle:"Full-stack Aviation Software", img:SKYLOG+"dashboard.png", repo:GH+"SkyLog", docs:GH+"SkyLog#readme", live:"https://www.youtube.com/watch?v=GSwbT7617To", deployment:"Running locally",
      desc:"Full-stack electronic flight logbook for managing aircraft, authenticated flight records, and exports.",
      tags:["FastAPI","Streamlit","SQLAlchemy","JWT","SQLite"], features:["JWT-authenticated flight records","Aircraft and logbook management","CSV export and flight statistics"] },
    { id:"fdp", code:"FDP", status:"Completed", title:"Flight Delay Prediction", img:FDP+"home.png", repo:GH+"FDP", docs:GH+"FDP#readme", live:"https://youtu.be/VKCQst_4SuU", deployment:"Running locally",
      desc:"Machine-learning app that estimates whether a U.S. domestic flight will arrive at least 15 minutes late.",
      tags:["Python","Scikit-learn","Pandas","NumPy","Streamlit","SQLite"],
      features:["BTS flight-data preprocessing and feature engineering","Model comparison and evaluation","Streamlit prediction dashboard with saved history"] },
    { id:"astral-gpt", code:"AGPT", status:"Prototype", title:"Astral GPT", img:"", repo:"", live:"", deployment:"Local prototype",
      desc:"A GPT-style language-model prototype, distinct from the Transformer Language Model; its public repository has no files yet.",
      tags:["GPT","Language model"], features:["Explores GPT-style text generation","Public code and screenshots are not available yet"] },
    { id:"transformer-lm", code:"TLM", status:"Built", title:"Transformer Language Model", img:"", repo:"", live:"", deployment:"Local; no public deployment",
      desc:"A built transformer language model for text generation; its source code and technical documentation are not in the public repositories.",
      tags:["Python","Transformers"], features:["Tokenization and text generation","A separate project from Astral GPT","Public implementation details are not available yet"] },
    { id:"note-digitalizer", code:"AND", status:"In progress", title:"AI Note Digitalizer", img:"", repo:"", live:"", deployment:"Not deployed",
      desc:"In-progress tool for turning notes into digital text; implementation details are not available in a public repository yet.",
      tags:["AI"], features:[] }],
  principles: [["Built in layers","Service, repository and agent layers keep AI code modular and testable."],["Grounded answers","LLM output comes from retrieved documents, not guesses."],["Reproducible","Modular pipelines, configuration, centralized logging and integration tests."]],
  skills: {
    "Languages":["Python","SQL","JavaScript","HTML","CSS"],
    "AI & ML":["Scikit-learn","PyTorch","Neural Networks","Transformers","NumPy","Pandas"],
    "Generative AI & RAG":["LangChain","Hugging Face","RAG architectures","ChromaDB","Ollama","SentenceTransformers","Prompt engineering"],
    "Computer Vision & OCR":["OpenCV","Document parsing","OCR","Unstructured data processing"],
    "Backend":["FastAPI","REST APIs","JWT authentication","SQLAlchemy","SQLite"],
    "Software Engineering":["Git","Docker","Linux systems","Centralized logging","Unit & integration testing","Modular architecture"],
    "Cloud Computing":["Azure"]},
  cases: [
   { id:"space-vision", title:"Space Vision AI",
     meta:{Status:"In progress",Focus:"Astronomical image analysis",Stack:"Python, PyTorch, FastAPI, Docker"},
     summary:"A FastAPI and PyTorch service for astronomical image uploads and classification. The current API uses pretrained ImageNet ResNet50 weights, not a Galaxy10-fine-tuned model.",
     why:"I wanted to bring my interest in astronomy together with computer vision and expose image analysis through a testable API.",
     hardest:"Keeping the model's current limits clear: the service accepts astronomical images, but its active classifier still returns general ImageNet labels.",
     problem:"Astronomical images need specialized models and careful evaluation; a generic pretrained model cannot be presented as a galaxy-morphology classifier.",
     goal:"Provide a reliable image-analysis API while building toward astronomy-specific training and evaluation.",
     scope:["FastAPI health and image-analysis endpoints","Image upload validation and ResNet50 inference","Docker configuration; Galaxy10 fine-tuning and cloud deployment remain pending"],
     archNote:"The API validates an uploaded image, preprocesses it for torchvision ResNet50, then returns ImageNet labels, confidence values, and processing time. Galaxy10 fine-tuning is not yet connected to the inference service.",
     tech:[["FastAPI","Provides versioned health and image-analysis endpoints."],["PyTorch / torchvision","Runs pretrained ResNet50 inference; the active model is not Galaxy10-fine-tuned."],["Docker","Container configuration is included for repeatable local runs."]],
     challenges:[["A generic ImageNet model does not provide astronomy-specific classes.","Keep the model limitation explicit and reserve Galaxy10 morphology claims for a fine-tuned, evaluated model."]],
     future:["Fine-tune and evaluate on Galaxy10 DECaLS","Expand automated API tests","Deploy the container to a cloud environment"] },
   { id:"ai-fois", title:"AI Flight Operations Intelligence System", repo:GH+"AI_FOIS",
     shots:[FOIS+"home.png"].concat(["Ask_AI_FOIS","failure_analysis","maintenance_advisor","engineering_reports","history"].map(n => FOIS+n+".png")),
     meta:{Status:"Completed",Role:"Design and development",Stack:"Python, Streamlit, LangChain, Ollama, ChromaDB, SQLite"},
     summary:"An agentic AI platform for aerospace engineering. It turns static technical documents into a retrieval pipeline and a set of engineering tools that produce grounded, structured reports.",
     why:"I wanted to make dense aerospace manuals easier to search and turn their technical content into grounded engineering decision support.",
     hardest:"Making retrieval useful while keeping answers traceable to source documents, then turning free-form reasoning into structured engineering reports.",
     problem:"Aircraft maintenance manuals run to thousands of pages. Engineers lose time finding the right procedure, understanding how systems interact and interpreting documentation before maintenance decisions.",
     goal:"Retrieve the relevant knowledge automatically, reason over it with specialized engineering tools, and produce structured reports in which every answer is grounded in the source documents.",
     scope:["Ingest PDFs and extract metadata","Chunk, embed and index them for semantic search","Retrieve top-K context for each question","Route questions to engineering tools through an agent","Generate structured reports and keep a history","Evaluate retrieval quality with scripts"],
     archNote:"PDFs are parsed with PyMuPDF, chunked with metadata and embedded with SentenceTransformers. ChromaDB serves top-K retrieval. The agent analyzes intent, retrieves context, reasons with the local LLM and selects a tool. Reports combine LLM reasoning with deterministic analysis.",
     components:[["Failure classification","Identifies the aircraft system involved."],["Failure and root-cause analysis","Analyzes conditions and likely causes using retrieved documentation."],["Risk assessment","Evaluates operational severity and safety impact."],["Maintenance and troubleshooting advisors","Recommend maintenance actions and diagnostic steps."],["Flight impact and system dependency analyzers","Show how a failure affects performance and connected systems."],["Procedure advisor and report generator","Recommend procedures and assemble the structured report."]],
     tech:[["Ollama","Runs the LLM locally. The model is set by an environment variable (llama3 by default)."],["SentenceTransformers","Dense embeddings, so search matches meaning rather than keywords."],["ChromaDB","Vector store for similarity search and metadata."],["PyMuPDF","Reliable PDF text extraction."],["Streamlit","Eight-page interface: upload, ask, failure analysis, maintenance, reports, history."]],
     impl:["Chunks keep metadata, so a retrieved passage can be traced back to its source.","Embeddings are generated in batches.","The knowledge base is built from aviation references such as the FAA Pilot's Handbook of Aeronautical Knowledge and Aircraft Systems by Moir and Seabridge.","Query and report history is persisted in a database."],
     testing:["A tests/ suite and integration testing across the layers.","Centralized logging to a logs/ directory.","Scripts to test and evaluate retrieval."],
     challenges:[["ChromaDB limits how many records can be inserted at once.","Indexed vectors in batches."],["LLMs can hallucinate technical details.","Grounded every response in retrieved documentation."],["Free-form LLM output is hard to rely on in an engineering report.","Combined deterministic engineering analysis with LLM reasoning."]],
     results:["Processed thousands of pages of aerospace documentation into semantic chunks.","Ten engineering tools behind an eight-page Streamlit app."],
     future:["Hybrid semantic and keyword retrieval","Multi-agent collaboration","FastAPI REST API","Docker containerization and cloud deployment","A fine-tuned aerospace language model"] },
   { id:"skylog", title:"SkyLog: Electronic Flight Logbook", repo:GH+"SkyLog",
     shots:["login","dashboard","aircraft","flights","reports"].map(n => SKYLOG+n+".png"),
     meta:{Status:"Completed",Role:"Design and development",Stack:"FastAPI, Streamlit, SQLAlchemy, JWT, SQLite"},
     summary:"A full-stack electronic flight logbook with authenticated REST APIs, aircraft management and persistent flight history.",
     why:"I wanted flight records, aircraft management, and flight history to work together in one practical digital logbook.",
     hardest:"Connecting JWT-protected API routes, relational flight records, and the Streamlit interface into one coherent full-stack workflow.",
     components:[["Authentication","JWT-based authentication."],["Flight records","Aircraft management and flight history."],["Data export","CSV export functionality."]],
     archNote:"The Streamlit frontend uses the FastAPI backend, which validates access with JWT and stores relational data through SQLAlchemy in SQLite.",
     future:["Add focused tests for authentication, flight-record validation, and CSV exports."] },
   { id:"fdp", title:"Flight Delay Prediction System", repo:GH+"FDP",
     shots:[FDP+"home.png"].concat(["prediction","history","performance"].map(n => FDP+n+".png")),
     meta:{Status:"Completed",Role:"Design and development",Stack:"Python, Scikit-learn, Pandas, NumPy, Streamlit, SQLite"},
     summary:"A machine learning application that predicts whether a scheduled U.S. domestic flight will arrive 15 minutes or more late.",
     why:"I wanted to explore how historical aviation data could be used to predict delays and build the full pipeline from raw data to an interactive prediction.",
     hardest:"Preparing reliable training data from raw flight records that include cancelled, diverted, duplicate, and incomplete entries.",
     problem:"Flight delays are costly, and the patterns behind them are buried in large historical records.",
     goal:"Turn raw on-time performance data into a reproducible pipeline and an app that returns a prediction for a flight.",
     scope:["Validate and profile the dataset","Clean cancelled, diverted, duplicate and missing records","Engineer route, schedule, time, airport and distance features","Train and compare several classifiers","Tune hyperparameters with checkpoints","Serve predictions and history through Streamlit"],
     archNote:"Each stage is its own script and module, so a step can be rerun alone or the whole pipeline can run from main.py.",
     components:[["Dataset","Bureau of Transportation Statistics On-Time Performance data. The target is ARR_DEL15: 1 means the flight arrived 15 or more minutes late."],["Models","Logistic Regression, Decision Tree, Random Forest and Gradient Boosting."],["Metrics","Accuracy, precision, recall, F1, ROC AUC, classification reports and confusion matrices."],["Prediction history","Stored in SQLite."]],
     tech:[["Scikit-learn","Training, tuning and evaluation, plus sparse scaling and one-hot encoding for categorical fields."],["Pandas / NumPy","Cleaning and feature work."],["Streamlit + SQLite","Prediction form, performance dashboard and saved history."]],
     impl:["Checkpoint-based optimization saves progress, so long tuning runs can resume.","Trained models are saved to models/, and metrics and confusion matrices to results/."],
     challenges:[["Raw flight records include cancelled, diverted, duplicate and incomplete rows.","Added explicit validation and cleaning stages before feature engineering."]],
     results:["Four models evaluated with accuracy, precision, recall, F1 and ROC AUC, with confusion matrices saved for each."],
     future:["Automated tests","FastAPI REST API and Docker deployment","Weather and live flight data","SHAP explainability","XGBoost, LightGBM and CatBoost"] },
   { id:"transformer-lm", title:"Transformer Language Model",
     meta:{Status:"Built",Focus:"Transformer-based text generation"},
     summary:"A built transformer language model for text generation, separate from the Astral GPT prototype. Its public source code and technical documentation are not available yet.",
     why:"I wanted to explore transformer-based language generation by building a model rather than only consuming one.",
     hardest:"Training at scale is constrained by available compute.",
     goal:"Build and experiment with a transformer language model for text generation.",
     scope:["Transformer architecture","Tokenization","Text generation"],
     archNote:"A tokenizer converts input text to token IDs, transformer layers process the sequence, and the model generates text tokens as output.",
     challenges:[["Training at scale needs more compute than is currently available.","Keep the implementation distinct from Astral GPT and publish the source and evaluation details when ready."]],
     future:["Publish the source code and technical documentation","Document model behavior and evaluation results"] }],
  education: [
    {degree:"Bachelor of Computer Applications (BCA)", school:"Manipal University Jaipur", when:"2026–2029 (Expected)", focus:["Software Development","Artificial Intelligence","Computer Science Fundamentals"]},
    {degree:"Class XII (Senior Secondary)", school:"Sri Aadya Junior College", when:"2026 · 97.9%"},
    {degree:"Class X (Secondary)", school:"Vikas The Concept School", when:"2024 · 90.6%"}],
  timeline: [
    ["2020","Started programming","Explored computer science fundamentals and wrote first Python projects."],
    ["2021","Built foundations in algorithms","Problem solving and DSA concepts, including sorting algorithms."],
    ["2024","Moved into Python development and AI experimentation","Went deeper into Python and began exploring AI and software projects."],
    ["2025","Started building AI applications","Flight delay prediction and a flight logging backend."],
    ["2026","End-to-end AI systems","Built AI_FOIS and developed the Space Vision AI API; astronomy-specific fine-tuning and cloud deployment remain in progress."]],
  facts: [
    ["About","Arin Jade Bera is an AI and software engineering student based in Hyderabad, a US citizen, open to internships and willing to relocate. Her work focuses on AI for aviation and space and systems that make technical information more accessible."],
    ["Contact","Email arinjadebera@gmail.com. GitHub github.com/arinjadebera. LinkedIn linkedin.com/in/arinjadebera. Based in Hyderabad; US citizen and willing to relocate."],
    ["Currently building","Space Vision AI has an implemented FastAPI image-analysis service using pretrained ImageNet ResNet50 inference. Galaxy10 fine-tuning and cloud deployment remain in progress. The AI Note Digitalizer is also in progress."],
    ["Name","Her preferred name is Arin Jade Bera. Legal documentation may use Kamalisri Bera."],
    ["Interests","Aviation, space, AI, and education. Her projects explore how systems can help people make better-informed decisions."],
    ["Mission","She is interested in intelligent systems for accuracy-critical domains: aviation, aerospace, and scientific discovery. Her goal is to combine machine learning, software engineering, and domain knowledge to help people understand complex systems and make better decisions."],
    ["Engineering philosophy","She enjoys turning complex technical information into interactive systems that make difficult information more accessible and support better-informed decisions."],
    ["Engineering approach","She designs systems with clear separation between data, logic, and interfaces; values evaluation, testing, and reproducibility; and applies AI to complex domains such as aviation and aerospace."],
    ["Engineering direction","Her current focus is building intelligent systems at the intersection of AI, aerospace, and software engineering."]],
  resume: {
    Summary:"<p>AI and software engineering student focused on intelligent systems for aviation and aerospace. Experienced in end-to-end machine learning, generative AI and full-stack applications, including RAG, semantic search, vector databases, REST APIs, authentication and data engineering. Interested in computer vision, AI-assisted engineering and systems that make complex information easier to use.</p>",
    Experience:"<h3>Independent AI & Software Engineering Projects</h3><p class='muted'>March 2026 – Present</p><ul><li>Design and develop modular AI and software systems involving machine learning, RAG, document intelligence and engineering decision support.</li><li>Build AI applications integrating LLMs, semantic retrieval, persistent storage and interactive user interfaces.</li><li>Apply service, repository and agent architecture with modular, testable code.</li><li>Implement integration testing, centralized logging, exception handling and software engineering best practices.</li></ul>",
    Projects:"<h3>AI_FOIS — Flight Operations Intelligence System</h3><p class='muted'>Python, Streamlit, LangChain, Ollama, ChromaDB, SQLite</p><ul><li>Built a modular aerospace decision-support system using RAG for technical-document retrieval and engineering analysis.</li><li>Engineered PDF ingestion, parsing, semantic chunking, embeddings and vector retrieval.</li><li>Created workflows for failure analysis, maintenance recommendations, troubleshooting and report generation.</li><li>Implemented persistent query/report history and automated PDF, JSON and Markdown exports.</li></ul><h3>SkyLog — Electronic Flight Logbook</h3><p class='muted'>FastAPI, Streamlit, SQLAlchemy, JWT, SQLite</p><ul><li>Built a full-stack flight logbook with JWT authentication, REST APIs, aircraft management and flight history.</li><li>Designed relational models and CSV export functionality.</li></ul><h3>FDP — Flight Delay Prediction System</h3><p class='muted'>Python, Scikit-learn, Pandas, NumPy</p><ul><li>Developed an end-to-end machine-learning pipeline for historical aviation data.</li><li>Implemented preprocessing, feature engineering, training, evaluation, inference and model persistence in reusable modules.</li></ul>",
    Education:"<h3>BCA, Manipal University Jaipur</h3><p class='muted'>2026–2029 (Expected)</p><h3>Class XII, Sri Aadya Junior College</h3><p class='muted'>2026 · 97.9%</p><h3>Class X, Vikas The Concept School</h3><p class='muted'>2024 · 90.6%</p>",
    Skills:"" }
};
DATA.resume.Skills = Object.entries(DATA.skills).map(([k,v]) => `<p><b>${k}:</b> ${v.join(", ")}</p>`).join("");
/* ========================================================================================= */

const $ = (s, el=document) => el.querySelector(s);
const html = (el, s) => el.innerHTML = s;
const tags = t => t.map(x => `<span class="tag">${x}</span>`).join("");
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;

// Nav + scroll spy
const NAV = [["home","🏠 Home"],["featured","⭐ Featured System"],["projects","🚀 Projects"],["skills","💻 Skills"],["about","👤 About"],["mission","🌌 Mission"],["approach","⚙️ Engineering Approach"],["vision","🧭 Vision"],["cases","🛠️ Behind the Projects"],["resume","📄 Resume"],["education","🎓 Education"],["timeline","📅 Timeline"],["contact","📬 Contact"]];
html($("#navList"), NAV.map(([id,l]) => `<li><a href="#${id}">${l}</a></li>`).join(""));
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$("#navList").onclick = e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); $("#nav").classList.remove("open");
  const id = a.hash.slice(1), el = id === "home" ? $("#home") : document.getElementById(id); travel(el, a.textContent.replace(/^\S+\s/, ""), null, id !== "home"); };
const links = [...document.querySelectorAll("#navList a")];
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id))), {rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("main section").forEach(s => spy.observe(s));

// Theme
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || "night";
$("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "day" ? "night" : "day"; localStorage.setItem("theme", root.dataset.theme); };

// Stats: counts come from project status; repo count is live from GitHub
const done = DATA.projects.filter(p => ["Completed","Built","Prototype"].includes(p.status)).length, wip = DATA.projects.length - done;
const stat = (n,l,id="") => `<div><b ${id && `id="${id}"`}>${n}</b><small>${l}</small></div>`;
html($("#stats"), stat(done,"Projects built") + stat(wip,"In progress or planned") + stat("2020","Coding since") + stat("…","Public GitHub repos","repoCount"));
fetch("https://api.github.com/users/arinjadebera").then(r => r.json()).then(u => { if (typeof u.public_repos === "number") $("#repoCount").textContent = u.public_repos; }).catch(() => $("#repoCount").textContent = "–");

// About
html($("#principles"), DATA.principles.map(([t,d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join(""));
const hasCase = id => DATA.cases.some(c => c.id === id);
html($("#now"), DATA.projects.filter(p => !["Completed","Built","Prototype"].includes(p.status)).map(p => `<${hasCase(p.id) ? `a href="#case-${p.id}"` : "div"} class="card"><span class="badge plan">${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p></${hasCase(p.id) ? "a" : "div"}>`).join(""));
const featuredProject = DATA.projects.find(p => p.featured);
html($("#featuredProject"), `<article class="card featured-project"><h3>${featuredProject.title}</h3><p class="project-subtitle">${featuredProject.subtitle}</p><p>${featuredProject.featuredDescription}</p><div class="project-links"><a class="btn" href="#case-${featuredProject.id}">View case study</a><a class="btn ghost" href="${featuredProject.live}" target="_blank" rel="noopener">Watch demo</a><a class="btn ghost" href="${featuredProject.repo}" target="_blank" rel="noopener">GitHub</a></div></article>`);

// Projects (evidence: screenshot, repository, case study, optional live demo)
const thumb = p => p.img ? `<img class="thumb" src="${p.img}" alt="${p.imageAlt || p.title + " screenshot"}" loading="lazy" onerror="this.outerHTML='<div class=thumb>${p.code}</div>'">` : `<div class="thumb">${p.code}</div>`;
html($("#projectGrid"), DATA.projects.map(p => `<div class="card proj">${thumb(p)}<div><span class="badge ${["Completed","Built"].includes(p.status)?"":"plan"}">${p.status}</span><h3>${p.title}</h3>${p.subtitle ? `<p class="project-subtitle">${p.subtitle}</p>` : ""}<p>${p.desc}</p>${tags(p.tags)}${p.features.length ? `<ul class="feat">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
  <div class="project-links">${p.repo ? `<a class="btn ghost" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>` : ""}${p.docs ? `<a class="btn ghost" href="${p.docs}" target="_blank" rel="noopener">Documentation</a>` : ""}${p.live ? `<a class="btn ghost" href="${p.live}" target="_blank" rel="noopener">Demo</a>` : `<span class="project-link muted">Demo not published</span>`}${hasCase(p.id) ? `<a class="btn" href="#case-${p.id}">Case Study &amp; Architecture</a>` : ""}</div>
  <p class="deployment"><b>Deployment:</b> ${p.deployment}</p></div></div>`).join(""));

// Skills
html($("#skillList"), Object.entries(DATA.skills).map(([g,v]) => `<div class="card"><h3>${g}</h3>${tags(v)}</div>`).join(""));

// Case studies: sections with no content are skipped
const has = a => a && a.length;
function caseHTML(c){
  let n = 0; const sec = (t, body) => body ? `<div class="cs-sec"><h4>${++n}. ${t}</h4>${body}</div>` : "";
  return `<details id="case-${c.id}"><summary>${c.title}${c.plan ? " (planned)" : ""}</summary>
  <div class="meta">${Object.entries(c.meta).map(([k,v]) => `<span><b>${k}:</b> ${v}</span>`).join("")}${c.repo ? `<span><a href="${c.repo}" target="_blank" rel="noopener">GitHub repository</a></span>` : ""}</div>
  <p>${c.summary}</p>
  ${c.video ? `<iframe src="${c.video}" title="${c.title} demo" allowfullscreen></iframe>` : ""}
  ${has(c.shots) ? `<div class="shots">${c.shots.map(u => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${c.title} screenshot" loading="lazy" onerror="this.parentNode.remove()"></a>`).join("")}</div>` : ""}
  ${sec("Why I built it", c.why && `<p>${c.why}</p>`)}
  ${sec("Problem", c.problem && `<p>${c.problem}</p>`)}${sec("Goal", c.goal && `<p>${c.goal}</p>`)}
  ${sec(c.plan ? "Planned scope" : "Scope", has(c.scope) && list(c.scope))}
  ${sec(c.plan ? "Planned engineering challenge" : "Hardest engineering challenge", c.hardest && `<p>${c.hardest}</p>`)}
  ${sec("Architecture", c.archNote && `<p>${c.archNote}</p>`)}
  ${sec("Key components", has(c.components) && `<ul>${c.components.map(([a,b]) => `<li><b>${a}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Technology choices", has(c.tech) && `<ul>${c.tech.map(([a,b]) => `<li><b>${a}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Implementation highlights", has(c.impl) && list(c.impl))}${sec("Testing and reliability", has(c.testing) && list(c.testing))}
  ${sec(c.plan ? "Additional planned challenges" : "Other challenges and responses", has(c.challenges) && `<ul>${c.challenges.map(([a,b]) => `<li><b>Challenge:</b> ${a}<br><b>${c.plan ? "Plan" : "Response"}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Results", has(c.results) && list(c.results))}${sec(c.plan ? "Potential next steps" : "What I'd improve next", has(c.future) && list(c.future))}</details>`;
}
html($("#caseList"), DATA.cases.map(caseHTML).join(""));
const openCase = h => { const d = h.startsWith("#case-") && $(h); if (d) d.open = true; };
document.addEventListener("click", e => { const a = e.target.closest('a[href^="#case-"]'); if (a) openCase(a.hash); });
openCase(location.hash);

// Education and timeline
html($("#eduList"), DATA.education.map(e => `<div class="card"><h3>${e.degree}</h3><p>${e.school}<br><span class="muted">${e.when}</span></p>${e.focus ? `<p class="muted">Program focus</p>${tags(e.focus)}` : ""}</div>`).join(""));
html($("#timelineList"), DATA.timeline.map(([y,t,d]) => `<li><b>${y}: ${t}</b><br>${d}</li>`).join(""));
const timelineTrack = $("#timelineTrack"), timelineProgress = $("#timelineProgress");
const updateTimelineProgress = () => {
  const bounds = timelineTrack.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (innerHeight * .45 - bounds.top) / bounds.height));
  const inset = 8, travel = Math.max(0, bounds.height - inset * 2);
  timelineProgress.style.top = `${inset + progress * travel}px`;
};
addEventListener("scroll", updateTimelineProgress, {passive:true});
addEventListener("resize", updateTimelineProgress);
updateTimelineProgress();

// Resume
const tabs = Object.keys(DATA.resume);
function drawResume(t = tabs[0]){
  html($("#resumeTabs"), tabs.map(k => `<button class="chip ${k===t?"on":""}" data-t="${k}">${k}</button>`).join(""));
  html($("#resumeBody"), `<h2>Arin Jade Bera</h2><p class="muted"><a href="mailto:arinjadebera@gmail.com">arinjadebera@gmail.com</a> · Hyderabad · <a href="https://github.com/arinjadebera/" target="_blank" rel="noopener">GitHub</a> · <a href="https://www.linkedin.com/in/arinjadebera/" target="_blank" rel="noopener">LinkedIn</a></p><h3>${t}</h3>${DATA.resume[t]}`);
}
$("#resumeTabs").onclick = e => e.target.dataset.t && drawResume(e.target.dataset.t);
drawResume();
addEventListener("beforeprint", () => html($("#resumeBody"), `<h2>Arin Jade Bera</h2><p>arinjadebera@gmail.com · github.com/arinjadebera · linkedin.com/in/arinjadebera</p>` + tabs.map(k => `<h3>${k}</h3>${DATA.resume[k]}`).join("")));
addEventListener("afterprint", () => drawResume());

// Contact
$("#contactForm").onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:arinjadebera@gmail.com?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\n" + d.email)}`; $("#formMsg").textContent = "Opening your email app…"; };

// Portfolio assistant: retrieves passages from this site, then asks Claude when available.
const strip = h => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const KB = [];
DATA.projects.forEach(p => KB.push({src:"Project: " + p.title, text:`${p.title}. ${p.subtitle ? p.subtitle + ". " : ""}${p.featuredDescription ? p.featuredDescription + " " : ""}${p.desc} Status: ${p.status}. Tech: ${p.tags.join(", ")}. ${p.features.join(". ")}`}));
DATA.cases.forEach(c => { const add = (k, t) => t && KB.push({src:`Case study: ${c.title} (${k})`, text:t});
  add("overview", `${c.title}. ${c.summary} ${Object.entries(c.meta).map(([k,v]) => k + ": " + v).join(". ")}`);
  add("motivation", c.why); add("hardest engineering challenge", c.hardest);
  add("problem and goal", [c.problem, c.goal].filter(Boolean).join(" ")); add("scope", has(c.scope) && c.scope.join(". "));
  add("architecture", c.archNote); add("components", has(c.components) && c.components.map(x => x.join(": ")).join(". "));
  add("technology", has(c.tech) && c.tech.map(x => x.join(": ")).join(". ")); add("implementation", has(c.impl) && c.impl.join(" "));
  add("testing", has(c.testing) && c.testing.join(" ")); add("challenges", has(c.challenges) && c.challenges.map(x => x.join(" ")).join(" "));
  add("results", has(c.results) && c.results.join(" ")); add("next improvements", has(c.future) && c.future.join(". ")); });
Object.entries(DATA.resume).forEach(([k,v]) => KB.push({src:"Resume: " + k, text:strip(v)}));
Object.entries(DATA.skills).forEach(([g,v]) => KB.push({src:"Skills", text:`${g}: ${v.join(", ")}`}));
DATA.timeline.forEach(([y,t,d]) => KB.push({src:"Timeline", text:`${y}: ${t}. ${d}`}));
DATA.education.forEach(e => KB.push({src:"Education", text:`${e.degree}, ${e.school}, ${e.when}. ${(e.focus||[]).join(", ")}`}));
DATA.facts.forEach(([k,t]) => KB.push({src:k, text:t}));
const STOP = new Set("the and for are was what who how does did you your her she with that this have has from about tell can any".split(" "));
const toks = t => t.toLowerCase().split(/[^a-z0-9_]+/).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/s$/, ""));
KB.forEach(k => k.t = new Set(toks(k.text + " " + k.src)));
const df = {}; KB.forEach(k => k.t.forEach(w => df[w] = (df[w] || 0) + 1));
const topK = (q, n) => { const qt = toks(q); if (!qt.length) return [];
  return KB.map(k => ({k, s: qt.reduce((a,w) => a + (k.t.has(w) ? Math.log(1 + KB.length/df[w]) : 0), 0)})).filter(x => x.s > 0).sort((a,b) => b.s - a.s).slice(0, n).map(x => x.k); };
const log = $("#chatLog"); let sampleFn;
const say = (t, me, src) => { const m = document.createElement("div"); m.className = "msg" + (me ? " me" : ""); m.textContent = t;
  if (src) { const s = document.createElement("small"); s.className = "muted"; s.textContent = src; m.append(document.createElement("br"), s); }
  log.append(m); log.scrollTop = log.scrollHeight; return m; };
$("#chatToggle").onclick = () => { $("#chat").hidden = !$("#chat").hidden; if (!log.children.length) say("Ask about AI_FOIS, SkyLog, ML projects, or how to contact Arin."); if (!$("#chat").hidden) $("#chatInput").focus(); };
$("#chatClose").onclick = () => $("#chat").hidden = true;
$("#chatPrompts").onclick = e => { const b = e.target.closest("[data-prompt]"); if (!b) return; $("#chatInput").value = b.dataset.prompt; $("#chatForm").requestSubmit(); };
$("#chatForm").onsubmit = async e => {
  e.preventDefault(); const i = $("#chatInput"), q = i.value.trim(); if (!q) return; say(q, true); i.value = "";
  const pending = say("Looking that up…"); pending.classList.add("pending");
  const hits = topK(q, 6), srcs = [...new Set(hits.map(h => h.src))].slice(0, 3).join("; ");
  const done = (t, src) => { pending.classList.remove("pending"); pending.textContent = t; if (src) { const s = document.createElement("small"); s.className = "muted"; s.textContent = "Source: " + src; pending.append(document.createElement("br"), s); } };
  try {
    if (/\b(?:ml|machine learning)\b/i.test(q) && /\b(?:projects?|show|list)\b/i.test(q)) {
      const projects = DATA.projects.filter(p => !p.hidden && (/machine learning|language model|transformer/i.test(p.title + " " + p.desc) || p.tags.some(t => /\b(?:scikit-learn|pytorch|neural networks?|transformers?)\b/i.test(t))));
      return done(projects.map(p => `${p.title} (${p.status}): ${p.desc}`).join("\n"), "Projects");
    }
    if (sampleFn === undefined) sampleFn = window.claude ? await window.claude.use("sample") : null;
    if (!sampleFn) return hits.length ? done(hits[0].text.length > 420 ? hits[0].text.slice(0, 420) + "…" : hits[0].text, hits[0].src) : done("That isn't in the mission log yet. Try asking about AI_FOIS, SkyLog, Astral GPT, or Space Vision AI.");
    const context = (hits.length ? hits : KB.filter(k => k.src === "About")).map(k => `[${k.src}] ${k.text}`).join("\n");
    const res = await sampleFn(`You are a concise assistant on Arin Jade's portfolio website. Answer the visitor's question using ONLY the facts below. Reply in 2-4 plain sentences, warm and professional. Never invent projects, numbers, tools or results. Space Vision AI has an implemented API using pretrained ImageNet ResNet50 inference; Galaxy10 fine-tuning and cloud deployment are not complete. Astral GPT is a prototype, distinct from the built Transformer Language Model. If the answer is not in the facts, say it isn't available yet and suggest the Contact section.\n\nFACTS:\n${context}\n\nVisitor question: ${q}`, {cache: false});
    done(res && res.text ? res.text.trim() : "Didn't receive a clear signal. Try asking again.", res && res.text ? srcs : "");
  } catch (err) { done(err && err.code === "rate_limited" ? "The portfolio assistant is busy. Try again in a moment." : "The portfolio assistant lost connection. Try again shortly."); }
};

// ===== Solar system hero: planets are links; clicking one warps to that section =====
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const OBJECTS = [
  {target:"about",label:"About",type:"planet",amp:22,period:20,size:30,hue:"blue"},
  {target:"mission",label:"Mission",type:"station",amp:24,period:21,size:20},
  {target:"approach",label:"Engineering Approach",type:"station",amp:25,period:21,size:21},
  {target:"vision",label:"Vision",type:"station",amp:27,period:22,size:22},
  {target:"skills",label:"Skills",type:"planet",amp:31,period:24,size:26,hue:"green"},
  {target:"featured",label:"Featured System",type:"satellite",amp:36,period:26,size:20},
  {target:"projects",label:"Projects",type:"planet",amp:40,period:28,size:38,hue:"blue"},
  {target:"contact",label:"Contact",type:"planet",amp:49,period:32,size:28,hue:"green"},
  {target:"cases",label:"Behind the Projects",type:"station",amp:58,period:36,size:26},
  {target:"resume",label:"Resume",type:"station",amp:67,period:40,size:24},
  {target:"education",label:"Education",type:"planet",amp:76,period:44,size:34,hue:"red"},
  {target:"timeline",label:"Timeline",type:"comet",amp:84,period:26,size:16}];
const HUES = {blue:["#eaf6ff","#4db2ff","#123a5c","rgba(77,178,255,.55)"],green:["#eafff6","#37e2a4","#0e4a35","rgba(55,226,164,.5)"],red:["#fff0ee","#ff5b4d","#5c1911","rgba(255,91,77,.5)"]};
const orbitEls = OBJECTS.map(o => {
  const b = document.createElement("button"); b.className = "body type-" + o.type; b.setAttribute("aria-label", o.label);
  const core = document.createElement("div"); core.className = "core"; core.style.width = core.style.height = o.size + "px";
  if (o.hue) ["hi","mid","lo","glow"].forEach((k,i) => core.style.setProperty("--c-" + k, HUES[o.hue][i]));
  b.appendChild(core);
  if (o.type === "comet") { const t = document.createElement("div"); t.className = "tail"; t.style.height = (o.size * 2.4) + "px"; b.appendChild(t); }
  const l = document.createElement("div"); l.className = "label"; l.textContent = o.label; b.appendChild(l);
  b.onclick = () => travel(document.getElementById(o.target), o.label);
  $("#orbit-layer").appendChild(b); return {o, b, phase: Math.random()};
});
let heroVisible = true; new IntersectionObserver(es => heroVisible = es[0].isIntersecting).observe($("#home"));
function orbitTick(t){
  if (heroVisible || still) orbitEls.forEach(({o, b, phase}) => {
    let p = ((t / 1000) / o.period + phase) % 1; if (p < 0) p += 1;
    b.style.left = (7 + o.amp * Math.sin(p * Math.PI)) + "%"; b.style.top = (112 - p * 134) + "%";
    b.style.opacity = p < .06 ? p / .06 : p > .94 ? (1 - p) / .06 : 1; });
  if (!still) requestAnimationFrame(orbitTick);
}
requestAnimationFrame(orbitTick);
for (let i = 0; i < 45; i++) { const s = document.createElement("div"); s.className = "twinkle"; const z = Math.random() * 2 + 1;
  s.style.cssText = `width:${z}px;height:${z}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3.5}s;animation-duration:${2.5 + Math.random()*3}s`; $("#twinkles").appendChild(s); }

// Cinematic travel: warp, "APPROACHING", doors shut, jump, doors open
const warp = $("#warp"), approach = $("#approach-text"), doors = $("#doors"); let busy = false;
const topOf = el => el.getBoundingClientRect().top + scrollY;
function travel(target, label, focusCase, full = true){
  if (busy || !target) return; busy = true;
  const shut = () => { doors.classList.remove("open"); doors.classList.add("shut", "showing"); };
  const jump = () => {
    scrollTo({top: target.id === "home" ? 0 : Math.max(0, topOf(target) - 16), behavior: "instant"});
    if (focusCase) { const d = document.getElementById("case-" + focusCase); if (d) { d.open = true; scrollTo({top: topOf(d) - 16, behavior: "instant"}); } }
    requestAnimationFrame(() => setTimeout(() => { doors.classList.remove("shut"); doors.classList.add("open"); setTimeout(() => { doors.classList.remove("showing", "open"); busy = false; }, 900); }, 120));
  };
  if (still || !full) { shut(); setTimeout(jump, 780); return; }
  warp.classList.add("active");
  setTimeout(() => { approach.textContent = `APPROACHING ${label.toUpperCase()}…`; warp.classList.add("approach"); }, 500);
  setTimeout(() => { shut(); warp.classList.remove("active", "approach"); setTimeout(jump, 780); }, 1900);
}
const toOrbit = $("#toOrbit");
addEventListener("scroll", () => toOrbit.classList.toggle("show", scrollY > innerHeight * .8), {passive: true});
toOrbit.onclick = () => travel($("#home"), "Home", null, false);

// Resume download (works in the published page; falls back to print locally)
const toText = h => h.replace(/<h3>/g, "\n### ").replace(/<\/h3>/g, "\n").replace(/<li>/g, "- ").replace(/<\/li>|<\/p>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\n{3,}/g, "\n\n").trim();
const resumeMd = () => ["# Arin Jade Bera", "AI & Software Engineering student · Hyderabad · US citizen (willing to relocate)", "arinjadebera@gmail.com · https://github.com/arinjadebera/ · https://www.linkedin.com/in/arinjadebera/", ""]
  .concat(Object.entries(DATA.resume).map(([k,v]) => `## ${k}\n${toText(v)}\n`)).join("\n");
$("#resumeDl").onclick = async () => { const st = $("#resumeStatus");
  try { const dl = window.claude ? await window.claude.use("downloads") : null;
    if (dl) { await dl.save({filename: "Arin_Jade_Resume.md", data: resumeMd()}); st.textContent = "Download ready."; } else window.print();
  } catch (e) { st.textContent = e && e.code === "declined" ? "Download cancelled." : "Could not start the download."; } };

// Night sky: stars, a flight path, and a plane (or rocket) flying along it
const cv = $("#sky"), cx = cv.getContext("2d");
let stars = [];
function resize(){ cv.width = innerWidth; cv.height = innerHeight; stars = Array.from({length: Math.round(innerWidth*innerHeight/9000)}, () => ({x:Math.random()*cv.width, y:Math.random()*cv.height, r:Math.random()*1.2+.2, p:Math.random()*6})); drawSky(); }
function craft(){ // drawn pointing right (+x)
  cx.fillStyle = "#f5a524"; cx.shadowColor = "#f5a524"; cx.shadowBlur = 10;
  if (DATA.craft === "rocket") {
    cx.beginPath(); cx.moveTo(16,0); cx.quadraticCurveTo(8,-5.5,-8,-4.5); cx.lineTo(-8,4.5); cx.quadraticCurveTo(8,5.5,16,0); cx.fill();
    for (const s of [1,-1]) { cx.save(); cx.scale(1,s); cx.beginPath(); cx.moveTo(-3,-4.5); cx.lineTo(-11,-10); cx.lineTo(-10,-3); cx.fill(); cx.restore(); }
    cx.fillStyle = "#ff6a3d"; cx.beginPath(); cx.moveTo(-9,-3); cx.lineTo(-22,0); cx.lineTo(-9,3); cx.fill();
  } else for (const s of [1,-1]) { cx.save(); cx.scale(1,s); cx.beginPath(); cx.moveTo(15,0); cx.lineTo(6,-2.5); cx.lineTo(-2,-13); cx.lineTo(-6,-13); cx.lineTo(-3,-2.5); cx.lineTo(-11,-2); cx.lineTo(-13,-6); cx.lineTo(-15,-6); cx.lineTo(-14,0); cx.fill(); cx.restore(); }
  cx.shadowBlur = 0;
}
function drawSky(t = 0){
  cx.clearRect(0,0,cv.width,cv.height);
  if (root.dataset.theme === "day") return;
  stars.forEach(s => { cx.fillStyle = `rgba(255,255,255,${.35 + .35*Math.sin(t/900 + s.p)})`; cx.beginPath(); cx.arc(s.x,s.y,s.r,0,7); cx.fill(); });
  const w = cv.width, h = cv.height, P = k => { const u = 1-k; return [u*u*w*.05 + 2*u*k*w*.5 + k*k*w*.98, u*u*h*.95 + 2*u*k*h*.1 + k*k*h*.2]; };
  const k = still ? .6 : (t/40000) % 1;
  cx.strokeStyle = "rgba(143,184,222,.2)"; cx.setLineDash([6,8]); cx.beginPath(); for (let i=0;i<=1;i+=.02) cx[i?"lineTo":"moveTo"](...P(i)); cx.stroke(); cx.setLineDash([]);
  cx.strokeStyle = "rgba(245,165,36,.5)"; cx.lineWidth = 2; cx.beginPath(); for (let i=Math.max(0,k-.1);i<=k;i+=.01) cx[i===Math.max(0,k-.1)?"moveTo":"lineTo"](...P(i)); cx.stroke(); cx.lineWidth = 1; // trail
  const [x,y] = P(k), [x2,y2] = P(Math.min(1,k+.005));
  cx.save(); cx.translate(x,y); cx.rotate(Math.atan2(y2-y,x2-x)); craft(); cx.restore();
}
addEventListener("resize", resize); resize();
if (!still) (function loop(t){ drawSky(t); requestAnimationFrame(loop); })(0);
