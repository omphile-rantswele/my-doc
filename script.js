// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeToggle.innerHTML = theme === 'dark'
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
}

// ===== MOBILE NAV =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id], div[id]');
const navItems = document.querySelectorAll('.nav-link');

const observerOptions = { rootMargin: '-40% 0px -55% 0px' };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, observerOptions);

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

// ===== FADE-IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.project-card, .skill-category, .stat-card, .impact-card, .testimonial-card, .section-header');
fadeEls.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObserver.observe(el));

// ===== TIMELINE ANIMATION =====
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      timelineObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

timelineItems.forEach(item => timelineObserver.observe(item));


// ===== CHATBOT =====
const chatWidget   = document.getElementById('chatWidget');
const chatBubble   = document.getElementById('chatBubble');
const chatClose    = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput    = document.getElementById('chatInput');
const chatSend     = document.getElementById('chatSend');
const chatBadge    = document.getElementById('chatBadge');
const suggestions  = document.querySelectorAll('.suggestion-chip');

// --- Knowledge base ---
const KB = [
  {
    keys: ['tech stack', 'technologies', 'languages', 'what do you use', 'skills', 'know'],
    answer: `Omphile works across the full stack:\n\n🖥 Frontend: JavaScript (ES6+), React, HTML5, CSS3, Bootstrap\n⚙️ Backend: Node.js, Python, C#, ASP.NET MVC\n🗄 Data: SQL, Database Design\n🛠 Tools: Git, Docker, Agile/Scrum, Power Platform, Workato\n\nAlways learning — currently deepening React and cloud skills.`
  },
  {
    keys: ['project', 'built', 'portfolio', 'lms', 'kanban', 'work', 'app', 'system'],
    answer: `Here are some highlights:\n\n📚 LMS Platform — Built a full Learning Management System for Village Tech Academy supporting 100+ students across multiple cohorts.\n\n🤖 Enterprise Automation — Designed Workato & Power Automate workflows that saved teams 15+ hours/week.\n\n🌐 Portfolio Site — This site! Built with vanilla HTML, CSS & JS — responsive, dark mode, no frameworks.\n\n🎓 Bootcamp Curriculum Platform — Modular training system for 4 cohort tracks simultaneously.\n\nWant details on any of these?`
  },
  {
    keys: ['mentor', 'mentorship', 'teach', 'coaching', 'students', 'bootcamp', 'training'],
    answer: `Mentorship is a big part of who Omphile is.\n\n👨‍🏫 Mentored 100+ aspiring developers at Village Tech Academy\n📋 Designed curriculum across Software Dev, Data Science & Cloud Computing\n🏆 Software Lead Tech Champ at CAPACITI\n🎯 Focused on technical skills, professional development & career readiness\n\nMany of those students are now working developers in Cape Town's tech scene.`
  },
  {
    keys: ['hire', 'available', 'job', 'opportunity', 'open to', 'looking', 'recruit', 'position', 'role'],
    answer: `Yes — Omphile is open to new opportunities! 🚀\n\nLooking for: Full Stack Developer roles (frontend-leaning or full stack)\nLocation: Cape Town, SA (open to remote)\nAvailability: Ready to start\n\nHead to the Contact section to send a message, or reach out directly on LinkedIn. Omphile responds quickly!`
  },
  {
    keys: ['experience', 'background', 'career', 'history', 'worked', 'company'],
    answer: `Omphile's career so far:\n\n🏢 CTO & Tech Mentor — Village Tech Academy (current)\n🏢 Software Lead Tech Champ — CAPACITI (current)\n💼 Intern Software Developer — MS App Factory, Cape Innovation (2021–2022)\n🧪 Test Analyst — Codeflux (2020–2021)\n💻 Web Dev Volunteer — Codetelligent\n\n6+ years of hands-on development and leadership experience.`
  },
  {
    keys: ['education', 'qualification', 'degree', 'certificate', 'study', 'capaciti', 'nqf'],
    answer: `Omphile's education & certifications:\n\n🎓 IT Systems Development NQF Level 5 — CAPACITI (2020–2021)\n📜 MVC Application Design — ASP.NET Core 2.0\n🤖 Workato Automation Pro I & II\n💻 Full Stack & Frontend Development — LinkedIn Learning\n📐 Introduction to Software Engineering\n\nPlus a stack of language certifications in HTML, CSS, JS, Python, Java, SQL & C#.`
  },
  {
    keys: ['agile', 'scrum', 'methodology', 'process', 'workflow'],
    answer: `Omphile is experienced with Agile and Scrum methodologies — sprint planning, daily standups, retrospectives, and iterative delivery.\n\nThis was applied both in software development projects and in structuring bootcamp cohort delivery at Village Tech Academy.`
  },
  {
    keys: ['contact', 'email', 'reach', 'message', 'get in touch', 'linkedin', 'github'],
    answer: `You can reach Omphile through:\n\n📧 Email: omphile.rantswele@gmail.com\n💼 LinkedIn: linkedin.com/in/omphile-rantswele-1195781aa\n🐙 GitHub: github.com/omphile922\n\nOr just scroll down to the Contact section on this page and send a message directly!`
  },
  {
    keys: ['python', 'react', 'node', 'javascript', 'sql', 'c#', 'html', 'css', 'java'],
    answer: `Omphile has hands-on experience with that! Here's a quick breakdown:\n\n• JavaScript / React — Frontend apps, component-based UIs\n• Node.js — REST APIs, server-side logic\n• Python — Scripting, automation, software engineering\n• SQL — Database design, queries, data management\n• C# / ASP.NET MVC — Enterprise web applications\n• HTML & CSS — Responsive, accessible web interfaces\n\nWant to know about a specific project that used these?`
  },
  {
    keys: ['hello', 'hi', 'hey', 'howzit', 'good day', 'morning', 'afternoon'],
    answer: `Hey there! 👋 I'm Omphile's portfolio assistant.\n\nI can tell you about his skills, projects, experience, or mentorship work. What would you like to know?`
  },
  {
    keys: ['who', 'about omphile', 'tell me about', 'introduce'],
    answer: `Omphile Rantswele is a Full Stack Developer and Tech Mentor based in Cape Town, South Africa.\n\n🔧 6+ years building web applications (frontend & backend)\n👨‍🏫 Mentored 100+ developers into industry roles\n🏗 Built LMS systems and bootcamp programs\n🚀 Currently open to Software Developer opportunities\n\nHe brings both technical depth and the ability to communicate and lead — a rare combo!`
  }
];

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getBotReply(input) {
  const lower = input.toLowerCase();
  for (const entry of KB) {
    if (entry.keys.some(k => lower.includes(k))) return entry.answer;
  }
  return `Good question! I don't have a specific answer for that, but Omphile would love to chat.\n\n📧 omphile.rantswele@gmail.com\n💼 Or use the Contact section below.\n\nYou can also try asking about: skills, projects, experience, mentorship, or availability.`;
}

