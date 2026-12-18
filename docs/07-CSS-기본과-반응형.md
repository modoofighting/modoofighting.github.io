# 07. CSS 기본 + 반응형 (모바일 퍼스트)

> 이번에는 🟪 **CSS만** 해요. **`index.html`은 한 글자도 고치지 않아요.**
> 만드는 파일은 `css/style.css` 하나예요. (지금까지 비어 있던 그 파일이에요)
> 01번 문서의 3단계(CSS 기본)와 4단계(레이아웃 · 반응형 · hover)를 함께 해요.
> 기준: `design.md` 1~5장 (배치, Flexbox/Grid, 색, 글꼴, hover)

---

## 0. 이번에 하는 일

| 하는 일 | 영역 |
|---|---|
| 색 · 글꼴 · 크기를 **변수**로 만들기 (라이트 `:root`, 다크 `[data-theme="dark"]`) | 🟪 |
| 모바일 화면부터 꾸미기 (기본 = 모바일) | 🟪 |
| 내비게이션 **Flexbox**, 프로젝트 카드 **Grid** | 🟪 |
| **768px**(태블릿), **1024px**(데스크톱) 기준으로 넓혀 가기 | 🟪 `@media` |
| 마우스를 올렸을 때(hover) 효과 | 🟪 |

📚 **배우는 것:** CSS 변수 `var()`, 선택자(`.class`, `a:hover`, `::after`), 박스 모델, Flexbox, Grid, `@media`, `clamp()`, `transition`, 모바일 퍼스트

> 📌 **지금 CSS가 하지 않는 것** (뒤 단계에서 🟨 JS가 해요)
> 메뉴 열고 닫기, Header가 60px에서 바뀌기, `↑` 버튼 나타나기, 다크 모드 버튼, 연결 지도 나타나기, 타이핑 효과, GitHub 저장소 카드, 폼 검사.
> CSS는 이 기능들의 **모양만 미리 준비**했어요. (`.is-open`, `.is-scrolled`, `.is-visible`, `.has-error`, `.is-active` 클래스)

---

## 1. 먼저 이해할 것

### 1-1. 모바일 퍼스트
- **기본 규칙 = 모바일(작은 화면)**을 먼저 써요.
- 그다음 `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 **화면이 넓어질 때 덧붙여** 바꿔요.
- 파일 순서: 변수 → 기본 → 섹션들(모바일 모양) → **768px 규칙 → 1024px 규칙** → hover.
- 뒤에 오는 규칙이 앞의 규칙을 **덮어써요.** 그래서 넓은 화면 규칙이 항상 뒤에 있어야 해요.

### 1-2. 브레이크포인트 (화면이 바뀌는 지점)

| 기준 | 화면 | 달라지는 것 |
|---|---|---|
| 기본 (0~767px) | 휴대폰 | 1열, 햄버거 메뉴, 키워드 2×2 |
| **768px 이상** | 태블릿 | 카드 2열, About 사진 + 글 두 칸, Skills 3칸, 키워드 4칸 |
| **1024px 이상** | 데스크톱 | **메뉴가 펼쳐짐**, 카드 3열, 연결 지도 가로, Contact 2열 |

### 1-3. Flexbox와 Grid, 왜 골랐나

> **Flexbox** = 물건을 **한 줄**(가로 또는 세로)로 세우고 간격 · 정렬을 맞추는 도구.
> **Grid** = **가로 세로 바둑판**을 먼저 그리고 칸에 넣는 도구.

| 쓴 곳 | 선택 | 이유 |
|---|---|---|
| **내비게이션** (`.site-header`, `.nav-list`) | **Flexbox** | 로고 · 메뉴 · 버튼은 **한 줄에 늘어선 항목**이고, `space-between`으로 양 끝으로 벌리기 쉬워요. 모바일에서는 같은 목록을 **방향만 `column`으로** 바꾸면 돼요. |
| **프로젝트 카드** (`.card-grid`) | **Grid** | 카드는 **가로 · 세로로 줄을 맞춘 바둑판**이에요. `auto-fit` + `minmax`로 화면 너비에 따라 1 → 2 → 3열이 저절로 바뀌고, 마지막 줄 카드도 위 줄과 같은 너비를 유지해요. |
| 카드 **안쪽** (`.card`) | Flexbox (세로) | 제목 · 설명 · 링크를 위아래로 쌓고, 링크를 맨 아래로 밀기 쉬워요. **Grid 칸 안에 Flexbox**를 겹쳐 써요. |
| Hero (`.hero`) | Flexbox (세로) | 글 덩어리를 화면 높이 안에서 세로 가운데에 놓기 쉬워요. |
| 버튼 묶음 · Skills 칩 · 필터 | Flexbox (`flex-wrap`) | 크기가 제각각인 것들을 한 줄에 놓고 **넘치면 줄바꿈**해요. |
| 키워드 · About · Skills · 관심 분야 · Contact 두 칸 | Grid | 칸 수와 비율(`1fr 2fr`)을 정해 두고 화면에 맞춰 **2칸 ↔ 4칸**으로 바꾸기 쉬워요. |
| 연결 지도 · 작업 순환 | Flexbox | 한 방향으로 이어지는 흐름이라 **방향(세로 ↔ 가로)만 바꾸면** 돼요. |
| Footer · 폼 안쪽 | Flexbox | 양 끝 벌리기, 세로로 쌓고 간격 맞추기. |

> 📌 **기억할 규칙:** "한 줄이면 Flexbox, 바둑판이면 Grid." 둘은 **겹쳐 써도** 돼요.

### 1-4. 만들면서 정한 것 (design.md에 더한 내용)
- 카드 안 "보기 →"가 **글자**라서 화살표만 따로 움직이는 효과는 뺐어요. (아이콘을 쓰게 되면 추가해요)
- 다크 모드 버튼이 **글자**(`다크`)라서 돌아가는 효과도 뺐어요. 대신 테두리가 금색으로 바뀌어요.
- 한글이 글자 중간에서 끊기지 않게 `word-break: keep-all`을 더했어요.
- 라이트 모드가 **기본값**이에요. 다크로 시작하는 건 6단계(다크 모드 JS)에서 해요.
- 작은 금색 글자(머리글, 라벨, 번호)는 전용 변수 `--color-accent-text`로 써요. 05 문서의 "작은 글자는 진한 골드" 결정에 맞춘 거예요.
- 폼 입력칸 테두리는 연한 선이 아니라 **또렷한 금색**이에요. 입력칸이 어디인지 잘 보이게요.
- 카드 안 링크의 hover는 버밀리언 대신 **밑줄 굵게**예요. 다크 카드 바탕 위에서 버밀리언이 잘 안 보이기 때문이에요.
- 넓은 화면에서도 로고와 본문이 **같은 세로줄**에서 시작하도록 Header · Footer 여백을 맞췄어요.

---

## 2. 입력 순서

> `css/style.css`를 열고 **파트 ①부터 ⑩까지 위에서 아래로 이어서** 입력해요. (맨 첫 줄에 파일 이름 주석 한 줄을 먼저 써요)
> 파트마다 저장하고 브라우저에서 확인하며 가면, 어디서 틀렸는지 찾기 쉬워요.
> ⚠️ **화면 크기는 개발자 도구로 맞춰요** (3장). 브라우저 창이 넓으면 아직 모바일 규칙만 있어서 이상하게 보일 수 있어요.

**맨 첫 줄**
```css
/* LAPIS Lab | css/style.css  (모바일 퍼스트: 기본 = 모바일, 768px / 1024px에서 넓혀 가요) */
```

---

### 파트 ① 색 · 글꼴 · 크기 변수

```css
/* ============================================================
   1. 변수 (CSS Variables)
   :root = 라이트 모드(기본값), [data-theme="dark"] = 다크 모드
   다크 모드는 "같은 이름표의 색만 바꿔 끼우는 것"이에요.
   ============================================================ */
