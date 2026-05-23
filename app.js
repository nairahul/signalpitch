const seedPeople = [
  {
    id: "maya",
    name: "Maya Chen",
    role: "Engineering Manager",
    company: "Northstar AI",
    photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23dff1e8'/%3E%3Ccircle cx='80' cy='70' r='35' fill='%23c9855d'/%3E%3Cpath d='M32 148c8-34 88-34 96 0' fill='%231f6f4a'/%3E%3Cpath d='M42 64c3-31 29-43 58-34 16 5 24 18 24 35-25-2-47-10-64-28-5 11-11 20-18 27z' fill='%232c241f'/%3E%3Ccircle cx='67' cy='73' r='4' fill='%2316201c'/%3E%3Ccircle cx='94' cy='73' r='4' fill='%2316201c'/%3E%3Cpath d='M70 94c7 6 15 6 22 0' stroke='%2316201c' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
    linkedin: "https://www.linkedin.com/in/mayachen",
    location: "Remote, US",
    interests: ["backend", "platform", "open source"],
    accepting: true,
    bio: "Hiring senior engineers who can show clear systems thinking and practical delivery.",
    rules: {
      messageTypes: ["resume", "github", "collaboration"],
      requireGithub: true,
      requirePortfolio: false,
      minWords: 70,
      banned: ["generic job blast", "unpaid internship", "crypto"],
      mustMention: ["backend", "platform", "open source"],
    },
  },
  {
    id: "arjun",
    name: "Arjun Mehta",
    role: "Founder",
    company: "ProofDesk",
    photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23e1edf7'/%3E%3Ccircle cx='80' cy='72' r='36' fill='%23a96f4d'/%3E%3Cpath d='M30 148c10-36 90-36 100 0' fill='%23245d8f'/%3E%3Cpath d='M46 57c10-27 53-37 76-1-12-3-23-2-34 2-17 6-29 5-42-1z' fill='%231f2328'/%3E%3Ccircle cx='68' cy='77' r='4' fill='%2316201c'/%3E%3Ccircle cx='94' cy='77' r='4' fill='%2316201c'/%3E%3Cpath d='M69 96c8 5 16 5 24 0' stroke='%2316201c' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
    linkedin: "https://www.linkedin.com/in/arjunmehta",
    location: "Bengaluru",
    interests: ["frontend", "design systems", "freelance"],
    accepting: true,
    bio: "Looking for builders with polished product taste and evidence of shipping.",
    rules: {
      messageTypes: ["portfolio", "collaboration", "freelance"],
      requireGithub: false,
      requirePortfolio: true,
      minWords: 60,
      banned: ["mass mail", "commission only"],
      mustMention: ["frontend", "design", "product"],
    },
  },
  {
    id: "lena",
    name: "Lena Ortiz",
    role: "Staff Developer Advocate",
    company: "CloudHarbor",
    photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23faecd2'/%3E%3Ccircle cx='80' cy='71' r='35' fill='%23d99b72'/%3E%3Cpath d='M31 148c8-34 90-34 98 0' fill='%23a86b12'/%3E%3Cpath d='M43 78c-4-38 15-57 45-55 28 2 43 26 29 59-8-22-22-33-42-35-11 9-21 19-32 31z' fill='%23752f1d'/%3E%3Ccircle cx='68' cy='76' r='4' fill='%2316201c'/%3E%3Ccircle cx='94' cy='76' r='4' fill='%2316201c'/%3E%3Cpath d='M70 95c7 7 16 7 23 0' stroke='%2316201c' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
    linkedin: "https://www.linkedin.com/in/lenaortiz",
    location: "Berlin",
    interests: ["developer tools", "writing", "github"],
    accepting: true,
    bio: "Open to thoughtful pitches from people who have built, written, or maintained useful tools.",
    rules: {
      messageTypes: ["github", "portfolio", "mentorship"],
      requireGithub: true,
      requirePortfolio: false,
      minWords: 80,
      banned: ["please hire me", "copy paste"],
      mustMention: ["developer tools", "writing", "github"],
    },
  },
  {
    id: "noah",
    name: "Noah Williams",
    role: "Principal Recruiter",
    company: "Quiet Labs",
    photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23f8dfdc'/%3E%3Ccircle cx='80' cy='72' r='36' fill='%23b77a58'/%3E%3Cpath d='M30 148c10-35 90-35 100 0' fill='%23a83e35'/%3E%3Cpath d='M45 60c6-29 56-42 76 0-22 4-42 4-59-5-5 5-10 7-17 5z' fill='%2335312c'/%3E%3Ccircle cx='68' cy='78' r='4' fill='%2316201c'/%3E%3Ccircle cx='94' cy='78' r='4' fill='%2316201c'/%3E%3Cpath d='M70 96c7 5 15 5 22 0' stroke='%2316201c' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E",
    linkedin: "https://www.linkedin.com/in/noahwilliams",
    location: "London",
    interests: ["ml", "data", "backend"],
    accepting: false,
    bio: "Inbox paused while reviewing current candidates.",
    rules: {
      messageTypes: ["resume"],
      requireGithub: false,
      requirePortfolio: false,
      minWords: 50,
      banned: ["relocation only"],
      mustMention: ["ml", "data", "backend"],
    },
  },
];

