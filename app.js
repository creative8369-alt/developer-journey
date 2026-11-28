const TASKS = [
  {
    "day": 1,
    "phase": "Phase 1 – Foundation",
    "topic": "VS Code, files and folders",
    "assignment": "Create your coding workspace"
  },
  {
    "day": 2,
    "phase": "Phase 1 – Foundation",
    "topic": "HTML structure, headings and paragraphs",
    "assignment": "Create a personal introduction page"
  },
  {
    "day": 3,
    "phase": "Phase 1 – Foundation",
    "topic": "HTML links, images and lists",
    "assignment": "Create a profile webpage"
  },
  {
    "day": 4,
    "phase": "Phase 1 – Foundation",
    "topic": "HTML forms, inputs and buttons",
    "assignment": "Create an employee registration form"
  },
  {
    "day": 5,
    "phase": "Phase 1 – Foundation",
    "topic": "CSS selectors, colors and fonts",
    "assignment": "Style your profile page"
  },
  {
    "day": 6,
    "phase": "Phase 1 – Foundation",
    "topic": "CSS margin, padding and borders",
    "assignment": "Create an employee information card"
  },
  {
    "day": 7,
    "phase": "Phase 1 – Foundation",
    "topic": "CSS Flexbox and responsive design",
    "assignment": "Create a mobile-friendly profile page"
  },
  {
    "day": 8,
    "phase": "Phase 1 – Foundation",
    "topic": "CSS Grid and layouts",
    "assignment": "Create a dashboard layout"
  },
  {
    "day": 9,
    "phase": "Phase 1 – Foundation",
    "topic": "Google Sheets VLOOKUP and XLOOKUP",
    "assignment": "Create an employee lookup system"
  },
  {
    "day": 10,
    "phase": "Phase 1 – Foundation",
    "topic": "INDEX and MATCH",
    "assignment": "Create an employee data search"
  },
  {
    "day": 11,
    "phase": "Phase 1 – Foundation",
    "topic": "FILTER and QUERY",
    "assignment": "Create a department-wise report"
  },
  {
    "day": 12,
    "phase": "Phase 1 – Foundation",
    "topic": "ARRAYFORMULA and IFERROR",
    "assignment": "Create an automatic status column"
  },
  {
    "day": 13,
    "phase": "Phase 1 – Foundation",
    "topic": "SUMIFS and COUNTIFS",
    "assignment": "Create a recruitment MIS"
  },
  {
    "day": 14,
    "phase": "Phase 1 – Foundation",
    "topic": "Revision and mini project",
    "assignment": "Complete a Recruitment Tracker"
  },
  {
    "day": 15,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript variables: let and const",
    "assignment": "Create employee name and salary variables"
  },
  {
    "day": 16,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript data types",
    "assignment": "Store employee details"
  },
  {
    "day": 17,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript operators",
    "assignment": "Create a salary calculator"
  },
  {
    "day": 18,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "If and else conditions",
    "assignment": "Create Open/Closed status logic"
  },
  {
    "day": 19,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "Switch statements",
    "assignment": "Create department selection"
  },
  {
    "day": 20,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "For and while loops",
    "assignment": "Print an employee list"
  },
  {
    "day": 21,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript functions",
    "assignment": "Create a salary calculator function"
  },
  {
    "day": 22,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "Function parameters and return",
    "assignment": "Create a TAT calculator"
  },
  {
    "day": 23,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript arrays",
    "assignment": "Store 10 employee names"
  },
  {
    "day": 24,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "Array methods: map and filter",
    "assignment": "Filter selected candidates"
  },
  {
    "day": 25,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JavaScript objects",
    "assignment": "Create an employee profile object"
  },
  {
    "day": 26,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "String and date methods",
    "assignment": "Calculate joining date and experience"
  },
  {
    "day": 27,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "JSON",
    "assignment": "Convert employee data into JSON"
  },
  {
    "day": 28,
    "phase": "Phase 2 – JavaScript Fundamentals",
    "topic": "Revision and mini project",
    "assignment": "Create a recruitment status calculator"
  },
  {
    "day": 29,
    "phase": "Phase 3 – Automation Development",
    "topic": "DOM manipulation",
    "assignment": "Change webpage text using JavaScript"
  },
  {
    "day": 30,
    "phase": "Phase 3 – Automation Development",
    "topic": "JavaScript events and click functions",
    "assignment": "Create a working submit button"
  },
  {
    "day": 31,
    "phase": "Phase 3 – Automation Development",
    "topic": "HTML forms with JavaScript",
    "assignment": "Create an employee entry form"
  },
  {
    "day": 32,
    "phase": "Phase 3 – Automation Development",
    "topic": "Form validation",
    "assignment": "Check mandatory fields"
  },
  {
    "day": 33,
    "phase": "Phase 3 – Automation Development",
    "topic": "Local storage",
    "assignment": "Save employee data locally"
  },
  {
    "day": 34,
    "phase": "Phase 3 – Automation Development",
    "topic": "Callbacks and promises",
    "assignment": "Understand asynchronous code"
  },
  {
    "day": 35,
    "phase": "Phase 3 – Automation Development",
    "topic": "Fetch API",
    "assignment": "Fetch sample employee data"
  },
  {
    "day": 36,
    "phase": "Phase 3 – Automation Development",
    "topic": "Google Apps Script introduction",
    "assignment": "Write your first script and use Logger"
  },
  {
    "day": 37,
    "phase": "Phase 3 – Automation Development",
    "topic": "SpreadsheetApp",
    "assignment": "Read Google Sheet data"
  },
  {
    "day": 38,
    "phase": "Phase 3 – Automation Development",
    "topic": "getRange and getValues",
    "assignment": "Read employee records"
  },
  {
    "day": 39,
    "phase": "Phase 3 – Automation Development",
    "topic": "setValues and appendRow",
    "assignment": "Add employee records"
  },
  {
    "day": 40,
    "phase": "Phase 3 – Automation Development",
    "topic": "onEdit and triggers",
    "assignment": "Create an automatic status update"
  },
  {
    "day": 41,
    "phase": "Phase 3 – Automation Development",
    "topic": "GmailApp and email automation",
    "assignment": "Send a status notification"
  },
  {
    "day": 42,
    "phase": "Phase 3 – Automation Development",
    "topic": "Apps Script web app deployment",
    "assignment": "Deploy a basic Apps Script app"
  },
  {
    "day": 43,
    "phase": "Phase 4 – React Development",
    "topic": "React introduction and setup",
    "assignment": "Create your first React app"
  },
  {
    "day": 44,
    "phase": "Phase 4 – React Development",
    "topic": "JSX",
    "assignment": "Build a welcome page"
  },
  {
    "day": 45,
    "phase": "Phase 4 – React Development",
    "topic": "React components",
    "assignment": "Create header, sidebar and footer"
  },
  {
    "day": 46,
    "phase": "Phase 4 – React Development",
    "topic": "React props",
    "assignment": "Create an employee information card"
  },
  {
    "day": 47,
    "phase": "Phase 4 – React Development",
    "topic": "useState hook",
    "assignment": "Create a counter and status update"
  },
  {
    "day": 48,
    "phase": "Phase 4 – React Development",
    "topic": "React events",
    "assignment": "Create an Add Employee button"
  },
  {
    "day": 49,
    "phase": "Phase 4 – React Development",
    "topic": "Conditional rendering",
    "assignment": "Display Open/Closed task status"
  },
  {
    "day": 50,
    "phase": "Phase 4 – React Development",
    "topic": "Lists and keys",
    "assignment": "Display an employee table"
  },
  {
    "day": 51,
    "phase": "Phase 4 – React Development",
    "topic": "React forms",
    "assignment": "Create a recruitment form"
  },
  {
    "day": 52,
    "phase": "Phase 4 – React Development",
    "topic": "useEffect hook",
    "assignment": "Load data when the page opens"
  },
  {
    "day": 53,
    "phase": "Phase 4 – React Development",
    "topic": "React Router basics",
    "assignment": "Create multiple app pages"
  },
  {
    "day": 54,
    "phase": "Phase 4 – React Development",
    "topic": "React API integration",
    "assignment": "Fetch sample employee data"
  },
  {
    "day": 55,
    "phase": "Phase 4 – React Development",
    "topic": "React CSS and responsive UI",
    "assignment": "Build an admin dashboard"
  },
  {
    "day": 56,
    "phase": "Phase 4 – React Development",
    "topic": "Revision and mini project",
    "assignment": "Create a React Recruitment Dashboard"
  },
  {
    "day": 57,
    "phase": "Phase 5 – Backend Development",
    "topic": "Node.js introduction",
    "assignment": "Run your first server script"
  },
  {
    "day": 58,
    "phase": "Phase 5 – Backend Development",
    "topic": "Node modules and npm",
    "assignment": "Install and use a package"
  },
  {
    "day": 59,
    "phase": "Phase 5 – Backend Development",
    "topic": "Express.js",
    "assignment": "Create a basic server"
  },
  {
    "day": 60,
    "phase": "Phase 5 – Backend Development",
    "topic": "HTTP methods",
    "assignment": "Understand GET and POST"
  },
  {
    "day": 61,
    "phase": "Phase 5 – Backend Development",
    "topic": "REST API",
    "assignment": "Create an employee API"
  },
  {
    "day": 62,
    "phase": "Phase 5 – Backend Development",
    "topic": "CRUD operations",
    "assignment": "Add, edit and delete employees"
  },
  {
    "day": 63,
    "phase": "Phase 5 – Backend Development",
    "topic": "Express middleware",
    "assignment": "Create a request logger"
  },
  {
    "day": 64,
    "phase": "Phase 5 – Backend Development",
    "topic": "Error handling",
    "assignment": "Handle invalid requests"
  },
  {
    "day": 65,
    "phase": "Phase 5 – Backend Development",
    "topic": "Database introduction",
    "assignment": "Understand tables and rows"
  },
  {
    "day": 66,
    "phase": "Phase 5 – Backend Development",
    "topic": "SQL SELECT and WHERE",
    "assignment": "Find employees"
  },
  {
    "day": 67,
    "phase": "Phase 5 – Backend Development",
    "topic": "SQL INSERT and UPDATE",
    "assignment": "Add and update employees"
  },
  {
    "day": 68,
    "phase": "Phase 5 – Backend Development",
    "topic": "SQL DELETE and JOIN",
    "assignment": "Manage related records"
  },
  {
    "day": 69,
    "phase": "Phase 5 – Backend Development",
    "topic": "Backend with database",
    "assignment": "Save employee records"
  },
  {
    "day": 70,
    "phase": "Phase 5 – Backend Development",
    "topic": "API testing",
    "assignment": "Test your CRUD API"
  },
  {
    "day": 71,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Connect React with backend",
    "assignment": "Load employee data"
  },
  {
    "day": 72,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "POST API integration",
    "assignment": "Add an employee from React"
  },
  {
    "day": 73,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "PUT and PATCH API integration",
    "assignment": "Edit an employee"
  },
  {
    "day": 74,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "DELETE API integration",
    "assignment": "Delete an employee"
  },
  {
    "day": 75,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Search and filters",
    "assignment": "Search candidates"
  },
  {
    "day": 76,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Login basics",
    "assignment": "Create a login screen"
  },
  {
    "day": 77,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Authentication concepts",
    "assignment": "Understand secure login"
  },
  {
    "day": 78,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Environment variables",
    "assignment": "Keep API credentials out of code"
  },
  {
    "day": 79,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Dashboard integration",
    "assignment": "Create a recruitment KPI dashboard"
  },
  {
    "day": 80,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Data validation",
    "assignment": "Validate all forms"
  },
  {
    "day": 81,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Application testing",
    "assignment": "Test the complete workflow"
  },
  {
    "day": 82,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Debugging and error fixing",
    "assignment": "Fix project bugs"
  },
  {
    "day": 83,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Git and GitHub",
    "assignment": "Upload your project to GitHub"
  },
  {
    "day": 84,
    "phase": "Phase 6 – Full Stack Integration",
    "topic": "Deployment basics",
    "assignment": "Deploy frontend and backend"
  },
  {
    "day": 85,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Project planning and database design",
    "assignment": "Plan your final project and database"
  },
  {
    "day": 86,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Frontend development",
    "assignment": "Complete the final project frontend"
  },
  {
    "day": 87,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Backend and API development",
    "assignment": "Complete backend and APIs"
  },
  {
    "day": 88,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Full stack integration and testing",
    "assignment": "Integrate and test all modules"
  },
  {
    "day": 89,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Deployment and GitHub README",
    "assignment": "Deploy the project and create README"
  },
  {
    "day": 90,
    "phase": "Phase 7 – Final Project and Portfolio",
    "topic": "Portfolio and project presentation",
    "assignment": "Record a project demo and prepare your portfolio"
  }
];
const STORAGE_KEY = "developerJourney90_v1";
const QUOTES = [
  "Small progress every day adds up to remarkable results.",
  "You do not need to be perfect. You need to be consistent.",
  "Every expert was once a beginner who refused to quit.",
  "Build something today that your future self will thank you for.",
  "Your only competition is who you were yesterday.",
  "One focused hour is more powerful than ten distracted ones.",
  "Errors are proof that you are trying. Learn from them."
];
const $ = id => document.getElementById(id);
let state = loadState();
let selectedDay = state.selectedDay || 1;
let deferredInstallPrompt = null;
let toastTimeout;

