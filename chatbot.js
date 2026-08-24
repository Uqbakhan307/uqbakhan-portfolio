/* AI Chatbot — auto replies based on portfolio content */

function initChatbot(config) {
  const toggle = document.getElementById('chatbotToggle');
  const win = document.getElementById('chatbotWindow');
  const closeBtn = document.getElementById('chatbotClose');
  const messages = document.getElementById('chatMessages');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const quick = document.getElementById('quickReplies');

  const QUICK = [
    'Tell me about yourself',
    'Show projects',
    'Skills',
    'Services',
    'Contact info',
  ];

  const RESPONSES = [
    { match: /about|yourself|who are you|intro/i,
      reply: `I'm ${config.uqba khan}, a passionate Web Developer and Computer Science student. I love building modern, responsive web experiences with clean code and elegant UI. ✨` },
    { match: /project|work|portfolio/i,
      reply: `I've built several projects across frontend, backend, and full-stack. Check them out on the <a href="projects.html">Projects page</a> — each one has a live demo and GitHub link!` },
    { match: /skill|tech|stack|language/i,
      reply: `My core stack: HTML, CSS, JavaScript, React, Tailwind, Node.js, Express, MongoDB, MySQL, Git. Full list with progress bars on the <a href="skills.html">Skills page</a>.` },
    { match: /service|hire|freelance|offer/i,
      reply: `I offer: Website Development, Landing Pages, Portfolio Sites, Responsive Design, and UI Development. See full list on <a href="services.html">Services</a>.` },
    { match: /contact|reach|email|phone|whatsapp/i,
      reply: `📧 ${config.email}<br>💬 <a href="https://wa.me/${config.whatsapp}" target="_blank">WhatsApp</a><br>Or use the <a href="contact.html">Contact form</a>.` },
    { match: /education|study|college|university|degree/i,
      reply: `I'm currently pursuing a BSCS degree. I completed Matric and Intermediate before that. Full timeline on the <a href="about.html">About page</a>.` },
    { match: /experience|job|work history/i,
      reply: `I work on freelance projects and personal builds while studying. Details on the <a href="about.html">About page</a>.` },
    { match: /certificate|certification/i,
      reply: `View all my certifications in the <a href="certifications.html">gallery</a> — click any card to preview.` },
    { match: /blog|article|post/i,
      reply: `I write about web dev and learning journeys. Browse the <a href="blog.html">blog</a>.` },
    { match: /thank|thanks/i, reply: `You're very welcome! 💙 Feel free to ask anything else.` },
    { match: /hi|hello|hey|salam/i, reply: `Hi there! 👋 How can I help you today?` },
  ];

  const FALLBACK = `I'm not sure about that yet — but you can ask me about my <b>projects</b>, <b>skills</b>, <b>services</b>, or <b>contact info</b>. Or try a quick reply below!`;

  function appendMessage(text, who = 'bot') {
    const div = document.createElement('div');
    div.className = `msg ${who}`;
    div.innerHTML = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const t = document.createElement('div');
    t.className = 'msg bot typing';
    t.id = 'typingIndicator';
    t.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(t);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    document.getElementById('typingIndicator')?.remove();
  }

  function findReply(text) {
    for (const r of RESPONSES) if (r.match.test(text)) return r.reply;
    return FALLBACK;
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;
    appendMessage(text, 'user');
    input.value = '';
    showTyping();
    setTimeout(() => {
      hideTyping();
      appendMessage(findReply(text), 'bot');
    }, 700 + Math.random() * 600);
  }

  function renderQuickReplies() {
    quick.innerHTML = QUICK.map(q => `<button data-q="${q}">${q}</button>`).join('');
    quick.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => handleUserMessage(b.dataset.q));
    });
  }

  // Init
  toggle.addEventListener('click', () => {
    win.classList.toggle('active');
    if (win.classList.contains('active') && !messages.dataset.welcomed) {
      messages.dataset.welcomed = '1';
      showTyping();
      setTimeout(() => {
        hideTyping();
        appendMessage(`Hi! 👋 I'm <b>${config.name}</b>'s AI assistant. Ask me anything about the portfolio!`);
        renderQuickReplies();
      }, 600);
    }
  });
  closeBtn.addEventListener('click', () => win.classList.remove('active'));
  send.addEventListener('click', () => handleUserMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleUserMessage(input.value); });
}
