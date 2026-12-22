# LAPIS Lab | 생각을 연결하고, 가능성을 구현하다

심리학·과학·철학·기술에 대한 관심과 학습 프로젝트, 콘텐츠를 한곳에 소개하는 개인 포트폴리오입니다. 아이디어를 글과 화면으로 정리하고, HTML·CSS·JavaScript를 직접 연습하면서 공개 사이트까지 만드는 과정을 담았습니다.

- **사이트:** [LAPIS Lab](https://modoofighting.github.io/)
- **저장소:** [modoofighting.github.io](https://github.com/modoofighting/modoofighting.github.io)
- **개발 방식:** HTML, CSS, 바닐라 JavaScript / VS Code, Live Server, Git, GitHub Pages
- **제작 범위:** 콘텐츠 기획, 반응형 화면, 메뉴·스크롤·애니메이션·테마·문의 폼, 배포 및 기능 확인

## 작업 결과

| 데스크톱 화면 | 모바일 화면 | 다크 모드 현재 화면 |
| --- | --- | --- |
| ![데스크톱 메인 화면 시안](images/screenshots/desktop.png) | ![모바일 메인 화면 시안](images/screenshots/mobile.png) | ![현재 공개 사이트의 다크 모드 화면](images/screenshots/dark-current.jpg) |

현재 모습과 실제 작동은 [공개 사이트](https://modoofighting.github.io/)에서 확인할 수 있습니다.

## Live Server 실행 확인

- [Live Server에서 LAPIS Lab 열기](http://127.0.0.1:5500/index.html) · 이 PC에서 Live Server 실행 중 접속할 수 있습니다.

브라우저에서 첫 화면과 CSS·JavaScript 적용을 확인했습니다. 반응형 화면, 다크 모드, GitHub 프로젝트 화면은 아래 캡처에서 볼 수 있습니다.

| 확인 화면 | 캡처 |
| --- | --- |
| 390px 모바일 화면과 접힌 메뉴 | ![390px 모바일 화면](images/screenshots/mobile.png) |
| 다크 모드 화면 | ![다크 모드 화면](images/screenshots/dark-current.jpg) |
| GitHub API 프로젝트 목록과 언어 필터 | ![프로젝트 카드와 언어 필터](images/screenshots/lapis-codyssey-projects.jpg) |

`index.html`에는 `width=device-width, initial-scale=1.0` viewport 설정이 있습니다. CSS는 모바일 기본 배치에서 시작하고, `style.css`의 768px·1024px 미디어 쿼리와 `lab.css`의 767px 이하 규칙에서 화면 배치를 조정합니다.

- **기본(모바일):** 한 열과 세로 메뉴로 구성해 좁은 화면에서도 본문을 바로 읽을 수 있습니다.
- **768px 이상:** 태블릿에서 공간이 생기는 소개·기술·카드 영역을 두세 열로 넓힙니다.
- **1024px 이상:** 데스크톱에서 메뉴를 가로로 펼치고 콘텐츠의 최대 너비와 여백을 키웁니다.

작업 화면은 390px 모바일 시안, 다크 모드, 실제 GitHub API 카드 캡처로 확인할 수 있습니다. 메뉴 열기, 테마 전환, 입력 오류는 아래의 실행 순서로 재현할 수 있습니다.

Live Server에서 직접 확인한 결과, 모바일 메뉴는 눌렀을 때 열리고 `aria-expanded`가 바뀌었습니다. 테마 버튼은 `.theme-dark`와 `data-theme`을 함께 갱신했고 새로고침 뒤에도 선택한 모드가 남았습니다. 잘못된 이메일을 입력하고 필드에서 벗어나면 형식 오류가 표시됐습니다. GitHub API 응답에서는 저장소 세 카드가 나타났고 Python 필터를 누르면 E1-2 한 장만 남았습니다.

| 확인 항목 | 실제 확인 결과 | 화면 자료 |
| --- | --- | --- |
| 390px 반응형 | 모바일 한 열 레이아웃과 접힌 메뉴 표시 | [모바일 화면](images/screenshots/mobile.png) |
| 메뉴 | 버튼 클릭으로 메뉴가 열리고 `aria-expanded="true"`로 변경. 메뉴 링크에는 닫기 처리가 연결됨 | 현재 Live Server에서 재현 |
| 테마 | 버튼 클릭으로 클래스·속성이 함께 바뀌고 새로고침 뒤 선택 유지 | [다크 모드 화면](images/screenshots/dark-current.jpg) |
| 스크롤 | Contact 화면에서 맨 위로 버튼이 나타남. 버튼 클릭 처리도 첫 화면으로 이동하도록 연결됨 | 현재 Live Server에서 재현 |
| GitHub API | 실제 응답 카드 3개 표시, Python 선택 시 E1-2 한 개 표시 | [프로젝트 화면](images/screenshots/lapis-codyssey-projects.jpg) |
| 폼 검증 | `wrong-email` 입력 후 필드 이탈 시 이메일 형식 오류 표시. 유효하지 않아 전송은 시작되지 않음 | Contact에서 같은 순서로 재현 |

API의 로딩·빈 목록·403/429·네트워크 오류·재시도 성공은 `loadRepositories()`의 분기로 처리합니다. 화면 캡처에는 실제 성공 목록을 넣고, 예외 상태는 코드를 읽지 않아도 재현할 수 있도록 아래 단계와 상태 문구를 설명합니다.

Live Server에서 HTML, CSS 2개, JavaScript 3개와 프로필 이미지는 HTTP 200 응답을 확인했습니다. 영상은 파일 응답을 확인했습니다. 확인 절차와 주소는 [개발환경 작업 문서](docs/02-개발환경-설정과-첫-push.md#완성본을-live-server에서-확인한-기록)에 기록했습니다.

### 연결한 파일과 역할

| 종류         | 파일                             | 역할                              |
| ---------- | ------------------------------ | ------------------------------- |
| CSS        | [css/style.css](css/style.css) | 사이트 전체의 색상·글꼴·레이아웃·반응형 디자인      |
| CSS        | [css/lab.css](css/lab.css)     | 프로젝트 실습·체험 요소의 스타일              |
| JavaScript | [js/theme.js](js/theme.js)     | 페이지가 그려지기 전에 저장된 테마나 시스템 설정을 적용 |
| JavaScript | [js/main.js](js/main.js)       | 메뉴, 스크롤, 애니메이션, 문의 폼 등 주요 동작    |
| JavaScript | [js/lab.js](js/lab.js)         | 실습 요소의 동작                       |

`theme.js`를 먼저 불러와 페이지가 표시된 뒤 테마가 바뀌어 보이는 현상을 줄입니다. `main.js`와 `lab.js`는 `defer`로 연결되어 HTML을 읽은 뒤 실행됩니다.
실행 순서와 확인한 파일 목록은 [개발환경 작업 문서](docs/02-개발환경-설정과-첫-push.md#완성본을-live-server에서-확인한-기록)에 정리했습니다.

평가 문항의 `styles.css`와 `app.js`는 일반적인 예시 파일명입니다. 이 프로젝트에서는 역할에 맞춰 `css/style.css`, `css/lab.css`, `js/main.js`, `js/lab.js`, `js/theme.js`로 구분했습니다. `index.html`이 이 파일들을 연결합니다.

![Live Server에서 확인한 현재 LAPIS Lab 첫 화면](images/screenshots/lapis-live-server-current.jpg)

## 프로젝트를 만든 이유와 방향

흩어져 있는 관심사와 결과물을 단순한 목록이 아니라 하나의 탐구 흐름으로 연결하고 싶었습니다. 첫 화면에서는 **“생각을 연결하고, 가능성을 구현하다”**라는 메시지를 전하고, 이후 자기소개와 기술, 프로젝트, 탐구 기록, 운영 중인 콘텐츠, 연락 방법 순으로 살펴볼 수 있게 구성했습니다.

디자인은 **Quiet Luxury × Intellectual Research Journal**을 방향으로 잡았습니다. About부터 Contact까지 제목에 `No. 01`부터 `No. 06`까지 연구 노트 번호를 붙였습니다. 짙은 네이비와 라피스 블루, 샴페인 골드로 탐구의 분위기를 표현하고, 라이트 모드에는 종이색과 잉크색을 사용해 읽기 편한 연구 노트의 느낌을 담았습니다. 화면은 데스크톱과 모바일 크기에 맞춰 달라집니다.

## 작업 순서

1. 개발 환경을 설정하고 Live Server에서 첫 화면을 확인했습니다.
2. 프로젝트 콘셉트와 콘텐츠를 정리하고 화면을 설계했습니다.
3. HTML 구조와 반응형 CSS를 작성했습니다.
4. JavaScript로 메뉴, 스크롤, 애니메이션과 테마를 구현했습니다.
5. 문의 폼을 연결하고 스팸 분류와 실제 메일 수신을 확인했습니다.

## 어떻게 만들었나

### 움직이는 연구 노트

첫 화면의 지식 별자리에서는 점들이 천천히 움직이고, 가까운 점들 사이에 선이 나타났다 사라집니다. 마우스나 터치 위치 가까이에도 선이 연결됩니다. 움직임 줄이기 설정을 켜면 점이 정지한 상태로 표시됩니다. 스크롤하면 섹션과 카드가 나타나고, 연결 지도는 세 단계로 차례로 등장합니다. 키워드 띠와 상단 진행률, 현재 메뉴 표시로 탐색을 돕고 다크 모드에는 별빛 배경을 더했습니다.

About의 네 관심 분야 카드에 마우스를 올리면 배경과 테두리 색이 부드럽게 바뀝니다. 라이트 모드에서는 연한 파란색, 다크 모드에서는 짙은 파란색과 금색 테두리로 반응합니다. 크롬에서 라이트 모드의 색상 변화를 확인했습니다.

프로젝트 카드에서는 3×3 패턴 판별과 퀴즈, 보고서 수치 그래프, 확대 영상, 향 취향 예시를 체험할 수 있습니다. About의 캐릭터 아래 버튼은 탐구 질문을 바꿉니다. 움직임 줄이기를 설정하면 애니메이션을 정지합니다. 패턴 판별과 향 추천은 원본 서비스의 개념을 소개하는 브라우저 예시입니다.

단계별 원리와 확인 방법은 [움직이는 연구 노트 실습](docs/15-동적인-연구노트-실습.md)에 정리했습니다.

### 1. 개발 환경과 첫 화면

VS Code에서 프로젝트 폴더와 `index.html`, CSS·JavaScript 폴더를 준비했습니다. Live Server로 로컬 주소에서 **“안녕하세요!”**가 나타나는 것을 확인한 뒤 Git으로 첫 커밋을 남기고 GitHub에 연결했습니다. 이 단계에서 파일을 저장하면 브라우저에서 결과를 확인하는 기본 작업 흐름을 익혔습니다.

![Live Server로 처음 안녕하세요를 표시한 작업 화면](images/screenshots/first-live-server.png)

*초기 실습 화면: Live Server 주소와 첫 HTML 출력 결과.*

### 2. 콘텐츠와 화면 설계

무엇을 보여 줄지 먼저 정리하고 `docs/content.md`에 소개 글과 프로젝트 설명을, `docs/design.md`에 화면 방향을 기록했습니다. 메뉴 이름은 **Journal**로 정리하고 Home, About, Skills, Projects, Journal, Contents, Contact 순서로 내용을 배치했습니다. 프로필 캐릭터, 학습 프로젝트 링크, 콘텐츠 채널과 브랜드 프로젝트도 정리해 반영했습니다.

| 구역 | 담은 내용 |
| --- | --- |
| Home · WHO I AM | 핵심 문장, 탐구 영역을 연결한 지도와 질문 |
| About · Skills | 소개, 관심 분야와 배우는 기술 |
| Projects | 학습 프로젝트와 LAPIS 브랜드 작업 |
| Journal · Contents | 탐구 방식과 유튜브·블로그 활동 |
| Contact | 방문자가 문의를 보낼 수 있는 폼 |

### 3. HTML과 반응형 CSS

`index.html`은 페이지 상단의 브랜드와 메뉴를 `<header>`·`<nav>`, 핵심 콘텐츠를 `<main>`, 주제별 구역을 제목이 연결된 `<section>`, 마지막 저작권과 소셜 링크를 `<footer>`로 표시합니다. 프로젝트 카드는 독립된 결과물이라 `<article>`을 사용합니다. 예를 들어 `<section id="projects" aria-labelledby="projects-title">`와 `<h2 id="projects-title">`를 연결해 화면 읽기 프로그램도 구역의 제목을 알 수 있습니다.

실제 구조의 일부입니다.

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

`<meta name="viewport" content="width=device-width, initial-scale=1.0">`는 모바일 브라우저가 페이지 폭을 기기 폭에 맞춰 계산하게 합니다. `css/style.css`는 모바일 기본 규칙 뒤에 768px과 1024px 미디어 쿼리를 둡니다. 작은 화면을 먼저 완성하고 넓은 화면에 필요한 배치만 추가하면 모바일에서 불필요한 큰 화면 규칙을 덮어쓸 필요가 적고, 핵심 콘텐츠가 작은 화면에서 먼저 읽히는지 확인할 수 있습니다.

모바일 기본 규칙은 페이지 진입 직후 작은 화면에 바로 맞는 배치를 제공합니다. 넓은 화면에서만 열 수와 가로 메뉴를 추가하므로 기본 규칙이 단순하고, 화면 크기별로 겹치는 재정의를 줄여 유지하기 쉽습니다. 미디어 쿼리 자체가 네트워크 전송량을 줄이지는 않으므로 성능 이점은 과장하지 않습니다.

`:root`에는 배경·글자·테두리 색, 글꼴, 공통 너비·간격·속도를 CSS 변수로 둡니다. `.theme-dark`가 같은 색 변수의 다크 모드 값을 덮어씁니다. 사용처는 다음과 같습니다.

| 변수 묶음 | 예시 | 적용 예 |
| --- | --- | --- |
| 색상 | `--color-bg`, `--color-text`, `--color-primary` | 본문 배경·글자, 버튼과 링크 |
| 글꼴 | `--font-title`, `--font-body`, `--font-logo` | 제목·본문·로고 |
| 크기·간격 | `--header-h`, `--max-width`, `--gutter` | 고정 헤더, 콘텐츠 폭, 좌우 여백 |
| 모양·속도 | `--radius`, `--speed` | 카드 모서리와 전환 애니메이션 |

같은 의미의 값이 여러 선택자에서 공유되므로 색이나 간격을 바꿀 때 정의 한 곳을 수정하면 화면 전체에 일관되게 반영됩니다. 테마도 변수 값을 바꾸어 구성 요소마다 별도 색상을 다시 지정하지 않습니다.

레이아웃은 배치 방향에 따라 고릅니다. **Flexbox**는 한 축에서 정렬·간격·줄바꿈을 조절하기 좋아 메뉴 버튼과 폼 필드처럼 한 줄 또는 한 열로 놓이는 요소에 씁니다. **Grid**는 행과 열을 함께 정할 수 있어 카드 목록이나 소개 영역처럼 2차원 배치가 필요한 곳에 씁니다. 예를 들어 `.contact-form`은 세로 Flexbox이고 `.about-layout`과 프로젝트 카드 영역은 Grid입니다. [소개 Grid](css/style.css#L330) · [문의 폼 Flexbox](css/style.css#L469)

<img src="images/screenshots/mobile.png" alt="모바일 너비로 작업 중 확인한 메인 화면" width="300">

*반응형 작업 중 확인한 390px 모바일 시안.*

### 4. JavaScript로 화면에 동작 더하기

사용자의 행동을 **이벤트 → 상태 → 화면 변화**로 나누어 구현했습니다.

| 기능 | 이벤트 → 상태 → 화면 변화 |
| --- | --- |
| 모바일 메뉴 | 메뉴 버튼 클릭 → `is-open` 클래스 토글 → 메뉴 표시와 버튼 이름·`aria-expanded` 갱신. 내부 링크를 누르면 메뉴를 닫고 이동합니다. |
| 스크롤 | `scroll` 이벤트 → 현재 위치 확인 → 60px 초과 때 헤더 `is-scrolled`, 300px 초과 때 맨 위로 버튼 `is-visible` 적용. |
| 연결 지도 | `IntersectionObserver`가 지도의 20% 노출을 감지 → `is-visible` 적용 → 관찰 종료. |
| 타이핑 | 페이지 표시 → 제목 글자 수 갱신 → 문장 출력. 움직임 줄이기 설정이면 전체 문장을 바로 표시합니다. |
| 테마 | 버튼 클릭 → `STATE.theme` 전환·저장 → `data-theme`과 `.theme-dark` 동기화 → CSS 변수 교체와 버튼 안내 갱신. |
| 프로젝트 자세히 보기 | `<details>`의 열림 상태 변경 → 브라우저가 `<summary>` 아래 내용을 펼치거나 접습니다. |

크롬의 390px 모바일 화면에서 메뉴와 테마 전환을 확인했고, 다크·라이트 모드 각각 새로고침 뒤에도 마지막 선택이 유지되는 것을 확인했습니다. 연결 지도와 타이핑은 `prefers-reduced-motion` 설정을 반영합니다.

메뉴, 테마 버튼, 폼 필드, 프로젝트 필터는 `addEventListener`로 동작을 등록합니다. HTML에 `onclick`을 직접 쓰면 구조와 동작이 한 줄에 섞이고, 같은 이벤트 속성에 새 함수를 지정하면 이전 함수가 덮입니다. `addEventListener`는 마크업과 동작을 분리하고 한 요소에 여러 처리기를 등록할 수 있으며, `passive`, `once` 같은 옵션도 지정할 수 있습니다. 이 프로젝트는 스크롤 처리에 `{ passive: true }`를 사용합니다. [이벤트 등록 코드](js/main.js#L12) · [스크롤 옵션](js/main.js#L139)

### 동작 원리와 코드 근거

| 평가 주제 | 이벤트와 상태 변화 | 화면 반영 및 코드 위치 |
| --- | --- | --- |
| 모바일 메뉴 | 클릭 이벤트에서 `is-open` 클래스를 토글해 열림 상태를 바꿉니다. | CSS가 메뉴를 표시하고, 버튼 글자·`aria-expanded`·`aria-label`도 상태에 맞춰 갱신합니다. [메뉴 코드](js/main.js#L12) |
| 스크롤 UI | 스크롤 위치를 읽고 임계값을 넘었는지 확인합니다. | 60px 초과 시 헤더에 `is-scrolled`, 300px 초과 시 맨 위로 버튼에 `is-visible`을 적용합니다. [스크롤 코드](js/main.js#L130) |
| 테마 토글 | 클릭 시 `STATE.theme`을 반대로 바꾸고 `localStorage`에 저장합니다. | `applyTheme()`이 `data-theme`과 `.theme-dark` 클래스를 같은 값으로 설정하고 버튼 안내를 갱신합니다. CSS는 `.theme-dark`를 선택해 다크 변수를 적용합니다. [초기 적용](js/theme.js#L1) · [토글 이벤트](js/main.js#L302) · [테마 CSS](css/style.css#L41) |
| 폼 입력 검사 | blur에서 검사하고, 한 번 검사된 필드는 이후 input에서도 다시 검사합니다. 제출 때는 모든 필드를 재검사합니다. | 오류 문구와 유효 상태를 입력 요소에 표시하고, 첫 오류 필드에 포커스를 둡니다. [검증 함수](js/main.js#L59) · [필드 이벤트](js/main.js#L78) |
| 폼 비동기 전송 | 검증을 통과하면 `fetch`를 `await`하고 전송 중 버튼을 잠급니다. | `response.ok` 성공, 서버 응답 실패, `catch` 네트워크 오류를 나눠 안내하고 `finally`에서 버튼을 복구합니다. [전송 코드](js/main.js#L88) |
| GitHub API | `async/await`로 페이지별 API 응답을 읽고 과제 저장소를 찾습니다. | `map`으로 카드 요소를 만들고 `filter`로 언어를 거릅니다. 빈 결과와 API 오류에는 별도 상태 문구 및 재시도 버튼을 표시합니다. [카드·필터](js/main.js#L358) · [API 처리](js/main.js#L390) |

#### 상태 객체를 두고 관리하는 이유

`STATE`는 화면 동작에 쓰이는 값을 한곳에 모읍니다. 테마와 사용자 직접 선택 여부, API 저장소 목록과 선택 언어를 객체 속성으로 관리합니다. 각 값을 아무 함수에서나 따로 선언하는 것보다 상태의 위치를 찾기 쉽고, 이벤트 처리기와 렌더 함수가 같은 기준값을 읽고 갱신해 서로 다른 값이 따로 남는 일을 줄입니다. 바닐라 JavaScript에서는 객체 변경만으로 화면이 자동 렌더링되지는 않으므로, 상태를 바꾼 뒤 `applyTheme()` 또는 `renderRepositories()`를 명시적으로 호출합니다.

| 상태 | 갱신 이벤트 | 화면 반영 함수 |
| --- | --- | --- |
| `STATE.theme` | 테마 버튼 클릭 또는 저장된 선택이 없는 상태의 시스템 테마 변경 | `applyTheme()` → `data-theme`, `.theme-dark`, 버튼 이름 |
| `STATE.repositories` | GitHub API 응답 성공 | `renderFilters()`와 `renderRepositories()` |
| `STATE.selectedLanguage` | 언어 필터 버튼 클릭 | `renderRepositories()` → 카드 목록과 활성 필터 |

정리하면 **이벤트가 `STATE`를 바꾸고, 렌더 함수가 그 상태를 DOM에 반영**합니다. [상태 선언·테마 처리](js/main.js#L275) · [카드·필터 상태](js/main.js#L355)

#### 직접 재현하는 순서

1. 390px 너비로 열고 메뉴 버튼을 눌러 메뉴 표시와 버튼의 `aria-expanded`를 확인합니다. 한 메뉴 항목을 누르면 메뉴가 닫힙니다.
2. 테마 버튼을 눌러 라이트/다크 전환과 `.theme-dark` 클래스를 확인한 뒤 새로고침합니다. 직접 고른 테마가 유지됩니다.
3. 스크롤을 내려 헤더 상태와 맨 위로 버튼이 나타나는지 확인하고, 버튼을 눌러 첫 화면으로 돌아옵니다.
4. Contact에서 이메일에 `wrong-email`을 입력하고 필드에서 벗어나면 형식 오류 안내가 나타납니다. 이 검사는 폼 전송 없이 재현할 수 있습니다.
5. Projects에서 API 카드와 전체/Python 필터를 확인합니다. 로딩·빈 목록·API 오류는 각각 `loadRepositories()`의 안내와 재시도 분기로 처리됩니다.

### 5. 문의 폼과 실제 수신 확인

방문자가 이름·이메일·메시지를 입력하면 항목을 검사하고 `fetch`와 `async/await`로 Formspree에 전송하도록 만들었습니다. 빈 항목이나 잘못된 이메일은 오류로 표시하며, 전송 중에는 버튼을 비활성화하고 성공·서버 오류·네트워크 오류에 따라 다른 안내를 보여 줍니다. 입력란을 한 번 벗어난 후에는 수정할 때도 검사합니다.

테스트 과정에서 성공 안내가 표시된 문의가 Formspree의 **Spam**에 분류된 것을 발견했습니다. 정상 테스트 문의를 **Not Spam**으로 옮기고 다시 전송해 일반 접수함과 Gmail 수신을 확인했습니다. Formshield는 켜 둔 상태이며, 처음 판정된 구체적인 이유는 확인되지 않았습니다. 이후 **GitHub Pages 공개 사이트에서도** 문의를 보내 전송 성공, Formspree 일반 접수 및 Gmail 도착을 확인했습니다. 문의가 도착하지 않으면 Formspree의 스팸함도 확인합니다.

## 보너스 과제 작업 현황

과제에서 선택 항목으로 제시한 네 가지를 현재 코드와 대조했습니다. 실제로 구현한 기능과 아직 구현하지 않은 기능을 나누어 기록합니다.

| 보너스 항목             | 현황  | 작업 내용                                                   |
| ------------------ | --- | ------------------------------------------------------- |
| Hero 타이핑 효과        | 완료  | 첫 화면 제목을 한 글자씩 표시하고, 움직임 줄이기 설정을 따릅니다.                  |
| 문의 폼 실제 전송         | 완료  | Formspree로 전송하고 공개 사이트에서 Gmail 수신을 확인했습니다.              |
| GitHub 프로젝트 언어별 필터 | 완료  | 전체, HTML, Python 버튼으로 코디세이 과제 카드를 거릅니다.                 |
| 시스템 다크 모드 감지       | 완료  | 저장된 선택이 없을 때 `prefers-color-scheme`을 따르고, 수동 선택을 우선합니다. |

### Hero 타이핑 효과

`index.html`의 첫 화면 제목을 `js/main.js`에서 읽어 두 줄의 글자로 나누고, 페이지를 열면 일정 간격으로 한 글자씩 표시합니다. 줄바꿈과 강조 색상을 유지하고, 제목 전체를 접근성 이름으로 제공합니다. `prefers-reduced-motion`이 활성화되어 있거나 타이핑 중 켜지면 문장을 즉시 표시합니다.


### 문의 폼 실제 전송

이름·이메일·메시지를 검사한 뒤 `fetch`와 `async/await`로 Formspree에 JSON을 전송합니다. 전송 중에는 버튼을 비활성화하고 성공·오류 상태를 화면에 알립니다. 공개 사이트에서 보낸 테스트 메시지가 Formspree 일반 접수함과 연결된 Gmail 받은편지함에 도착한 것을 확인했습니다. 이전 테스트의 스팸 분류 및 `Not Spam` 처리 과정은 위 문의 폼 항목에 기록했습니다.

### JavaScript 학습 항목

`main.js`와 `lab.js`는 `defer`로 연결해 HTML을 읽은 뒤 순서대로 실행합니다. `theme.js`는 초기 테마를 화면을 그리기 전에 적용합니다. 별자리 포인터 좌표와 GitHub 저장소 정보는 객체 구조분해 할당으로 꺼냅니다. `map`은 저장소 데이터를 카드 요소 배열로 바꾸고 `filter`는 선택한 언어에 맞는 저장소를 거릅니다.

### 코디세이 과제 GitHub API 연동

Projects에서 GitHub REST API의 `/users/modoofighting/repos`를 호출하고 코디세이 과제 세 개만 순서대로 표시합니다. 과제 요약은 각 저장소의 README를 바탕으로 작성했습니다. GitHub 주요 언어는 API가 반환한 값이며, 카드의 실습 기술은 과제에서 사용한 도구를 설명합니다.

| 과제 | 작업 내용 |
| --- | --- |
| [E1-1](https://github.com/modoofighting/E1-1#readme) | WSL2 Ubuntu·Docker·Git으로 개발 환경을 구성하고 컨테이너와 데이터 저장을 실습했습니다. |
| [E1-2](https://github.com/modoofighting/E1-2#readme) | Python으로 터미널 퀴즈를 구현하고 JSON에 문제와 최고 점수를 저장했습니다. |
| [E1-3](https://github.com/modoofighting/E1-3#readme) | Python으로 MAC 연산을 구현해 +와 X 패턴을 판별하고 입력 크기별 연산 시간을 비교했습니다. |


![Live Server에서 표시한 코디세이 과제 세 카드와 언어 필터](images/screenshots/lapis-codyssey-projects.jpg)

### 시스템 다크 모드 감지

`prefers-color-scheme`으로 시스템의 라이트·다크 설정을 감지합니다. 저장된 선택이 없다면 처음 화면과 이후 시스템 설정 변경에 반영하고, 사용자가 버튼을 눌러 직접 선택하면 그 설정을 `localStorage`에 저장해 시스템 설정보다 우선합니다. 새로고침 후에도 직접 선택한 모드를 유지합니다.

**확인 결과:** 자동 검사에서 시스템의 초기 다크·라이트 값, 시스템 설정 변경, 수동 선택 우선 및 저장된 선택을 확인했습니다.
## 사용 기술과 파일 구성

| 구분 | 사용한 것 |
| --- | --- |
| 화면 | HTML5, CSS3, JavaScript ES6+ |
| 외부 서비스 | Formspree 문의 폼, GitHub REST API, GitHub Pages |
| 글꼴 | Google Fonts: Noto Serif KR, Noto Sans KR, Cormorant Garamond |
| 도구 | VS Code, Live Server, Git, GitHub |

```text
├── index.html          페이지 구조와 콘텐츠
├── css/style.css       화면 디자인과 반응형 스타일
├── css/lab.css         실습·체험 요소 스타일
├── js/main.js          메뉴, 스크롤, 애니메이션, 테마와 문의 폼
├── js/theme.js         저장된 테마의 초기 적용
├── js/lab.js           실습 요소 동작
├── images/             프로필 이미지와 작업 화면
├── videos/             LAPIS 브랜드 광고 영상
└── docs/               단계별 실습·콘텐츠·화면 설계 문서
```

위 이름이 저장소의 실제 파일명입니다. 평가 문항의 `styles.css`는 `css/style.css`에, `app.js`의 주요 동작은 `js/main.js`에 해당합니다. 실습 스타일과 동작은 각각 `css/lab.css`, `js/lab.js`로 나눴고 `js/theme.js`는 페이지 표시 전 테마 적용을 맡습니다. `index.html`에서 다섯 파일을 연결합니다.

## 콘텐츠와 이미지

- GitHub: [modoofighting](https://github.com/modoofighting) · [art-ruby](https://github.com/art-ruby)
- YouTube: [Giants Gaze](https://www.youtube.com/@GiantsGaze) · [The Forbidden K](https://www.youtube.com/@The_Forbidden_K) · [Wendy Reality](https://www.youtube.com/@WendyReality)
- Blog: [거인의 시선](https://blog.naver.com/word01) · [창원 라이프 매거진](https://blog.naver.com/artisticjourney)

© 2026 Lapis
