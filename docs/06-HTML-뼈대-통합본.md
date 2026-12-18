# 06. HTML 뼈대 통합본 (Header · Hero · WHO I AM · About · Skills · Projects · Journal · Contents · Contact · Footer)

> 이전의 06(Header·Hero), 07(WHO I AM·About·Skills), 08(남은 섹션·Footer)을 **한 문서, 한 파일**로 합쳤어요.
> 🟦 **HTML만** 해요. 화면은 못생겨도 정상이에요. (꾸미기는 3단계 CSS)
> 기준: `design.md` 6장, `content.md` 전체
> 이전 문서 3개는 `docs/보관/` 폴더에 그대로 남겨 두었어요.

---

## 0. 나는 어디까지 했나?

| 부분 | 내용 | 이미 했다면 |
|---|---|---|
| **A** | 기본 틀 + Header + Hero | ✅ 했어요 (예전 06) |
| **B** | WHO I AM + About + Skills | ✅ 했어요 (예전 07) |
| **C** | Projects + Journal + Contents + Contact | 🆕 **이번에 할 부분** |
| **D** | Footer + 맨 위로 버튼 | 🆕 **이번에 할 부분** |
| **E** | A·B 코드에 "왜 이 태그?" 주석 22줄 | 🆕 **이번에 할 부분** (6장) |

> 💡 **A, B를 이미 입력한 경우:** 2장의 전체 코드에서 **C, D 부분만** 입력하고, 6장의 주석 22곳을 달면 돼요. 전체를 다시 칠 필요는 없어요.
> 💡 **처음부터 하는 경우:** 2장의 전체 코드를 위에서부터 입력해요.

### 요청과 지금 코드 대조 (빠진 것만 찾은 결과)

요청: *"content.md의 글로 index.html 뼈대. header, nav(7개 메뉴), main, section, article, footer. 각 태그를 왜 골랐는지 한 줄 주석. 이미지 alt와 폼 label의 for-id 연결. 인라인 style과 onclick 금지."*

| 요구 | 06·07까지의 상태 | 이번에 할 일 |
|---|---|---|
| `header` | ✅ 있음 | 이유 주석만 추가 |
| `nav` + 메뉴 7개 | ✅ 있음 (Home · About · Skills · Projects · Journal · Contents · Contact) | 이유 주석만 추가 |
| `main` | ✅ 있음 | 이유 주석만 추가 |
| `section` | ⚠️ 4개만 있음 (home, who, about, skills) | **4개 더**: Projects, Journal, Contents, Contact |
| `article` | ❌ **한 번도 안 썼어요** | 카드마다 사용 (이번에 14개) |
| `footer` | ❌ 없음 | **새로 추가** (저작권 + 링크 7개) |
| 메뉴가 가리키는 곳 | ⚠️ `#projects` `#journal` `#contents` `#contact`는 갈 곳이 없었어요 | 섹션을 만들어서 해결 |
| 태그 이유 한 줄 주석 | ❌ 06·07에는 **설명이 문서 표에만** 있고 코드에는 거의 없었어요 | 기존 코드에 주석 22줄 추가 + 새 코드에는 처음부터 포함 |
| 이미지 alt | ✅ 프로필 사진에 있음 | 영상에는 `aria-label`을 넣어요 (영상은 alt가 없어요) |
| 폼 label `for` ↔ input `id` | ❌ 폼이 아직 없음 | **새로 추가** (이름 · 이메일 · 메시지 3쌍) |
| 인라인 `style`, `onclick` 금지 | ✅ 지금까지 없음 | 이번에도 쓰지 않아요 (검사해서 확인) |
| 맨 위로 버튼 | ❌ 없음 | 새로 추가 (design.md ⑩) |

> 💡 요청 문구가 앞 단계와 겹쳐서, 06·07에서 이미 한 부분은 **다시 하지 않아요.** 위 표의 ⚠️·❌만 해요.

📚 **배우는 것:** `article` vs `section`, `footer`, `<form>` · `<label for>` · `<input id>` 연결, `input type` 종류, `textarea`, `video`, `hidden` 속성, 바깥 링크의 `target="_blank" rel="noopener"`, 주석 쓰는 습관

📚 **배우는 것:** 문서 기본 틀(`head`/`body`), 시맨틱 태그(`header` `nav` `main` `section` `article` `footer`), `h1`~`h3` 제목 단계, `<a>`와 `<button>`의 차이, `id`와 `class`, `<mark>`, `<img>`의 `alt` · `width` · `height` · `loading`, `<ul>`과 `<ol>`, `<video>`, `<form>` · `<label for>` · `<input id>` 연결, `target="_blank" rel="noopener"`, 주석 쓰는 습관

---

## 1. 준비

### ① 폴더와 파일
```
modoofighting.github.io/
+-- index.html
+-- css/style.css                 <- 빈 파일
+-- images/Lapis.png            <- 프로필 사진 (1086×1448)
+-- videos/lapis-brand-ad.mp4     <- 광고 영상 (이름을 이대로)
```
- `css/style.css`는 **내용이 없어도** 만들어요. (없으면 불러오다 오류가 나요)
- zip 안의 `README.md`는 **지금 복사하지 않아요.** (기존 README를 덮어써요)
- `js/` 폴더와 `<script>` 줄은 **아직 없어요.** JS 단계(5단계)에서 함께 만들어요.

### ② 영상 확인
`videos/lapis-brand-ad.mp4`를 VS Code에서 눌러 재생되면 잘 넣은 거예요. (약 1.6MB)

---

## 2. 전체 코드 (`index.html`)