:root {
  color-scheme: light;             /* 스크롤바, 입력칸 같은 브라우저 기본 부품도 라이트로 */

  /* 색 */
  --color-bg: #FAF7F0;             /* 배경: 종이 아이보리 */
  --color-surface: #FFFFFF;        /* 카드 바탕 */
  --color-text: #1A1D24;           /* 글자: 잉크 */
  --color-text-sub: #5C5F66;       /* 보조 글자 */
  --color-primary: #2B3E9E;        /* 주색: 버튼 배경 (Lapis Blue) */
  --color-on-primary: #FFFFFF;     /* 주색 버튼 위의 글자 */
  --color-accent: #9A7B3A;         /* 포인트: 선, 테두리, 큰 글자 (딥 골드) */
  --color-accent-text: #7A5F28;    /* 작은 금색 글자 (라벨, 머리글: 명암비 5.6) */
  --color-link: #7A5F28;           /* 링크 글자 (진한 골드, 명암비 5.6) */
  --color-on-link: #FFFFFF;        /* 링크색 바탕 위의 글자 */
  --color-highlight: #F3E2A9;      /* 형광펜 */
  --color-point: #C93A22;          /* 아주 작은 포인트 (버밀리언) */
  --color-border: rgba(154, 123, 58, 0.35);   /* 얇은 금색 테두리 */
  --color-header-bg: rgba(250, 247, 240, 0.92); /* 스크롤 후 Header 배경 */
  --color-shadow: rgba(26, 29, 36, 0.12);      /* 그림자 */

  /* 글꼴 */
  --font-logo: "Cormorant Garamond", "Noto Serif KR", serif;
  --font-title: "Noto Serif KR", serif;
  --font-body: "Noto Sans KR", system-ui, sans-serif;

  /* 크기 · 간격 · 속도 */
  --header-h: 64px;
  --max-width: 1120px;
  --gutter: 20px;
  --radius: 4px;
  --speed: 0.3s;
}

[data-theme="dark"] {
  color-scheme: dark;              /* 브라우저 기본 부품도 다크로 */
  --color-bg: #13151D;             /* Midnight Navy */
  --color-surface: #1B2030;        /* 딥 네이비 */
  --color-text: #EDE6D6;           /* 아이보리 */
  --color-text-sub: #A9A397;
  --color-primary: #2B3E9E;        /* Lapis Blue (버튼 배경으로만) */
  --color-on-primary: #FFFFFF;
  --color-accent: #D4B26A;         /* Champagne Gold */
  --color-accent-text: #D4B26A;
  --color-link: #D4B26A;
  --color-on-link: #13151D;
  --color-highlight: rgba(43, 62, 158, 0.55); /* Lapis Blue 반투명 */
  --color-point: #E8492E;
  --color-border: rgba(212, 178, 106, 0.35);
  --color-header-bg: rgba(19, 21, 29, 0.92);
  --color-shadow: rgba(0, 0, 0, 0.45);
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `:root { … }` | 문서 전체에 적용되는 **기본값 칸**이에요. 여기에 라이트 모드 색을 적어요. |
| `--color-bg: #FAF7F0;` | `--`로 시작하면 **내가 만드는 변수(이름표)**예요. "배경색 이름표에 아이보리를 붙여 둔다"는 뜻이에요. |
| `var(--color-bg)` | 나중에 이름표를 **불러 쓰는** 방법이에요. 색 코드를 여기저기 쓰는 대신 이름만 써요. |
| `[data-theme="dark"] { … }` | `<html data-theme="dark">`일 때만 적용되는 칸이에요. **같은 이름표에 다른 색**을 다시 붙여서, 이름표를 쓰던 모든 곳의 색이 한꺼번에 바뀌어요. |
| `color-scheme: light` / `dark` | 스크롤바, 입력칸 자동완성 색 같은 **브라우저 기본 부품**도 모드에 맞춰 바꿔 줘요. |
| `--color-accent-text` | **작은 금색 글자**(머리글, 라벨, 번호) 전용 색이에요. 라이트의 딥 골드 `#9A7B3A`는 작은 글자로는 명암비가 3.73이라 부족해서, 작은 글자는 `#7A5F28`(5.62)을 써요. 큰 제목 · 선 · 테두리는 `--color-accent` 그대로예요. |
| `--color-on-primary` 같은 `on-` 변수 | "그 색 **위에 올라가는 글자색**"이에요. 파란 버튼 위의 흰 글자처럼 짝이 있는 색은 짝으로 정해 둬요. |
| `--color-border: rgba(…, 0.35)` | `rgba`는 마지막 숫자가 **투명도**예요. 0.35 = 35%만 진하게. 얇고 은은한 금색 선이 돼요. |
| `--font-logo / --font-title / --font-body` | 글꼴 세 가지를 역할별 이름표로 만들었어요. 뒤에 `, serif`는 글꼴을 못 불러왔을 때 대신 쓰는 **예비 글꼴**이에요. |
| `--header-h`, `--max-width`, `--gutter`, `--speed` | 자주 쓰는 숫자(높이, 최대 너비, 좌우 여백, 변하는 속도)도 이름표로 만들면 **한 곳만 고쳐서** 전체를 바꿀 수 있어요. |

**✅ 확인:** 화면이 **전혀 안 바뀌는 게 정상**이에요. 변수는 이름표만 만들고 아직 아무도 쓰지 않아서예요.

---

### 파트 ② 기본 설정 (모든 곳에 공통)

```css
/* ============================================================
   2. 기본 설정: 모든 태그에 공통으로 적용
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; }  /* 너비에 테두리와 안쪽 여백을 포함해서 계산 */

html {
  scroll-padding-top: var(--header-h);  /* 메뉴로 이동할 때 고정 Header에 가려지지 않게 */
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
  word-break: keep-all;               /* 한글을 낱말 단위로 줄바꿈 (글자 중간에서 안 끊기게) */
  overflow-wrap: break-word;         /* 아주 긴 영어 주소는 넘치기 전에 끊기 */
  color: var(--color-text);
  background-color: var(--color-bg);
  transition: background-color var(--speed), color var(--speed);
}

h1, h2, h3, h4 {
  margin: 0 0 0.5em;
  font-family: var(--font-title);
  font-weight: 600;
  line-height: 1.3;
}
p { margin: 0 0 1em; }
ul, ol { margin: 0; padding: 0; list-style: none; }
img, video { display: block; max-width: 100%; height: auto; }
a { color: var(--color-link); text-underline-offset: 0.25em; }
:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }
[hidden] { display: none !important; }  /* hidden 속성이 다른 display 규칙에 지지 않게 */

/* 섹션 공통: 가운데 정렬 + 최대 너비 + 위아래 여백 */
main > section {
  max-width: var(--max-width);
  margin-inline: auto;
  padding: 80px var(--gutter);
}

.section-title {
  margin-bottom: 0.4em;
  font-size: clamp(1.75rem, 6vw, 2.5rem);
}
.section-title::after {            /* 제목 아래 얇은 금색 선 */
  content: "";
  display: block;
  width: 56px;
  height: 1px;
  margin-top: 0.5em;
  background: var(--color-accent);
}
.section-sub { margin-bottom: 2.5rem; color: var(--color-text-sub); }
.group-title { margin: 3rem 0 1rem; font-size: 1.25rem; }
.group-note { margin-top: -0.5rem; font-size: 0.9rem; color: var(--color-text-sub); }
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `*, *::before, *::after { box-sizing: border-box; }` | 모든 상자의 너비에 **테두리와 안쪽 여백을 포함**해서 계산해요. 이게 없으면 `width:100%` 상자가 여백 때문에 화면 밖으로 삐져나와요. |
| `scroll-padding-top` | 메뉴를 눌러 이동할 때 고정된 Header에 제목이 **가려지지 않게** 위에 여유를 둬요. |
| `body { … }` | 페이지 전체의 기본 글꼴 · 줄 간격(1.7) · 글자색 · 배경색이에요. 모든 글자가 여기서 **상속**받아요. |
| `word-break: keep-all` | 한글을 **낱말 단위로** 줄바꿈해요. 없으면 "질문합니\n다"처럼 글자 중간에서 끊겨요. |
| `h1, h2, h3, h4 { … }` | 제목은 모두 Noto Serif KR로 해요. |
| `ul, ol { list-style: none; … }` | 목록의 점과 번호를 없애요. 메뉴 · 칩 · 카드에 쓰는 목록은 내가 꾸밀 거라서요. |
| `img, video { max-width: 100%; height: auto; }` | 사진과 영상이 **상자보다 커지지 않게** 해요. 1086px 사진이 화면 밖으로 안 나가는 이유예요. |
| `:focus-visible` | 키보드(Tab)로 이동할 때 **지금 어디인지** 금색 선으로 보여 줘요. 접근성에 중요해요. |
| `[hidden] { display: none !important; }` | HTML `hidden` 속성은 약해서, `.btn`의 `display`에 져요. 이 줄이 "숨김"이 항상 이기게 해 줘요. (다시 시도 버튼용) |
| `main > section { max-width; margin-inline: auto; padding }` | 모든 섹션을 **가운데 정렬 + 최대 1120px + 위아래 80px 여백**으로 만들어요. `main > section`은 "main 바로 아래 section"이에요. |
| `.section-title::after` | 제목 **뒤에** 가짜 상자를 만들어 얇은 금색 선을 그려요. HTML을 고치지 않고 CSS만으로 장식하는 방법이에요. |

**✅ 확인:** 배경이 **종이 아이보리**로, 글자는 **Noto Sans KR**로 바뀌어요. 제목은 명조체(세리프)이고, 섹션 제목 아래에 **짧은 금색 선**이 생겨요. 사진은 화면 너비에 맞게 줄어들어요.

---

### 파트 ③ 버튼 · Header · 내비게이션 (Flexbox)

```css
/* ============================================================
   3. 버튼
   ============================================================ */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.6rem;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font: inherit;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: transform var(--speed), box-shadow var(--speed),
              background-color var(--speed), color var(--speed);
}
.btn-primary { background-color: var(--color-primary); color: var(--color-on-primary); }
.btn-outline { background-color: transparent; color: var(--color-link); border-color: var(--color-link); }

