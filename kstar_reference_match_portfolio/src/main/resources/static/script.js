// Responsive navigation and active section links.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  nav.querySelectorAll("a").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

// Small live clock in the top border.
function updateClock() {
  document.getElementById("clock").textContent =
    new Intl.DateTimeFormat([], {hour:"2-digit", minute:"2-digit", hour12:false}).format(new Date());
}
updateClock();
setInterval(updateClock, 30000);
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal cards as they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Close decorative floating windows.
document.querySelectorAll(".close-window").forEach(button => {
  button.addEventListener("click", () => button.closest(".image-window").classList.add("hidden"));
});

// Drag floating windows on desktop and touch devices.
document.querySelectorAll(".draggable").forEach(win => {
  const bar = win.querySelector(".window-bar");
  let startX=0, startY=0, origX=0, origY=0, active=false;
  bar.addEventListener("pointerdown", event => {
    if (event.target.closest("button")) return;
    active=true; win.classList.add("dragging"); bar.setPointerCapture(event.pointerId);
    const rect=win.getBoundingClientRect();
    const parent=win.parentElement.getBoundingClientRect();
    startX=event.clientX; startY=event.clientY;
    origX=rect.left-parent.left; origY=rect.top-parent.top;
    win.style.left=origX+"px"; win.style.top=origY+"px"; win.style.right="auto";
  });
  bar.addEventListener("pointermove", event => {
    if(!active) return;
    const parent=win.parentElement.getBoundingClientRect();
    const x=Math.max(0,Math.min(parent.width-win.offsetWidth,origX+event.clientX-startX));
    const y=Math.max(0,Math.min(parent.height-win.offsetHeight,origY+event.clientY-startY));
    win.style.left=x+"px"; win.style.top=y+"px";
  });
  const stop=()=>{active=false;win.classList.remove("dragging")};
  bar.addEventListener("pointerup",stop); bar.addEventListener("pointercancel",stop);
});

// Fetch portfolio projects from the Java + MySQL backend; use local demo cards if offline.
async function loadProjects(){
  try{
    const response=await fetch("/api/projects");
    if(!response.ok) throw new Error("API unavailable");
    const projects=await response.json();
    if(!projects.length) return;
    document.getElementById("projectGrid").innerHTML=projects.map((p,i)=>`
      <article class="project-card">
        <div class="project-thumb ${["thumb-one","thumb-two","thumb-three"][i%3]}">${["✿","⌘","☁"][i%3]}</div>
        <h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p>
        <a href="${validLink(p.projectUrl)}" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a>
      </article>`).join("");
  }catch(error){ /* Static demo projects remain visible when backend is not running. */ }
}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function validLink(value){try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
loadProjects();

// Contact form stores submissions through the Java API and MySQL.
document.getElementById("contactForm").addEventListener("submit",async event=>{
  event.preventDefault();
  const form=event.currentTarget, status=document.getElementById("formStatus"), button=form.querySelector("button");
  button.disabled=true; status.textContent="Sending…";
  const data=Object.fromEntries(new FormData(form).entries());
  try{
    const response=await fetch("/api/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||"Request failed");
    status.textContent="Message sent — thank you!";form.reset();
  }catch(error){status.textContent="Could not send. Please check that the Java server and MySQL are running.";}
  finally{button.disabled=false;}
});
