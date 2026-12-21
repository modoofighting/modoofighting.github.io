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
  nav.classList.remove('is-open');
  menuButton.textContent = '메뉴';
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
}

const pageLinks = document.querySelectorAll('a[href^="#"]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

pageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
});