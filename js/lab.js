/* LAPIS Lab의 동적인 연구 노트 */
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = document.querySelectorAll('.section-title, .section-sub, .card, .skill-group, .cycle-step, .closing-quote .quote-line');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('lab-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach((item) => { item.classList.add('lab-pending'); observer.observe(item); });
  motionPreference.addEventListener('change', (event) => {
    if (event.matches) { revealItems.forEach((item) => item.classList.add('lab-visible')); observer.disconnect(); }
  });
}

const progress = document.querySelector('.reading-progress span');
const navLinks = document.querySelectorAll('.nav-list a');
function updateReadingProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? Math.min(100, window.scrollY / total * 100) : 0) + '%';
  let current = 'home';
  document.querySelectorAll('main > section[id]').forEach((section) => {
    if (section.getBoundingClientRect().top <= 150 && section.id !== 'who') current = section.id;
  });
  navLinks.forEach((link) => {
    if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateReadingProgress, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

const grid = document.querySelector('#npu-grid');
const pattern = Array(9).fill(false);
function updateGrid() {
  grid.querySelectorAll('button').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(pattern[index]));
    button.textContent = pattern[index] ? '●' : '';
  });
}
for (let i = 0; i < 9; i += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', (Math.floor(i / 3) + 1) + '행 ' + (i % 3 + 1) + '열');
  button.addEventListener('click', () => { pattern[i] = !pattern[i]; updateGrid(); });
  grid.append(button);
}
updateGrid();
document.querySelector('#npu-check').addEventListener('click', () => {
  const plus = [1,3,4,5,7], cross = [0,2,4,6,8];
  const isMatch = (indices) => pattern.every((value, i) => value === indices.includes(i));
  document.querySelector('#npu-result').textContent = isMatch(plus) ? '+ 패턴입니다.' : isMatch(cross) ? 'X 패턴입니다.' : '정확한 + 또는 X를 그려 주세요.';
});
document.querySelector('#npu-reset').addEventListener('click', () => {
  pattern.fill(false); updateGrid(); document.querySelector('#npu-result').textContent = '격자를 선택해 패턴을 그려 보세요.';
});
document.querySelector('#quiz-check').addEventListener('click', () => {
  const answer = document.querySelector('input[name="quiz-answer"]:checked');
  document.querySelector('#quiz-result').textContent = !answer ? '답을 선택해 주세요.' : answer.value === 'json' ? '정답입니다. JSON은 데이터를 저장하고 교환하는 형식입니다.' : '다시 생각해 보세요. 힌트는 state.json입니다.';
});
document.querySelector('#scent-check').addEventListener('click', () => {
  const mood = document.querySelector('#scent-choice').value;
  const recommendations = { calm: '차분한 우디와 머스크 향을 살펴보세요.', fresh: '산뜻한 시트러스와 그린 향을 살펴보세요.', warm: '포근한 바닐라와 앰버 향을 살펴보세요.' };
  document.querySelector('#scent-result').textContent = recommendations[mood];
});
const dialog = document.querySelector('#video-dialog');
const video = dialog.querySelector('video');
document.querySelector('#video-open').addEventListener('click', () => dialog.showModal());
document.querySelector('#video-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => video.pause());
const questions = ['인간의 사고와 행동은 어떻게 변화할까?', '지식과 경험을 연결하면 어떤 통찰이 생길까?', 'AI와 사람은 어떻게 함께 창작할 수 있을까?'];
let questionIndex = 0;
document.querySelector('#character-question-button').addEventListener('click', () => {
  questionIndex = (questionIndex + 1) % questions.length;
  document.querySelector('#character-question').textContent = questions[questionIndex];
});

/* 별자리의 점은 움직이고, 가까운 점끼리 선으로 연결합니다. */
const particleCanvas = document.querySelector('.constellation-particles');
if (particleCanvas) {
  const context = particleCanvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const points = [];
  const pointCount = 34;
  let width = 0;
  let height = 0;
  let frame = null;
  let previousTime = 0;
  let pointer = null;
  for (let i = 0; i < pointCount; i += 1) {
    points.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.04, vy: (Math.random() - 0.5) * 0.04, radius: 1 + Math.random() * 1.7 });
  }
  function resizeParticles() {
    const rect = particleCanvas.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.round(width * ratio);
    particleCanvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawParticles(0);
  }
  function drawParticles(delta) {
    context.clearRect(0, 0, width, height);
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const rgb = dark ? '175,205,255' : '43,62,158';
    const range = Math.min(width, height) * 0.34;
    points.forEach((point) => {
      point.x += point.vx * delta; point.y += point.vy * delta;
      if (point.x < 0 || point.x > 1) { point.vx *= -1; point.x = Math.max(0, Math.min(1, point.x)); }
      if (point.y < 0 || point.y > 1) { point.vy *= -1; point.y = Math.max(0, Math.min(1, point.y)); }
    });
    points.forEach((point, i) => {
      const x = point.x * width, y = point.y * height;
      points.slice(i + 1).forEach((other) => {
        const ox = other.x * width, oy = other.y * height;
        const distance = Math.hypot(x - ox, y - oy);
        if (distance < range) {
          context.strokeStyle = `rgba(${rgb},${(1 - distance / range) * 0.55})`;
          context.lineWidth = 0.9;
          context.beginPath(); context.moveTo(x, y); context.lineTo(ox, oy); context.stroke();
        }
      });
      if (pointer) {
        const distance = Math.hypot(x - pointer.x, y - pointer.y);
        if (distance < range) {
          context.strokeStyle = `rgba(${rgb},${(1 - distance / range) * 0.8})`;
          context.beginPath(); context.moveTo(x, y); context.lineTo(pointer.x, pointer.y); context.stroke();
        }
      }
      context.fillStyle = `rgba(${rgb},0.95)`;
      context.beginPath(); context.arc(x, y, point.radius, 0, Math.PI * 2); context.fill();
    });
  }
  function animateParticles(time) {
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
    previousTime = time; drawParticles(delta);
    frame = requestAnimationFrame(animateParticles);
  }
  function syncMotion() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null; previousTime = 0;
    if (reduced.matches) drawParticles(0);
    else frame = requestAnimationFrame(animateParticles);
  }
  const area = particleCanvas.parentElement;
  area.addEventListener('pointermove', (event) => {
    const rect = area.getBoundingClientRect();
    const { clientX, clientY } = event; // 객체 구조분해로 포인터 좌표를 꺼냅니다.
    pointer = { x: clientX - rect.left, y: clientY - rect.top };
    if (reduced.matches) drawParticles(0);
  });
  area.addEventListener('pointerleave', () => { pointer = null; if (reduced.matches) drawParticles(0); });
  area.addEventListener('pointerup', () => { if (pointer && matchMedia('(hover: none)').matches) { pointer = null; if (reduced.matches) drawParticles(0); } });
  window.addEventListener('resize', resizeParticles);
  reduced.addEventListener('change', syncMotion);
  new MutationObserver(() => { if (reduced.matches) drawParticles(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  resizeParticles(); syncMotion();
}
/* 화면이 넓어져도 첫 그룹이 화면을 채우도록 문구를 복제합니다. */
const ticker = document.querySelector('.keyword-ticker');
const tickerGroups = document.querySelectorAll('.keyword-group');
if (ticker && tickerGroups.length === 2) {
  const sequence = tickerGroups[0].querySelector('.keyword-sequence');
  let copies = 0;
  function fillTicker() {
    const unitWidth = sequence.getBoundingClientRect().width;
    if (!unitWidth) return;
    const needed = Math.max(1, Math.ceil(ticker.clientWidth / unitWidth));
    if (needed === copies) return;
    copies = needed;
    tickerGroups[0].replaceChildren(sequence);
    for (let i = 1; i < needed; i += 1) {
      const clone = sequence.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      tickerGroups[0].append(clone);
    }
    tickerGroups[1].replaceChildren(...Array.from(tickerGroups[0].children, (item) => item.cloneNode(true)));
  }
  fillTicker();
  window.addEventListener('resize', fillTicker);
  if (document.fonts) document.fonts.ready.then(fillTicker);
}