const defaultProfile = {
  name: "Rahul Sharma",
  title: "Full-stack developer",
  location: "India",
  headline: "Building practical web products with clean UX and reliable backends.",
  resume: "https://example.com/resume.pdf",
  github: "https://github.com/rahul",
  portfolio: "https://rahul.dev",
  skills: "backend, frontend, product, open source",
  credits: 6,
  reputation: 82,
};

let state = {
  user: null,
  view: "dashboard",
  authMode: "signup",
  search: "",
  filter: "all",
  modalPerson: null,
};

function readStore() {
  const raw = localStorage.getItem("signalpitch");
  if (!raw) return { profile: defaultProfile, messages: [], accounts: [] };
  return JSON.parse(raw);
}

function writeStore(store) {
  localStorage.setItem("signalpitch", JSON.stringify(store));
}

function currentStore() {
  const store = readStore();
  if (!store.profile) store.profile = defaultProfile;
  if (!store.messages) store.messages = [];
  if (!store.accounts) store.accounts = [];
  return store;
}

function saveProfile(profile) {
  const store = currentStore();
  store.profile = profile;
  writeStore(store);
}

function app() {
  const session = localStorage.getItem("signalpitch-session");
  state.user = session ? JSON.parse(session) : null;
  render();
}

function setView(view) {
  state.view = view;
  state.modalPerson = null;
  render();
}

function render() {
  const root = document.getElementById("app");
  root.innerHTML = state.user ? renderShell() : renderAuth();
  bindEvents();
}

function renderAuth() {
  const isSignup = state.authMode === "signup";
  return `
    <section class="auth">
      <div class="auth-hero">
        <div class="brand"><span class="brand-mark">S</span> SignalPitch</div>
        <div>
          <p class="eyebrow">Permissioned professional outreach</p>
          <h1>Send fewer messages. Get read by the right people.</h1>
          <p>Profiles, search, and guardrails help serious professionals pitch work without turning every inbox into noise.</p>
        </div>
      </div>
      <div class="auth-panel">
        <div class="tabs">
          <button data-auth-mode="signup" class="${isSignup ? "active" : ""}">Sign up</button>
          <button data-auth-mode="login" class="${!isSignup ? "active" : ""}">Log in</button>
        </div>
        <form class="form" id="auth-form">
          ${isSignup ? field("Full name", "name", "text", "Rahul Sharma") : ""}
          ${field("Email", "email", "email", "you@example.com")}
          ${field("Password", "password", "password", "password")}
          <button class="primary" type="submit">${isSignup ? "Create account" : "Enter dashboard"}</button>
          <p class="muted">This prototype stores sample account data only in this browser.</p>
        </form>
      </div>
    </section>
  `;
}

function renderShell() {
  return `
    <section class="shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">S</span> SignalPitch</div>
        <nav class="nav">
          ${navButton("dashboard", "Home")}
          ${navButton("portfolio", "Portfolio")}
          ${navButton("search", "Search people")}
          ${navButton("sent", "Sent messages")}
          ${navButton("guardrails", "Guardrails")}
        </nav>
        <button class="logout" id="logout">Log out</button>
      </aside>
      <section class="content">
        ${renderTopbar()}
        ${views[state.view]()}
      </section>
    </section>
    ${state.modalPerson ? renderMessageModal(state.modalPerson) : ""}
  `;
}