> 🅰 = 기본 틀·Header·Hero, 🅱 = WHO I AM·About·Skills, 🅲 = Projects·Journal·Contents·Contact, 🅳 = Footer·맨 위로 버튼 (코드 안 주석 번호와 같아요)
> `<!-- ===== 번호. 이름 ===== -->`는 구역 이름표, 그 밖의 주석은 **"왜 이 태그를 골랐는지"** 한 줄 설명이에요.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LAPIS Lab | Lapis의 포트폴리오</title>
  <meta name="description" content="지식과 기술, 인간에 대한 탐구를 연결해 콘텐츠와 서비스로 만드는 Lapis의 포트폴리오입니다.">

  <!-- Google Fonts: 로고 / 제목 / 본문 -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@400;600&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <!-- ===== 1. HEADER ===== -->
  <!-- header: 페이지 맨 위 영역(로고, 메뉴)을 뜻하는 시맨틱 태그 -->
  <header class="site-header">
    <a href="#home" class="logo">LAPIS Lab</a>

    <!-- nav: 이동 링크 묶음이라 nav (aria-label로 "주요 메뉴"라고 이름 붙임) -->
    <nav class="nav" aria-label="주요 메뉴">
      <!-- ul: 순서가 없는 같은 종류의 목록이라 ul + li -->
      <ul class="nav-list">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#journal">Journal</a></li>
        <li><a href="#contents">Contents</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>

    <div class="header-buttons">
      <!-- button: 이동이 아니라 동작(모드 바꾸기)이라 a가 아니라 button -->
      <button type="button" class="theme-toggle" aria-label="다크 모드와 라이트 모드 바꾸기">다크</button>
      <!-- button: 메뉴 열기 동작. aria-expanded는 열림 여부(지금은 닫힘=false) -->
      <button type="button" class="menu-toggle" aria-label="메뉴 열기" aria-expanded="false">메뉴</button>
    </div>
  </header>

  <!-- main: 페이지의 본문 전체. 한 페이지에 하나만 -->
  <main>

    <!-- ===== 2. HERO ===== -->
    <!-- section: 주제가 하나(Hero)인 구역. id는 메뉴가 찾아오는 주소 -->
    <section id="home" class="hero">
      <p class="hero-est">EST. 2026</p>
      <p class="hero-eyebrow">INTELLECTUAL EXPLORER · AI CREATOR</p>

      <p class="hero-greeting">안녕하세요, Lapis입니다.</p>
      <!-- h1: 페이지에서 가장 큰 제목. 한 번만 씀 -->
      <h1 class="hero-title">
        생각을 연결하고,<br>
        <span class="hero-title-accent">가능성을 구현하다.</span>
      </h1>
      <p class="hero-sub">지식과 기술, 인간에 대한 탐구를 연결해 새로운 아이디어를 발견하고 콘텐츠와 서비스로 만들어 갑니다.</p>

      <!-- div: 버튼 두 개를 묶는 의미 없는 상자(나중에 배치용) -->
      <div class="hero-actions">
        <!-- a: 다른 곳으로 이동하는 링크라 a -->
        <a href="#projects" class="btn btn-primary">프로젝트 보기</a>
        <a href="#contents" class="btn btn-outline">콘텐츠 보기</a>
      </div>

      <p class="hero-slogan">EXPLORE · CONNECT · CREATE</p>
    </section>

    <!-- ===== 3. WHO I AM (Home의 두 번째 화면) ===== -->
    <!-- section: 주제가 하나(WHO I AM)인 구역 -->
    <section id="who" class="who" aria-labelledby="who-title">
      <h2 id="who-title" class="section-title">WHO I AM</h2>

      <!-- ① 선언문 -->
      <!-- p: 문단. mark는 중요한 낱말에 형광펜 표시를 하는 태그 -->
      <p class="who-statement">
        인간과 세상에 대한 호기심을 바탕으로 지식과 기술을 <mark>탐구</mark>하고,<br>
        서로 다른 분야를 <mark>연결</mark>해 새로운 관점을 발견합니다.<br>
        AI와 디지털 기술로 아이디어를 <mark>구현</mark>합니다.
      </p>

      <!-- ② 연결 지도 (나중에 JS: 화면에 들어오면 나타나기, threshold 0.2) -->
      <!-- div: 지도 전체 상자. id는 JS가 나중에 찾아갈 이름 -->
      <div class="map" id="connect-map">
        <div class="map-node">
          <h3 class="map-title">탐구 영역</h3>
          <ul>
            <li>심리</li>
            <li>과학</li>
            <li>철학</li>
            <li>기술</li>
          </ul>
        </div>
        <div class="map-node">
          <h3 class="map-title">연결</h3>
          <ul>
            <li>AI · 기술</li>
          </ul>
        </div>
        <div class="map-node">
          <h3 class="map-title">결과물</h3>
          <ul>
            <li>콘텐츠</li>
            <li>프로그램</li>
            <li>서비스</li>
          </ul>
        </div>
      </div>

      <!-- ③ 네 개의 키워드 -->
      <!-- ul: 같은 종류의 키워드 4개라 목록 -->
      <ul class="keywords">
        <li class="keyword">
          <strong class="keyword-name">탐구 <span>Explore</span></strong>
          <p>인간과 세상을 묻습니다</p>
        </li>
        <li class="keyword">
          <strong class="keyword-name">연결 <span>Connect</span></strong>
          <p>서로 다른 분야를 잇습니다</p>
        </li>
        <li class="keyword">
          <strong class="keyword-name">통찰 <span>Insight</span></strong>
          <p>보이지 않는 구조를 발견합니다</p>
        </li>
        <li class="keyword">
          <strong class="keyword-name">구현 <span>Create</span></strong>
          <p>아이디어를 콘텐츠와 서비스로 만듭니다</p>
        </li>
      </ul>

      <!-- ④ 지금 탐구하고 있는 질문 (나중에 JS: 타이핑 효과) -->
      <div class="question">
        <p class="question-label">지금 탐구하고 있는 질문</p>
        <!-- p 안의 span: 글자 일부만 따로 다룰 때 쓰는 상자. JS가 typing-text를 찾아 타이핑 효과를 줘요 -->
        <p class="question-text">
          “<span id="typing-text">지식과 경험을 연결하면 새로운 통찰을 만들어낼 수 있을까?</span>”<span class="cursor" aria-hidden="true">|</span>
        </p>
        <a href="#journal" class="question-link">탐구 노트 보기 →</a>
      </div>
    </section>

    <!-- ===== 4. ABOUT ===== -->
    <!-- section: 주제가 하나(About)인 구역 -->
    <section id="about" class="about" aria-labelledby="about-title">
      <h2 id="about-title" class="section-title">About</h2>
      <p class="section-sub">질문에서 시작해, 통찰과 창작으로</p>

      <div class="about-layout">
        <!-- figure: 본문에 곁들이는 그림 한 묶음 -->
        <figure class="about-photo">
          <!-- img: 사진. alt는 사진을 못 볼 때 읽히는 설명, width/height는 자리를 미리 확보, lazy는 가까워지면 불러오기 -->
          <img src="images/Lapis.png"
               alt="남색 옷을 입고 턱을 괸 Lapis. 청금석빛 밤하늘과 금색 별자리가 뒤에 펼쳐져 있다."
               width="1086" height="1448" loading="lazy">
        </figure>

        <div class="about-text">
          <h3 class="about-name">Lapis | 생각의 경계를 넘어서</h3>
          <p>정해진 길을 걷는 대신, 새로운 가능성이 있는 곳으로 시선을 돌렸습니다.</p>
          <p>인간은 어떻게 생각하고 판단하는지, 지식과 기술은 어디에서 만나 새로운 가치를 만드는지 질문합니다.</p>
          <p>이 질문에서 출발해 심리학, 뇌과학, 철학, 인공지능과 디지털 기술을 탐구합니다.</p>
          <p>서로 다른 지식을 연결하고, 생각에 머물렀던 아이디어를 콘텐츠와 기술로 실험합니다.</p>
          <p>LAPIS Lab은 호기심을 질문으로, 질문을 통찰로, 통찰을 새로운 창작으로 이어 가는 작업실입니다.</p>

          <!-- ul: 관심 분야 4개라 목록. &amp;는 &를 글자로 보이게 쓰는 방법 -->
          <ul class="interests">
            <li class="interest">
              <strong>Human Mind &amp; Behavior</strong>
              <span>인간의 심리와 사고</span>
            </li>
            <li class="interest">
              <strong>Knowledge Architecture</strong>
              <span>지식의 연결과 구조화</span>
            </li>
            <li class="interest">
              <strong>AI &amp; Intelligent Systems</strong>
              <span>인공지능과 지능형 시스템</span>
            </li>
            <li class="interest">
              <strong>Creation &amp; Implementation</strong>
              <span>창작과 현실 구현</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== 5. SKILLS ===== -->
    <!-- section: 주제가 하나(Skills)인 구역 -->
    <section id="skills" class="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" class="section-title">Skills</h2>
      <p class="section-sub">지금 배우고, 써 보고, 앞으로 배울 기술</p>

      <!-- div: 3덩어리를 묶는 바깥 상자(나중에 Grid) -->
      <div class="skill-groups">
        <div class="skill-group">
          <h3 class="skill-group-title">배우는 중</h3>
          <!-- ul: 기술 이름 목록 (3덩어리 모두 같은 구조) -->
          <ul class="skill-list">
            <li>Python</li>
            <li>HTML · CSS</li>
            <li>JavaScript</li>
            <li>Git · GitHub</li>
            <li>JSON · API</li>
          </ul>
        </div>

        <div class="skill-group">
          <h3 class="skill-group-title">써 본 것</h3>
          <ul class="skill-list">
            <li>ChatGPT</li>
            <li>Claude Code</li>
            <li>Codex</li>
            <li>VS Code</li>
            <li>Obsidian</li>
          </ul>
        </div>

        <div class="skill-group">
          <h3 class="skill-group-title">배울 예정</h3>
          <ul class="skill-list">
            <li>LLM · AI Agent</li>
            <li>온톨로지 · 지식 구조화</li>
            <li>자동화 시스템</li>
            <li>데이터 분석</li>
            <li>AI 서비스 개발</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== 6. PROJECTS ===== -->
    <!-- section: 주제가 하나(프로젝트)인 구역이라 section, aria-labelledby로 제목과 연결 -->
    <section id="projects" class="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" class="section-title">Projects</h2>
      <p class="section-sub">생각을 결과물로 만든 기록</p>

      <h3 class="group-title">GitHub 저장소</h3>
      <p class="group-note">modoofighting, art-ruby 두 계정의 저장소를 자동으로 불러옵니다.</p>

      <!-- div: 언어 필터 버튼이 들어갈 빈 상자. 버튼은 JS가 저장소 언어를 보고 만들어요 -->
      <div class="filters" id="repo-filters" aria-label="언어별로 거르기"></div>

      <!-- role="status": 상태 글이 바뀌면 화면 읽기 프로그램이 읽어 줘요. 처음엔 로딩 문구 -->
      <p class="repo-status" id="repo-status" role="status">로딩 중...</p>
      <!-- hidden: 에러일 때만 JS가 보여 줄 버튼. 이동이 아니라 동작이라 button -->
      <button type="button" class="btn btn-outline" id="retry-button" hidden>다시 시도</button>
      <!-- div: 저장소 카드가 들어갈 빈 상자. 카드는 JS가 만들어 채워요 -->
      <div class="card-grid" id="repo-list"></div>

      <h3 class="group-title">학습 프로젝트</h3>
      <div class="card-grid">
        <!-- article: 이것만 따로 떼어 내도 뜻이 통하는 독립된 카드라 article -->
        <article class="card">
          <h4 class="card-title">Mini NPU Simulator</h4>
          <p class="card-text">MAC 연산과 필터 비교로 입력 패턴을 분류하는 Python 학습 프로젝트</p>
          <a class="card-link" href="https://github.com/modoofighting/E1-3" target="_blank" rel="noopener">GitHub에서 보기 →</a>
        </article>
        <article class="card">
          <h4 class="card-title">Python Quiz Program</h4>
          <p class="card-text">클래스, 사용자 입력, JSON 저장, Git 버전 관리를 익힌 퀴즈 프로그램</p>
          <a class="card-link" href="https://github.com/modoofighting/E1-2" target="_blank" rel="noopener">GitHub에서 보기 →</a>
        </article>
        <article class="card">
          <h4 class="card-title">일본 YouTube 롱폼 트렌드 분석</h4>
          <p class="card-text">일본 YouTube 롱폼 영상 632건(449채널, 60일치)을 분석해, 구독자가 적은 채널에서 잘 된 영상의 조건을 찾은 Python 리포트</p>
          <a class="card-link" href="https://github.com/art-ruby/ia-codyssey/tree/main/assignments/M1-1" target="_blank" rel="noopener">GitHub에서 보기 →</a>
        </article>
      </div>

      <h3 class="group-title">LAPIS 브랜드 프로젝트</h3>
      <div class="card-grid">
        <article class="card card-video">
          <h4 class="card-title">The Muse of Lapis</h4>
          <!-- video: 영상을 재생하는 태그. controls = 재생 버튼, preload="metadata" = 정보만 미리 받기 -->
          <video class="card-media" src="videos/lapis-brand-ad.mp4" controls preload="metadata" width="720" height="1280" aria-label="LAPIS 향수 브랜드 광고 영상, 10초">
            이 브라우저에서는 영상을 재생할 수 없습니다.
          </video>
          <p class="card-text">향수 브랜드 LAPIS의 9:16, 10초 숏폼 광고. 콘셉트부터 장면, 내레이션, 편집까지 생성형 AI로 제작</p>
          <p class="card-meta">제작 도구: ChatGPT · Google Flow · OpenAI TTS · CapCut</p>
          <a class="card-link" href="https://github.com/art-ruby/ia-codyssey/tree/main/assignments/B1-2" target="_blank" rel="noopener">제작 과정 보기 →</a>
        </article>
        <article class="card">
          <h4 class="card-title">LAPIS 향 큐레이터</h4>
          <p class="card-text">기분과 상황을 입력하면 향의 Top · Heart · Base 구성과 브랜드 카피를 만들어 주는 AI 웹 서비스</p>
          <p class="card-meta">기술: 바닐라 JS · Vercel 서버리스(Python) · Gemini</p>
          <a class="card-link" href="https://lapis-curator.vercel.app/" target="_blank" rel="noopener">서비스 열기 →</a>
          <a class="card-link" href="https://github.com/art-ruby/ia-codyssey/tree/main/assignments/A1-3" target="_blank" rel="noopener">GitHub에서 보기 →</a>
        </article>
      </div>
    </section>

    <!-- ===== 7. JOURNAL (라피스의 탐구 노트) ===== -->
    <section id="journal" class="journal" aria-labelledby="journal-title">
      <h2 id="journal-title" class="section-title">라피스의 탐구 노트</h2>
      <p class="section-sub">질문을 결과물로 만들어 가는 과정</p>

      <h3 class="group-title">작업 방식</h3>
      <!-- ol: 순서가 있는 단계라서 ul이 아니라 ol (탐구 → 연결 → … 순서가 뜻이 있어요) -->
      <ol class="cycle">
        <li class="cycle-step">
          <strong>탐구 <span>Explore</span></strong>
          <p>인간과 세상에 대한 질문을 세웁니다.</p>
        </li>
        <li class="cycle-step">
          <strong>연결 <span>Connect</span></strong>
          <p>서로 다른 분야의 지식을 잇고 구조화합니다.</p>
        </li>
        <li class="cycle-step">
          <strong>설계 <span>Design</span></strong>
          <p>아이디어를 콘텐츠 · 프로그램 · 서비스로 설계합니다.</p>
        </li>
        <li class="cycle-step">
          <strong>구현 <span>Build</span></strong>
          <p>AI와 디지털 기술로 직접 만들어 봅니다.</p>
        </li>
        <li class="cycle-step">
          <strong>검증 <span>Verify</span></strong>
          <p>결과를 확인하고, 배운 것을 다음 탐구로 잇습니다.</p>
        </li>
      </ol>
      <p class="cycle-note">탐구 → 연결 → 설계 → 구현 → 검증 → 다시 탐구</p>

      <h3 class="group-title">탐구 질문</h3>
      <div class="card-grid">
        <article class="card question-card">
          <h4 class="card-title">Human Mind &amp; Behavior</h4>
          <p class="card-text">인간의 사고와 행동은 어떻게 형성되고 변화하는가?</p>
        </article>
        <article class="card question-card">
          <h4 class="card-title">Knowledge System</h4>
          <p class="card-text">지식과 경험을 연결하면 새로운 통찰을 만들어낼 수 있을까?</p>
        </article>
        <article class="card question-card">
          <h4 class="card-title">AI Agent &amp; Automation</h4>
          <p class="card-text">AI가 서로 협업하며 작업하는 시스템을 어떻게 구현할 수 있을까?</p>
        </article>
        <article class="card question-card">
          <h4 class="card-title">AI-Powered Creation</h4>
          <p class="card-text">개인의 아이디어를 AI를 통해 콘텐츠와 서비스로 구현할 수 있을까?</p>
        </article>
      </div>
    </section>

    <!-- ===== 8. CONTENTS ===== -->
    <section id="contents" class="contents" aria-labelledby="contents-title">
      <h2 id="contents-title" class="section-title">Contents</h2>
      <p class="section-sub">정보와 이야기, 인간과 사회에 대한 관심을 바탕으로 유튜브 채널과 블로그를 운영합니다.</p>

      <div class="card-grid">
        <article class="card">
          <p class="badge">YouTube</p>
          <h3 class="card-title">Giants Gaze</h3>
          <p class="card-text">거인의 관점에서 역사·인간·사회에 숨은 구조와 의미를 탐구</p>
          <p class="card-meta">역사 · 사회</p>
          <a class="card-link" href="https://www.youtube.com/@GiantsGaze" target="_blank" rel="noopener">채널 바로가기 →</a>
        </article>
        <article class="card">
          <p class="badge">YouTube</p>
          <h3 class="card-title">The Forbidden K</h3>
          <p class="card-text">금기와 통념 너머, 역사와 사회의 숨은 이야기를 탐색</p>
          <p class="card-meta">역사 · 사회</p>
          <a class="card-link" href="https://www.youtube.com/@The_Forbidden_K" target="_blank" rel="noopener">채널 바로가기 →</a>
        </article>
        <article class="card">
          <p class="badge">YouTube</p>
          <h3 class="card-title">Wendy Reality</h3>
          <p class="card-text">의인화된 고양이가 주인공인 코믹 스토리</p>
          <p class="card-meta">코믹</p>
          <a class="card-link" href="https://www.youtube.com/@WendyReality" target="_blank" rel="noopener">채널 바로가기 →</a>
        </article>
        <article class="card">
          <p class="badge">Blog</p>
          <h3 class="card-title">거인의 시선</h3>
          <p class="card-text">현상과 사람의 행동을 관찰해 역사·심리·사회의 통찰을 기록</p>
          <p class="card-meta">역사 · 심리 · 사회</p>
          <a class="card-link" href="https://blog.naver.com/word01" target="_blank" rel="noopener">블로그 바로가기 →</a>
        </article>
        <article class="card">
          <p class="badge">Blog</p>
          <h3 class="card-title">창원 라이프 매거진</h3>
          <p class="card-text">창원의 일상과 문화를 기록</p>
          <p class="card-meta">일상 · 문화</p>
          <a class="card-link" href="https://blog.naver.com/artisticjourney" target="_blank" rel="noopener">블로그 바로가기 →</a>
        </article>
      </div>
    </section>

    <!-- ===== 9. CONTACT ===== -->
    <section id="contact" class="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" class="section-title">Let's Connect</h2>

      <div class="contact-layout">
        <div class="contact-intro">
          <p>협업, 아이디어, 새로운 프로젝트에 대한 이야기를 기다립니다.</p>
          <p>새로운 아이디어와 배움, 기술을 통한 가능성에 대해 함께 이야기하고 싶습니다.</p>
        </div>

        <!-- form: 입력칸을 묶고 "보내기"를 처리하는 태그. novalidate = 브라우저 기본 검사를 끄고 내가 만든 검사(JS)를 쓰기 -->
        <!-- action/method: JS가 안 될 때를 위한 기본 전송 주소 (JS는 fetch로 같은 주소에 보내요) -->
        <form class="contact-form" id="contact-form" action="https://formspree.io/f/myejprnw" method="POST" novalidate>
          <div class="form-row">
            <!-- label for="name" ↔ input id="name": 둘의 이름이 같아야 연결돼요. 글자를 눌러도 입력칸으로 가요 -->
            <label for="name">이름</label>
            <input type="text" id="name" name="name" placeholder="이름을 입력하세요" autocomplete="name" required aria-describedby="name-error">
            <!-- 에러 글이 들어갈 자리. role="alert" = 에러가 생기면 바로 읽어 줘요 -->
            <p class="form-error" id="name-error" role="alert"></p>
          </div>

          <div class="form-row">
            <label for="email">이메일</label>
            <!-- type="email": 모바일에서 @ 있는 키보드가 나와요. name="email"이면 Formspree에서 바로 답장할 수 있어요 -->
            <input type="email" id="email" name="email" placeholder="example@email.com" autocomplete="email" required aria-describedby="email-error">
            <p class="form-error" id="email-error" role="alert"></p>
          </div>

          <div class="form-row">
            <label for="message">메시지</label>
            <!-- textarea: 여러 줄 입력칸. input은 한 줄, textarea는 여러 줄 -->
            <textarea id="message" name="message" rows="5" placeholder="전하고 싶은 이야기를 적어 주세요" required aria-describedby="message-error"></textarea>
            <p class="form-error" id="message-error" role="alert"></p>
          </div>

          <!-- button type="submit": 누르면 폼이 제출돼요 (JS가 이 순간을 가로채서 검사해요) -->
          <button type="submit" class="btn btn-primary" id="submit-button">보내기</button>
          <p class="form-status" id="form-status" role="status">보내기를 누르면 메시지가 이메일로 전달됩니다.</p>
        </form>
      </div>
    </section>


  </main>

  <!-- footer: 페이지 맨 아래 영역(저작권, 링크)을 뜻하는 태그. main 밖에 둬요 -->
  <footer class="site-footer">
    <!-- small: 저작권처럼 "작은 글씨 안내문"에 쓰는 태그 -->
    <p class="footer-copy"><small>&copy; 2026 Lapis</small></p>

    <!-- nav: 이동 링크 묶음이라 nav. 메뉴가 둘이라 aria-label로 구분해요 -->
    <nav aria-label="소셜 링크">
      <ul class="footer-links">
        <li><a href="https://github.com/modoofighting" target="_blank" rel="noopener">GitHub · modoofighting</a></li>
        <li><a href="https://github.com/art-ruby" target="_blank" rel="noopener">GitHub · art-ruby</a></li>
        <li><a href="https://www.youtube.com/@GiantsGaze" target="_blank" rel="noopener">YouTube · Giants Gaze</a></li>
        <li><a href="https://www.youtube.com/@The_Forbidden_K" target="_blank" rel="noopener">YouTube · The Forbidden K</a></li>
        <li><a href="https://www.youtube.com/@WendyReality" target="_blank" rel="noopener">YouTube · Wendy Reality</a></li>
        <li><a href="https://blog.naver.com/word01" target="_blank" rel="noopener">Blog · 거인의 시선</a></li>
        <li><a href="https://blog.naver.com/artisticjourney" target="_blank" rel="noopener">Blog · 창원 라이프 매거진</a></li>
      </ul>
    </nav>
  </footer>

  <!-- button: 이동이 아니라 동작(맨 위로)이라 button. 글자 대신 화살표만 보일 거라 aria-label로 이름을 붙여요 -->
  <button type="button" class="scroll-top" id="scroll-top" aria-label="맨 위로">↑</button>

