/* LAPIS Lab의 동적인 연구 노트 */
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = document.querySelectorAll('.section-title, .section-sub, .card, .skill-group, .cycle-step');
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