function navButton(view, label) {
  return `<button data-view="${view}" class="${state.view === view ? "active" : ""}">${label}</button>`;
}

function renderTopbar() {
  const profile = currentStore().profile;
  return `
    <header class="topbar">
      <div>
        <p class="eyebrow">${sectionEyebrow()}</p>
        <h1>${sectionTitle()}</h1>
        <p class="muted">${sectionSubtitle()}</p>
      </div>
      <div class="btn-row">
        <button class="secondary" data-view="portfolio">Edit portfolio</button>
        <button class="primary" data-view="search">Find people</button>
      </div>
    </header>
  `;
}

function sectionEyebrow() {
  return {
    dashboard: "Sender dashboard",
    portfolio: "Your proof",
    search: "Discovery",
    sent: "Outreach history",
    guardrails: "Message quality",
  }[state.view];
}

function sectionTitle() {
  return {
    dashboard: "Your professional pitch hub",
    portfolio: "Portfolio and proof links",
    search: "Search professionals",
    sent: "Sent messages",
    guardrails: "How messages get through",
  }[state.view];
}

function sectionSubtitle() {
  return {
    dashboard: "Track credits, profile strength, and the people most likely to read your pitch.",
    portfolio: "A complete profile unlocks more outreach and helps recipients trust your message.",
    search: "Find people by role, interest, company, or location, then send a guarded pitch.",
    sent: "Review what you sent, quality scores, and delivery status.",
    guardrails: "Every recipient can define rules. Your message must show relevance before it lands.",
  }[state.view];
}

const views = {
  dashboard() {
    const store = currentStore();
    const profile = store.profile;
    const recommended = seedPeople.filter((person) => person.accepting).slice(0, 3);
    return `
      <div class="grid">
        <article class="card metric span-4">
          <p class="muted">Outreach credits</p>
          <strong>${profile.credits}</strong>
          <p class="muted">Credits are spent only when a guarded pitch passes.</p>
        </article>
        <article class="card metric span-4">
          <p class="muted">Sender reputation</p>
          <strong>${profile.reputation}</strong>
          <p class="muted">Replies and useful marks raise this over time.</p>
        </article>
        <article class="card metric span-4">
          <p class="muted">Profile strength</p>
          <strong>${profileStrength(profile)}%</strong>
          <p class="muted">Proof links and skills improve delivery chances.</p>
        </article>
        <section class="span-7">
          <h2>Recommended readers</h2>
          <div class="people">${recommended.map(renderPersonCard).join("")}</div>
        </section>
        <section class="card span-5">
          <h2>Pitch readiness</h2>
          <ul class="rule-list">
            ${readinessRules(profile).map((rule) => `<li class="rule ${rule.ok ? "ok" : "bad"}">${rule.ok ? "OK" : "Fix"} ${rule.text}</li>`).join("")}
          </ul>
        </section>
      </div>
    `;
  },
  portfolio() {
    const profile = currentStore().profile;
    return `
      <form class="card form" id="profile-form">
        <div class="grid">
          <div class="span-4">${field("Name", "name", "text", profile.name)}</div>
          <div class="span-4">${field("Title", "title", "text", profile.title)}</div>
          <div class="span-4">${field("Location", "location", "text", profile.location)}</div>
          <div class="span-12">${textarea("Headline", "headline", profile.headline)}</div>
          <div class="span-4">${field("Resume URL", "resume", "url", profile.resume)}</div>
          <div class="span-4">${field("GitHub URL", "github", "url", profile.github)}</div>
          <div class="span-4">${field("Portfolio URL", "portfolio", "url", profile.portfolio)}</div>
          <div class="span-12">${field("Skills and interests", "skills", "text", profile.skills)}</div>
        </div>
        <button class="primary" type="submit">Save portfolio</button>
      </form>
    `;
  },
  search() {
    const people = filteredPeople();
    return `
      <div class="searchbar">
        <input id="search-input" value="${escapeHtml(state.search)}" placeholder="Search role, company, interest, location" />
        <select id="filter-select">
          <option value="all" ${state.filter === "all" ? "selected" : ""}>All message types</option>
          <option value="resume" ${state.filter === "resume" ? "selected" : ""}>Resume pitch</option>
          <option value="github" ${state.filter === "github" ? "selected" : ""}>GitHub pitch</option>
          <option value="portfolio" ${state.filter === "portfolio" ? "selected" : ""}>Portfolio pitch</option>
          <option value="collaboration" ${state.filter === "collaboration" ? "selected" : ""}>Collaboration</option>
        </select>
        <button class="ghost" id="clear-search">Clear</button>
      </div>
      <div class="people" id="people-results">${people.length ? people.map(renderPersonCard).join("") : `<div class="empty">No matching professionals found.</div>`}</div>
    `;
  },
  sent() {
    const messages = currentStore().messages;
    if (!messages.length) return `<div class="empty">No sent messages yet. Search for a professional and send your first guarded pitch.</div>`;
    return `
      <div class="inbox-list">
        ${messages.map((message) => `
          <article class="message-item">
            <div class="person-head">
              <div>
                <strong>${message.toName}</strong>
                <p class="muted">${message.subject} - ${message.type}</p>
              </div>
              <span class="status">${message.status}</span>
            </div>
            <div class="score"><span style="width:${message.score}%"></span></div>
            <p>${escapeHtml(message.body.slice(0, 180))}${message.body.length > 180 ? "..." : ""}</p>
          </article>
        `).join("")}
      </div>
    `;
  },
  guardrails() {
    return `
      <div class="grid">
        <article class="card span-4">
          <h2>Recipient rules</h2>
          <p class="muted">Each reader declares accepted message types, proof requirements, topic keywords, banned phrases, and minimum effort.</p>
        </article>
        <article class="card span-4">
          <h2>Sender credits</h2>
          <p class="muted">A sender spends a credit only after the pitch passes. More credits can later be earned from replies and useful feedback.</p>
        </article>
        <article class="card span-4">
          <h2>Quality score</h2>
          <p class="muted">The composer checks personalization, proof links, message length, banned phrases, and overlap with recipient interests.</p>
        </article>
        <article class="card span-12">
          <h2>First MVP flow</h2>
          <ul class="rule-list">
            <li class="rule ok">1. User signs up or logs in.</li>
            <li class="rule ok">2. User completes portfolio, resume, GitHub, and skills.</li>
            <li class="rule ok">3. User searches professionals by need or topic.</li>
            <li class="rule ok">4. User opens a composer tied to the reader's public rules.</li>
            <li class="rule ok">5. System blocks weak pitches and delivers qualified ones.</li>
          </ul>
        </article>
      </div>
    `;
  },
};