</body>
</html>
```

---

## 3. 줄마다 설명

### 🅰 기본 틀 · Header · Hero

#### 문서 기본 틀

| 코드 | 하는 일 |
|---|---|
| `<!DOCTYPE html>` | "이 문서는 최신 HTML이에요"라고 브라우저에 알려 줘요. 맨 첫 줄에 꼭 있어야 해요. |
| `<html lang="ko">` | 문서 전체를 감싸요. `lang="ko"`는 "한국어 문서"라는 뜻이고, 화면 읽기 프로그램이 한국어로 읽어 줘요. |
| `<head> … </head>` | **화면에 안 보이는** 정보 칸이에요. 제목, 글꼴 링크, CSS 연결 같은 준비물이 들어가요. |
| `<meta charset="UTF-8">` | 글자 규칙이에요. 빠지면 한글이 깨져 보일 수 있어요. |
| `<meta name="viewport" …>` | 휴대폰에서 "화면 너비 그대로 보여 줘"라는 뜻이에요. 빠지면 모바일에서 아주 작게 줄어 보여요. 반응형의 필수 줄이에요. |
| `<title>` | 브라우저 **탭에 보이는 이름**이에요. |
| `<meta name="description">` | 검색 결과에 나오는 한 줄 설명이에요. |
| `<link rel="preconnect" …>` 2줄 | 글꼴 서버에 "곧 연결할게요" 하고 미리 연결해 둬서 글꼴이 빨리 떠요. |
| `<link href="…fonts.googleapis.com…">` | Google Fonts에서 글꼴 3개를 불러와요. `wght@600`처럼 **필요한 굵기만** 골랐고, `display=swap`은 글꼴이 오기 전에도 글자를 먼저 보여 주라는 뜻이에요. |
| `<link rel="stylesheet" href="css/style.css">` | 🟪 꾸미기 파일을 연결해요. 지금은 비어 있어요. |
| `<body> … </body>` | **화면에 보이는** 모든 것이 들어가는 칸이에요. |

#### Header

| 코드 | 하는 일 |
|---|---|
| `<header class="site-header">` | 페이지 맨 위 영역이에요. `header`는 "여기는 머리 부분"이라고 의미를 알려 주는 **시맨틱 태그**예요. `class`는 CSS가 나중에 찾을 **이름표**예요. |
| `<a href="#home" class="logo">` | 로고 글자예요. `#home`은 "같은 페이지의 id가 home인 곳으로 가라"는 뜻이에요. |
| `<nav aria-label="주요 메뉴">` | "여기는 메뉴예요"라는 시맨틱 태그예요. `aria-label`은 눈이 불편한 분의 화면 읽기 프로그램이 "주요 메뉴"라고 읽어 주는 이름이에요. |
| `<ul class="nav-list"> <li>…` | 메뉴는 **순서 없는 목록**이라 `ul`(목록) 안에 `li`(항목)로 써요. |
| `<a href="#about">About</a>` 등 7개 | 각각 아래에서 만들 섹션의 `id`와 이름이 같아야 눌렀을 때 이동해요. |
| `<button type="button" class="theme-toggle">` | 다크 모드 버튼이에요. 이동이 아니라 **동작**(모드 바꾸기)이라서 `<a>`가 아니라 `<button>`을 써요. `type="button"`은 "폼 전송 버튼이 아니에요"라는 뜻이에요. |
| `aria-label="…"` | 글자 대신 아이콘만 있게 될 버튼에 **이름**을 붙여 줘요. |
| `<button class="menu-toggle" aria-expanded="false">` | 모바일 햄버거 버튼이에요. `aria-expanded`는 "메뉴가 열렸는가?"를 알려 줘요. 지금은 `false`(닫힘)이고, 5단계 JS에서 열릴 때 `true`로 바뀌어요. |

