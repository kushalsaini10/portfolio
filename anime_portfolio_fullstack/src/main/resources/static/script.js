const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  nav.querySelectorAll("a").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

async function loadProjects() {
  const list = document.getElementById("projectList");
  const count = document.getElementById("projectCount");
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("API unavailable");
    const projects = await response.json();
    count.textContent = `${projects.length} PROJECTS`;
    if (!projects.length) {
      list.innerHTML = '<p class="mono">No projects yet. Add some project records to MySQL.</p>';
      return;
    }
    list.innerHTML = projects.map((p, i) => `
      <article class="project">
        <div class="project-art">${["🌸", "⌘", "☁", "✦"][i % 4]}</div>
        <div class="project-info"><b>${escapeHtml(p.title)}</b>
        <p>${escapeHtml(p.description)}</p>
        <a href="${safeUrl(p.projectUrl)}" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a></div>
      </article>`).join("");
  } catch (error) {
    count.textContent = "SAMPLE PROJECTS";
    list.innerHTML = `
      <article class="project"><div class="project-art">🌸</div><div class="project-info"><b>Petal — Creative Hub</b><p>A bright space for sharing creative projects.</p><a href="https://github.com/" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a></div></article>
      <article class="project"><div class="project-art">⌘</div><div class="project-info"><b>DevBoard</b><p>A clean dashboard for developer workflows.</p><a href="https://github.com/" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a></div></article>
      <article class="project"><div class="project-art">☁</div><div class="project-info"><b>Cloud Notes</b><p>A simple app for ideas and daily notes.</p><a href="https://github.com/" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a></div></article>`;
  }
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function safeUrl(value) {
  try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) ? url.href : "#"; }
  catch { return "#"; }
}

document.getElementById("contactForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  const submit = form.querySelector("button[type=submit]");
  const payload = Object.fromEntries(new FormData(form).entries());
  submit.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not send message");
    status.textContent = "Thanks! Your message has been saved.";
    form.reset();
  } catch (error) {
    status.textContent = "Could not send. Start the Java server and check your database settings.";
  } finally {
    submit.disabled = false;
  }
});

loadProjects();