function renderPersonCard(person) {
  return `
    <article class="card person">
      <div class="person-head">
        <div class="person-title">
          <div class="avatar">${initials(person.name)}</div>
          <div>
            <h3>${person.name}</h3>
            <p class="muted">${person.role} at ${person.company}</p>
          </div>
        </div>
        <span class="status ${person.accepting ? "" : "closed"}">${person.accepting ? "Open" : "Paused"}</span>
      </div>
      <p>${person.bio}</p>
      <ul class="pill-list">${person.interests.map((item) => `<li class="pill">${item}</li>`).join("")}</ul>
      <div class="btn-row">
        <button class="primary" data-message="${person.id}" ${person.accepting ? "" : "disabled"}>Message</button>
        <button class="secondary" data-preview="${person.id}">View rules</button>
      </div>
    </article>
  `;
}

function renderMessageModal(person) {
  const previewOnly = person.previewOnly;
  return `
    <div class="modal-wrap">
      <section class="modal">
        <div class="modal-head">
          <div class="modal-profile">
            <img class="profile-photo" src="${person.photo}" alt="${person.name}" />
            <div>
              <p class="eyebrow">${previewOnly ? "Reader rules" : "Guarded composer"}</p>
              <h2>${person.name}</h2>
              <p class="muted">${person.role} at ${person.company}</p>
              <a class="linkedin-link" href="${person.linkedin}" target="_blank" rel="noreferrer">View LinkedIn profile</a>
            </div>
          </div>
          <button class="close" id="close-modal" aria-label="Close">x</button>
        </div>
        ${previewOnly ? renderRulesPanel(person) : `
          <div class="split">
            <form class="form" id="message-form" data-person="${person.id}">
              ${select("Pitch type", "type", person.rules.messageTypes)}
              ${field("Subject", "subject", "text", "Why my backend platform work may fit Northstar")}
              ${textarea("Message", "body", samplePitch(person))}
              <button class="primary" type="submit">Run guardrails and send</button>
              <div id="composer-result"></div>
            </form>
            ${renderRulesPanel(person)}
          </div>
        `}
      </section>
    </div>
  `;
}