/* ============================================================
   4. Header + 내비게이션 (Flexbox)
   ============================================================ */
.site-header {
  position: sticky;                 /* 스크롤해도 위에 붙어 있게 */
  top: 0;
  z-index: 100;
  display: flex;                    /* 로고 · 메뉴 · 버튼을 가로 한 줄로 */
  align-items: center;              /* 세로 가운데 */
  justify-content: space-between;   /* 양 끝으로 벌리기 */
  gap: 16px;
  height: var(--header-h);
  /* 넓은 화면에서도 로고가 아래 섹션 글자와 같은 세로줄에 오게 */
  padding: 0 max(var(--gutter), calc((100% - var(--max-width)) / 2 + var(--gutter)));
  background-color: var(--color-bg);
  border-bottom: 1px solid transparent;
  transition: background-color var(--speed), box-shadow var(--speed), border-color var(--speed);
}
.site-header.is-scrolled {          /* 60px 넘게 내렸을 때 JS가 붙일 클래스 */
  background-color: var(--color-header-bg);
  border-bottom-color: var(--color-border);
  box-shadow: 0 4px 16px var(--color-shadow);
  -webkit-backdrop-filter: blur(8px);   /* 사파리용 */
  backdrop-filter: blur(8px);
}

.logo {
  font-family: var(--font-logo);
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-text);
  text-decoration: none;
  transition: letter-spacing var(--speed);
}

.header-buttons { display: flex; align-items: center; gap: 8px; }
.theme-toggle,
.menu-toggle {
  padding: 0.4rem 0.9rem;
  font: inherit;
  font-size: 0.85rem;
  color: var(--color-text);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  cursor: pointer;
  transition: border-color var(--speed);
}

/* 모바일 메뉴: 평소엔 숨기고, JS가 is-open을 붙이면 펼침 */
.nav {
  position: absolute;
  top: var(--header-h);
  left: 0;
  right: 0;
  display: none;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}