#### Hero

| 코드 | 하는 일 |
|---|---|
| `<main>` | 이 페이지의 **본문 전체**예요. 페이지에 한 개만 써요. Header와 Footer는 main 밖에 둬요. |
| `<section id="home" class="hero">` | 내용이 한 묶음인 구역이에요. `id="home"`은 메뉴의 `#home`이 찾아오는 **주소**예요. `id`는 페이지에서 **하나뿐인 이름**, `class`는 **여러 곳에 붙일 수 있는 이름**이에요. |
| `<p class="hero-est">` 등 `<p>` | 문단이에요. EST. 2026, 작은 머리글, 인사말, 부제, 슬로건이 각각 `p`예요. |
| `<h1 class="hero-title">` | 이 페이지의 **가장 큰 제목**이에요. `h1`은 페이지에 **딱 한 번만** 써야 해요. |
| `<br>` | 줄바꿈이에요. 닫는 태그가 없어요. |
| `<span class="hero-title-accent">` | 글 일부분만 따로 꾸미고 싶을 때 감싸는 태그예요. 나중에 CSS로 둘째 줄을 **샴페인 골드**로 만들 거예요. `span`은 그 자체로는 아무 모양이 없어요. |
| `<div class="hero-actions">` | 버튼 두 개를 한 덩어리로 묶는 상자예요. 나중에 Flexbox로 나란히 둘 거예요. `div`도 의미 없는 상자예요. |
| `<a href="#projects" class="btn btn-primary">` | **이동**하는 버튼이라 `<a>`를 써요. `class`에 이름표를 **두 개** 붙였어요. `btn`은 공통 모양, `btn-primary`는 파란 버튼 모양이에요. |
| `<a href="#contents" class="btn btn-outline">` | 두 번째 버튼. `btn-outline`은 금색 테두리 모양이에요. |

