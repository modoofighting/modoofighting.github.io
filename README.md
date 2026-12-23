# LAPIS Lab | 생각을 연결하고, 가능성을 구현하다

![LAPIS Lab 첫 화면: 생각을 연결하고, 가능성을 구현하다](images/screenshots/lapis-live-server-current.jpg)

심리학·과학·철학·기술에 대한 관심과 학습 프로젝트, 콘텐츠를 한곳에 소개하는 개인 포트폴리오입니다. 아이디어를 글과 화면으로 정리하고, HTML·CSS·JavaScript를 직접 연습하면서 공개 사이트까지 만드는 과정을 담았습니다.

- **배포 URL:** [https://modoofighting.github.io/](https://modoofighting.github.io/)
- **저장소:** [modoofighting.github.io](https://github.com/modoofighting/modoofighting.github.io)
- **사용 기술:** HTML5, CSS3, 바닐라 JavaScript(ES6+), 외부 라이브러리 없음
- **도구 · 서비스:** VS Code, Live Server, Git, GitHub Pages, GitHub REST API, Formspree, Google Fonts

| 데스크톱 화면 | 모바일 화면 | 다크 모드 현재 화면 |
| --- | --- | --- |
| ![데스크톱 메인 화면 시안](images/screenshots/desktop.png) | ![모바일 메인 화면 시안](images/screenshots/mobile.png) | ![현재 공개 사이트의 다크 모드 화면](images/screenshots/dark-current.jpg) |

## 목차

1. [과제 목표를 내 코드로 설명하기](#1-과제-목표를-내-코드로-설명하기)
2. [기능 요구 사항 대조](#2-기능-요구-사항-대조)
3. [보너스 과제](#3-보너스-과제)
4. [사이트에서 직접 확인하는 순서](#4-사이트에서-직접-확인하는-순서)
5. [만든 과정](#5-만든-과정)
6. [파일 구성](#6-파일-구성)
7. [평가 문항](#7-평가-문항)

> 코드 링크를 누르면 GitHub에서 해당 줄이 표시된 채로 열립니다. 줄 번호는 이 README와 같은 커밋의 코드 기준입니다.

---

## 1. 과제 목표를 내 코드로 설명하기

### 1-1. 시맨틱 태그를 쓰는 이유와 구조를 설계한 기준

시맨틱 태그는 이름만 봐도 영역의 역할이 드러나서, 검색 엔진과 화면 읽기 프로그램이 구조를 이해하고 사람도 코드를 읽기 쉽습니다. 구조는 **"이 영역이 무슨 역할인가"**를 먼저 묻고 그 이름을 가진 태그를 골랐고, 섹션은 방문자가 읽는 순서대로 놓았습니다: 나는 누구인가(Home) → 무엇을 탐구하나(About) → 무엇을 쓰나(Skills) → 무엇을 만들었나(Projects) → 어떻게 생각하나(Journal) → 어떻게 나누나(Contents) → 연락(Contact).

| 사이트에서 보이는 곳 | 태그 | 코드 |
| --- | --- | --- |
| 맨 위 로고 · 메뉴 · 버튼 줄 | `<header>`, 메뉴는 `<nav aria-label="주요 메뉴">` | [index.html 23~50](index.html#L23-L50) |
| Home부터 Contact까지 본문 | `<main>` (하나만) | [52](index.html#L52) |
| Home, About, Skills 같은 주제 구역 | 제목과 연결한 `<section aria-labelledby="…">` | [About 159](index.html#L159) |
| 프로젝트 · 관심 분야 카드 | 하나만 떼어 내도 뜻이 통하는 `<article>` | JS가 만드는 카드도 `article` |
| 맨 아래 저작권 · 소셜 링크 | `<footer>`, 소셜 링크는 이름을 붙인 `<nav>` | [486](index.html#L486) |

```html
<header class="site-header">
  <nav class="nav" aria-label="주요 메뉴">…</nav>
</header>
<main>
  <section id="home" class="hero">…</section>
  <section id="projects" aria-labelledby="projects-title">…</section>
</main>
<footer class="site-footer">…</footer>
```

### 1-2. Flexbox와 Grid의 차이, 선택 기준

**Flexbox**는 한 방향(가로 또는 세로)으로 줄을 세우고 간격·정렬을 맞출 때, **Grid**는 가로와 세로 칸을 함께 맞추는 2차원 배치에 씁니다.

| 사이트에서 보이는 곳 | 방식 | 고른 이유 |
| --- | --- | --- |
| 헤더(로고 왼쪽, 메뉴 · 버튼 오른쪽) | Flexbox | 한 줄에 놓고 양 끝으로 보내면 됩니다. |
| 메뉴 목록 | Flexbox | 모바일은 세로, 1024px부터 가로로 방향만 바꿉니다. |
| [문의 폼](css/style.css#L505) | Flexbox (세로) | 칸을 위에서 아래로 쌓기만 하면 됩니다. |
| 카드 안쪽 | Flexbox (세로) | 제목 · 설명 · 링크를 쌓고 링크를 맨 아래에 붙입니다. |
| [Projects 카드 목록](css/style.css#L427-L431) | Grid (`auto-fit` + `minmax`) | 여러 줄 여러 칸의 크기를 맞추고, 화면 너비에 따라 칸 수가 저절로 바뀝니다. |
| [About](css/style.css#L366), Skills, 키워드 | Grid | 사진과 글의 비율, 칸 수를 정합니다. |

### 1-3. querySelector로 선택하고 addEventListener로 연결하는 흐름

1. `querySelector` / `querySelectorAll`로 CSS 선택자 그대로 요소를 찾습니다.
2. `addEventListener`로 "이 일이 일어나면 이 함수를 실행"하도록 연결합니다.
3. 함수 안에서 `classList`나 `textContent`로 화면을 바꿉니다.

```js
const menuButton = document.querySelector('.menu-toggle');      // ① 찾기
menuButton.addEventListener('click', () => {                    // ② 연결
  const isOpen = nav.classList.toggle('is-open');               // ③ 화면 바꾸기
  menuButton.textContent = isOpen ? '닫기' : '메뉴';
});
```

[main.js 9~23](js/main.js#L9-L23) · `onclick` 속성은 쓰지 않았습니다. HTML은 구조만, 동작은 JavaScript에만 두고, 같은 요소에 처리기를 여러 개 걸거나 `{ passive: true }` 같은 옵션을 쓸 수 있기 때문입니다.

| 비교 | `onclick` 속성 | `addEventListener` |
| --- | --- | --- |
| 쓰는 곳 | HTML 안에 동작이 섞임 | JavaScript 파일에만 |
| 여러 개 | 하나만, 새로 쓰면 덮어씀 | 같은 이벤트에 여러 개 |
| 옵션 | 없음 | `{ passive: true }`, `{ once: true }` |

### 1-4. 화살표 함수, 구조분해 할당, map / filter

| 문법 | 왜 필요한가 | 내 코드 |
| --- | --- | --- |
| 화살표 함수 | 이벤트나 `map` · `filter`에 넘기는 짧은 함수를 한 줄로 씁니다. | `repositories.filter(({ language }) => …)` [368](js/main.js#L368) |
| 구조분해 할당 | 값이 수십 개인 저장소 정보에서 카드에 쓸 네 개만 이름 붙여 꺼냅니다. 함수 첫 줄만 봐도 무엇을 쓰는지 보입니다. | 객체 [342](js/main.js#L342) · 배열 [355](js/main.js#L355) · 포인터 좌표 [lab.js 153](js/lab.js#L153) |
| `map` | 배열의 모든 값을 바꿔 새 배열을 만듭니다. 저장소 배열 → 카드 요소 배열 | [372](js/main.js#L372) |
| `filter` | 조건에 맞는 것만 골라 새 배열을 만듭니다. 고른 언어의 저장소만 | [368](js/main.js#L368) |
| `forEach` | 하나씩 돌며 일만 합니다. 필터 버튼마다 눌림 표시 | [374](js/main.js#L374) |
| 템플릿 리터럴 | 여러 줄 HTML과 `${값}`을 그대로 씁니다. 카드 틀 생성 | [348](js/main.js#L348) |

```js
function createRepoCard({ name, language, stargazers_count, html_url }) {   // 객체 구조분해
  …
  card.innerHTML = `<h4 class="card-title"></h4> …`;                        // 템플릿 리터럴
  const [heading, body, stack, meta, link] = card.children;                  // 배열 구조분해
  heading.textContent = `${name} · ${title}`;                                // 값은 textContent로
}
repoList.replaceChildren(...visible.map(createRepoCard));                    // map: 데이터 → 카드
```

카드 틀만 `innerHTML`로 만들고 GitHub에서 온 값은 `textContent`로 채워, 바깥 데이터에 HTML이 섞여 있어도 글자로만 보입니다.

### 1-5. fetch와 async/await, 로딩 · 성공 · 실패를 UI로

`fetch`로 [GitHub API](js/main.js#L407)를 부르고 `await`로 답을 기다립니다. 기다리는 동안에도 스크롤과 메뉴는 그대로 동작합니다.

| 상태 | 화면 | 코드 |
| --- | --- | --- |
| 로딩 | "저장소를 불러오는 중...", 카드 영역 `aria-busy="true"` | [429~433](js/main.js#L429-L433) |
| 성공 | "코디세이 과제 3개", 언어 버튼, 카드 리스트 | [436~439](js/main.js#L436-L439) |
| 빈 상태 | "표시할 프로젝트가 없습니다." | [369~371](js/main.js#L369-L371) |
| 에러 | "프로젝트를 불러올 수 없습니다…" + "다시 시도" 버튼. 403·429는 "요청이 제한되었습니다"와 번호를 함께 안내 | [440~446](js/main.js#L440-L446) |

응답 번호가 실패이면 번호를 붙여 직접 `throw`하고([410~414](js/main.js#L410-L414)), 인터넷 오류는 `fetch`가 실패해 둘 다 `catch`로 갑니다. `finally`는 성공 · 실패 모두 로딩 표시를 끝냅니다. 응답이 12초 안에 오지 않으면 `AbortController`로 요청을 중단하고 별도의 안내와 "다시 시도" 버튼을 보여 줍니다([397~418](js/main.js#L397-L418)). 로그인 없는 GitHub API는 1시간에 60번까지 요청할 수 있습니다.

![프로젝트 카드와 언어 필터](images/screenshots/lapis-codyssey-projects.jpg)

### 1-6. 하나의 기능: 이벤트 → 상태 변경 → DOM 업데이트

다크 모드를 예로 들면 세 단계가 이렇게 이어집니다. 코드 주석에도 ①②③으로 표시했습니다.

| 단계 | 사이트에서 | 코드 |
| --- | --- | --- |
| ① 이벤트 | 테마 버튼을 누름 | [309](js/main.js#L309) `addEventListener('click', …)` |
| ② 상태 변경 | (눈에 보이지 않음) `STATE.theme`이 `'dark'` ↔ `'light'`로 바뀌고 `localStorage`에 저장됨 | [311~313](js/main.js#L311-L313) |
| ③ DOM 업데이트 | 사이트 전체 색과 버튼 글자가 바뀜 | [297~304](js/main.js#L297-L304) `applyTheme()` |

화면에 영향을 주는 대표 상태는 [`STATE` 객체](js/main.js#L282-L287) 하나에 모았습니다.

```js
const STATE = {
  theme: …,                 // 지금 테마
  userSelectedTheme: false, // 직접 골랐는지
  repositories: [],         // GitHub에서 받은 과제 저장소
  selectedLanguage: null    // 고른 언어 (null이면 전체)
};
```

값이 여기저기 따로 있으면 어디서 바뀌는지 찾기 어렵고 같은 값을 두 곳에서 따로 기억하다 어긋날 수 있습니다. 지금은 이벤트 처리기와 그리는 함수가 같은 `STATE`를 읽고 바꿉니다. 바닐라 JavaScript에서는 객체를 바꿔도 화면이 저절로 다시 그려지지 않아서, 상태를 바꾼 뒤 `applyTheme()`이나 `renderRepositories()`를 직접 부릅니다. React는 이 "상태가 바뀌면 다시 그리기"를 자동으로 해 줍니다.

---

## 2. 기능 요구 사항 대조

✅ 요구대로 구현 · 🔸 요구와 다르게 구현(이유 기재)

### 2-1. 프로젝트 기본 구성

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| `index.html`, `css/`, `js/`, `images/` 분리 | ✅ | [6. 파일 구성](#6-파일-구성) |
| 외부 CSS · JS 연결 | ✅ | [`css/style.css`](css/style.css), [`css/lab.css`](css/lab.css), [`js/theme.js`](js/theme.js), [`js/main.js`](js/main.js), [`js/lab.js`](js/lab.js)를 [`index.html`](index.html)에서 연결 |
| VS Code + Live Server | ✅ | 아래 첫 화면과 [Live Server 확인](#live-server-실행-확인) |

![Live Server로 처음 안녕하세요를 표시한 작업 화면](images/screenshots/first-live-server.png)

*초기 실습 화면: Live Server 주소와 첫 HTML 출력 결과.*

### 2-2. HTML 구조 (시맨틱 마크업)

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| `header`, `nav`, `main`, `section`, `article`, `footer` | ✅ | header 1 · nav 2 · main 1 · section 여러 개 · article(카드) · footer 1 |
| Hero (인사말, CTA) | ✅ | "안녕하세요, Lapis입니다." + "프로젝트 보기" · "콘텐츠 보기" 버튼 [56~](index.html#L56) |
| About (자기소개, 프로필 이미지) | ✅ | [159](index.html#L159) |
| Skills (기술 스택) | ✅ | [208](index.html#L208) |
| Projects (GitHub API 카드) | ✅ | [252](index.html#L252), 코디세이 과제 카드 [256](index.html#L256) |
| Contact (문의 폼) | ✅ | [427](index.html#L427) |
| Footer (저작권, 소셜 링크) | ✅ | [486](index.html#L486) |
| 섹션 앵커 링크 | ✅ | `<a href="#about">` ↔ `<section id="about">` [29~39](index.html#L29-L39) |
| 의미 있는 `alt` | ✅ | 프로필 이미지 `alt="책과 고양이 곁에 앉아 있는 라피스 캐릭터"` |
| `label` for-id 연결 | ✅ | 이름 · 이메일 · 메시지 [441](index.html#L441) · [448](index.html#L448) · [455](index.html#L455) |

Hero와 About 사이에는 탐구 영역을 연결한 **WHO I AM**, Projects와 Contact 사이에는 **Journal**, **Contents** 섹션을 더했습니다.

### 2-3. CSS 스타일링 (레이아웃 & 반응형)

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| 외부 스타일시트 [`css/style.css`](css/style.css) | ✅ | 꾸미는 효과는 [`css/lab.css`](css/lab.css)로 분리 |
| `:root`로 색상 · 폰트 · 간격 | ✅ | [style.css 8](css/style.css#L8) |
| 다크 모드 변수 `[data-theme="dark"]` | 🔸 | 다크 변수는 [`.theme-dark`](css/style.css#L41)에 정의했습니다. 테마를 바꿀 때 `<html>`에 `data-theme="dark"`와 `.theme-dark`가 함께 붙고, CSS는 `.theme-dark`로 색 변수를 바꿉니다. |
| 네비게이션 Flexbox (로고 왼쪽, 메뉴 오른쪽) | ✅ | `.site-header` [141](css/style.css#L141) |
| Projects 카드 Grid (`auto-fit`, `minmax`) | ✅ | [427~431](css/style.css#L427-L431) |
| 모바일 퍼스트 | ✅ | 아래 설명 |
| 브레이크포인트 768px · 1024px | ✅ | [622](css/style.css#L622) · [645](css/style.css#L645) |
| 모바일에서 메뉴 숨김 + 햄버거 버튼 | ✅ | 1024px 미만에서 ☰ 버튼 [187~234](css/style.css#L187-L234) |
| 버튼 · 카드 hover + transition | ✅ | `@media (hover: hover)` 안에서만 hover 적용 [696~](css/style.css#L696) |
| 카드 box-shadow | ✅ | 카드에 마우스를 올리면 떠오르는 그림자 [711~715](css/style.css#L711-L715) |

**CSS 변수의 이점:** 색 · 글꼴 · 간격에 `--color-bg` 같은 이름을 붙여 한곳에 모았기 때문에, 한 줄만 고치면 사이트 전체에 같은 값이 반영되고 다크 모드는 같은 이름의 값만 바꿔 끼우면 됩니다.

| 변수 묶음 | 예시 | 적용 예 |
| --- | --- | --- |
| 색상 | `--color-bg`, `--color-text`, `--color-primary` | 본문 배경·글자, 버튼과 링크 |
| 글꼴 | `--font-title`, `--font-body`, `--font-logo` | 제목·본문·로고 |
| 크기·간격 | `--header-h`, `--max-width`, `--gutter` | 고정 헤더, 콘텐츠 폭, 좌우 여백 |
| 모양·속도 | `--radius`, `--speed` | 카드 모서리와 전환 애니메이션 |

**모바일 퍼스트:** [`index.html`](index.html)에는 `width=device-width, initial-scale=1.0` viewport 설정이 있습니다. 좁은 화면을 기본 진입점으로 삼아 한 열과 접힌 메뉴로 단순하게 시작하고, 768px에서 소개 · 기술 · 카드 영역을 두세 열로, 1024px에서 메뉴를 가로로 펼치고 콘텐츠 폭과 여백을 키웁니다. 큰 화면용 배치를 작은 화면에서 다시 덮어쓰는 일을 줄이려는 선택이며, [`css/lab.css`](css/lab.css)도 같은 방식으로, 기본은 한 열이고 `min-width` 조건에서만 넓힙니다. CSS 규칙은 전부 내려받으므로 미디어 쿼리가 다운로드량을 줄인다고 보지는 않습니다.

<img src="images/screenshots/mobile.png" alt="모바일 너비로 작업 중 확인한 메인 화면" width="300">

*390px 모바일 화면: 한 열 배치와 접힌 메뉴.*

### 2-4. JavaScript 기초 (DOM & 이벤트)

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| `defer`로 연결 | ✅ | [`js/main.js`](js/main.js), [`js/lab.js`](js/lab.js). [`js/theme.js`](js/theme.js)는 새로고침 때 색이 깜빡이지 않게 화면을 그리기 전에 먼저 실행 |
| `var` 없이 `const`, `let` | ✅ | `js/` 세 파일에 `var` 없음 |
| `onclick` 없이 `addEventListener` | ✅ | [`index.html`](index.html)에 `onclick` 없음 |
| `querySelector`, `querySelectorAll` | ✅ | [main.js 9](js/main.js#L9) · [35](js/main.js#L35) |
| `textContent`, `innerHTML` | ✅ | 카드 틀은 `innerHTML`, 데이터는 `textContent` [348~361](js/main.js#L348-L361) |
| `classList.add` · `remove` · `toggle` | ✅ | `toggle` [16](js/main.js#L16), `remove` [28](js/main.js#L28), `add` [163](js/main.js#L163) |
| `click`, `submit`, `scroll`, `input` | ✅ | [12](js/main.js#L12) · [95](js/main.js#L95) · [146](js/main.js#L146) · [83](js/main.js#L83) |
| `event.preventDefault()` | ✅ | 링크 순간이동 막기 [45](js/main.js#L45), 폼 새로고침 막기 [96](js/main.js#L96) |

### 2-5. 인터랙션 구현

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| 햄버거 메뉴 토글 (`classList.toggle('active')`) | 🔸 | `classList.toggle('is-open')`으로 열고 닫습니다. 상태 클래스 이름을 `is-open`, `is-visible`, `is-scrolled`처럼 `is-`로 통일했고, 방식은 같습니다. 아이콘(☰ ↔ ✕), 화면 읽기용 이름, `aria-expanded`도 바뀝니다. [12~23](js/main.js#L12-L23) |
| 부드러운 스크롤 | ✅ | `scrollIntoView({ behavior: 'smooth' })`, 모바일에서는 이동하며 메뉴를 닫음 [49](js/main.js#L49) |
| 스크롤 탑 버튼 | ✅ | 300px 초과에서 표시, 클릭 시 맨 위로 [131~152](js/main.js#L131-L152) |
| 네비게이션 스타일 변경 | ✅ | 60px 초과에서 헤더 `is-scrolled` |
| 다크 모드 + localStorage 유지 | ✅ | `lapis-theme`에 저장, 새로고침 후 유지 [309~315](js/main.js#L309-L315) |
| 스크롤 애니메이션 (Intersection Observer) | ✅ | 연결 지도가 20% 보이면 나타나고 감시 종료 [158~188](js/main.js#L158-L188) |

**기준값**

| 기능 | 기준값 | 코드의 이름 |
| --- | --- | --- |
| 스크롤 탑 버튼 | 300px | `SCROLL_TOP_THRESHOLD` |
| 네비게이션 스타일 변경 | 60px | `HEADER_SCROLL_THRESHOLD` |
| 스크롤 애니메이션 | threshold 0.2 | `MAP_SHOW_RATIO` |

기기에서 "움직임 줄이기"를 켜면 등장 효과, 타이핑, 부드러운 스크롤을 끄고 내용을 바로 보여 줍니다.

### 2-6. 폼 UX

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| 이름 · 이메일 · 메시지 폼 | ✅ | Contact 섹션 |
| 필수값 검증 | ✅ | 빈칸이면 "이름을 입력해 주세요." 등 [62~63](js/main.js#L62-L63) |
| 이메일 형식 검증 | ✅ | 정규식 검사, "이메일 형식을 확인해 주세요." [64~65](js/main.js#L64-L65) |
| 에러 메시지를 입력 필드 근처에 | ✅ | 칸 바로 아래 표시, 테두리 빨강, `aria-invalid` [67~70](js/main.js#L67-L70) |
| `preventDefault` + 성공 메시지 | ✅ | 새로고침을 막고 전체 재검사, 성공 시 "메시지를 보냈어요. 고맙습니다!" [95~118](js/main.js#L95-L118) |

칸을 한 번 빠져나가면(blur) 검사하고, 그 뒤로는 글자를 입력할 때마다(input) 다시 검사합니다. 처음부터 오류가 뜨지 않게 하려는 선택입니다. 보낼 때 틀린 칸이 있으면 첫 오류 칸으로 이동합니다. 오류를 모두 고치면 버튼 아래 "입력 내용을 확인해 주세요."도 처음 안내 문구로 돌아갑니다.

### 2-7. ES6+ 문법 & 배열 메서드

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| 화살표 함수 | ✅ | 이벤트 처리기, `map` · `filter` 콜백 |
| 템플릿 리터럴로 HTML 동적 생성 | ✅ | 카드 틀 [348](js/main.js#L348) |
| 구조분해 할당 (객체 / 배열) | ✅ | [342](js/main.js#L342) · [343](js/main.js#L343) · [355](js/main.js#L355) |
| `map`: GitHub 데이터 → 카드 | ✅ | [372](js/main.js#L372) |
| `filter`: 조건에 맞는 프로젝트 | ✅ | 언어 필터 [368](js/main.js#L368) |
| `forEach`: 배열 순회 | ✅ | [38](js/main.js#L38) · [374](js/main.js#L374) |

### 2-8. 비동기 처리 & API 연동

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| `fetch` + `async/await` | ✅ | [399~426](js/main.js#L399-L426) |
| 엔드포인트 `https://api.github.com/users/{아이디}/repos` | ✅ | `/users/modoofighting/repos?per_page=100&page=…`, 저장소가 100개를 넘으면 다음 페이지까지 |
| 로딩 · 성공 · 에러(+재시도) · 빈 상태 | ✅ | [1-5 표](#1-5-fetch와-asyncawait-로딩--성공--실패를-ui로) |
| `try/catch` | ✅ | [435~449](js/main.js#L435-L449) |

GitHub 저장소 중 코디세이 과제 세 개만 과제 순서대로 표시합니다. 과제 요약은 각 저장소 README를 바탕으로 작성했고, 주요 언어 · 별 수 · 주소는 API가 반환한 값입니다.

| 과제 | 작업 내용 |
| --- | --- |
| [E1-1](https://github.com/modoofighting/E1-1#readme) | WSL2 Ubuntu·Docker·Git으로 개발 환경을 구성하고 컨테이너와 데이터 저장을 실습했습니다. |
| [E1-2](https://github.com/modoofighting/E1-2#readme) | Python으로 터미널 퀴즈를 구현하고 JSON에 문제와 최고 점수를 저장했습니다. |
| [E1-3](https://github.com/modoofighting/E1-3#readme) | Python으로 MAC 연산을 구현해 +와 X 패턴을 판별하고 입력 크기별 연산 시간을 비교했습니다. |

### 2-9. 상태 관리 패턴

다섯 가지 "상태 → 렌더링" 흐름이 있습니다.

| 흐름 | ① 이벤트 | ② 상태 변경 | ③ 화면 업데이트 |
| --- | --- | --- | --- |
| 다크 모드 (예시 1) | 테마 버튼 클릭 | `STATE.theme` 전환 + 저장 | `applyTheme()` → `.theme-dark` · `data-theme` → 전체 색, 버튼 글자 |
| API 호출 (예시 2) | 페이지 열림, 다시 시도 클릭 | 로딩 → 성공 · 빈 · 에러, `STATE.repositories` | 상태 문구, 카드, 다시 시도 버튼 |
| 폼 입력 (예시 3) | blur · input · submit | 칸마다 오류 문구 결정 | 오류 문구 표시 · 숨김, `has-error`, `aria-invalid` |
| 언어 필터 (예시 4) | 필터 버튼 클릭 | `STATE.selectedLanguage` | `renderRepositories()` → 카드 목록, 눌린 버튼 |
| 햄버거 메뉴 | 메뉴 버튼 클릭 | `is-open` 있음 / 없음 | 메뉴 보임 · 숨김, 버튼 아이콘 |

| 상태 | 갱신 이벤트 | 화면 반영 함수 |
| --- | --- | --- |
| `STATE.theme` | 테마 버튼 클릭 또는 저장된 선택이 없는 상태의 시스템 테마 변경 | `applyTheme()` |
| `STATE.repositories` | GitHub API 응답 성공 | `renderFilters()`, `renderRepositories()` |
| `STATE.selectedLanguage` | 언어 필터 버튼 클릭 | `renderRepositories()` |

### 2-10. 배포

| 요구 | 상태 | 구현 |
| --- | --- | --- |
| GitHub Pages 배포 | ✅ | [https://modoofighting.github.io/](https://modoofighting.github.io/) |
| 배포 URL에서 모든 기능 동작 | ✅ | [4. 사이트에서 직접 확인하는 순서](#4-사이트에서-직접-확인하는-순서) |
| README: 설명, 사용 기술, 배포 URL, 스크린샷 | ✅ | 이 문서 맨 위 |

---

## 3. 보너스 과제

| 보너스 항목 | 현황 | 작업 내용 |
| --- | --- | --- |
| 프로젝트 언어별 필터 | 완료 | API가 준 언어를 모아 전체 · HTML · Python 버튼을 만들고 `filter`로 카드를 거릅니다. [381~395](js/main.js#L381-L395) |
| Hero 타이핑 효과 | 완료 | 첫 화면 제목을 한 글자씩 표시합니다. 줄바꿈과 강조 색을 유지하고, 움직임 줄이기 설정이면 문장을 바로 보여 줍니다. |
| 폼 실제 전송 | 완료 | Formspree로 JSON을 전송합니다. 첫 테스트 메시지는 스팸으로 분류되어 `Not Spam`으로 옮겼고, 이후 공개 사이트에서 보낸 메시지가 연결된 Gmail 받은편지함에 도착한 것을 확인했습니다. |
| 시스템 다크 모드 감지 | 완료 | 저장된 선택이 없으면 `prefers-color-scheme`을 따르고 시스템 설정 변경에도 반응합니다. 버튼으로 직접 고르면 그 선택을 우선합니다. [288~295](js/main.js#L288-L295) |

---

## 4. 사이트에서 직접 확인하는 순서

개발자 도구 없이 [배포 사이트](https://modoofighting.github.io/) 화면만으로 확인할 수 있습니다.

1. **반응형:** 브라우저 창 오른쪽 끝을 끌어 좁힙니다. 1024px보다 좁아지면 메뉴가 ☰ 버튼 안으로 들어가고, 카드가 3칸 → 2칸 → 1칸으로 줄어듭니다. 휴대폰으로 열어도 확인할 수 있습니다.
2. **햄버거 메뉴:** 좁은 화면에서 ☰를 누르면 펼쳐지고 아이콘이 ✕로 바뀝니다. About을 누르면 메뉴가 닫히며 부드럽게 이동합니다.
3. **다크 모드:** 헤더의 테마 버튼을 누르고 새로고침합니다. 탭을 닫았다 다시 열어도 고른 모드가 남습니다.
4. **스크롤:** 조금 내리면 헤더 모양이 바뀌고, 더 내리면 오른쪽 아래 ↑ 버튼이 나타납니다. WHO I AM의 연결 지도는 화면에 들어오면 나타납니다.
5. **GitHub API:** 새로고침 직후 "저장소를 불러오는 중..." → "코디세이 과제 3개"와 카드가 나타납니다. Python을 누르면 Python 과제만, 전체를 누르면 다시 3개가 보입니다.
6. **상태 확인:** 테마와 Python을 누른 뒤 새로고침하면 테마는 그대로이고 언어는 "전체"로 돌아옵니다. 테마는 `localStorage`에도 저장하지만 `STATE`는 페이지가 열려 있는 동안만 값을 기억하기 때문입니다.
7. **폼:** Contact에서 이름을 비운 채 빠져나오고, 이메일에 `wrong-email`을 입력해 봅니다. 칸 아래 오류가 나오고, 고쳐 쓰는 순간 사라집니다.

에러와 빈 상태는 개발자 도구(F12)로 만들 수 있습니다.

- **에러:** Network 탭의 요청 차단(Request blocking)에 `*api.github.com*`을 넣고 새로고침하면 "프로젝트를 불러올 수 없습니다…"와 "다시 시도" 버튼이 나옵니다.
- **빈 데이터:** Sources 탭의 Overrides나 테스트 도구(Playwright 등)로 API 응답을 `[]`로 바꾸면 "표시할 프로젝트가 없습니다."가 보입니다. 분기는 [`renderRepositories()`](js/main.js#L365-L379)에 있습니다.

---

## 5. 만든 과정

### 프로젝트를 만든 이유와 방향

흩어져 있는 관심사와 결과물을 단순한 목록이 아니라 하나의 탐구 흐름으로 연결하고 싶었습니다. 첫 화면에서는 **“생각을 연결하고, 가능성을 구현하다”**라는 메시지를 전하고, 이후 자기소개와 기술, 프로젝트, 탐구 기록, 운영 중인 콘텐츠, 연락 방법 순으로 살펴볼 수 있게 구성했습니다.

디자인은 **Quiet Luxury × Intellectual Research Journal**을 방향으로 잡았습니다. About부터 Contact까지 제목에 `No. 01`부터 `No. 06`까지 연구 노트 번호를 붙였습니다. 짙은 네이비와 라피스 블루, 샴페인 골드로 탐구의 분위기를 표현하고, 라이트 모드에는 종이색과 잉크색을 사용해 읽기 편한 연구 노트의 느낌을 담았습니다.

### 작업 순서

1. 개발 환경을 설정하고 Live Server에서 첫 화면을 확인했습니다.
2. 프로젝트 콘셉트와 콘텐츠를 정리하고 화면을 설계했습니다. (`docs/content.md`, `docs/design.md`)
3. HTML 구조와 반응형 CSS를 작성했습니다.
4. JavaScript로 메뉴, 스크롤, 애니메이션과 테마를 구현했습니다.
5. 문의 폼을 연결하고 스팸 분류와 실제 메일 수신을 확인했습니다.
6. GitHub API로 코디세이 과제 카드와 언어 필터를 만들고, 상태를 `STATE` 객체로 모았습니다.

| 구역 | 담은 내용 |
| --- | --- |
| Home · WHO I AM | 핵심 문장, 탐구 영역을 연결한 지도와 질문 |
| About · Skills | 소개, 관심 분야와 배우는 기술 |
| Projects | 학습 프로젝트, 코디세이 과제 카드, LAPIS 브랜드 작업 |
| Journal · Contents | 탐구 방식과 유튜브·블로그 활동 |
| Contact | 방문자가 문의를 보낼 수 있는 폼 |

### Live Server 실행 확인

- [Live Server에서 LAPIS Lab 열기](http://127.0.0.1:5500/index.html) · 이 PC에서 Live Server 실행 중 접속할 수 있습니다.

브라우저에서 첫 화면과 CSS·JavaScript 적용을 확인했습니다. HTML, CSS 2개, JavaScript 3개와 프로필 이미지가 HTTP 200으로 응답하는 것을 확인했고, [개발환경 작업 문서](docs/02-개발환경-설정과-첫-push.md#완성본을-live-server에서-확인한-기록)에 기록했습니다.

---

## 6. 파일 구성

```text
├── index.html          페이지 구조와 콘텐츠
├── css/style.css       화면 디자인과 반응형 스타일
├── css/lab.css         실습·체험 요소 스타일
├── js/theme.js         저장된 테마의 초기 적용 (화면을 그리기 전)
├── js/main.js          메뉴, 스크롤, 애니메이션, 테마, 문의 폼, GitHub API
├── js/lab.js           실습 요소 동작
├── images/             프로필 이미지와 작업 화면
├── videos/             LAPIS 브랜드 광고 영상
└── docs/               단계별 실습·콘텐츠·화면 설계 문서
```

| 종류 | 파일 | 역할 |
| --- | --- | --- |
| HTML | [index.html](index.html) | 시맨틱 페이지 구조와 콘텐츠, CSS·JavaScript 연결 |
| CSS | [css/style.css](css/style.css) | 사이트 전체의 색상·글꼴·레이아웃·반응형 디자인 |
| CSS | [css/lab.css](css/lab.css) | 프로젝트 실습·체험 요소의 스타일 |
| JavaScript | [js/theme.js](js/theme.js) | 페이지가 그려지기 전에 저장된 테마나 시스템 설정을 적용 |
| JavaScript | [js/main.js](js/main.js) | 과제 필수 동작 전부 |
| JavaScript | [js/lab.js](js/lab.js) | 실습 요소의 동작 |

HTML은 뼈대, CSS는 모양, JavaScript는 동작으로 역할이 달라 파일을 나눴고, 필수 기능([`js/main.js`](js/main.js))과 꾸미는 기능([`css/lab.css`](css/lab.css), [`js/lab.js`](js/lab.js))도 나눠 꾸미는 작업이 필수 기능을 깨지 않게 했습니다. 평가 화면에 `styles.css`, `app.js`, `script.js` 같은 다른 이름이 보이면 스타일은 [`css/style.css`](css/style.css), 주요 동작은 [`js/main.js`](js/main.js)에 해당합니다.

## 7. 평가 문항

평가표에 `js/script.js`로 적힌 내용은 이 저장소의 [`js/main.js`](js/main.js)에 있습니다.

### 항목 1. 동작 확인

2026-12-23에 Chromium(Playwright)으로 확인했습니다. GitHub API와 Formspree 응답은 가짜 응답으로 바꿔 확인했으며, 실제 휴대폰과 Safari에서는 시험하지 않았습니다.

| 문항               | 확인 결과                                                                               | 근거                                                                |
| ---------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 창을 줄이면 모바일 배치    | 320 · 375 · 767 · 768 · 1023px에서 ☰ 메뉴, 1024px부터 가로 메뉴. 8개 폭(320~1440px) 모두 가로 넘침 없음 | [style.css 622](css/style.css#L622) · [645](css/style.css#L645)   |
| 테마 전환, 새로고침 후 유지 | 라이트 → 다크 → 새로고침해도 다크. 반대 방향도 유지                                                     | [main.js 309~315](js/main.js#L309-L315) · [theme.js](js/theme.js) |
| 햄버거 메뉴           | 열림 → About 클릭 → 닫히고 이동                                                              | [main.js 12~53](js/main.js#L12-L53)                               |
| 스크롤 애니메이션        | 끝까지 내리면 대상 38개가 모두 나타남. 연결 지도도 표시                                                   | [lab.js](js/lab.js) · [main.js 158~188](js/main.js#L158-L188)     |
| 맨 위로 버튼          | 300px 넘게 내리면 표시, 누르면 맨 위(0px)로 이동                                                   | [main.js 131~152](js/main.js#L131-L152)                           |
| 로딩               | "저장소를 불러오는 중...", `aria-busy="true"`                                                | [main.js 428~433](js/main.js#L428-L433)                           |
| 성공               | "코디세이 과제 3개", Python 필터 시 2개(시험용 데이터)                                               | [main.js 365~379](js/main.js#L365-L379)                           |
| 빈 데이터            | **"표시할 프로젝트가 없습니다."가 보임**                                                           | [main.js 369~371](js/main.js#L369-L371)                           |
| 에러               | 500 · 403 · 연결 실패 · 12초 초과에서 안내와 "다시 시도". 다시 시도하면 복구                                | [main.js 440~446](js/main.js#L440-L446)                           |
| 필수값 · 이메일 형식     | 칸을 벗어나거나 보낼 때 칸 아래 오류 표시. 고치면 바로 사라짐                                                | [main.js 59~94](js/main.js#L59-L94)                               |

"즉각적인 피드백"은 칸을 한 번 벗어난 뒤부터입니다. 처음 입력하는 동안에는 오류를 띄우지 않습니다.

### 항목 2. 구조와 선택 이유

**Q. HTML, CSS, JavaScript를 왜 나눴고 각각 무슨 역할인가?**

HTML은 내용과 구조, CSS는 모양, JavaScript는 동작을 맡습니다. 색을 바꿀 때 CSS만, 동작을 고칠 때 JavaScript만 보면 되고, 브라우저가 파일을 따로 캐시할 수 있습니다. [`theme.js`](js/theme.js)를 따로 둔 이유는 화면을 그리기 전에 테마를 적용해 색이 깜빡이지 않게 하려는 것입니다. 나머지 [`main.js`](js/main.js)(필수 기능)와 [`lab.js`](js/lab.js)(체험 · 효과)는 `defer`로 HTML을 다 읽은 뒤 실행합니다.

**Q. 시맨틱 태그를 어떤 기준으로 골랐나?**

"이 영역의 역할이 무엇인가"가 기준입니다. 상단 영역은 `header`, 이동 링크 묶음은 `nav`, 페이지의 본문은 `main`(하나), 제목이 있는 주제 구역은 `section`, 떼어 내도 뜻이 통하는 카드는 `article`, 하단 정보는 `footer`입니다. 이동은 `a`, 동작은 `button`으로 구분했습니다. 화면 읽기 프로그램이 구역을 건너뛰며 읽을 수 있습니다.

**Q. CSS 변수(`:root`)의 이점은?**

[`:root`](css/style.css#L8)에 색 · 글꼴 · 크기를 이름으로 모았습니다. ① 한 곳을 고치면 그 변수를 쓰는 모든 곳이 바뀝니다. ② [`.theme-dark`](css/style.css#L41)에서 같은 이름의 값만 바꾸면 다크 모드가 되어, 요소마다 규칙을 다시 쓰지 않습니다. ③ `#13151D` 대신 `--color-bg`처럼 용도가 이름에 드러납니다. ④ 실행 중에 값이 바뀔 수 있어 클래스 하나로 전환됩니다.

**Q. `onclick` 대신 `addEventListener`를 쓴 이유는?**

| 비교 | `onclick="..."` | `addEventListener` |
| --- | --- | --- |
| 위치 | HTML에 동작이 섞임 | JavaScript에만 둠 |
| 같은 이벤트에 여러 처리 | 속성 하나라 나중 것이 덮어씀 | 여러 개 등록 가능 |
| 옵션 | 지정할 수 없음 | `passive`, `once` 등 지정 |
| 함수 범위 | 속성에서 부르려면 전역 함수가 필요 | 파일 안의 함수를 바로 연결 |

### 항목 3. 코드 흐름

**Q. 이벤트 → 상태 변경 → 화면 업데이트 (다크 모드 예시)**

1. **이벤트:** 테마 버튼 클릭 ([309](js/main.js#L309))
2. **상태 변경:** `STATE.theme`을 반대로 바꾸고 `localStorage`에 저장 ([311~313](js/main.js#L311-L313))
3. **화면 업데이트:** `applyTheme()`이 `<html>`의 `data-theme`, `theme-dark` 클래스와 버튼 글자를 바꿈 ([297~304](js/main.js#L297-L304)) → CSS 변수 값이 바뀌어 전체 색이 전환

**Q. `async/await`와 `try/catch`로 성공과 실패를 어떻게 나눴나?**

1. `loadRepositories()`가 로딩 문구를 표시하고 `try`에서 `await fetchCodysseyRepositories()`를 기다립니다 ([428~436](js/main.js#L428-L436)).
2. 안쪽에서는 `await fetch()`로 응답을 받습니다. `fetch`는 403 · 500이어도 스스로 실패하지 않으므로, `response.ok`를 확인해 직접 `throw`합니다 ([410~414](js/main.js#L410-L414)).
3. 성공하면 `STATE.repositories`에 저장하고 `renderFilters()`, `renderRepositories()`를 부릅니다 ([436~439](js/main.js#L436-L439)).
4. 연결 실패, 12초 초과(`AbortError`), 잘못된 응답, 위의 `throw`는 모두 `catch`로 모여 원인별 문구와 "다시 시도" 버튼을 보여 줍니다 ([440~446](js/main.js#L440-L446)).
5. `finally`는 성공과 실패에 상관없이 실행됩니다. 안쪽은 타이머를 지우고, 바깥은 `aria-busy`를 끕니다.

**Q. GitHub 데이터를 카드로 바꾸는 과정**

1. **받기:** `response.json()`으로 저장소 객체 배열을 얻습니다.
2. **고르기:** 과제 목록(E1-1 ~ E1-3)에 있는 저장소만 모읍니다.
3. **정렬:** 과제 이름 배열에 `filter`(찾은 것만) → `map`(이름을 저장소 객체로)을 적용해 과제 순서를 맞춥니다 ([425](js/main.js#L425)).
4. **필터 버튼:** `map`으로 언어만 뽑고 `filter(Boolean)`으로 빈 값을 뺀 뒤 `Set`으로 중복을 없앱니다 ([382](js/main.js#L382)).
5. **언어 거르기:** 선택한 언어가 있으면 `filter` ([366~368](js/main.js#L366-L368)).
6. **카드 만들기:** `map(createRepoCard)`가 객체 하나를 `article` 하나로 바꿉니다. 구조분해로 필요한 값만 꺼내고 `textContent`로 채웁니다 ([342~363](js/main.js#L342-L363)).
7. **붙이기:** `replaceChildren`으로 기존 카드를 새 카드로 교체합니다 ([372](js/main.js#L372)).

**Q. Flexbox와 Grid를 어디에, 왜 썼나?**

| 방식 | 적용한 곳 | 고른 이유 |
| --- | --- | --- |
| Flexbox | 헤더, 메뉴 목록, 버튼 묶음, 카드 안쪽, 폼 | 가로나 세로 **한 방향**으로 놓고 정렬하면 됩니다. |
| Grid | 프로젝트 카드, 키워드, About, Skills, Contact | **열의 수와 비율**을 정하고 여러 항목의 칸을 맞춰야 합니다. |

카드 목록은 [`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`](css/style.css#L427-L431)라서 미디어 쿼리 없이 너비에 맞춰 열 수가 바뀝니다. 카드 안쪽은 Flexbox로 설명이 남는 공간을 차지하게 해 링크 위치를 맞춥니다.

### 항목 4. 설계 판단

**Q. 왜 `STATE` 객체를 만들었나? 그냥 변수로는 안 되나?**

일반 변수로도 동작합니다. 객체로 모은 것은 ① 화면을 바꾸는 값이 무엇인지 한곳에서 보이고, ② `STATE.theme`처럼 쓰면 지역 변수와 구별되며, ③ 값이 어디서 바뀌는지 `STATE.`로 검색할 수 있기 때문입니다. 객체에 담는다고 화면이 저절로 갱신되지는 않아서, 값을 바꾼 뒤 `applyTheme()`이나 `renderRepositories()`를 직접 부릅니다. 모든 상태를 담은 것은 아니고, 메뉴 열림은 `is-open` 클래스, 폼의 검사 시작 여부는 `data-checked`로 요소에 둡니다.

**Q. 왜 모바일 퍼스트인가?**

좁은 화면은 한 열이 기본이라 가장 단순합니다. 기본 규칙을 모바일로 쓰고 [768px](css/style.css#L622)과 [1024px](css/style.css#L645)에서 열과 메뉴를 **더해 가면**, 큰 화면용 배치를 작은 화면에서 다시 덮어쓰는 규칙이 줄어듭니다. 좁은 화면에 꼭 필요한 내용이 무엇인지 먼저 정하게 되는 장점도 있습니다. 단, 모바일 퍼스트라고 내려받는 CSS 양이 줄지는 않습니다.

## 콘텐츠와 링크

- GitHub: [modoofighting](https://github.com/modoofighting) · [art-ruby](https://github.com/art-ruby)
- YouTube: [Giants Gaze](https://www.youtube.com/@GiantsGaze) · [The Forbidden K](https://www.youtube.com/@The_Forbidden_K) · [Wendy Reality](https://www.youtube.com/@WendyReality)
- Blog: [거인의 시선](https://blog.naver.com/word01) · [창원 라이프 매거진](https://blog.naver.com/artisticjourney)

© 2026 Lapis