.nav.is-open { display: block; }
.nav-list { display: flex; flex-direction: column; }   /* 모바일: 세로로 쌓기 */
.nav-list a {
  display: block;
  padding: 14px var(--gutter);
  color: var(--color-text);
  text-decoration: none;
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `.btn { display: inline-flex; … }` | 버튼 공통 모양이에요. 글자를 **가로 · 세로 가운데**에 놓으려고 Flexbox를 썼어요. |
| `.btn-primary` / `.btn-outline` | HTML에서 `class="btn btn-primary"`처럼 **이름표 두 개**를 붙였던 거 기억하죠? 공통 모양(`btn`) + 색깔 모양(`btn-primary`)이에요. |
| `position: sticky; top: 0` | Header가 내려도 **위에 붙어 있어요.** |
| `display: flex; align-items: center; justify-content: space-between;` | **내비게이션의 핵심 3줄이에요.** 로고 · 메뉴 · 버튼을 가로 한 줄로 놓고(flex), 세로 가운데(align-items), 양쪽 끝으로 벌려요(space-between). |
| `.site-header.is-scrolled` | `.site-header`이면서 `is-scrolled`도 붙은 때만 적용돼요. 지금은 안 쓰고, **5단계 JS**가 60px 넘게 내리면 이 클래스를 붙여 줄 거예요. |
| `padding: 0 max(var(--gutter), calc((100% - var(--max-width)) / 2 + var(--gutter)))` | 좌우 여백을 "**기본 여백**"과 "**화면 가운데 1120px 상자의 시작점**" 중 큰 쪽으로 해요. 그래서 아주 넓은 화면에서도 로고가 아래 섹션 제목과 **같은 세로줄**에 와요. (Footer도 같은 방법) |
| `-webkit-backdrop-filter` | 뒤를 흐리게 하는 효과의 **사파리용 이름**이에요. 같은 효과를 두 이름으로 써 줘요. |
| `.logo { font-family: var(--font-logo) }` | 로고만 Cormorant Garamond예요. |
| `.nav { position: absolute; display: none; }` | **모바일에서는 메뉴를 숨겨요.** Header 바로 아래에 겹쳐서 펼쳐지도록 `absolute`로 위치를 잡았어요. |
| `.nav.is-open { display: block; }` | JS가 햄버거를 눌렀을 때 `is-open`을 붙이면 펼쳐져요. |
| `.nav-list { display: flex; flex-direction: column; }` | 메뉴 7개를 **세로로** 쌓아요. 데스크톱에서는 `row`(가로)로 바꿔요. |

**✅ 확인:** Header가 **한 줄**로 보여요. 왼쪽 `LAPIS Lab`(우아한 영문 세리프), 오른쪽 `다크` `메뉴` 알약 버튼 2개. **메뉴 7개는 안 보여요** (모바일 모양이라서 정상). Hero의 버튼은 파란색과 금색 테두리가 돼요.

---

### 파트 ④ Hero · WHO I AM

```css
/* ============================================================
   5. Hero (첫 화면)
   ============================================================ */
.hero {
  display: flex;                    /* 글 덩어리를 세로로 쌓고 */
  flex-direction: column;
  justify-content: center;          /* 화면 높이 안에서 세로 가운데 */
  min-height: calc(100vh - var(--header-h));   /* svh를 모르는 옛 브라우저용 */
  min-height: calc(100svh - var(--header-h));
  padding-top: 48px;
  padding-bottom: 48px;
}
.hero-est {
  align-self: flex-end;             /* 오른쪽 위에 붙이기 */
  margin: 0 0 2rem;
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  color: var(--color-accent-text);
}
.hero-eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--color-accent-text);
}
.hero-greeting { margin-bottom: 0.5rem; color: var(--color-text-sub); }
.hero-title {
  margin-bottom: 1.5rem;
  font-size: clamp(2.25rem, 9vw, 4.5rem);  /* 화면에 맞춰 커졌다 작아지는 글자 */
  line-height: 1.2;
}
.hero-title-accent { color: var(--color-accent); }
.hero-sub { max-width: 34em; margin-bottom: 2rem; color: var(--color-text-sub); }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }  /* 버튼 2개 나란히, 좁으면 줄바꿈 */
.hero-slogan {
  margin: 3rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-accent);
  font-size: 0.8rem;
  letter-spacing: 0.25em;
  color: var(--color-text-sub);
}

/* ============================================================
   6. WHO I AM
   ============================================================ */
.who-statement {
  margin-bottom: 3rem;
  font-family: var(--font-title);
  font-size: clamp(1.1rem, 4.5vw, 1.6rem);
  line-height: 1.9;
}
mark {                               /* 금빛 형광펜 밑줄 */
  padding: 0 0.15em;
  color: inherit;
  background-color: transparent;
  background-image: linear-gradient(transparent 60%, var(--color-highlight) 60%);
}

.map { display: flex; flex-direction: column; gap: 28px; margin-bottom: 3rem; }  /* 모바일: 위 -> 아래 */
.map-node {
  position: relative;
  padding: 20px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}
.map-node:not(:last-child)::after {   /* 칸과 칸 사이 화살표 */
  content: "↓";
  position: absolute;
  left: 50%;
  bottom: -26px;
  transform: translateX(-50%);
  font-size: 1.2rem;
  line-height: 1;
  color: var(--color-accent);
}
.map-title {
  margin: 0 0 0.5rem;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  color: var(--color-accent-text);
}
.map-node ul { display: flex; flex-wrap: wrap; gap: 4px 16px; }

.keywords { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 3rem; }  /* 모바일 2 x 2 */
.keyword { padding-top: 16px; border-top: 1px solid var(--color-accent); }
.keyword-name {
  display: inline-block;
  font-family: var(--font-title);
  font-size: 1.15rem;
  background-image: linear-gradient(var(--color-highlight), var(--color-highlight));
  background-repeat: no-repeat;
  background-position: 0 90%;
  background-size: 0 40%;            /* 평소엔 형광펜 길이 0, hover에서 100% */
  transition: background-size var(--speed);
}
.keyword-name span {
  display: block;
  font-family: var(--font-body);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: var(--color-accent-text);
}
.keyword p { margin: 0.4rem 0 0; font-size: 0.9rem; color: var(--color-text-sub); }

.question-label { margin: 0 0 0.5rem; font-size: 0.8rem; letter-spacing: 0.15em; color: var(--color-accent-text); }
.question-text {
  min-height: 6.5em;                 /* 타이핑 중 글이 길어져도 아래가 덜컹 밀리지 않게 (모바일은 4줄) */
  margin-bottom: 1rem;
  font-family: var(--font-title);
  font-size: clamp(1.15rem, 4.5vw, 1.6rem);
  line-height: 1.6;
}
.cursor { color: var(--color-accent); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.question-link { font-weight: 500; }
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `.hero { display: flex; flex-direction: column; justify-content: center; }` | 글 덩어리를 세로로 쌓고 화면 높이 안에서 **세로 가운데**에 놓아요. |
| `min-height: calc(100vh - …)` 다음 줄에 `calc(100svh - …)` | 첫 화면이 **화면 높이에서 Header 높이를 뺀 만큼**은 되게 해요. `svh`는 휴대폰 주소창을 뺀 안전한 높이예요. 같은 속성을 두 번 쓰면 **브라우저가 아는 마지막 줄**을 써요. 그래서 `svh`를 모르는 옛 브라우저는 윗줄(`vh`)을 써요. |
| `color: var(--color-accent-text)` (머리글, 라벨들) | 작은 금색 글자는 모두 작은 글자 전용 색이에요. |
| `.hero-est { align-self: flex-end }` | 세로 Flexbox 안에서 이 하나만 **오른쪽 끝**으로 보내요. |
| `font-size: clamp(2.25rem, 9vw, 4.5rem)` | 글자 크기를 **최소 · 화면 비례 · 최대** 세 값으로 정해요. 화면이 커지면 커지다가 4.5rem에서 멈춰요. |
| `.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }` | 버튼 2개를 나란히, 좁으면 아래 줄로 내려요. |
| `mark { background-image: linear-gradient(transparent 60%, var(--color-highlight) 60%); }` | 글자의 **아래 40%에만 색**이 칠해져서 형광펜을 그은 모양이에요. |
| `.map { display: flex; flex-direction: column; }` | 연결 지도 칸 3개를 **위 → 아래**로. (넓은 화면에서 `row`로 바뀌어요) |
| `.map-node:not(:last-child)::after` | "마지막이 아닌 칸" 뒤에 화살표 `↓`를 그려요. |
| `.keywords { display: grid; grid-template-columns: repeat(2, 1fr); }` | **2칸 바둑판** (모바일 2 × 2). `1fr`은 "남은 폭을 똑같이 나눠 가져요"예요. |
| `background-size: 0 40%` | 형광펜 길이를 **0**으로 해 두고, hover에서 100%로 늘려요. |
| `.cursor { animation: blink … }` / `@keyframes blink` | 깜빡이는 막대예요. `@keyframes`는 **움직임의 순서**를 정의하는 곳이에요. |
| `min-height: 6.5em` (`.question-text`) | 나중에 타이핑으로 글이 길어져도 **아래 내용이 덜컹 밀리지 않게** 미리 자리를 잡아 둬요. |

**✅ 확인:** 첫 화면에 큰 제목이 보이고, **둘째 줄이 금색**이에요. 선언문의 `탐구` `연결` `구현`에 **노란 형광펜**이 칠해져요. 연결 지도는 상자 3개가 `↓`로 이어져요. 키워드는 2 × 2로 나와요.

---

### 파트 ⑤ About · Skills

```css
/* ============================================================
   7. About
   ============================================================ */
.about-layout { display: grid; gap: 32px; }            /* 모바일: 1열 (사진 위, 글 아래) */
.about-photo { max-width: 320px; margin: 0 auto; padding: 12px; }
.about-photo img {
  width: 100%;
  aspect-ratio: 3 / 4;               /* 사진이 찌그러지지 않는 비율 */
  object-fit: cover;
  outline: 1px solid var(--color-accent);   /* 사진에서 살짝 떨어진 금색 테두리 */
  outline-offset: 6px;
  transition: outline-offset var(--speed);
}
.about-name { margin-bottom: 1rem; font-size: 1.4rem; }
.interests { display: grid; gap: 12px; margin-top: 2rem; }
.interest {
  display: flex;
  flex-direction: column;
  padding: 14px 18px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}