> 📌 **`<a>`와 `<button>` 구분법:** 다른 곳으로 **이동**하면 `<a>`, 그 자리에서 **무언가를 하면** `<button>`.

### 🅱 WHO I AM · About · Skills

#### WHO I AM

| 코드 | 하는 일 |
|---|---|
| `<section id="who" class="who" aria-labelledby="who-title">` | 새 구역이에요. `aria-labelledby`는 "이 구역의 이름은 id가 `who-title`인 제목이에요"라고 화면 읽기 프로그램에 알려 줘요. |
| `<h2 id="who-title" class="section-title">` | 섹션 제목은 `h2`예요. Hero의 `h1` 아래 단계라서 숫자가 하나 커져요. `section-title`은 **모든 섹션 제목이 같이 쓸** CSS 이름표예요. |
| `<!-- … -->` | **주석**이에요. 화면에 안 보이고, 나중에 내가 읽으려고 남기는 메모예요. |
| `<mark>탐구</mark>` | "중요한 말에 형광펜을 칠해요"라는 의미의 태그예요. 기본은 노란 배경인데, 나중에 CSS로 **금빛 형광펜**으로 바꿔요. |
| `<br>` | 줄바꿈. 선언문을 세 줄로 나누려고 썼어요. |
| `<div class="map" id="connect-map">` | 연결 지도 전체 상자예요. `id="connect-map"`은 5단계에서 **JS가 이 상자를 찾아가서** "화면에 들어오면 나타나게" 할 때 쓰는 이름이에요. |
| `<div class="map-node">` | 지도의 칸 하나. 3개가 나중에 가로(데스크톱) 또는 세로(모바일)로 나란히 놓여요. |
| `<h3 class="map-title">` | 칸의 이름이에요. 이 이름은 content.md에 없던 **내가 붙인 보조 제목**이에요. 화면 읽기 프로그램이 칸의 뜻을 알도록 했어요. 눈에 보이게 할지는 CSS에서 정해요. |
| `<ul class="keywords">` + `<li class="keyword">` | 키워드 4개는 같은 종류의 묶음이라 목록으로 써요. |
| `<strong class="keyword-name">` | "이 말이 중요해요"라는 의미의 굵은 글자예요. 안에 `<span>`을 넣어 영어(Explore 등)만 따로 꾸밀 수 있게 했어요. |
| `<span id="typing-text">` | 질문 글자가 들어가는 자리예요. 지금은 첫 번째 질문이 **그냥 글자로** 들어 있어요. 나중에 JS가 이 `id`를 찾아서 한 글자씩 써 주고 질문을 바꿔요. |
| `<span class="cursor" aria-hidden="true">|</span>` | 깜빡이는 막대 모양 커서 자리예요. `aria-hidden="true"`는 "화면 읽기 프로그램은 이건 읽지 마세요"라는 뜻이에요. 장식이라서요. |
| `<a href="#journal" class="question-link">` | 탐구 노트(Journal)로 가는 링크예요. 이동이니까 `<a>`예요. |

