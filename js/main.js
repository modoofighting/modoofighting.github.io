/* LAPIS Lab | js/main.js */

/* ============================================================
   1. 햄버거 메뉴 토글
   ============================================================ */

// 화면에서 쓸 요소 2개를 찾아서 이름을 붙여 둬요
const menuButton = document.querySelector('.menu-toggle');  // 햄버거 버튼
const nav = document.querySelector('.nav');                  // 메뉴 전체

// ① 이벤트: 햄버거 버튼을 "클릭"하면 안의 일을 해요
menuButton.addEventListener('click', () => {

  // ② 상태: 메뉴에 is-open 클래스를 붙였다 뗐다 해요
  //    toggle은 붙였으면 true(열림), 뗐으면 false(닫힘)를 돌려줘요
  const isOpen = nav.classList.toggle('is-open');

  // ③ 화면 변화: CSS의 .nav.is-open 규칙이 메뉴를 보여 주거나 숨겨요 (style.css)
  //    아래 세 줄은 버튼도 상태에 맞게 바꿔요
  menuButton.textContent = isOpen ? '닫기' : '메뉴';                     // 눈에 보이는 글자
  menuButton.setAttribute('aria-expanded', isOpen);                       // 화면 읽기 프로그램용: 열림 여부
  menuButton.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기'); // 화면 읽기 프로그램용: 버튼 이름
});

// 2. 페이지 안 링크를 누르면 메뉴를 닫고 해당 위치로 이동해요.
function closeMenu() {
  // ② 상태: 메뉴를 닫아요.
  nav.classList.remove('is-open');
  // ③ 화면 변화: 버튼과 접근성 정보를 되돌려요.
  menuButton.textContent = '메뉴';
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
}

const pageLinks = document.querySelectorAll('a[href^="#"]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

pageLinks.forEach((link) => {
  // ① 이벤트: 페이지 안 링크를 선택해요.
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    // ② 상태: 메뉴를 닫아요.
    closeMenu();
    // ③ 화면 변화: 해당 위치로 이동해요.
    target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
});

// 3. Contact: 입력 검사와 Formspree 전송
const contactForm = document.querySelector('#contact-form');
const submitButton = document.querySelector('#submit-button');
const formStatus = document.querySelector('#form-status');
const contactFields = ['name', 'email', 'message'].map((id) => document.getElementById(id));

function validateContactField(field) {
  const value = field.value.trim();
  let error = '';
  if (!value) {
    error = { name: '이름을 입력해 주세요.', email: '이메일을 입력해 주세요.', message: '메시지를 입력해 주세요.' }[field.id];
  } else if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = '이메일 형식을 확인해 주세요. (예: name@example.com)';
  }
  document.getElementById(`${field.id}-error`).textContent = error;
  field.closest('.form-row').classList.toggle('has-error', Boolean(error));
  if (error) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !error;
}

if (contactForm && submitButton && formStatus && contactFields.every(Boolean)) {
  contactForm.noValidate = true;
  const initialFormMessage = formStatus.textContent; // 처음 안내 문구를 기억해요
  contactFields.forEach((field) => {
    // ① 이벤트: 칸을 떠난 뒤부터 입력할 때마다 검사해요.
    field.addEventListener('blur', () => {
      field.dataset.checked = 'true';
      validateContactField(field);
    });
    field.addEventListener('input', () => {
      if (field.dataset.checked !== 'true') return;
      validateContactField(field);
      // 오류를 모두 고치면 아래 안내 문구도 처음 상태로 돌려요.
      if (formStatus.textContent === '입력 내용을 확인해 주세요.'
          && !contactForm.querySelector('.has-error')) {
        formStatus.textContent = initialFormMessage;
      }
    });
  });

  // ① 이벤트: 보내기를 누르면 입력을 확인해요.
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    contactFields.forEach((field) => { field.dataset.checked = 'true'; });
    const results = contactFields.map(validateContactField);
    if (results.includes(false)) {
      formStatus.textContent = '입력 내용을 확인해 주세요.';
      contactFields[results.indexOf(false)].focus();
      return;
    }

    // ② 상태: 전송 중에는 중복 제출을 막아요.
    submitButton.disabled = true;
    formStatus.textContent = '메시지를 보내는 중입니다...';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(contactFields.map((field) => [field.name, field.value.trim()])))
      });
      if (response.ok) {
        // ③ 화면 변화: 성공하면 폼을 비우고 결과를 알려요.
        contactForm.reset();
        contactFields.forEach((field) => { field.dataset.checked = ''; });
        formStatus.textContent = '메시지를 보냈어요. 고맙습니다!';
      } else {
        formStatus.textContent = '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.';
      }
    } catch (error) {
      formStatus.textContent = '보내지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.';
    } finally {
      submitButton.disabled = false;
    }
  });
}


