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

VS Code에서 프로젝트 폴더를 열고 `index.html`에 **Open with Live Server**를 실행했습니다. 현재 LAPIS Lab 첫 화면이 아래 로컬 주소에서 정상적으로 열리는 것을 확인했습니다.

- [Live Server에서 LAPIS Lab 열기](http://127.0.0.1:5500/index.html) · 이 PC에서 Live Server 실행 중 접속할 수 있습니다.
- 첫 화면, CSS 적용, JavaScript 실행, About의 프로필 이미지 표시를 확인했습니다.
- 로컬 주소의 HTML이 정상 응답(HTTP 200)했습니다. Live Server가 자동 새로고침용으로 덧붙인 스크립트와 그 주변 공백을 제외하면 작업 폴더의 `index.html`과 같습니다.
- CSS 2개, JavaScript 3개, 프로필 이미지 1개, 영상 1개도 HTTP 200으로 응답했고 파일 내용이 작업 폴더의 원본과 일치했습니다. 영상은 파일 응답까지 확인했습니다.
- 실행 순서와 확인한 파일 목록은 [개발환경 작업 문서](docs/02-개발환경-설정과-첫-push.md#완성본을-live-server에서-확인한-기록)에 정리했습니다.

![Live Server에서 확인한 현재 LAPIS Lab 첫 화면](images/screenshots/lapis-live-server-current.jpg)

*현재 LAPIS Lab 첫 화면을 Live Server의 5500 포트에서 캡처했습니다.*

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

`header`, `main`, `footer` 같은 시맨틱 태그로 페이지 영역을 나누고, 섹션별 제목·링크·이미지·폼을 작성했습니다. 이후 `css/style.css`에 색상과 글꼴, 카드와 간격, 작은 화면용 스타일을 적용했습니다. 아래 모바일 시안처럼 좁은 화면에서는 메뉴를 접고 내용을 한 열로 배치해 읽을 수 있게 했습니다.

<img src="images/screenshots/mobile.png" alt="모바일 너비로 작업 중 확인한 메인 화면" width="300">

*반응형 작업 중 확인한 390px 모바일 시안.*

### 4. JavaScript로 화면에 동작 더하기

사용자의 행동을 **이벤트 → 상태 → 화면 변화**로 나누어 구현했습니다.

| 기능 | 구현 과정과 결과 |
| --- | --- |
| 모바일 메뉴 | 메뉴 버튼 클릭 → `is-open` 상태 전환 → 메뉴와 버튼 이름, `aria-expanded` 갱신. 내부 링크를 누르면 메뉴를 닫고 해당 위치로 이동합니다. |
| 스크롤 | 하나의 `scroll` 이벤트에서 위치를 확인해 60px 초과 시 헤더에 `is-scrolled`, 300px 초과 시 맨 위로 버튼에 `is-visible`을 적용합니다. |
| 연결 지도 | `IntersectionObserver`로 지도가 20% 보이는 순간 `is-visible`을 붙이고 관찰을 종료합니다. |
| 타이핑 | 첫 화면 제목과 WHO I AM의 질문을 차례로 표시합니다. 움직임 줄이기가 설정된 경우에는 내용을 바로 보여 줍니다. |
| 테마 | 저장된 선택이 없으면 시스템 테마를 따르고, 버튼으로 직접 선택하면 `localStorage`에 저장해 우선 적용합니다. |
| 프로젝트 자세히 보기 | Mini NPU Simulator와 Python Quiz Program의 목적·구현 내용·기술을 `<details>`와 `<summary>`로 펼치고 접습니다. |

크롬의 390px 모바일 화면에서 메뉴와 테마 전환을 확인했고, 다크·라이트 모드 각각 새로고침 뒤에도 마지막 선택이 유지되는지 살펴봤습니다. 연결 지도와 타이핑에는 `prefers-reduced-motion`을 반영했습니다.

두 학습 프로젝트의 자세히 보기는 별도 JavaScript 없이 열고 닫힙니다. 로컬 크롬에서 클릭과 Enter·Space 키 동작을 확인했고, 모바일 크기에서 펼친 카드의 가로 넘침이 없는지도 확인했습니다.

### 5. 문의 폼과 실제 수신 확인

방문자가 이름·이메일·메시지를 입력하면 항목을 검사하고 `fetch`와 `async/await`로 Formspree에 전송하도록 만들었습니다. 빈 항목이나 잘못된 이메일은 오류로 표시하며, 전송 중에는 버튼을 비활성화하고 성공·서버 오류·네트워크 오류에 따라 다른 안내를 보여 줍니다. 입력란을 한 번 벗어난 후에는 수정할 때도 검사합니다.

테스트 과정에서 성공 안내가 표시된 문의가 Formspree의 **Spam**에 분류된 것을 발견했습니다. 정상 테스트 문의를 **Not Spam**으로 옮기고 다시 전송해 일반 접수함과 Gmail 수신을 확인했습니다. Formshield는 켜 둔 상태이며, 처음 판정된 구체적인 이유는 확인되지 않았습니다. 이후 **GitHub Pages 공개 사이트에서도** 문의를 보내 전송 성공, Formspree 일반 접수 및 Gmail 도착을 확인했습니다. 문의가 도착하지 않으면 Formspree의 스팸함도 확인합니다.

## 보너스 과제 작업 현황

과제에서 선택 항목으로 제시한 네 가지를 현재 코드와 대조했습니다. 실제로 구현한 기능과 아직 구현하지 않은 기능을 나누어 기록합니다.

| 보너스 항목 | 현황 | 작업 내용 |
| --- | --- | --- |
| Hero 타이핑 효과 | 완료 | 첫 화면 제목을 한 글자씩 표시하고, 움직임 줄이기 설정을 따릅니다. |
| 문의 폼 실제 전송 | 완료 | Formspree로 전송하고 공개 사이트에서 Gmail 수신을 확인했습니다. |
| GitHub 프로젝트 언어별 필터 | 완료 | 전체, HTML, Python 버튼으로 코디세이 과제 카드를 거릅니다. |
| 시스템 다크 모드 감지 | 완료 | 저장된 선택이 없을 때 `prefers-color-scheme`을 따르고, 수동 선택을 우선합니다. |

### Hero 타이핑 효과

`index.html`의 첫 화면 제목을 `js/main.js`에서 읽어 두 줄의 글자로 나누고, 페이지를 열면 일정 간격으로 한 글자씩 표시합니다. 줄바꿈과 강조 색상을 유지하고, 제목 전체를 접근성 이름으로 제공합니다. `prefers-reduced-motion`이 활성화되어 있거나 타이핑 중 켜지면 문장을 즉시 표시합니다.

**확인:** 첫 화면을 새로고침해 “생각을 연결하고, 가능성을 구현하다.”가 차례로 나타나는지 확인합니다. 움직임 줄이기 설정에서는 문장이 바로 표시됩니다.

### 문의 폼 실제 전송

이름·이메일·메시지를 검사한 뒤 `fetch`와 `async/await`로 Formspree에 JSON을 전송합니다. 전송 중에는 버튼을 비활성화하고 성공·오류 상태를 화면에 알립니다. 공개 사이트에서 보낸 테스트 메시지가 Formspree 일반 접수함과 연결된 Gmail 받은편지함에 도착한 것을 확인했습니다. 이전 테스트의 스팸 분류 및 `Not Spam` 처리 과정은 위 문의 폼 항목에 기록했습니다.

**확인:** Contact에서 입력 오류를 확인한 뒤 테스트 메시지를 보내고 Formspree 접수함과 메일함을 함께 확인합니다. 화면의 성공 안내만으로 메일 도착까지 보장되지는 않습니다.

### JavaScript 학습 항목

`main.js`와 `lab.js`는 `defer`로 연결해 HTML을 읽은 뒤 순서대로 실행합니다. `theme.js`는 초기 테마를 화면을 그리기 전에 적용합니다. 별자리 포인터 좌표와 GitHub 저장소 정보는 객체 구조분해 할당으로 꺼냅니다. `map`은 저장소 데이터를 카드 요소 배열로 바꾸고 `filter`는 선택한 언어에 맞는 저장소를 거릅니다.

### 코디세이 과제 GitHub API 연동

Projects에서 GitHub REST API의 `/users/modoofighting/repos`를 호출하고 코디세이 과제 세 개만 순서대로 표시합니다. 과제 요약은 각 저장소의 README를 바탕으로 작성했습니다. GitHub 주요 언어는 API가 반환한 값이며, 카드의 실습 기술은 과제에서 사용한 도구를 설명합니다.

| 과제 | 작업 내용 |
| --- | --- |
| [E1-1](https://github.com/modoofighting/E1-1#readme) | WSL2 Ubuntu·Docker·Git으로 개발 환경을 구성하고 컨테이너와 데이터 저장을 실습했습니다. |
| [E1-2](https://github.com/modoofighting/E1-2#readme) | Python으로 터미널 퀴즈를 구현하고 JSON에 문제와 최고 점수를 저장했습니다. |
| [E1-3](https://github.com/modoofighting/E1-3#readme) | Python으로 MAC 연산을 구현해 +와 X 패턴을 판별하고 입력 크기별 연산 시간을 비교했습니다. |

로딩 중에는 안내 문구를 표시합니다. 응답에 대상 과제가 없으면 빈 목록을 안내하고, 403·429 응답이나 네트워크 오류가 발생하면 이유와 다시 시도 버튼을 표시합니다. 공개 저장소 목록 전체를 표시하던 영역은 이전에 제거했고, 현재는 평가 요구에 맞춰 세 과제만 표시합니다.

**확인 결과** Live Server에서 실제 API 응답으로 세 카드를 표시했고, Python 필터를 선택했을 때 E1-2만 남는 것을 확인했습니다. 로딩, 빈 목록, 403, 네트워크 오류, 다시 시도 후 성공은 모의 응답으로 검사했습니다.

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
├── js/main.js          메뉴, 스크롤, 애니메이션, 테마와 문의 폼
├── js/theme.js         저장된 테마의 초기 적용
├── images/             프로필 이미지와 작업 화면
├── videos/             LAPIS 브랜드 광고 영상
└── docs/               단계별 실습·콘텐츠·화면 설계 문서
```

## 콘텐츠와 이미지

- GitHub: [modoofighting](https://github.com/modoofighting) · [art-ruby](https://github.com/art-ruby)
- YouTube: [Giants Gaze](https://www.youtube.com/@GiantsGaze) · [The Forbidden K](https://www.youtube.com/@The_Forbidden_K) · [Wendy Reality](https://www.youtube.com/@WendyReality)
- Blog: [거인의 시선](https://blog.naver.com/word01) · [창원 라이프 매거진](https://blog.naver.com/artisticjourney)

© 2026 Lapis