function renderRulesPanel(person) {
  const rules = person.rules;
  return `
    <aside class="card">
      <h2>Must pass</h2>
      <ul class="rule-list">
        <li class="rule">Accepted types: ${rules.messageTypes.join(", ")}</li>
        <li class="rule">Minimum length: ${rules.minWords} words</li>
        <li class="rule">${rules.requireGithub ? "GitHub link required" : "GitHub optional"}</li>
        <li class="rule">${rules.requirePortfolio ? "Portfolio link required" : "Portfolio optional"}</li>
        <li class="rule">Mention one: ${rules.mustMention.join(", ")}</li>
        <li class="rule">Avoid: ${rules.banned.join(", ")}</li>
      </ul>
    </aside>
  `;
}

function samplePitch(person) {
  const topic = person.rules.mustMention[0];
  return `Hi ${person.name.split(" ")[0]}, I saw your focus on ${topic} and wanted to share a specific fit. I have been building production web platforms with clear backend ownership, clean product surfaces, and practical delivery habits. My GitHub and portfolio show recent work, including API design, dashboard flows, and user-facing quality checks. If this matches what you are currently looking for, I would appreciate a quick review and can send a tighter project breakdown.`;
}

function bindEvents() {
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.authMode = button.dataset.authMode;
      render();
    });
  });

  document.getElementById("auth-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const store = currentStore();
    if (state.authMode === "signup") {
      const account = { name: data.name, email: data.email };
      store.accounts.push(account);
      store.profile = { ...store.profile, name: data.name };
      writeStore(store);
      localStorage.setItem("signalpitch-session", JSON.stringify(account));
    } else {
      localStorage.setItem("signalpitch-session", JSON.stringify({ name: data.email.split("@")[0], email: data.email }));
    }
    state.user = JSON.parse(localStorage.getItem("signalpitch-session"));
    state.view = "dashboard";
    render();
  });

  document.getElementById("logout")?.addEventListener("click", () => {
    localStorage.removeItem("signalpitch-session");
    state.user = null;
    render();
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  document.getElementById("profile-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const oldProfile = currentStore().profile;
    const profile = { ...oldProfile, ...Object.fromEntries(new FormData(event.currentTarget)) };
    saveProfile(profile);
    state.view = "dashboard";
    render();
  });

  document.getElementById("search-input")?.addEventListener("input", (event) => {
    state.search = event.target.value;
    refreshPeopleResults();
  });

  document.getElementById("filter-select")?.addEventListener("change", (event) => {
    state.filter = event.target.value;
    refreshPeopleResults();
  });

  document.getElementById("clear-search")?.addEventListener("click", () => {
    state.search = "";
    state.filter = "all";
    const input = document.getElementById("search-input");
    const selectBox = document.getElementById("filter-select");
    if (input) input.value = "";
    if (selectBox) selectBox.value = "all";
    refreshPeopleResults();
  });

  document.querySelectorAll("[data-message]").forEach((button) => {
    button.addEventListener("click", () => {
      state.modalPerson = seedPeople.find((person) => person.id === button.dataset.message);
      render();
    });
  });

  document.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      const person = seedPeople.find((item) => item.id === button.dataset.preview);
      state.modalPerson = { ...person, previewOnly: true };
      render();
    });
  });

  document.getElementById("close-modal")?.addEventListener("click", () => {
    state.modalPerson = null;
    render();
  });

  document.getElementById("message-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const person = seedPeople.find((item) => item.id === form.dataset.person);
    const data = Object.fromEntries(new FormData(form));
    const result = scoreMessage(person, data, currentStore().profile);
    const output = document.getElementById("composer-result");
    output.innerHTML = `
      <div class="notice">
        <strong>${result.passed ? "Passed guardrails" : "Needs work before delivery"}</strong>
        <p>Quality score: ${result.score}/100</p>
        <ul class="rule-list">
          ${result.checks.map((check) => `<li class="rule ${check.ok ? "ok" : "bad"}">${check.ok ? "OK" : "Fix"} ${check.text}</li>`).join("")}
        </ul>
      </div>
    `;
    if (result.passed) sendMessage(person, data, result.score);
  });
}