#### About

| 코드 | 하는 일 |
|---|---|
| `<p class="section-sub">` | 섹션 제목 아래의 부제 한 줄이에요. |
| `<div class="about-layout">` | 사진과 글을 함께 담는 상자예요. 나중에 **Grid**로 "사진 칸 + 글 칸"을 나눠요. |
| `<figure class="about-photo">` | "본문에 곁들이는 그림 한 묶음"이라는 시맨틱 태그예요. 나중에 사진 테두리를 꾸미기 쉬워요. |
| `<img src="images/Lapis.png" alt="…">` | 사진을 넣어요. `src`는 **파일 위치**, `alt`는 사진을 못 볼 때(눈이 불편하거나 파일이 없을 때) 대신 읽히는 **설명**이에요. 과제의 필수 항목이에요. |
| `width="1086" height="1448"` | 사진의 원래 크기예요. 이걸 적어 두면 사진이 오기 전에도 브라우저가 자리를 미리 비워서, 사진이 늦게 떠도 **글이 아래로 툭 밀리지 않아요**. 실제 크기는 CSS가 정해요. |
| `loading="lazy"` | "화면 가까이 올 때까지 불러오지 마세요"예요. 처음 화면이 빨라져요. (맨 위에 있는 사진에는 쓰지 않아요) |
| `<h3 class="about-name">` | About 제목(h2) 아래 소제목이라서 `h3`예요. |
| `<p>` 5개 | 자기소개 5문장. 문장마다 한 문단이에요. |
| `<strong>Human Mind &amp; Behavior</strong>` | HTML에서 `&`는 특수 문자예요. 글자로 보이게 하려면 **`&amp;`**라고 써요. |

#### Skills

| 코드 | 하는 일 |
|---|---|
| `<div class="skill-groups">` | 3덩어리를 묶는 바깥 상자예요. 나중에 **Grid**(3칸)가 돼요. |
| `<div class="skill-group">` | 덩어리 하나. 제목 `h3` + 목록 `ul`이 들어 있어요. |
| `<ul class="skill-list">` | 기술 이름 목록. 나중에 **Flexbox**로 칩(알약 모양)처럼 늘어놓아요. |

> 📌 **제목 단계 규칙:** `h1`(Hero, 1개) → `h2`(섹션 제목) → `h3`(섹션 안의 소제목). 숫자를 건너뛰지 않아요. (큰 글씨가 필요해서 `h3`를 `h2` 자리에 쓰지 않아요. 크기는 CSS가 정해요.)

### 🅲🅳 Projects · Journal · Contents · Contact · Footer

#### 구조 태그

| 코드 | 하는 일 |
|---|---|
| `<article class="card">` | **그것만 따로 떼어 내도 뜻이 통하는 독립된 덩어리**(카드)라서 `article`이에요. 프로젝트 카드, 채널 카드, 질문 카드가 모두 이 규칙을 따라요. |
| `section`과 `article` 차이 | `section` = 페이지의 **큰 구역**(Projects 전체), `article` = 구역 안의 **개별 카드**(Mini NPU 카드 하나). 구역 안에 카드가 들어가요. |
| `<footer>` | 페이지 맨 아래 영역이에요. `main` **밖**에 둬요. |
| `<small>` | 저작권 같은 작은 안내글에 쓰는 태그예요. |
| `&copy;` | `©` 기호를 쓰는 방법이에요. (`&amp;`처럼 `&`로 시작하는 특수 문자) |

#### 링크와 목록

| 코드 | 하는 일 |
|---|---|
| `target="_blank"` | 링크를 **새 탭**에서 열어요. 내 포트폴리오가 닫히지 않아요. |
| `rel="noopener"` | 새 탭이 내 페이지를 마음대로 조종하지 못하게 막는 **보안 안전장치**예요. `_blank`와 항상 짝으로 써요. |
| `<ol class="cycle">` | 순서가 뜻이 있는 단계(탐구 → 연결 → …)라서 `ol`이에요. 순서 없는 목록은 `ul`. |
| `<p class="badge">YouTube</p>` | 카드의 종류 표시예요. 나중에 CSS로 작은 알약 모양이 돼요. |

#### GitHub 저장소 자리 (Projects 맨 위)

| 코드 | 하는 일 |
|---|---|
| `<div id="repo-filters">` `<div id="repo-list">` | **빈 상자**예요. 안이 비어 있는 게 정상이에요. 8단계 JS가 GitHub에서 데이터를 받아 카드를 만들어 채워요. |
| `<p id="repo-status" role="status">로딩 중...</p>` | 상태 글이 나오는 자리예요. 처음에는 `로딩 중...`이고, JS가 성공 · 에러 · 빈 상태 문구로 바꿔요. 과제의 **4가지 상태**를 위한 자리예요. |
| `<button … id="retry-button" hidden>` | `hidden`은 "숨겨 줘요"예요. 에러일 때만 JS가 보여 줘요. |
| `role="status"` | 글이 바뀌면 화면 읽기 프로그램이 읽어 줘요. |

#### 영상

| 코드 | 하는 일 |
|---|---|
| `<video src="videos/lapis-brand-ad.mp4" controls …>` | 영상을 넣는 태그예요. `controls` = 재생 버튼 막대를 보여 줘요. |
| `preload="metadata"` | 영상 전체가 아니라 **길이 같은 기본 정보만** 미리 받아요. 페이지가 빨라져요. |
| `width="720" height="1280"` | 영상의 원래 크기(세로 9:16)예요. 사진처럼 자리를 미리 확보해요. |
| `aria-label="LAPIS 향수 브랜드 광고 영상, 10초"` | 영상에는 `alt`가 없어서 `aria-label`로 이름을 붙여요. |
| `<video>` 안의 글 | 영상을 재생할 수 없는 브라우저에서만 보이는 대체 글이에요. |

#### 폼 (이번 단계의 핵심)