.interest span { font-size: 0.9rem; color: var(--color-text-sub); }

/* ============================================================
   8. Skills
   ============================================================ */
.skill-groups { display: grid; gap: 32px; }            /* 모바일: 세로 3덩어리 */
.skill-group-title {
  margin: 0 0 1rem;
  font-family: var(--font-body);
  font-size: 0.85rem;
  letter-spacing: 0.15em;
  color: var(--color-accent-text);
}
.skill-list { display: flex; flex-wrap: wrap; gap: 8px; }  /* 칩을 한 줄에, 넘치면 줄바꿈 */
.skill-list li {
  padding: 0.3rem 0.9rem;
  font-size: 0.9rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 999px;
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `.about-layout { display: grid; gap: 32px; }` | 모바일에서는 칸을 나누지 않아서 **1열**(사진 위, 글 아래)이에요. `gap`은 칸 사이 간격이에요. |
| `aspect-ratio: 3 / 4` | 사진을 **가로 3 : 세로 4 비율**로 고정해요. 1086×1448이 정확히 이 비율이에요. |
| `object-fit: cover` | 상자에 맞춰 자르더라도 **사진이 찌그러지지 않게** 해요. |
| `outline` + `outline-offset: 6px` | 사진에서 **살짝 떨어진 금색 테두리**예요. `outline`은 공간을 차지하지 않는 테두리라 떨어뜨릴 수 있어요. |
| `.skill-groups { display: grid; gap: 32px; }` | 모바일: 3덩어리를 **세로로**. (768px 이상에서 3칸으로) |
| `.skill-list { display: flex; flex-wrap: wrap; gap: 8px; }` | 칩을 **가로로 놓다가 넘치면 줄바꿈**해요. 크기가 제각각인 것들은 Flexbox가 잘해요. |
| `border-radius: 999px` | 아주 큰 값을 주면 양 끝이 완전히 둥근 **알약 모양**이 돼요. |

**✅ 확인:** 프로필 사진이 **가운데에 작게**(최대 320px), 금색 테두리와 함께 나와요. 관심 분야는 1줄에 하나씩. Skills 기술 이름들은 **알약 칩**이에요. 화면이 옆으로 밀리지 않아요.

---

### 파트 ⑥ 카드 (Grid) · Projects · Journal · Contents

```css
/* ============================================================
   9. 카드 + Projects (Grid) · Journal · Contents
   ============================================================ */
.filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 1rem; }
.filter-button {                     /* 언어 필터 버튼 (JS가 만들 예정) */
  padding: 0.35rem 1rem;
  font: inherit;
  font-size: 0.85rem;
  color: var(--color-text);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  cursor: pointer;
  transition: border-color var(--speed), background-color var(--speed), color var(--speed);
}
.filter-button.is-active { color: var(--color-on-link); background-color: var(--color-link); border-color: var(--color-link); }
.repo-status { margin-bottom: 1rem; color: var(--color-text-sub); }

/* 카드 바둑판: 한 칸 최소 280px, 들어갈 만큼 자동으로 열을 나눠요 */
.card-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
}

.card {
  display: flex;                     /* 카드 안쪽은 세로로 쌓기 (Flexbox) */
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: transform var(--speed), border-color var(--speed), box-shadow var(--speed);
}
.card-title { margin: 0; font-size: 1.1rem; }
.card-text { flex-grow: 1; margin: 0; }          /* 남는 공간을 차지해 링크를 아래로 */
.card-meta { margin: 0; font-size: 0.85rem; color: var(--color-text-sub); }
.card-link { align-self: flex-start; font-weight: 500; }
.card-media {
  width: 100%;
  max-width: 240px;
  aspect-ratio: 9 / 16;              /* 세로 영상 */
  align-self: center;
  object-fit: contain;
  background-color: #000;
  border-radius: var(--radius);
}
.badge {
  align-self: flex-start;
  margin: 0;
  padding: 0.1rem 0.7rem;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: var(--color-link);
  border: 1px solid var(--color-link);
  border-radius: 999px;
}

/* Journal */
.cycle { display: flex; flex-direction: column; gap: 16px; margin-bottom: 1rem; counter-reset: step; }  /* 모바일: 세로 */
.cycle-step {
  position: relative;
  padding: 16px 20px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-accent);
  border-radius: var(--radius);
  counter-increment: step;           /* 번호 01, 02, ... 를 CSS가 세어 줘요 */
}
.cycle-step::before {
  content: counter(step, decimal-leading-zero);
  display: block;
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  color: var(--color-accent-text);
}
.cycle-step strong { font-family: var(--font-title); font-size: 1.1rem; }
.cycle-step span { margin-left: 0.4em; font-size: 0.75rem; letter-spacing: 0.1em; color: var(--color-accent-text); }
.cycle-step p { margin: 0.3rem 0 0; font-size: 0.9rem; color: var(--color-text-sub); }
.cycle-note { margin-top: 1rem; font-family: var(--font-title); color: var(--color-text-sub); }

.question-card { border-top: 2px solid var(--color-accent); }
.question-card .card-title {
  align-self: flex-start;
  background-image: linear-gradient(var(--color-highlight), var(--color-highlight));
  background-repeat: no-repeat;
  background-position: 0 90%;
  background-size: 0 40%;
  transition: background-size var(--speed);
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `.card-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }` | **프로젝트 카드 Grid의 핵심 한 줄**이에요. 아래 "읽는 법"에서 자세히 풀어요. |
| `.card { display: flex; flex-direction: column; }` | **Grid 칸 안에서** 카드 속 내용을 세로로 쌓아요. (Grid 안에 Flexbox를 겹쳐 쓰기) |
| `.card-text { flex-grow: 1 }` | 글이 남는 공간을 차지해서 **링크가 카드 맨 아래**에 모여요. 카드 높이가 달라도 링크 줄이 맞아요. |
| `.card-link { align-self: flex-start }` | 링크가 카드 전체 너비로 늘어나지 않고 **글자 길이만큼**만 차지해요. |
| `.card-media { aspect-ratio: 9 / 16 }` | 세로 영상 비율이에요. |
| `.filter-button.is-active` | 지금은 필터 버튼이 없어요. 8단계 JS가 만들 버튼의 모양을 미리 정해 뒀어요. |
| `.cycle { counter-reset: step }` + `counter-increment` + `counter(step, decimal-leading-zero)` | CSS가 **01, 02, 03…** 번호를 자동으로 세어서 붙여요. HTML에 번호를 쓰지 않아도 돼요. |
| `.question-card .card-title` | 질문 카드 제목에만 형광펜 hover를 준비해요. |


**`repeat(auto-fit, minmax(min(100%, 280px), 1fr))` 풀어 읽기**

| 조각 | 뜻 |
|---|---|
| `minmax(280px, 1fr)` | 카드 한 칸의 너비는 **최소 280px, 최대는 남는 공간 똑같이 나눈 만큼** |
| `min(100%, 280px)` | 화면이 280px보다 좁아도 **100%를 넘지 않게** (아주 작은 폰에서 삐져나오지 않게) |
| `repeat(auto-fit, …)` | "280px짜리가 **몇 개 들어가는지 브라우저가 알아서** 세어서 열을 만들어 줘요" |

**실제로 이렇게 바뀌어요** (내가 직접 창을 줄여 보며 검사한 결과)

| 화면 너비 | 안쪽 폭 | 들어가는 열 | 결과 |
|---|---|---|---|
| 390px (휴대폰) | 350px | 1개 (2개는 580px 필요) | **1열** |
| 768px (태블릿) | 704px | 2개 (3개는 880px 필요) | **2열** |
| 1024px 이상 | 최대 1080px | 3개 (4개는 1180px 필요) | **3열** |

> 💡 그래서 카드 바둑판에는 **`@media`가 필요 없어요.** 브라우저가 알아서 1 → 2 → 3열로 바꿔요. 이게 `auto-fit` + `minmax`의 장점이에요.

**확인:** 프로젝트 · 학습 · 브랜드 · Journal · Contents 카드가 **테두리 있는 상자**로 나와요. 모바일에서는 1열이고, `로딩 중...`이 보이고 **영상 상자**가 나와요. 탐구 순환 5단계는 **금색 왼쪽 선 + 01, 02… 번호**가 붙어요.

---

### 파트 ⑦ Contact · Footer · 맨 위로 버튼

```css
/* ============================================================
   10. Contact
   ============================================================ */