function appendMessage(text, sender) {
  const wrap = document.createElement('div');
  wrap.className = `chat-msg ${sender}`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble-msg';
  // Preserve line breaks
  bubble.innerHTML = text.replace(/\n/g, '<br>');

  const time = document.createElement('span');
  time.className = 'chat-time';
  time.textContent = getTime();

  wrap.appendChild(bubble);
  wrap.appendChild(time);
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'typingIndicator';
  typing.innerHTML = `<div class="chat-typing"><span></span><span></span><span></span></div>`;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

function sendMessage(text) {
  const msg = text || chatInput.value.trim();
  if (!msg) return;
  chatInput.value = '';

  appendMessage(msg, 'user');

  // Hide suggestions after first interaction
  document.getElementById('chatSuggestions').style.display = 'none';

  showTyping();
  setTimeout(() => {
    removeTyping();
    appendMessage(getBotReply(msg), 'bot');
  }, 900 + Math.random() * 400);
}

// Open / close
chatBubble.addEventListener('click', () => {
  chatWidget.classList.toggle('open');
  chatBadge.classList.add('hidden');
});
chatClose.addEventListener('click', () => chatWidget.classList.remove('open'));

// Send on button click or Enter
chatSend.addEventListener('click', () => sendMessage());
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

// Suggestion chips
suggestions.forEach(chip => {
  chip.addEventListener('click', () => sendMessage(chip.dataset.msg));
});

// Greeting on first open
let greeted = false;
chatBubble.addEventListener('click', () => {
  if (!greeted) {
    greeted = true;
    setTimeout(() => {
      appendMessage(`Hey! 👋 I'm Omphile's assistant. Ask me about his skills, projects, experience, or whether he's available to hire!`, 'bot');
    }, 300);
  }
});