function sendMessage(person, data, score) {
  const store = currentStore();
  if (store.profile.credits <= 0) return;
  store.profile.credits -= 1;
  store.messages.unshift({
    id: crypto.randomUUID(),
    toName: person.name,
    type: data.type,
    subject: data.subject,
    body: data.body,
    score,
    status: "Delivered",
    sentAt: new Date().toISOString(),
  });
  writeStore(store);
}

function scoreMessage(person, data, profile) {
  const text = `${data.subject} ${data.body}`.toLowerCase();
  const words = data.body.trim().split(/\s+/).filter(Boolean).length;
  const checks = [
    { ok: person.rules.messageTypes.includes(data.type), text: "Pitch type is accepted by this reader." },
    { ok: words >= person.rules.minWords, text: `Message has at least ${person.rules.minWords} words.` },
    { ok: !person.rules.requireGithub || Boolean(profile.github), text: "Required GitHub proof is attached to your profile." },
    { ok: !person.rules.requirePortfolio || Boolean(profile.portfolio), text: "Required portfolio proof is attached to your profile." },
    { ok: person.rules.mustMention.some((term) => text.includes(term.toLowerCase())), text: "Message references one of the reader's requested topics." },
    { ok: !person.rules.banned.some((term) => text.includes(term.toLowerCase())), text: "Message avoids blocked low-quality phrases." },
    { ok: text.includes(person.name.split(" ")[0].toLowerCase()) || text.includes(person.company.toLowerCase()), text: "Message is personalized to the reader or company." },
    { ok: profile.credits > 0, text: "You have an outreach credit available." },
  ];
  const score = Math.round((checks.filter((check) => check.ok).length / checks.length) * 100);
  return { passed: score >= 80 && checks.every((check) => check.ok), score, checks };
}

function filteredPeople() {
  const q = state.search.trim().toLowerCase();
  return seedPeople.filter((person) => {
    const haystack = `${person.name} ${person.role} ${person.company} ${person.location} ${person.interests.join(" ")}`.toLowerCase();
    const matchesSearch = !q || haystack.includes(q);
    const matchesFilter = state.filter === "all" || person.rules.messageTypes.includes(state.filter);
    return matchesSearch && matchesFilter;
  });
}

function refreshPeopleResults() {
  const target = document.getElementById("people-results");
  if (!target) return;
  const people = filteredPeople();
  target.innerHTML = people.length ? people.map(renderPersonCard).join("") : `<div class="empty">No matching professionals found.</div>`;
  bindPersonButtons();
}

function readinessRules(profile) {
  return [
    { ok: Boolean(profile.resume), text: "Resume link is available." },
    { ok: Boolean(profile.github), text: "GitHub link is available." },
    { ok: Boolean(profile.portfolio), text: "Portfolio link is available." },
    { ok: profile.skills.split(",").length >= 3, text: "At least three skills or interests are listed." },
    { ok: profile.headline.length >= 40, text: "Headline gives readers useful context." },
  ];
}

function profileStrength(profile) {
  const checks = readinessRules(profile);
  return Math.round((checks.filter((check) => check.ok).length / checks.length) * 100);
}

function field(label, name, type, value) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <input id="${name}" name="${name}" type="${type}" value="${escapeHtml(value || "")}" required />
    </div>
  `;
}

function textarea(label, name, value) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <textarea id="${name}" name="${name}" required>${escapeHtml(value || "")}</textarea>
    </div>
  `;
}

function select(label, name, options) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}">
        ${options.map((option) => `<option value="${option}">${option}</option>`).join("")}
      </select>
    </div>
  `;
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function bindPersonButtons() {
  document.querySelectorAll("[data-message]").forEach((button) => {
    button.addEventListener("click", () => {
      state.modalPerson = seedPeople.find((person) => person.id === button.dataset.message);
      render();
    });
  });

  document.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      const person = seedPeople.find((item) => item.id === button.dataset.preview);
      state.modalPerson = { ...person, previewOnly: true };
      render();
    });
  });
}

app();