.contact-layout { display: grid; gap: 32px; }          /* 모바일: 안내 위, 폼 아래 */
.contact-intro p { font-family: var(--font-title); font-size: 1.1rem; line-height: 1.9; }
.contact-form { display: flex; flex-direction: column; gap: 20px; }   /* 폼 안쪽은 세로 Flexbox */
.form-row { display: flex; flex-direction: column; gap: 6px; }
.form-row label { font-size: 0.9rem; font-weight: 500; }
.form-row input,
.form-row textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  font: inherit;
  color: var(--color-text);
  background-color: var(--color-surface);
  border: 1px solid var(--color-accent);   /* 입력칸 경계는 또렷하게 (명암비 3 이상) */
  border-radius: var(--radius);
  transition: border-color var(--speed), box-shadow var(--speed);
}
.form-row textarea { min-height: 8rem; resize: vertical; }
.form-row input:focus-visible,
.form-row textarea:focus-visible { border-color: var(--color-accent); }
.form-row.has-error input,
.form-row.has-error textarea { border-color: var(--color-point); }   /* 에러일 때 JS가 has-error를 붙여요 */
.form-error { min-height: 1.2em; margin: 0; font-size: 0.85rem; color: var(--color-point); }
.form-status { margin: 0; font-size: 0.9rem; color: var(--color-text-sub); }
.contact-form .btn { width: 100%; }

/* ============================================================
   11. Footer + 맨 위로 버튼
   ============================================================ */
.site-footer {
  display: flex;
  flex-direction: column;            /* 모바일: 세로, 가운데 */
  align-items: center;
  gap: 20px;
  padding: 40px max(var(--gutter), calc((100% - var(--max-width)) / 2 + var(--gutter)));
  text-align: center;
  border-top: 1px solid var(--color-border);
}
.footer-copy { margin: 0; color: var(--color-text-sub); }
.footer-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 20px; font-size: 0.9rem; }
.footer-links a { color: var(--color-text-sub); text-decoration: none; }

.scroll-top {
  position: fixed;                   /* 화면 오른쪽 아래에 고정 */
  right: 16px;
  bottom: 16px;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  font: inherit;
  font-size: 1.1rem;
  color: var(--color-link);
  background-color: var(--color-bg);
  border: 1px solid var(--color-accent);
  border-radius: 50%;
  cursor: pointer;
  opacity: 0;                        /* 평소엔 숨김 */
  visibility: hidden;
  transition: opacity var(--speed), visibility var(--speed), background-color var(--speed), color var(--speed);
}
.scroll-top.is-visible { opacity: 1; visibility: visible; }   /* 300px 넘게 내리면 JS가 붙일 클래스 */
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `.contact-layout { display: grid; gap: 32px; }` | 모바일 1열 (안내 위, 폼 아래). 1024px 이상에서 2열이에요. |
| `.contact-form { display: flex; flex-direction: column; gap: 20px; }` | 폼 안의 칸들을 **세로로 쌓고 간격을 똑같이** 줘요. 칸마다 `margin`을 쓰지 않아도 돼요. |
| `.form-row input, .form-row textarea { … font: inherit }` | 입력칸은 기본적으로 **다른 글꼴**을 써요. `inherit`로 내 글꼴을 물려받게 해요. |
| `border: 1px solid var(--color-accent)` (입력칸) | 입력칸 테두리는 **또렷한 금색**이에요. 입력칸이 어디인지 보이려면 테두리와 배경의 명암비가 **3 이상**이어야 해서, 연한 `--color-border`(1.51)가 아니라 진한 금색(3.99)을 써요. |
| `.form-row.has-error input` | `form-row`이면서 `has-error`도 붙었을 때만. 7단계 JS가 에러 때 붙여 줄 클래스로, 테두리가 빨갛게 돼요. |
| `.form-error { min-height: 1.2em }` | 에러 글이 나타나도 **폼이 덜컹 밀리지 않게** 자리를 비워 둬요. |
| `.site-footer { display: flex; flex-direction: column; align-items: center; }` | 모바일: 저작권과 링크를 **세로 · 가운데**로. |
| `.scroll-top { position: fixed; right: 16px; bottom: 16px; }` | 화면 **오른쪽 아래에 고정**해요. 스크롤해도 따라와요. |
| `opacity: 0; visibility: hidden;` | 평소에는 **보이지 않게** 해요. 300px 넘게 내리면 JS가 `is-visible`을 붙여 보이게 해요. |

**✅ 확인:** 폼의 칸들이 **세로로 간격 있게** 보이고 입력칸에 얇은 금색 테두리가 있어요. 맨 아래에 Footer가 가운데 정렬로 나와요. **`↑` 버튼은 안 보여요** (평소엔 숨김이라 정상).

---

### 파트 ⑧ 태블릿 (768px 이상)

```css
/* ============================================================
   12. 태블릿: 화면 너비 768px 이상일 때만 적용
   ============================================================ */
@media (min-width: 768px) {
  :root { --gutter: 32px; }
  main > section { padding-block: 96px; }
  .question-text { min-height: 3.4em; }                          /* 넓은 화면은 1~2줄 */

  .keywords { grid-template-columns: repeat(4, 1fr); }          /* 키워드 4칸 한 줄 */
  .about-layout { grid-template-columns: 1fr 2fr; align-items: start; gap: 48px; }  /* 사진 1 : 글 2 */
  .about-photo { max-width: none; margin: 0; }
  .interests { grid-template-columns: repeat(2, 1fr); }          /* 관심 분야 2 x 2 */
  .skill-groups { grid-template-columns: repeat(3, 1fr); }       /* Skills 3칸 */

  .journal .card-grid { grid-template-columns: repeat(2, 1fr); } /* 탐구 질문 2 x 2 */
  .cycle { flex-direction: row; flex-wrap: wrap; }               /* 순환 단계: 가로, 넘치면 줄바꿈 */
  .cycle-step { flex: 1 1 200px; }

  .contact-form .btn { width: auto; align-self: flex-start; }
  .site-footer { flex-direction: row; justify-content: space-between; text-align: left; }
  .footer-links { justify-content: flex-end; }
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `@media (min-width: 768px) { … }` | "화면 너비가 **768px 이상일 때만**" 안의 규칙을 적용해요. **모바일 퍼스트**라서 `min-width`(~이상)를 써요. |
| `:root { --gutter: 32px; }` | 변수 값도 바꿀 수 있어요. 좌우 여백이 20px → 32px로 커져요. 이 변수를 쓰던 모든 곳이 한꺼번에 바뀌어요. |
| `.keywords { grid-template-columns: repeat(4, 1fr) }` | 2칸 → **4칸**. |
| `.about-layout { grid-template-columns: 1fr 2fr }` | 사진 칸 1 : 글 칸 2 **두 칸 바둑판**이에요. |
| `.skill-groups { repeat(3, 1fr) }` | Skills 3덩어리가 가로 3칸이에요. |
| `.journal .card-grid { repeat(2, 1fr) }` | Journal의 질문 카드만 **2 × 2**로 고정해요. (`.journal` 안의 `.card-grid`라는 뜻) |
| `.cycle { flex-direction: row; flex-wrap: wrap }` | 5단계가 **가로로 나열되다 넘치면 줄바꿈**돼요. |
| `.site-footer { flex-direction: row; justify-content: space-between }` | 저작권은 왼쪽, 링크는 오른쪽 끝으로 벌려요. |

**✅ 확인:** 창을 768px 이상으로 넓히면 키워드 4칸, About은 **사진 왼쪽 + 글 오른쪽**, Skills 3칸, 프로젝트 카드 **2열**로 바뀌어요. **Header 메뉴는 아직 햄버거**예요 (1024px부터 펼쳐져요).

---

### 파트 ⑨ 데스크톱 (1024px 이상)

```css
/* ============================================================
   13. 데스크톱: 화면 너비 1024px 이상일 때만 적용
   ============================================================ */