| 코드 | 하는 일 |
|---|---|
| `<form … novalidate>` | 입력칸들을 묶어요. `novalidate`는 "브라우저 기본 검사 말풍선은 끄고, 내가 만든 검사(7단계)를 쓸게요"예요. |
| `action="https://formspree.io/f/myejprnw" method="POST"` | 기본 전송 주소예요. 나중에 JS가 `fetch`로 같은 주소에 보내요. 지금은 연결만 해 두는 거예요. |
| `<label for="name">이름</label>` | 입력칸의 **이름표**예요. |
| `<input type="text" id="name">` | `label`의 `for`와 `input`의 `id`가 **같은 이름(`name`)**이면 둘이 연결돼요. |
| 연결의 효과 | ① 이름표 글자를 눌러도 입력칸이 선택돼요. ② 화면 읽기 프로그램이 "이름 입력칸"이라고 읽어 줘요. |
| `name="email"` | **서버로 보낼 때 쓰는 이름**이에요. `id`는 HTML 안의 이름, `name`은 전송용 이름이에요. 둘은 다른 역할이에요. |
| `type="email"` | 이메일용 칸이에요. 휴대폰에서 `@`가 있는 키보드가 나와요. |
| `autocomplete="name"` | 브라우저가 내 이름을 자동으로 채워 줄 수 있게 알려 줘요. |
| `required` | "필수 입력"이라는 표시예요. 지금은 `novalidate` 때문에 검사는 안 하고, 7단계 JS가 이 표시를 참고해요. |
| `<textarea rows="5">` | 여러 줄 입력칸이에요. 닫는 `</textarea>`가 꼭 있어야 해요. |
| `aria-describedby="name-error"` | "이 칸의 설명은 id가 `name-error`인 글이에요"라고 연결해요. 에러 문구가 나오면 읽어 줘요. |
| `<p class="form-error" id="name-error" role="alert">` | 에러 글이 **나중에 들어올 빈 자리**예요. |
| `<button type="submit">` | 누르면 폼이 제출돼요. (앞에서 쓴 `type="button"`은 제출하지 않는 버튼) |
| `<p id="form-status" role="status">` | 보내는 중 / 성공 / 실패 문구가 나올 자리예요. 처음에는 안내 문장이 들어 있어요. |

---

## 4. 확인하는 방법

### ① 저장하고 보기
`Ctrl+S`(Mac은 `Cmd+S`)로 저장해요. Live Server에서 새로고침돼요.

### ② 이렇게 보이면 성공이에요 ✅ (못생긴 게 정상)

위에서 아래로 이런 순서로 나와요.

| 순서 | 구역 | 보이는 것 |
|---|---|---|
| 1 | Header | `LAPIS Lab`, 메뉴 7개(점 목록, 세로), `다크` `메뉴` 버튼 |
| 2 | Hero | EST. 2026, 인사말, "생각을 연결하고, / 가능성을 구현하다.", 부제, 링크 2개, 슬로건 |
| 3 | WHO I AM | 선언문(`탐구` `연결` `구현`에 노란 형광펜), 연결 지도, 키워드 4개, 지금의 질문 |
| 4 | About | 프로필 사진(원래 크기라 아주 커요), 자기소개 5문장, 관심 분야 4개 |
| 5 | Skills | 배우는 중 / 써 본 것 / 배울 예정 |
| 6 | Projects | `로딩 중...`, 비어 있는 저장소 자리, 학습 프로젝트 3개, 브랜드 프로젝트 2개(영상 재생 막대) |
| 7 | 라피스의 탐구 노트 | 번호 붙은 5단계, 탐구 질문 4개 |
| 8 | Contents | 채널 3개 + 블로그 2개 |
| 9 | Let's Connect | 안내 2줄 + 폼 |
| 10 | Footer | `© 2026 Lapis`, 링크 7개, `↑` |

### ③ 눌러서 확인

| 해 볼 것 | 이렇게 되면 성공 |
|---|---|
| 메뉴 7개를 차례로 누르기 | 모두 그 자리로 **이동**해요. (부드럽게는 5단계에서) |
| Hero의 `프로젝트 보기` / `콘텐츠 보기` | Projects / Contents로 이동해요. |
| `탐구 노트 보기 →` | Journal로 이동해요. |
| 폼의 `이름` **글자** 누르기 | 이름 입력칸에 커서가 들어가요. (label ↔ id 연결 성공) |
| `이메일`, `메시지` 글자 누르기 | 각각 그 칸이 선택돼요. |
| 영상 재생 버튼 | 10초 영상이 재생돼요. |
| 카드의 `… 보기 →` / `… 바로가기 →` | **새 탭**에서 열려요. |
| `보내기` | ⚠️ **아직 누르지 마세요.** 지금 누르면 Formspree로 실제 전송돼요. 7단계에서 검사를 만든 뒤에 해요. |

### ④ 개발자 도구 (`F12`)
- **Console**에 빨간 글씨가 없어야 해요.
- **Network**에서 `Lapis.png`는 `200`, `lapis-brand-ad.mp4`는 `200` 또는 `206`이면 돼요. `404`면 위치와 이름을 확인해요.

### ⑤ 규칙 스스로 확인 (VS Code `Ctrl+F`)
| 검색할 글자 | 맞는 결과 |
|---|---|
| `style=` | **0개** (인라인 스타일 없음) |
| `onclick` | **0개** |
| `<h1` | **1개** |
| `<script` | **0개** (아직 JS 없음) |

---

## 5. 자주 하는 실수

| 증상 | 이유와 고치는 법 |
|---|---|
| 한글이 `ì•ˆë…•`처럼 깨져요 | `<meta charset="UTF-8">`가 빠졌거나 오타예요. 파일을 UTF-8로 저장했는지도 확인해요. (VS Code 오른쪽 아래에 `UTF-8`) |
| 화면이 이상하게 줄줄이 이어져요 | 열고 닫는 태그가 안 맞아요. 모든 `<div>`, `<section>`, `<ul>`에는 `</…>`가 있어야 해요. VS Code에서 여는 태그를 클릭하면 짝이 되는 태그가 표시돼요. |
| 아무것도 안 보여요 | `<body>` 안에 썼는지 확인해요. `<head>` 안에 쓴 글은 화면에 안 나와요. |
| 메뉴를 눌러도 주소만 바뀌어요 | 이동할 곳(섹션)이 아직 없어서예요. 다음 단계에서 만들어요. |
| `style.css`를 못 찾는다는 빨간 글씨 | `css` 폴더와 `style.css` 파일 이름 철자를 확인해요. |
| 코드가 자동으로 들여쓰기돼서 모양이 달라요 | 괜찮아요. 들여쓰기는 읽기 편하라고 하는 거라 동작에는 영향이 없어요. |
| 사진이 안 나오고 alt 글만 보여요 | `images/Lapis.png` 위치나 이름을 확인해요. 대소문자도 구분해요. (`lapis.png` ≠ `Lapis.png`) |
| 사진이 아주 커서 화면이 옆으로 밀려요 | **정상이에요.** 사진이 원래 크기(가로 1086px) 그대로 나와서예요. 크기는 CSS(3단계)에서 줄여요. |
| `Human Mind & Behavior`가 이상하게 보여요 | `&amp;`로 썼는지 확인해요. |
| 형광펜이 안 보여요 | 브라우저 기본 모양이에요. 노란 배경이 없다면 `<mark>` 철자를 확인해요. |
| 섹션이 서로 섞여 이어져요 | `</section>`을 빠뜨렸는지 확인해요. 섹션마다 열고 닫는 짝이 있어요. |
| 메뉴를 눌러도 이동하지 않아요 | `id`와 메뉴의 `href`가 다른 거예요. 메뉴 `#about` ↔ 섹션 `id="about"` 철자를 비교해요. |
| 폼 글자를 눌러도 입력칸이 안 선택돼요 | `label for="…"`와 `input id="…"` 철자가 달라요. (`email` ↔ `e-mail`) |
| 폼 일부가 이상하게 이어져요 | `</textarea>`, `</form>`, `</div>` 중 닫는 태그가 빠졌어요. |
| 영상이 안 나와요 | `videos/lapis-brand-ad.mp4` 위치와 이름을 확인해요. 대소문자도 구분해요. |
| 메뉴가 안 움직여요 | `id`가 메뉴 `href`와 다르거나 섹션이 `</main>` 밖으로 나갔어요. |
| `로딩 중...`이 안 사라져요 | **정상이에요.** 8단계에서 JS가 바꿔요. |
| 카드가 이상하게 줄줄이 이어져요 | 정상이에요. 카드를 바둑판으로 놓는 건 CSS(Grid)가 해요. |
| `&amp;`가 그대로 `&amp;`로 보여요 | `&`와 `amp;` 사이에 공백이 있거나 `;`가 빠졌어요. |