/* 4. 스크롤 위치에 따른 헤더와 맨 위로 버튼 */
const SCROLL_TOP_THRESHOLD = 300;
const HEADER_SCROLL_THRESHOLD = 60;
const scrollTopButton = document.querySelector('#scroll-top');
const siteHeader = document.querySelector('.site-header');

function updateScrollState() {
  // ② 상태: 스크롤 위치가 각 기준을 넘었는지 확인해요.
  const scrollPosition = window.scrollY;
  // ③ 화면 변화: CSS가 클래스에 맞춰 버튼과 헤더를 표시해요.
  scrollTopButton.classList.toggle('is-visible', scrollPosition > SCROLL_TOP_THRESHOLD);
  siteHeader.classList.toggle('is-scrolled', scrollPosition > HEADER_SCROLL_THRESHOLD);
}

// ① 이벤트: 스크롤 하나로 두 상태를 함께 갱신해요.
window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState(); // 새로고침했을 때도 현재 위치를 반영해요.

// ① 이벤트: 맨 위로 버튼을 누르면 이동해요.
scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});


/* 5. 연결 지도가 보이면 한 번 나타내기 */
const connectMap = document.querySelector('#connect-map');
const MAP_SHOW_RATIO = 0.2;

if (connectMap) {
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    connectMap.classList.add('is-visible');
  } else {
    connectMap.classList.add('reveal-pending');
    // ① 이벤트: 연결 지도가 화면과 겹치는지 관찰해요.
    const mapObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= MAP_SHOW_RATIO) {
          // ② 상태: 나타남으로 바꾸고, 다시 관찰하지 않아요.
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
          // ③ 화면 변화: CSS가 연결 지도를 부드럽게 보여 줘요.
        }
      });
    }, { threshold: MAP_SHOW_RATIO });
    mapObserver.observe(connectMap);

    // 관찰 중 움직임 줄이기를 켜도 지도를 바로 보여 줘요.
    reduceMotion.addEventListener('change', (event) => {
      if (event.matches) {
        connectMap.classList.add('is-visible');
        connectMap.classList.remove('reveal-pending');
        mapObserver.unobserve(connectMap);
      }
    });
  }
}


/* 6. 질문 문장을 한 글자씩 보여 주기 */
const typingText = document.querySelector('#typing-text');
const TYPING_DELAY = 80;
const TYPING_SHOW_RATIO = 0.5;

if (typingText) {
  const originalText = typingText.textContent;
  const letters = Array.from(originalText);
  let index = 0;
  let timerId = null;
  let typingStarted = false;
  let typingObserver = null;

  function showFullText() {
    if (timerId !== null) window.clearTimeout(timerId);
    timerId = null;
    typingText.textContent = originalText;
    if (typingObserver) typingObserver.disconnect();
  }

  function typeNextLetter() {
    // ② 상태: 다음에 보여 줄 글자 수를 늘려요.
    index += 1;
    // ③ 화면 변화: 현재까지의 글자를 화면에 표시해요.
    typingText.textContent = letters.slice(0, index).join('');
    if (index < letters.length) timerId = window.setTimeout(typeNextLetter, TYPING_DELAY);
    else timerId = null;
  }

  // ① 이벤트: 질문이 화면에 들어오면 한 번 타이핑해요.
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    typingText.setAttribute('aria-label', originalText);
    typingText.textContent = '';
    typingObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= TYPING_SHOW_RATIO) && !typingStarted) {
        typingStarted = true;
        observer.disconnect();
        typeNextLetter();
      }
    }, { threshold: TYPING_SHOW_RATIO });
    typingObserver.observe(typingText.closest('.question'));
    reduceMotion.addEventListener('change', (event) => {
      if (event.matches) showFullText();
    });
  }
}


/* 7. 첫 화면 제목을 한 글자씩 반복해서 보여 주기 */
const heroTitle = document.querySelector('.hero-title');
const HERO_HOLD = 2800;    // 문장이 완성된 뒤 유지하는 시간(ms)
const HERO_RESTART = 400;  // 다음 반복을 시작하기 전 기다리는 시간(ms)