@media (min-width: 1024px) {
  :root { --header-h: 72px; }
  main > section { padding-block: 120px; }

  /* 내비게이션: 햄버거는 숨기고 메뉴를 가로 한 줄로 */
  .menu-toggle { display: none; }
  .nav { position: static; display: block; background: transparent; border: 0; }
  .nav-list { flex-direction: row; gap: 28px; }
  .nav-list a { position: relative; padding: 8px 0; }
  .nav-list a::after {               /* 메뉴 밑줄 (평소엔 너비 0) */
    content: "";
    position: absolute;
    left: 0;
    bottom: 2px;
    width: 0;
    height: 1px;
    background-color: var(--color-accent);
    transition: width var(--speed);
  }

  /* 연결 지도: 위 -> 아래에서 왼쪽 -> 오른쪽으로 */
  .map { flex-direction: row; gap: 56px; }
  .map-node { flex: 1; }
  .map-node:not(:last-child)::after {
    content: "→";
    top: 50%;
    right: -28px;
    bottom: auto;
    left: auto;
    transform: translate(50%, -50%);
  }

  .about-layout { gap: 64px; }
  .journal .card-grid { grid-template-columns: repeat(4, 1fr); }  /* 탐구 질문 4칸 */
  .cycle { flex-wrap: nowrap; gap: 40px; }                         /* 순환 5단계 한 줄 + 화살표 */
  .cycle-step:not(:last-child)::after {
    content: "→";
    position: absolute;
    top: 50%;
    right: -20px;
    transform: translate(50%, -50%);
    color: var(--color-accent);
  }

  .contact-layout { grid-template-columns: 1fr 1.2fr; gap: 64px; }  /* 안내 왼쪽, 폼 오른쪽 */
  .scroll-top { right: 32px; bottom: 32px; }
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `@media (min-width: 1024px)` | 데스크톱 규칙이에요. 768 규칙 **위에 덧씌워서** 적용돼요. |
| `.menu-toggle { display: none; }` | 햄버거 버튼을 숨겨요. |
| `.nav { position: static; display: block; }` | 모바일에서 `absolute`+숨김이던 메뉴를 **평범한 자리로 되돌리고 보이게** 해요. |
| `.nav-list { flex-direction: row; gap: 28px; }` | 세로였던 메뉴 목록을 **가로 한 줄**로 바꿔요. 같은 Flexbox인데 **방향만 `column` → `row`**로 바꾼 거예요. |
| `.nav-list a::after { width: 0 }` | 메뉴 밑줄이에요. 평소엔 너비 0이라 안 보이고, hover에서 100%가 돼요. |
| `.map { flex-direction: row }` + `::after { content: "→" }` | 연결 지도가 왼쪽 → 오른쪽으로 흘러요. |
| `.journal .card-grid { repeat(4, 1fr) }` | 탐구 질문 4칸. |
| `.cycle { flex-wrap: nowrap }` + 화살표 | 5단계가 **한 줄**로 화살표와 함께. |
| `.contact-layout { 1fr 1.2fr }` | 안내는 왼쪽, 폼은 오른쪽(조금 더 넓게). |

**✅ 확인:** **창을 1024px 이상으로 넓히면** Header에 **메뉴 7개가 가로로 펼쳐지고 햄버거는 사라져요.** 프로젝트 카드 **3열**, 연결 지도가 가로로 `→`, 탐구 질문 4칸, Contact 2열이 돼요.

---

### 파트 ⑩ 마우스 올렸을 때 (hover) · 움직임 줄이기

```css
/* ============================================================
   14. hover 효과 (마우스가 있는 기기에서만)
   ============================================================ */
@media (hover: hover) {
  .logo:hover { letter-spacing: 0.09em; }
  .nav-list a:hover { color: var(--color-link); }
  .nav-list a:hover::after { width: 100%; }               /* 밑줄이 왼쪽에서 오른쪽으로 */
  .theme-toggle:hover,
  .menu-toggle:hover,
  .filter-button:hover { border-color: var(--color-accent); }

  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px var(--color-shadow); }
  .btn-outline:hover { color: var(--color-on-link); background-color: var(--color-link); }

  .keyword:hover .keyword-name,
  .question-card:hover .card-title { background-size: 100% 40%; }   /* 형광펜이 스르륵 */
  .about-photo:hover img { outline-offset: 10px; }

  .card:hover {
    transform: translateY(-4px);
    border-color: var(--color-accent);
    box-shadow: 0 12px 28px var(--color-shadow);
  }
  .card-link:hover { text-decoration-thickness: 2px; }   /* 카드 위에서는 밑줄만 굵게 */
  .question-link:hover,
  .footer-links a:hover { color: var(--color-point); }

  .form-row input:hover,
  .form-row textarea:hover { box-shadow: 0 0 0 1px var(--color-accent); }   /* 테두리가 두 겹처럼 굵어져요 */
  .scroll-top:hover { color: var(--color-on-link); background-color: var(--color-link); }
}

/* ============================================================
   15. 움직임을 줄이도록 설정한 사람에게는 움직임을 끔
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
```

**줄마다 설명**

| 코드 | 하는 일 |
|---|---|
| `@media (hover: hover)` | **마우스가 있는 기기**에서만 hover를 켜요. 휴대폰에서 손가락으로 누른 뒤에 효과가 끈끈하게 남는 걸 막아요. |
| `.logo:hover { letter-spacing }` | 마우스를 올리면 로고 글자 간격이 살짝 넓어져요. |
| `.nav-list a:hover::after { width: 100% }` | 메뉴 밑줄이 **왼쪽에서 오른쪽으로** 그려져요. (`transition`이 부드럽게 해요) |
| `.btn-primary:hover { transform: translateY(-2px) }` | 2px 위로 떠올라요. |
| `.btn-outline:hover` | 금색 테두리 버튼 안이 **채워지고** 글자색이 반전돼요. |
| `.card:hover` | 카드가 4px 떠오르고 테두리가 금색이 되고 그림자가 생겨요. |
| `.card-link:hover { text-decoration-thickness: 2px }` | 카드 안 링크는 **밑줄만 굵어져요.** 다크 모드 카드 바탕 위에서 버밀리언은 명암비가 4.19로 부족해서예요. (Footer와 "탐구 노트 보기"는 버밀리언 그대로) |
| `.form-row input:hover { box-shadow: 0 0 0 1px … }` | 그림자로 테두리를 한 겹 더 그려 **굵어 보이게** 해요. |
| `.keyword:hover .keyword-name` | `.keyword`에 마우스를 올리면 **그 안의** `.keyword-name`의 형광펜이 길어져요. |
| `.about-photo:hover img { outline-offset: 10px }` | 사진의 금색 테두리가 더 떨어져요. |
| `@media (prefers-reduced-motion: reduce)` | "움직임을 줄여 주세요"라고 설정한 사람에게는 **모든 움직임을 꺼요.** |

**✅ 확인:** 마우스를 올려 보세요. **카드가 떠오르고, 버튼이 변하고, 메뉴에 밑줄이 그려지고, 키워드에 형광펜이 스르륵 칠해져요.** (휴대폰에서는 효과가 없는 게 정상)

---

## 3. 화면 크기와 상태 미리 보기 (개발자 도구)

### ① 화면 크기 바꾸기
1. 크롬에서 `F12`를 눌러요.
2. 왼쪽 위의 **휴대폰 + 태블릿 모양 아이콘**(Toggle device toolbar, 단축키 `Ctrl+Shift+M`, Mac은 `Cmd+Shift+M`)을 눌러요.
3. 화면 위쪽 숫자 칸(너비)에 **390**, **768**, **1280**을 차례로 입력해 봐요.

### ② 아직 JS가 없어서 **직접 클래스를 붙여** 보는 것들
개발자 도구 **Elements** 탭에서 태그를 클릭 → 마우스 오른쪽 → **Edit attribute**로 바꿔요. (새로고침하면 사라져요)

| 보고 싶은 것 | 방법 |
|---|---|
| 다크 모드 | `<html lang="ko">` 태그에 `data-theme="dark"` 추가 |
| 모바일 메뉴 펼침 (390px에서) | `<nav class="nav">`의 class를 `nav is-open`으로 |
| 스크롤 후 Header 모양 | `<header class="site-header">`를 `site-header is-scrolled`로 |
| `↑` 버튼 | `<button class="scroll-top">`을 `scroll-top is-visible`로 |
| 에러 입력칸 | 폼의 `<div class="form-row">`를 `form-row has-error`로 |

> 💡 이 클래스들이 앞으로 **JS가 하게 될 일**이에요. "JS는 클래스를 붙였다 뗐다 하는 일, 모양은 CSS가 이미 정해 뒀다"는 걸 눈으로 확인하세요.

---

## 4. 전체 확인표

| 크기 | 이렇게 보이면 성공 ✅ |
|---|---|
| **390px** | 가로 스크롤 없음 · Header에 로고 + `다크` `메뉴` · 메뉴 숨김 · 모든 카드 1열 · 키워드 2×2 · 사진 가운데 작게 |
| **768px** | 키워드 4칸 · About 사진 왼쪽 글 오른쪽 · Skills 3칸 · 카드 **2열** · 탐구 질문 2×2 · 메뉴는 아직 햄버거 |
| **1024px 이상** | **메뉴 7개가 가로로 펼쳐지고 햄버거 사라짐** · 카드 **3열** · 연결 지도 `→` · 탐구 질문 4칸 · 순환 5단계 한 줄 · Contact 두 칸 |
| **다크** | 배경 짙은 남색, 글자 아이보리, 선과 링크가 샴페인 골드, 형광펜은 파란빛 |
| **hover** | 카드 떠오름 · 버튼 변화 · 메뉴 밑줄 · 키워드 형광펜 |
| **키보드** | `Tab`을 누르면 **금색 윤곽선**이 따라 움직여요 |

---

## 5. 자주 하는 실수

| 증상 | 이유와 고치는 법 |
|---|---|
| 아무것도 안 바뀌어요 | `index.html`에 `<link rel="stylesheet" href="css/style.css">`가 있는지, 파일을 **저장**했는지 확인해요. 강력 새로고침: `Ctrl+Shift+R` |
| 일부 규칙만 안 먹어요 | `{ }`나 `;`가 빠졌어요. 한 곳이 틀리면 **그 아래 규칙이 줄줄이 무너질** 수 있어요. VS Code에서 빨간 물결선을 찾아요. |
| 색이 안 나와요 | `var(--color-bg)`의 철자가 변수 이름과 같은지 확인해요. (`--color-bg` ↔ `--colour-bg`) |
| 넓은 화면 규칙이 안 먹어요 | `@media` 규칙이 **기본 규칙보다 아래**에 있어야 해요. 위에 있으면 덮어쓰여요. |
| `@media` 이후 전부 이상해요 | `@media (min-width: 768px) {` 의 **닫는 `}`가 두 개**(규칙 하나 + @media)인지 확인해요. |
| 창을 넓혀도 메뉴가 안 펼쳐져요 | 개발자 도구 **device toolbar**가 켜져 있으면 폭이 고정돼요. 너비 칸을 1280으로 바꿔요. |
| 카드가 한 줄에 하나만 나와요 | 화면이 좁아서일 수 있어요. 너비를 1280으로 해 보고, `auto-fit`과 `minmax` 철자를 확인해요. |
| 글꼴이 안 바뀌어요 | `index.html`의 Google Fonts 링크(`<link href="https://fonts.googleapis.com…">`)를 확인해요. Network 탭에 `css2?family=…` 가 `200`인지도 봐요. |
| `다시 시도` 버튼이 보여요 | `[hidden] { display: none !important; }` 줄이 파트 ②에 있는지 확인해요. |
| hover가 안 돼요 | 마우스가 없는 기기(휴대폰 모드)에서는 안 켜져요. 개발자 도구를 닫고 일반 창에서 확인해요. |

---

## 6. 저장하기 (커밋)

```bash
git add .
```

```bash
git commit -m "CSS: 색·글꼴 변수, 모바일 퍼스트 레이아웃, 반응형, hover"
```

```bash
git push
```

✅ **확인:** GitHub 저장소의 `css/style.css`를 눌렀을 때 내용이 보이면 성공이에요. (GitHub Pages 배포는 9단계에서 해요)

---

## 7. 생각해 볼 질문 (공부용)

1. 라이트와 다크를 **변수 이름은 그대로 두고 값만** 바꿔 만든 이유는 무엇일까요? 색을 직접(`#FAF7F0`) 여기저기 쓰면 어떤 불편이 생길까요?
2. `min-width`가 아니라 `max-width`로 `@media`를 쓰면 "모바일 퍼스트"가 될까요?
3. 프로젝트 카드 Grid에 `@media`가 없는데도 열 수가 바뀌는 이유는?
4. 내비게이션을 Grid로 만들 수도 있지만 Flexbox를 고른 이유는?
5. `.card`에는 Grid가 아니라 Flexbox를 쓴 이유는?
6. hover 효과를 `@media (hover: hover)` 안에 넣은 이유는?
7. `box-sizing: border-box`가 없으면 `width: 100%`인 입력칸은 어떻게 될까요?

---

## 8. 다음 단계
**5단계 JS 인터랙션:** 햄버거 메뉴 → 부드러운 스크롤 → 맨 위로 버튼(300px) → Header 모양 바꾸기(60px) → 연결 지도 나타나기(threshold 0.2) → 타이핑 효과.
이번에 CSS가 미리 준비한 클래스(`is-open` `is-scrolled` `is-visible`)를 JS가 붙였다 떼면 돼요.