---

## 6. 🅴 A·B 코드에 "왜 이 태그?" 주석 달기 (A·B를 이미 입력한 사람용)

2장의 전체 코드에는 주석이 이미 들어 있어요. **예전 06·07 코드를 입력해 둔 경우에만** 아래 22곳을 찾아, 그 줄 **바로 위**에 주석을 한 줄씩 추가해요. (`Ctrl+F`로 왼쪽 칸 글자를 검색해요. 들여쓰기는 그 줄과 같게요)

| 번호 | 찾을 줄 (이 줄 위에 넣기) | 넣을 주석 |
|---|---|---|
| 1 | `<header class="site-header">` | `<!-- header: 페이지 맨 위 영역(로고, 메뉴)을 뜻하는 시맨틱 태그 -->` |
| 2 | `<nav class="nav"` | `<!-- nav: 이동 링크 묶음이라 nav (aria-label로 "주요 메뉴"라고 이름 붙임) -->` |
| 3 | `<ul class="nav-list">` | `<!-- ul: 순서가 없는 같은 종류의 목록이라 ul + li -->` |
| 4 | `<button type="button" class="theme-toggle"` | `<!-- button: 이동이 아니라 동작(모드 바꾸기)이라 a가 아니라 button -->` |
| 5 | `<button type="button" class="menu-toggle"` | `<!-- button: 메뉴 열기 동작. aria-expanded는 열림 여부(지금은 닫힘=false) -->` |
| 6 | `<main>` | `<!-- main: 페이지의 본문 전체. 한 페이지에 하나만 -->` |
| 7 | `<section id="home"` | `<!-- section: 주제가 하나(Hero)인 구역. id는 메뉴가 찾아오는 주소 -->` |
| 8 | `<h1 class="hero-title">` | `<!-- h1: 페이지에서 가장 큰 제목. 한 번만 씀 -->` |
| 9 | `<div class="hero-actions">` | `<!-- div: 버튼 두 개를 묶는 의미 없는 상자(나중에 배치용) -->` |
| 10 | `<a href="#projects" class="btn btn-primary">` | `<!-- a: 다른 곳으로 이동하는 링크라 a -->` |
| 11 | `<section id="who"` | `<!-- section: 주제가 하나(WHO I AM)인 구역 -->` |
| 12 | `<p class="who-statement">` | `<!-- p: 문단. mark는 중요한 낱말에 형광펜 표시를 하는 태그 -->` |
| 13 | `<div class="map" id="connect-map">` | `<!-- div: 지도 전체 상자. id는 JS가 나중에 찾아갈 이름 -->` |
| 14 | `<ul class="keywords">` | `<!-- ul: 같은 종류의 키워드 4개라 목록 -->` |
| 15 | `<p class="question-text">` | `<!-- p 안의 span: 글자 일부만 따로 다룰 때 쓰는 상자. JS가 typing-text를 찾아 타이핑 효과를 줘요 -->` |
| 16 | `<section id="about"` | `<!-- section: 주제가 하나(About)인 구역 -->` |
| 17 | `<figure class="about-photo">` | `<!-- figure: 본문에 곁들이는 그림 한 묶음 -->` |
| 18 | `<img src="images/Lapis.png"` | `<!-- img: 사진. alt는 사진을 못 볼 때 읽히는 설명, width/height는 자리를 미리 확보, lazy는 가까워지면 불러오기 -->` |
| 19 | `<ul class="interests">` | `<!-- ul: 관심 분야 4개라 목록. &amp;는 &를 글자로 보이게 쓰는 방법 -->` |
| 20 | `<section id="skills"` | `<!-- section: 주제가 하나(Skills)인 구역 -->` |
| 21 | `<div class="skill-groups">` | `<!-- div: 3덩어리를 묶는 바깥 상자(나중에 Grid) -->` |
| 22 | `<ul class="skill-list">` | `<!-- ul: 기술 이름 목록 (3덩어리 모두 같은 구조) -->` |

- 같은 줄이 여러 곳이면 **처음 나오는 곳**에만 달아요. (`skill-list`는 3개 중 첫 번째만)
- 마지막으로 06·07에 있던 `<!-- 다음 단계에서 이어서 만들어요 … -->` 줄은 **지워요.** 그 자리에 🅲 코드가 들어가요.

---

## 7. 저장하기 (커밋)

```bash
git add .
```

```bash
git commit -m "HTML 뼈대 완성: 8개 섹션, Footer, 폼 추가"
```

```bash
git push
```

✅ **확인:** GitHub 저장소에 `index.html`, `images/Lapis.png`, `videos/lapis-brand-ad.mp4`, `css/style.css`와 새 커밋이 보이면 성공이에요.

---

## 8. 생각해 볼 질문 (공부용)

1. 메뉴 7개를 `<ul>`로 만든 이유는? `<div>` 7개로 해도 될까요?
2. `<h1>`을 한 번만 쓰고 섹션 제목을 `<h2>`로 쓰는 이유는?
3. "프로젝트 보기"는 `<a>`, "다크"는 `<button>`인 이유는?
4. `section`과 `article`은 어떻게 구분할까요? ("Contents" 구역과 "Giants Gaze" 카드)
5. `label for`와 `input id`를 연결하지 않으면 어떤 불편이 생길까요?
6. 영상에는 `alt` 대신 무엇을 썼고, 왜일까요?
7. `target="_blank"`에 `rel="noopener"`를 같이 쓰는 이유는?

---

## 9. 2단계 HTML 뼈대 완료 체크

- [ ] 섹션 8개: home · who · about · skills · projects · journal · contents · contact
- [ ] `h1` 1개, 섹션마다 `h2` 1개
- [ ] 메뉴 7개가 모두 이동
- [ ] 사진 `alt`, 영상 `aria-label`
- [ ] 폼 3쌍 `label for` ↔ `input id` 연결
- [ ] `style=` `onclick` 0개
- [ ] 태그 이유 주석이 있음
- [ ] GitHub에 올림

## 10. 다음 단계
**3단계 CSS 기본:** `:root` 색 · 글꼴 변수 → 모바일 화면부터 꾸미기 (`design.md` 3장 · 4장 · 1-2 모바일 그림)