if (heroTitle) {
  const firstLine = Array.from(heroTitle.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  const accent = heroTitle.querySelector('.hero-title-accent');
  if (firstLine && accent) {
    const firstText = firstLine.textContent.trim();
    const secondText = accent.textContent.trim();
    const heroLetters = [];
    let heroCount = 0;
    let heroTimer = null;
    heroTitle.setAttribute('aria-label', `${firstText} ${secondText}`);

    // 낱말과 글자의 실제 폭을 유지해 타이핑 중에도 줄바꿈과 배치가 바뀌지 않아요.
    function makeHeroLetters(text) {
      const fragment = document.createDocumentFragment();
      for (const part of text.match(/\S+|\s+/g) || []) {
        if (/^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          continue;
        }
        const word = document.createElement('span');
        word.className = 'hero-word';
        for (const letter of Array.from(part)) {
          const span = document.createElement('span');
          span.className = 'hero-letter';
          span.textContent = letter;
          word.append(span);
          heroLetters.push(span);
        }
        fragment.append(word);
      }
      return fragment;
    }

    firstLine.replaceWith(makeHeroLetters(firstText));
    accent.replaceChildren(makeHeroLetters(secondText));

    function showFullHeroTitle() {
      if (heroTimer !== null) window.clearTimeout(heroTimer);
      heroTimer = null;
      heroTitle.classList.remove('is-typing');
      heroLetters.forEach((letter) => letter.classList.add('is-visible'));
    }

    function typeHeroTitle() {
      if (reduceMotion.matches) {
        showFullHeroTitle();
        return;
      }
      heroLetters[heroCount].classList.add('is-visible');
      heroCount += 1;
      if (heroCount < heroLetters.length) {
        heroTimer = window.setTimeout(typeHeroTitle, TYPING_DELAY);
      } else {
        heroTimer = window.setTimeout(startHeroCycle, HERO_HOLD);
      }
    }

    function startHeroCycle() {
      if (heroTimer !== null) window.clearTimeout(heroTimer);
      if (reduceMotion.matches) {
        showFullHeroTitle();
        return;
      }
      heroCount = 0;
      heroTitle.classList.add('is-typing');
      heroLetters.forEach((letter) => letter.classList.remove('is-visible'));
      heroTimer = window.setTimeout(typeHeroTitle, HERO_RESTART);
    }

    // 페이지를 열면 반복하고, 움직임 줄이기 설정에서는 전체 문장을 그대로 보여 줘요.
    if (heroLetters.length) {
      startHeroCycle();
      reduceMotion.addEventListener('change', (event) => {
        if (event.matches) showFullHeroTitle();
        else startHeroCycle();
      });
    }
  }
}


/* 8. 다크 / 라이트 모드 전환 */
const themeButton = document.querySelector('.theme-toggle');
const themeRoot = document.documentElement;
const THEME_KEY = 'lapis-theme';
// 화면에 영향을 주는 대표 상태를 한곳에 둡니다.
const STATE = {
  theme: themeRoot.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  userSelectedTheme: false,
  repositories: [],
  selectedLanguage: null
};
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
try { STATE.userSelectedTheme = ['light', 'dark'].includes(localStorage.getItem(THEME_KEY)); } catch (error) { /* 시스템 설정을 따릅니다. */ }
systemTheme.addEventListener('change', (event) => {
  if (!STATE.userSelectedTheme) {
    STATE.theme = event.matches ? 'dark' : 'light';
    applyTheme();
  }
});

function applyTheme() {
  // ③ 화면 변화: 테마와 버튼 설명을 상태에 맞춰 바꿔요.
  const isDark = STATE.theme === 'dark';
  themeRoot.setAttribute('data-theme', STATE.theme);
  themeRoot.classList.toggle('theme-dark', isDark);
  // 현재 모드가 아니라 클릭 후 전환될 모드를 아이콘으로 보여 줘요.
  themeButton.textContent = isDark ? '☀️' : '🌙';
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
}

if (themeButton) {
  applyTheme();
  // ① 이벤트: 버튼을 누르면
  themeButton.addEventListener('click', () => {
    // ② 상태: 현재 테마를 반대로 바꿔요.
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    STATE.userSelectedTheme = true;
    try { localStorage.setItem(THEME_KEY, STATE.theme); } catch (error) { /* 현재 화면은 전환해요. */ }
    applyTheme();
  });
}

/* 9. 코디세이 과제의 GitHub 저장소와 언어별 필터 */
const repoList = document.querySelector('#repo-list');
const repoFilters = document.querySelector('#repo-filters');
const repoStatus = document.querySelector('#repo-status');
const retryButton = document.querySelector('#retry-button');

// 과제 이름과 실제 작업 내용은 각 저장소 README를 바탕으로 작성했습니다.
const codysseyTasks = new Map([
  ['E1-1', {
    title: '개발 워크스테이션 구축',
    summary: 'WSL2 Ubuntu에서 터미널과 파일 권한을 실습하고 Docker로 컨테이너를 실행했습니다. Dockerfile, 바인드 마운트, 볼륨 영속성, Git·GitHub 연동을 확인했습니다.',
    tools: 'WSL2 Ubuntu · Docker · Git'
  }],
  ['E1-2', {
    title: '코디세이 기술 탐험 퀴즈',
    summary: 'Python 터미널에서 퀴즈를 풀고 문제를 추가하거나 조회할 수 있게 만들었습니다. Quiz와 QuizGame으로 역할을 나누고 문제와 최고 점수를 state.json에 저장했습니다.',
    tools: 'Python · JSON · Git'
  }],
  ['E1-3', {
    title: 'Mini NPU Simulator',
    summary: 'Python에서 입력과 필터의 곱을 누적하는 MAC 연산으로 +와 X를 판별했습니다. 여러 크기의 JSON 데이터를 일괄 처리하고 입력 크기별 연산 시간을 비교했습니다.',
    tools: 'Python · JSON · MAC 연산'
  }]
]);
function createRepoCard({ name, language, stargazers_count, html_url }) {
  const { title, summary, tools } = codysseyTasks.get(name);
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.repo = name;
  // 템플릿에 고정된 HTML 구조를 두고 API 데이터는 텍스트로 채웁니다.
  card.innerHTML = `
    <h4 class="card-title"></h4>
    <p class="card-text"></p>
    <p class="card-meta"></p>
    <p class="card-meta"></p>
    <a class="card-link" target="_blank" rel="noopener noreferrer"></a>
  `;
  const [heading, body, stack, meta, link] = card.children;
  heading.textContent = `${name} · ${title}`;
  body.textContent = summary;
  stack.textContent = `실습 기술 ${tools}`;
  meta.textContent = `GitHub 주요 언어 ${language || '미지정'} · ★ ${stargazers_count}`;
  link.href = html_url;
  link.textContent = `${name} 과제 README 보기 →`;
  return card;
}

function renderRepositories() {
  const visible = STATE.selectedLanguage === null
    ? STATE.repositories
    : STATE.repositories.filter(({ language }) => language === STATE.selectedLanguage);
  repoStatus.textContent = visible.length
    ? `코디세이 과제 ${visible.length}개`
    : '표시할 프로젝트가 없습니다.';
  repoList.replaceChildren(...visible.map(createRepoCard));

  [...repoFilters.children].forEach((button, index) => {
    const active = index === 0 ? STATE.selectedLanguage === null : button.textContent === STATE.selectedLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function renderFilters() {
  const languages = [...new Set(STATE.repositories.map(({ language }) => language).filter(Boolean))].sort();
  if (!STATE.repositories.length) return;
  repoFilters.replaceChildren(...[null, ...languages].map((language) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = language ?? '전체';
    button.addEventListener('click', () => {
      STATE.selectedLanguage = language;
      renderRepositories();
    });
    return button;
  }));
}

const REPO_REQUEST_TIMEOUT_MS = 12000;

async function fetchCodysseyRepositories() {
  const found = new Map();
  for (let page = 1; ; page += 1) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REPO_REQUEST_TIMEOUT_MS);
    let response;
    let batch;
    try {
      response = await fetch(`https://api.github.com/users/modoofighting/repos?per_page=100&page=${page}`, {
        signal: controller.signal
      });
      if (!response.ok) {
        const error = new Error(`GitHub API: ${response.status}`);
        error.status = response.status;
        throw error;
      }
      batch = await response.json();
    } finally {
      window.clearTimeout(timeoutId);
    }
    if (!Array.isArray(batch)) throw new Error('잘못된 저장소 응답');
    for (const repo of batch) {
      if (codysseyTasks.has(repo.name)) found.set(repo.name, repo);
    }
    if (found.size === codysseyTasks.size || batch.length < 100) break;
  }
  return [...codysseyTasks.keys()].filter((name) => found.has(name)).map((name) => found.get(name));
}

async function loadRepositories() {
  repoList.setAttribute('aria-busy', 'true');
  repoStatus.textContent = '저장소를 불러오는 중...';
  retryButton.hidden = true;
  repoList.replaceChildren();
  repoFilters.replaceChildren();

  try {
    STATE.repositories = await fetchCodysseyRepositories();
    STATE.selectedLanguage = null;
    renderFilters();
    renderRepositories();
  } catch (error) {
    repoStatus.textContent = error?.name === 'AbortError'
      ? `GitHub API 응답이 ${REPO_REQUEST_TIMEOUT_MS / 1000}초 안에 도착하지 않아 요청을 중단했습니다. 잠시 후 다시 시도해 주세요.`
      : [403, 429].includes(error?.status)
      ? `프로젝트를 불러올 수 없습니다. GitHub API 요청이 제한되었습니다 (${error.status}). 잠시 후 다시 시도해 주세요.`
      : '프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.';
    retryButton.hidden = false;
  } finally {
    repoList.setAttribute('aria-busy', 'false');
  }
}

if (repoList && repoFilters && repoStatus && retryButton) {
  retryButton.addEventListener('click', loadRepositories);
  loadRepositories();
}
