/* ===== EDIT YOUR CONTENT HERE. Facts below come from your GitHub READMEs. ===== */
const FOIS = "https://raw.githubusercontent.com/kamalisribera-pixel/AI-Flight-Operations-Intelligence-System/main/docs/images/", FDP = "https://raw.githubusercontent.com/kamalisribera-pixel/Flight-Delay-Prediction/main/docs/images/";
const GH = "https://github.com/kamalisribera-pixel/";
const DATA = {
  roles: ["aerospace decision support.", "flight data pipelines.", "AI + backend + cloud systems."],
  craft: "plane", // "plane" or "rocket"
  projects: [
    { id:"space-vision", code:"SVA", status:"Flagship · Planned", title:"Space Vision AI", img:"", repo:"", live:"",
      desc:"Computer vision application for astronomical images, with an API backend deployed on Azure.",
      tags:["Python","PyTorch","FastAPI","Docker","Azure"], features:["Image classification of astronomical objects","API backend","Cloud deployment on Azure"] },
    { id:"ai-fois", code:"AI_FOIS", status:"Completed", title:"AI_FOIS: Flight Operations Intelligence System", img:"assets/ai-fois-home.jpg", repo:GH+"AI-Flight-Operations-Intelligence-System", live:"",
      desc:"Agentic AI platform for aerospace engineering. It ingests technical documents, retrieves grounded evidence with semantic search, and runs engineering tools that end in structured reports.",
      tags:["Python","RAG","ChromaDB","SentenceTransformers","Ollama","PyMuPDF","Streamlit","SQLite"],
      features:["Document ingestion and semantic retrieval","Ten engineering tools: failure analysis, risk assessment, maintenance advice","Grounded answers and structured engineering reports"] },
    { id:"skylog", code:"SKYLOG", status:"Completed", title:"SkyLog: Flight Logging Backend", img:"", repo:GH+"SkyLog", live:"",
      desc:"Flight logging application with a backend service, a web frontend and a local database.",
      tags:[], features:["Backend application","Frontend interface","Persistent flight records"] },
    { id:"fdp", code:"FDP", status:"Completed", title:"Flight Delay Prediction", img:"assets/fdp-home.jpg", repo:GH+"Flight-Delay-Prediction", live:"",
      desc:"Machine learning application that predicts whether a U.S. domestic flight will arrive 15 or more minutes late, trained on Bureau of Transportation Statistics data.",
      tags:["Python","Scikit-learn","Pandas","NumPy","Streamlit","SQLite"],
      features:["Data validation, cleaning and feature engineering","Four models compared, with hyperparameter optimization","Streamlit dashboard with prediction history"] },
    { id:"gpt-prototype", code:"GPT", status:"Prototype", title:"Transformer Language Model Prototype", img:"", repo:"", live:"",
      desc:"Built a GPT-style language model prototype exploring transformer architecture, tokenization, and text generation. Training at scale was limited by available compute resources.",
      tags:[], features:["Transformer architecture","Tokenization","Text generation"] },
    { id:"note-digitalizer", code:"AND", status:"In progress", title:"AI Note Digitalizer", hidden:true,
      desc:"Turns notes into digital text. Currently under construction.", tags:[], features:[] }],
  principles: [["Built in layers","Service, repository and agent layers keep AI code modular and testable."],["Grounded answers","LLM output comes from retrieved documents, not guesses."],["Reproducible","Modular pipelines, configuration, centralized logging and integration tests."]],
  skills: {
    "Languages":["Python","SQL"],
    "AI & ML":["Scikit-learn","PyTorch","Neural Networks","Transformers","NumPy","Pandas"],
    "Generative AI & RAG":["LangChain","Hugging Face","RAG architectures","ChromaDB","Ollama","Prompt engineering"],
    "Computer Vision & OCR":["OpenCV","Document parsing","OCR","Unstructured data processing"],
    "Software Engineering":["Git","Docker","Linux","SQLite","Centralized logging","Unit & integration testing","Modular architecture"]},
  cases: [
   { id:"space-vision", title:"Space Vision AI", plan:true,
     meta:{Status:"Flagship, planned",Focus:"AI + Backend + Cloud",Stack:"Python, PyTorch, FastAPI, Docker, Azure"},
     summary:"My flagship project: a cloud-deployed computer vision service for astronomical images. This is the design I'm building toward, and I'll replace it with real results as I go.",
     problem:"Classifying astronomical images by hand is slow and needs expert knowledge.",
     goal:"A user uploads an astronomical image and gets the recognized object type back through a documented API running on Azure.",
     scope:["Dataset: collect and document an astronomical image dataset","Exploration: inspect class balance and image quality","Model comparison: a baseline against improved PyTorch models","Metrics: accuracy, per-class results and a confusion matrix on held-out images","API: FastAPI endpoints for upload and prediction","Demo: a web frontend and a short walkthrough video","Deployment: a Docker container on Azure"],
     arch:["User","Frontend","FastAPI backend","ML model (PyTorch)","Azure cloud","Database"],
     archNote:"The frontend sends an image to the API, the backend runs inference, and results are stored. Everything ships as one Docker container.",
     tech:[["FastAPI","Quick to build, validates requests and generates API docs."],["PyTorch","Flexible framework for training and serving vision models."],["Docker","The same container runs locally and in the cloud."],["Azure","Real cloud deployment experience: hosting, storage and a public endpoint."]],
     challenges:[["Accuracy may drop on unseen images.","Improve preprocessing and augmentation, and always evaluate on held-out data."]],
     future:["CI/CD with GitHub Actions","Monitoring and logging in the cloud"] },
   { id:"ai-fois", title:"AI_FOIS: Flight Operations Intelligence System", repo:GH+"AI-Flight-Operations-Intelligence-System",
     shots:["assets/ai-fois-home.jpg"].concat(["Ask_AI_FOIS","failure_analysis","maintenance_advisor","engineering_reports","history"].map(n => FOIS+n+".png")),
     meta:{Status:"Completed",Role:"Design and development",Stack:"Python, SentenceTransformers, ChromaDB, Ollama (llama3 by default), PyMuPDF, Streamlit, SQLite"},
     summary:"An agentic AI platform for aerospace engineering. It turns static technical documents into a retrieval pipeline and a set of engineering tools that produce grounded, structured reports.",
     problem:"Aircraft maintenance manuals run to thousands of pages. Engineers lose time finding the right procedure, understanding how systems interact and interpreting documentation before maintenance decisions.",
     goal:"Retrieve the relevant knowledge automatically, reason over it with specialized engineering tools, and produce structured reports in which every answer is grounded in the source documents.",
     scope:["Ingest PDFs and extract metadata","Chunk, embed and index them for semantic search","Retrieve top-K context for each question","Route questions to engineering tools through an agent","Generate structured reports and keep a history","Evaluate retrieval quality with scripts"],
     arch:["Technical documents","Ingestion","Chunking + embeddings","ChromaDB","Semantic retrieval","Context construction","Local LLM (Ollama)","Aerospace agent","Engineering tools","Engineering report"],
     archNote:"PDFs are parsed with PyMuPDF, chunked with metadata and embedded with SentenceTransformers. ChromaDB serves top-K retrieval. The agent analyzes intent, retrieves context, reasons with the local LLM and selects a tool. Reports combine LLM reasoning with deterministic analysis.",
     components:[["Failure classification","Identifies the aircraft system involved."],["Failure and root-cause analysis","Analyzes conditions and likely causes using retrieved documentation."],["Risk assessment","Evaluates operational severity and safety impact."],["Maintenance and troubleshooting advisors","Recommend maintenance actions and diagnostic steps."],["Flight impact and system dependency analyzers","Show how a failure affects performance and connected systems."],["Procedure advisor and report generator","Recommend procedures and assemble the structured report."]],
     tech:[["Ollama","Runs the LLM locally. The model is set by an environment variable (llama3 by default)."],["SentenceTransformers","Dense embeddings, so search matches meaning rather than keywords."],["ChromaDB","Vector store for similarity search and metadata."],["PyMuPDF","Reliable PDF text extraction."],["Streamlit","Eight-page interface: upload, ask, failure analysis, maintenance, reports, history."]],
     impl:["Chunks keep metadata, so a retrieved passage can be traced back to its source.","Embeddings are generated in batches.","The knowledge base is built from aviation references such as the FAA Pilot's Handbook of Aeronautical Knowledge and Aircraft Systems by Moir and Seabridge.","Query and report history is persisted in a database."],
     testing:["A tests/ suite and integration testing across the layers.","Centralized logging to a logs/ directory.","Scripts to test and evaluate retrieval."],
     challenges:[["ChromaDB limits how many records can be inserted at once.","Indexed vectors in batches."],["LLMs can hallucinate technical details.","Grounded every response in retrieved documentation."],["Free-form LLM output is hard to rely on in an engineering report.","Combined deterministic engineering analysis with LLM reasoning."]],
     results:["Processed thousands of pages of aerospace documentation into semantic chunks.","Ten engineering tools behind an eight-page Streamlit app."],
     future:["Hybrid semantic and keyword retrieval","Multi-agent collaboration","FastAPI REST API","Docker containerization and cloud deployment","A fine-tuned aerospace language model"] },
   { id:"skylog", title:"SkyLog: Flight Logging Backend", repo:GH+"SkyLog",
     meta:{Status:"Completed",Role:"Design and development"},
     summary:"A flight logging application with a backend service, a web frontend and a local database.",
     arch:["Frontend","Backend (app/)","Database"], archNote:"The frontend talks to the backend, which persists data in a local database file." },
   { id:"fdp", title:"Flight Delay Prediction", repo:GH+"Flight-Delay-Prediction",
     shots:["assets/fdp-home.jpg"].concat(["prediction","history","performance"].map(n => FDP+n+".png")),
     meta:{Status:"Completed",Role:"Design and development",Stack:"Python, Scikit-learn, Pandas, NumPy, Streamlit, SQLite"},
     summary:"A machine learning application that predicts whether a scheduled U.S. domestic flight will arrive 15 minutes or more late.",
     problem:"Flight delays are costly, and the patterns behind them are buried in large historical records.",
     goal:"Turn raw on-time performance data into a reproducible pipeline and an app that returns a prediction for a flight.",
     scope:["Validate and profile the dataset","Clean cancelled, diverted, duplicate and missing records","Engineer route, schedule, time, airport and distance features","Train and compare several classifiers","Tune hyperparameters with checkpoints","Serve predictions and history through Streamlit"],
     arch:["Raw BTS data","Validation + profiling","Cleaning","Feature engineering","Preprocessing","Train/test split","Model training","Hyperparameter optimization","Evaluation","Streamlit app + SQLite history"],
     archNote:"Each stage is its own script and module, so a step can be rerun alone or the whole pipeline can run from main.py.",
     components:[["Dataset","Bureau of Transportation Statistics On-Time Performance data. The target is ARR_DEL15: 1 means the flight arrived 15 or more minutes late."],["Models","Logistic Regression, Decision Tree, Random Forest and Gradient Boosting."],["Metrics","Accuracy, precision, recall, F1, ROC AUC, classification reports and confusion matrices."],["Prediction history","Stored in SQLite."]],
     tech:[["Scikit-learn","Training, tuning and evaluation, plus sparse scaling and one-hot encoding for categorical fields."],["Pandas / NumPy","Cleaning and feature work."],["Streamlit + SQLite","Prediction form, performance dashboard and saved history."]],
     impl:["Checkpoint-based optimization saves progress, so long tuning runs can resume.","Trained models are saved to models/, and metrics and confusion matrices to results/."],
     challenges:[["Raw flight records include cancelled, diverted, duplicate and incomplete rows.","Added explicit validation and cleaning stages before feature engineering."]],
     results:["Four models evaluated with accuracy, precision, recall, F1 and ROC AUC, with confusion matrices saved for each."],
     future:["Automated tests","FastAPI REST API and Docker deployment","Weather and live flight data","SHAP explainability","XGBoost, LightGBM and CatBoost"] },
   { id:"gpt-prototype", title:"Transformer Language Model Prototype",
     meta:{Status:"Prototype"},
     summary:"A GPT-style language model prototype exploring transformer architecture, tokenization and text generation.",
     goal:"Learn how GPT-style models work by building one, instead of only calling one.",
     scope:["Transformer architecture","Tokenization","Text generation"], arch:["Text","Tokenizer","Transformer","Generated text"],
     challenges:[["Training at scale needs more compute than I have available.","Kept the project as a prototype focused on understanding the architecture."]] }],
  education: [
    {degree:"Bachelor of Computer Applications (BCA)", school:"Manipal University Jaipur", when:"2026–2029 (Expected)", focus:["Software Development","Artificial Intelligence","Computer Science Fundamentals"]},
    {degree:"Class XII (Senior Secondary)", school:"Sri Aadya Junior College", when:"2026 · 97.9%"},
    {degree:"Class X (Secondary)", school:"Vikas The Concept School", when:"2024 · 90.6%"}],
  timeline: [
    ["2020","Started programming","Explored computer science fundamentals and wrote first Python projects."],
    ["2021","Built foundations in algorithms","Problem solving and DSA concepts, including sorting algorithms."],
    ["2024","Moved into Python development and AI experimentation","Went deeper into Python and wrote a complete Python book and short notes (see NoteLog)."],
    ["2025","Started building AI applications","Flight delay prediction and a flight logging backend."],
    ["2026","End-to-end AI systems","Built AI_FOIS, a RAG and agentic system for aerospace. Planning Space Vision AI, combining ML, a backend API and Azure deployment."]],
  blog: [
    {title:"Understanding RAG systems", date:"", summary:"How retrieval and generation fit together, explained through AI_FOIS.", link:""},
    {title:"Layering an AI app: service, repository, agent", date:"", summary:"Why structure matters once a prototype grows.", link:""},
    {title:"What building a flight delay model taught me", date:"", summary:"Validation, cleaning, features and evaluation.", link:""},
    {title:"From Python to HTML and back again", date:"", summary:"My coding journey since 2020.", link:""}],
  notes: [
    {title:"Python: The Complete Book", type:"Book", file:"assets/notes/python-book.pdf", desc:"The full Python book I wrote, from basics to advanced topics."},
    {title:"Python Short Notes", type:"Notes", file:"assets/notes/python-short-notes.pdf", desc:"Quick-reference notes for revision."}],
  certs: [],
  facts: [
    ["About","Arin Jade is an AI and software engineering student and a US citizen, willing to relocate. She is open to software engineering internships and AI engineering opportunities."],
    ["Contact","Email arin.jade.b@gmail.com. GitHub github.com/kamalisribera-pixel. LinkedIn linkedin.com/in/kamalisri-bera-642264416."],
    ["NoteLog","She wrote a complete Python book and short notes. Both are PDFs in the NoteLog section."],
    ["Currently building","Space Vision AI is her flagship project, combining AI, a backend API and Azure. The AI Note Digitalizer is also in progress."],
    ["Name","Her name is Arin Jade. Her legal name is Kamalisri Bera."],
    ["Interests","Aviation, astronomy and space. Everything she builds relates to them."]],
  resume: {
    Summary:"<p>AI and software engineering student building modular AI applications with RAG, document intelligence and layered software architecture. Proficient in Python, LangChain, Ollama, ChromaDB, SQLite, centralized logging and integration testing.</p>",
    Experience:"<h3>Independent AI & Software Engineering Projects</h3><p class='muted'>March 2026 – Present</p><ul><li>Design and develop modular AI systems involving ML, RAG, document intelligence and engineering decision support.</li><li>Apply service, repository and agent patterns with modular, testable code.</li><li>Implement integration testing, centralized logging and exception handling.</li></ul>",
    Projects:"<h3>AI_FOIS: Flight Operations Intelligence System</h3><p class='muted'>Python, Streamlit, Ollama, ChromaDB, SQLite</p><ul><li>RAG-based aerospace decision support with PDF parsing, semantic chunking, embeddings and vector retrieval.</li><li>Workflows for failure analysis, maintenance recommendations, troubleshooting and report generation.</li><li>SQLite query/report history; automated PDF, JSON and Markdown reports.</li></ul><h3>FDP: Flight Delay Prediction System</h3><p class='muted'>Python, Scikit-learn, Pandas, NumPy</p><ul><li>End-to-end pipeline: preprocessing, feature engineering, training, evaluation and inference.</li><li>Reusable modules, configuration management and reproducible pipelines.</li></ul>",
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
const NAV = [["home","🏠 Home"],["about","👤 About"],["projects","🚀 Projects"],["skills","💻 Skills"],["cases","📖 Case Studies"],["education","🎓 Education"],["timeline","📅 Timeline"],["blog","✍️ Blog"],["certs","🏆 Certifications"],["resume","📄 Resume"],["contact","📬 Contact"],["notelog","📒 NoteLog"]];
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
const done = DATA.projects.filter(p => ["Completed","Prototype"].includes(p.status)).length, wip = DATA.projects.length - done;
const stat = (n,l,id="") => `<div><b ${id && `id="${id}"`}>${n}</b><small>${l}</small></div>`;
html($("#stats"), stat(done,"Projects built") + stat(wip,"In progress or planned") + stat("2020","Coding since") + stat("…","Public GitHub repos","repoCount"));
fetch("https://api.github.com/users/kamalisribera-pixel").then(r => r.json()).then(u => { if (typeof u.public_repos === "number") $("#repoCount").textContent = u.public_repos; }).catch(() => $("#repoCount").textContent = "–");

// About
html($("#principles"), DATA.principles.map(([t,d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join(""));
const hasCase = id => DATA.cases.some(c => c.id === id);
html($("#now"), DATA.projects.filter(p => !["Completed","Prototype"].includes(p.status)).map(p => `<${hasCase(p.id) ? `a href="#case-${p.id}"` : "div"} class="card"><span class="badge plan">${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p></${hasCase(p.id) ? "a" : "div"}>`).join(""));

// Projects (evidence: screenshot, GitHub, case study, optional live demo)
const thumb = p => p.img ? `<img class="thumb" src="${p.img}" alt="${p.title} screenshot" loading="lazy" onerror="this.outerHTML='<div class=thumb>${p.code}</div>'">` : `<div class="thumb">${p.code}</div>`;
html($("#projectGrid"), DATA.projects.filter(p => !p.hidden).map(p => `<div class="card proj">${thumb(p)}<div><span class="badge ${p.status==="Completed"?"":"plan"}">${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p>${tags(p.tags)}${p.features.length ? `<ul class="feat">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
  ${hasCase(p.id) ? `<a class="btn" href="#case-${p.id}">Case study</a>` : ""}${p.live ? `<a class="btn ghost" href="${p.live}">Live demo</a>` : ""}${p.repo ? `<a class="btn ghost" href="${p.repo}">GitHub</a>` : ""}</div></div>`).join(""));

// Skills
html($("#skillList"), Object.entries(DATA.skills).map(([g,v]) => `<div class="card"><h3>${g}</h3>${tags(v)}</div>`).join(""));

// Case studies: sections with no content are skipped
const has = a => a && a.length;
function caseHTML(c){
  let n = 0; const sec = (t, body) => body ? `<div class="cs-sec"><h4>${++n}. ${t}</h4>${body}</div>` : "";
  return `<details id="case-${c.id}"><summary>${c.title}${c.plan ? " (planned)" : ""}</summary>
  <div class="meta">${Object.entries(c.meta).map(([k,v]) => `<span><b>${k}:</b> ${v}</span>`).join("")}${c.repo ? `<span><a href="${c.repo}">GitHub repository</a></span>` : ""}</div>
  <p>${c.summary}</p>
  ${c.video ? `<iframe src="${c.video}" title="${c.title} demo" allowfullscreen></iframe>` : ""}
  ${has(c.shots) ? `<div class="shots">${c.shots.map(u => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${c.title} screenshot" loading="lazy" onerror="this.parentNode.remove()"></a>`).join("")}</div>` : ""}
  ${sec("Problem", c.problem && `<p>${c.problem}</p>`)}${sec("Goal", c.goal && `<p>${c.goal}</p>`)}
  ${sec(c.plan ? "Planned scope" : "Scope", has(c.scope) && list(c.scope))}
  ${sec("Architecture", has(c.arch) && `<div class="flow">${c.arch.map(a => `<span>${a}</span>`).join("<i>↓</i>")}</div>${c.archNote ? `<p>${c.archNote}</p>` : ""}`)}
  ${sec("Key components", has(c.components) && `<ul>${c.components.map(([a,b]) => `<li><b>${a}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Technology choices", has(c.tech) && `<ul>${c.tech.map(([a,b]) => `<li><b>${a}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Implementation highlights", has(c.impl) && list(c.impl))}${sec("Testing and reliability", has(c.testing) && list(c.testing))}
  ${sec(c.plan ? "Expected challenges" : "Challenges", has(c.challenges) && `<ul>${c.challenges.map(([a,b]) => `<li><b>Challenge:</b> ${a}<br><b>${c.plan ? "Plan" : "Solution"}:</b> ${b}</li>`).join("")}</ul>`)}
  ${sec("Results", has(c.results) && list(c.results))}${sec("Future improvements", has(c.future) && list(c.future))}</details>`;
}
html($("#caseList"), DATA.cases.map(caseHTML).join(""));
const openCase = h => { const d = h.startsWith("#case-") && $(h); if (d) d.open = true; };
document.addEventListener("click", e => { const a = e.target.closest('a[href^="#case-"]'); if (a) openCase(a.hash); });
openCase(location.hash);

// Education, timeline, blog, certs
html($("#eduList"), DATA.education.map(e => `<div class="card"><h3>${e.degree}</h3><p>${e.school}<br><span class="muted">${e.when}</span></p>${e.focus ? `<p class="muted">Program focus</p>${tags(e.focus)}` : ""}</div>`).join(""));
html($("#timelineList"), DATA.timeline.map(([y,t,d]) => `<li><b>${y}: ${t}</b><br>${d}</li>`).join(""));
html($("#blogGrid"), DATA.blog.map(b => { const inner = `<small class="muted">${b.link ? (b.date || "Read post") : "Coming soon"}</small><h3>${b.title}</h3><p>${b.summary}</p>`;
  return b.link ? `<a class="card" href="${b.link}">${inner}</a>` : `<div class="card">${inner}</div>`; }).join(""));
html($("#certGrid"), DATA.certs.length ? DATA.certs.map(c => `<div class="card"><h3>${c.name}</h3><p>${c.issuer}, ${c.year}</p><a href="${c.link}">View credential</a></div>`).join("") : `<p class="muted">No certifications yet. Add them to DATA.certs as you earn them.</p>`);

// Resume
const tabs = Object.keys(DATA.resume);
function drawResume(t = tabs[0]){ html($("#resumeTabs"), tabs.map(k => `<button class="chip ${k===t?"on":""}" data-t="${k}">${k}</button>`).join("")); html($("#resumeBody"), `<h3>${t}</h3>${DATA.resume[t]}`); }
$("#resumeTabs").onclick = e => e.target.dataset.t && drawResume(e.target.dataset.t);
drawResume();
addEventListener("beforeprint", () => html($("#resumeBody"), `<h2>Arin Jade</h2><p>arin.jade.b@gmail.com · github.com/kamalisribera-pixel · linkedin.com/in/kamalisri-bera-642264416</p>` + tabs.map(k => `<h3>${k}</h3>${DATA.resume[k]}`).join("")));
addEventListener("afterprint", () => drawResume());

// Contact
$("#contactForm").onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:arin.jade.b@gmail.com?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\n" + d.email)}`; $("#formMsg").textContent = "Opening your email app…"; };

// NoteLog: PDF library with in-page viewer
html($("#docGrid"), DATA.notes.map((n,i) => `<div class="card" data-note="${i}"><span class="badge plan">${n.type}</span><h3>${n.title}</h3><p>${n.desc}</p><button class="btn" data-i="${i}">Read here</button><a class="btn ghost" href="${n.file}" download>Download</a></div>`).join(""));
// If a PDF is not in assets/notes/ yet, say so instead of showing a broken viewer
if (location.protocol !== "file:") DATA.notes.forEach((n,i) => fetch(n.file, {method:"HEAD"}).then(r => { if (!r.ok) throw 0; }).catch(() => {
  const c = $(`[data-note="${i}"]`); if (!c) return; c.querySelectorAll(".btn").forEach(b => b.remove()); c.insertAdjacentHTML("beforeend", '<p class="muted">PDF coming soon.</p>'); }));
const dlg = $("#pdfDlg");
$("#docGrid").onclick = e => { const i = e.target.dataset.i; if (i === undefined) return; const n = DATA.notes[i];
  $("#pdfTitle").textContent = n.title; $("#pdfFrame").src = n.file; $("#pdfOpen").href = n.file; $("#pdfDl").href = n.file; dlg.showModal(); };
const closePdf = () => { dlg.close(); $("#pdfFrame").src = "about:blank"; };
$("#pdfClose").onclick = closePdf; dlg.addEventListener("cancel", () => $("#pdfFrame").src = "about:blank");

// Mission Control: RAG assistant. Retrieves passages from this site, then asks Claude when available.
const strip = h => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const KB = [];
DATA.projects.forEach(p => KB.push({src:"Project: " + p.title, text:`${p.title}. ${p.desc} Status: ${p.status}. Tech: ${p.tags.join(", ")}. ${p.features.join(". ")}`}));
DATA.cases.forEach(c => { const add = (k, t) => t && KB.push({src:`Case study: ${c.title} (${k})`, text:t});
  add("overview", `${c.title}. ${c.summary} ${Object.entries(c.meta).map(([k,v]) => k + ": " + v).join(". ")}`);
  add("problem and goal", [c.problem, c.goal].filter(Boolean).join(" ")); add("scope", has(c.scope) && c.scope.join(". "));
  add("architecture", has(c.arch) && c.arch.join(" to ") + ". " + (c.archNote || "")); add("components", has(c.components) && c.components.map(x => x.join(": ")).join(". "));
  add("technology", has(c.tech) && c.tech.map(x => x.join(": ")).join(". ")); add("implementation", has(c.impl) && c.impl.join(" "));
  add("testing", has(c.testing) && c.testing.join(" ")); add("challenges", has(c.challenges) && c.challenges.map(x => x.join(" ")).join(" "));
  add("results", has(c.results) && c.results.join(" ")); add("future", has(c.future) && c.future.join(". ")); });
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
$("#chatToggle").onclick = () => { $("#chat").hidden = !$("#chat").hidden; if (!log.children.length) say("Mission Control online. Ask about Arin's projects, case studies, skills or resume."); if (!$("#chat").hidden) $("#chatInput").focus(); };
$("#chatClose").onclick = () => $("#chat").hidden = true;
$("#chatForm").onsubmit = async e => {
  e.preventDefault(); const i = $("#chatInput"), q = i.value.trim(); if (!q) return; say(q, true); i.value = "";
  const pending = say("Relaying to Mission Control…"); pending.classList.add("pending");
  const hits = topK(q, 6), srcs = [...new Set(hits.map(h => h.src))].slice(0, 3).join("; ");
  const done = (t, src) => { pending.classList.remove("pending"); pending.textContent = t; if (src) { const s = document.createElement("small"); s.className = "muted"; s.textContent = "Source: " + src; pending.append(document.createElement("br"), s); } };
  try {
    if (sampleFn === undefined) sampleFn = window.claude ? await window.claude.use("sample") : null;
    if (!sampleFn) return hits.length ? done(hits[0].text.length > 420 ? hits[0].text.slice(0, 420) + "…" : hits[0].text, hits[0].src) : done("That isn't in the mission log yet. Try asking about AI_FOIS, SkyLog, Flight Delay Prediction or Space Vision AI.");
    const context = (hits.length ? hits : KB.filter(k => k.src === "About")).map(k => `[${k.src}] ${k.text}`).join("\n");
    const res = await sampleFn(`You are "Mission Control", a concise assistant on Arin Jade's portfolio website. Answer the visitor's question using ONLY the facts below. Reply in 2-4 plain sentences, warm and professional, with at most a light aerospace flavor in tone. Never invent projects, numbers, tools or results. Pay attention to status: Space Vision AI is planned, not built, and cloud deployment on Azure is planned, not done. If the answer is not in the facts, say it isn't in the mission log yet and suggest the Contact section.\n\nFACTS:\n${context}\n\nVisitor question: ${q}`, {cache: false});
    done(res && res.text ? res.text.trim() : "Didn't receive a clear signal. Try asking again.", res && res.text ? srcs : "");
  } catch (err) { done(err && err.code === "rate_limited" ? "Mission Control is busy. Try again in a moment." : "Mission Control lost signal for a moment. Try again shortly."); }
};

// ===== Solar system hero: planets are links; clicking one warps to that section =====
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const OBJECTS = [
  {target:"certs",label:"Certifications",type:"satellite",amp:14,period:16,size:20},
  {target:"about",label:"About",type:"planet",amp:22,period:20,size:30,hue:"blue"},
  {target:"skills",label:"Skills",type:"planet",amp:31,period:24,size:26,hue:"green"},
  {target:"projects",label:"Projects",type:"planet",amp:40,period:28,size:38,hue:"blue"},
  {target:"contact",label:"Contact",type:"planet",amp:49,period:32,size:28,hue:"green"},
  {target:"cases",label:"Case Studies",type:"station",amp:58,period:36,size:26},
  {target:"resume",label:"Resume",type:"station",amp:67,period:40,size:24},
  {target:"education",label:"Education",type:"planet",amp:76,period:44,size:34,hue:"red"},
  {target:"timeline",label:"Timeline",type:"comet",amp:84,period:26,size:16},
  {target:"blog",label:"Blog",type:"comet",amp:90,period:34,size:14},
  {target:"notelog",label:"NoteLog",type:"asteroid",amp:95,period:30,size:14}];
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
const resumeMd = () => ["# Arin Jade", "AI & Software Engineering student · US citizen", "arin.jade.b@gmail.com · https://github.com/kamalisribera-pixel/ · https://www.linkedin.com/in/kamalisri-bera-642264416/", ""]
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