function freshState(){ return {days:{}, activeDay:null, activeStartedAt:null, selectedDay:1, theme:"light"}; }
function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && saved.days ? {...freshState(), ...saved} : freshState();
  } catch(e){ return freshState(); }
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function record(day){ return state.days[day] || {status:"not-started", totalMs:0, sessions:[], completedAt:null}; }
function elapsedFor(day){
  const r=record(day);
  let ms=r.totalMs||0;
  if(state.activeDay===day && state.activeStartedAt) ms += Math.max(0,Date.now()-state.activeStartedAt);
  return ms;
}
function formatTime(ms, seconds=true){
  let total=Math.floor(ms/1000), h=Math.floor(total/3600), m=Math.floor((total%3600)/60), s=total%60;
  return seconds ? `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}` : (h?`${h}h ${String(m).padStart(2,"0")}m`:`${m}m`);
}
function statusOf(day){ return record(day).status || "not-started"; }
function completedCount(){ return TASKS.filter(t=>statusOf(t.day)==="completed").length; }
function totalTime(){ return Object.values(state.days).reduce((sum,r)=>sum+(r.totalMs||0),0) + (state.activeDay && state.activeStartedAt ? Date.now()-state.activeStartedAt : 0); }
function showToast(msg){
  const el=$("toast"); el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>el.classList.remove("show"),2600);
}
function phaseNameShort(name){ return name.replace("Phase ","P").replace(" – "," · "); }
function initFilters(){
  const phases=[...new Set(TASKS.map(t=>t.phase))];
  $("phaseFilter").innerHTML='<option value="all">All phases</option>'+phases.map(p=>`<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join("");
  $("phaseOverview").innerHTML=phases.map((p,i)=>`<button class="phase-pill ${i===0?"active":""}" data-phase="${escapeAttr(p)}">P${i+1} · ${p.split("–")[1].trim()}</button>`).join("");
  $("phaseOverview").addEventListener("click",e=>{
    const b=e.target.closest("[data-phase]"); if(!b)return;
    $("phaseFilter").value=b.dataset.phase; document.querySelectorAll(".phase-pill").forEach(x=>x.classList.toggle("active",x===b)); renderTasks();
  });
}
function render(){
  document.body.classList.toggle("dark",state.theme==="dark");
  $("themeBtn").textContent=state.theme==="dark"?"☾":"☼";
  const done=completedCount(), pct=Math.round(done/90*100), active=TASKS.filter(t=>statusOf(t.day)==="in-progress").length;
  $("heroPercent").textContent=pct+"%"; $("statProgress").textContent=pct+"%"; $("overallBar").style.width=pct+"%";
  $("statProgressSub").textContent=`${done} of 90 days completed`;
  $("statCompleted").textContent=done; $("statActive").textContent=active;
  $("statTime").textContent=formatTime(totalTime(),false); $("statTimeSub").textContent="Total focused learning time";
  $("dayCount").textContent=`${done} / 90 DONE`;
  $("streakCount").textContent=calculateStreak();
  $("quoteText").textContent=QUOTES[(new Date().getDate()+new Date().getMonth())%QUOTES.length];
  renderTasks(); renderFocus(); renderPhases();
}

function renderTasks(){
  const query=$("searchInput").value.toLowerCase().trim();
  const phase=$("phaseFilter").value;
  const status=$("statusFilter").value;

  const nextDay = TASKS.find(t => statusOf(t.day) !== "completed")?.day;

  const filtered=TASKS.filter(t=>{
    const hay=(t.phase+" "+t.topic+" "+t.assignment+" day "+t.day).toLowerCase();
    return (!query||hay.includes(query)) &&
      (phase==="all"||t.phase===phase) &&
      (status==="all"||statusOf(t.day)===status);
  });

  $("taskList").innerHTML=filtered.map(t=>{
    const s=statusOf(t.day);
    const selected=t.day===selectedDay;
    const time=elapsedFor(t.day);
    const active=state.activeDay===t.day;

    const label=s==="completed"?"COMPLETED":
      s==="in-progress"?"IN PROGRESS":"NOT STARTED";

    let controls = "";

    if(s !== "completed" && t.day === nextDay){

      controls = `
        <div class="day-controls">
          <button class="btn btn-primary day-start"
            data-day="${t.day}"
            ${active || state.activeDay ? "disabled" : ""}>
            ▶ Start Learning
          </button>

          <button class="btn btn-end day-end"
            data-day="${t.day}"
            ${!active ? "disabled" : ""}>
            ■ End Session
          </button>
        </div>
      `;
    }

    return `
      <article class="task-card ${selected?"selected":""} ${s==="completed"?"done":""}"
        data-day="${t.day}">

        <div class="day-number">${String(t.day).padStart(2,"0")}</div>

        <div class="task-info">
          <div class="task-phase">${escapeHtml(phaseNameShort(t.phase).toUpperCase())}</div>
          <div class="task-title">${escapeHtml(t.topic)}</div>
          <div class="task-assignment">${escapeHtml(t.assignment)}</div>
        </div>

        <div class="task-meta">
          <span class="status-badge status-${s}">${label}</span>
          <span class="task-time">${formatTime(time,false)}</span>
        </div>

        ${controls}
      </article>
    `;
  }).join("");

  $("emptyState").hidden=filtered.length!==0;

  $("taskList").querySelectorAll(".task-card").forEach(card=>{
    card.addEventListener("click",e=>{
      if(e.target.closest("button")) return;

      selectedDay=Number(card.dataset.day);
      state.selectedDay=selectedDay;
      saveState();
      render();
    });
  });

  $("taskList").querySelectorAll(".day-start").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      selectedDay=Number(btn.dataset.day);
      state.selectedDay=selectedDay;
      saveState();
      startSession();
    });
  });

  $("taskList").querySelectorAll(".day-end").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      selectedDay=Number(btn.dataset.day);
      state.selectedDay=selectedDay;
      saveState();
      endSession();
    });
  });
}
function renderFocus(){
  const t=TASKS.find(x=>x.day===selectedDay)||TASKS[0], r=record(selectedDay), active=state.activeDay===selectedDay;
  $("focusTitle").textContent=t.phase.split("–")[1].trim();
  $("focusDay").innerHTML=`DAY ${String(t.day).padStart(2,"0")} <span>· ${escapeHtml(t.phase.split("–")[1].trim().toUpperCase())}</span>`;
  $("focusTopic").textContent=t.topic; $("focusAssignment").textContent=t.assignment;
  $("focusTimer").textContent=formatTime(elapsedFor(selectedDay),true);
  $("focusTotal").textContent=formatTime(elapsedFor(selectedDay),false);
  $("timerState").textContent=active?"SESSION RUNNING":r.status==="completed"?"COMPLETED":r.status==="in-progress"?"PAUSED":"NOT STARTED";
  $("timerState").style.color=active?"var(--green)":r.status==="completed"?"var(--green)":"var(--muted)";
  $("startBtn").disabled=active||r.status==="completed"||!!state.activeDay;
  $("endBtn").disabled=!active;
  $("startBtn").textContent=r.status==="in-progress"?"▶ Resume learning":"▶ Start learning";
  $("timerHint").textContent=active?"Timer is running. You can safely refresh or close this page — the elapsed time will be recovered.":r.status==="completed"?"This day is completed. Your recorded learning time is saved.":"Start when you begin. End when you finish — your time is saved automatically.";
}
function renderPhases(){
  const phases=[...new Set(TASKS.map(t=>t.phase))];
  $("phaseBreakdown").innerHTML=phases.map((p,i)=>{
    const items=TASKS.filter(t=>t.phase===p), done=items.filter(t=>statusOf(t.day)==="completed").length, pct=Math.round(done/items.length*100);
    return `<div><div class="phase-row-top"><span>${escapeHtml(p)}</span><span>${done}/${items.length} · ${pct}%</span></div><div class="mini-track"><span style="width:${pct}%"></span></div></div>`;
  }).join("");
}
function startSession(){
  const r=record(selectedDay);
  if(r.status==="completed")return;
  if(state.activeDay && state.activeDay!==selectedDay){showToast(`End Day ${state.activeDay} session before starting another.`);return;}
  if(!state.activeDay){state.activeDay=selectedDay;state.activeStartedAt=Date.now();}
  r.status="in-progress"; state.days[selectedDay]=r; state.selectedDay=selectedDay; saveState(); render(); showToast(`Day ${selectedDay} session started. Let's focus!`);
}
function endSession(){
  if(state.activeDay!==selectedDay || !state.activeStartedAt)return;
  const day=selectedDay, r=record(day), now=Date.now(), duration=Math.max(0,now-state.activeStartedAt);
  r.totalMs=(r.totalMs||0)+duration; r.sessions=r.sessions||[]; r.sessions.push({start:state.activeStartedAt,end:now,durationMs:duration});
  r.status="completed"; r.completedAt=now;
  state.days[day]=r; state.activeDay=null; state.activeStartedAt=null; saveState(); render(); showToast(`Day ${day} completed! ${formatTime(duration,false)} focused. Great work!`);
}
function calculateStreak(){
  const dates=new Set();
  Object.values(state.days).forEach(r=>{if(r.completedAt)dates.add(new Date(r.completedAt).toDateString());});
  if(state.activeDay && state.activeStartedAt) dates.add(new Date().toDateString());
  let streak=0, cursor=new Date(); cursor.setHours(0,0,0,0);
  if(!dates.has(cursor.toDateString())) cursor.setDate(cursor.getDate()-1);
  while(dates.has(cursor.toDateString())){streak++;cursor.setDate(cursor.getDate()-1);}
  return streak;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function exportBackup(){
  const blob=new Blob([JSON.stringify({app:"Developer Journey 90",version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="developer-journey-backup.json";a.click();URL.revokeObjectURL(url);showToast("Backup exported successfully.");
}
function importBackup(file){
  const reader=new FileReader();
  reader.onload=()=>{try{
    const data=JSON.parse(reader.result), incoming=data.state;
    if(!incoming||!incoming.days)throw new Error("Invalid backup");
    if(!confirm("Import this backup? It will replace the progress currently saved on this device."))return;
    state={...freshState(),...incoming};selectedDay=state.selectedDay||1;saveState();render();showToast("Backup imported successfully.");
  }catch(e){showToast("Could not import. Please choose a valid backup file.");}};
  reader.readAsText(file);
}
function resetAll(){
  if(!confirm("Reset all 90-day progress, timers and sessions? Export a backup first if you want to keep your data."))return;
  if(!confirm("This cannot be undone. Are you absolutely sure?"))return;
  state=freshState();selectedDay=1;saveState();render();showToast("Your journey has been reset.");
}
$("startBtn").addEventListener("click",startSession);
$("endBtn").addEventListener("click",endSession);
$("searchInput").addEventListener("input",renderTasks);
$("phaseFilter").addEventListener("change",()=>{document.querySelectorAll(".phase-pill").forEach(b=>b.classList.toggle("active",b.dataset.phase===$("phaseFilter").value));renderTasks();});
$("statusFilter").addEventListener("change",renderTasks);
$("themeBtn").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";saveState();render();});
$("exportBtn").addEventListener("click",exportBackup);
$("importInput").addEventListener("change",e=>{if(e.target.files[0])importBackup(e.target.files[0]);e.target.value="";});
$("resetBtn").addEventListener("click",resetAll);
window.addEventListener("beforeunload",saveState);
window.addEventListener("online",()=>showToast("You're back online."));
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;$("installBtn").hidden=true;});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker registration failed",err)));
initFilters();render();
setInterval(()=>{if(state.activeDay){$("focusTimer").textContent=formatTime(elapsedFor(selectedDay),true);$("focusTotal").textContent=formatTime(elapsedFor(selectedDay),false);$("statTime").textContent=formatTime(totalTime(),false);if(selectedDay===state.activeDay){$("timerState").textContent="SESSION RUNNING";}renderTasks();}},1000);
