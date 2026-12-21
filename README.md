## 링크와 스크린샷

- [GitHub Pages](https://modoofighting.github.io/)
- [GitHub 저장소](https://github.com/modoofighting/modoofighting.github.io)

아래 이미지는 작업 중 촬영한 미리 보기입니다. 다크 모드는 촬영할 때 CSS 테마를 적용한 화면이며, 현재 기능과 사진은 이미지와 다를 수 있습니다.

| 데스크톱 · 1280px | 모바일 · 390px | 다크 모드 · 1280px |
|---|---|---|
| ![데스크톱에서 본 LAPIS Lab](images/screenshots/desktop.png) | ![모바일에서 본 LAPIS Lab](images/screenshots/mobile.png) | ![다크 CSS 테마를 적용한 LAPIS Lab](images/screenshots/dark.png) |

---

## 사용 기술

| 구분 | 내용 |
|---|---|
| 언어 | HTML5, CSS3, JavaScript (ES6+) |
| 외부 서비스 | Formspree 문의 폼 · GitHub REST API 연동 예정 |
| 글꼴 | Google Fonts: Noto Serif KR (제목), Noto Sans KR (본문), Cormorant Garamond (로고) |
| 개발 도구 | VS Code, Live Server, Git, GitHub |
| 배포 | GitHub Pages |
| 사용하지 않은 것 | React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리 |

---

## 디자인 콘셉트

**Quiet Luxury × Intellectual Research Journal**

| 모드 | 분위기 | 주요 색 |
|---|---|---|
| 다크 모드 | 깊이 있는 탐구, 고급스러운 밤 | Midnight Navy `#13151D` · Lapis Blue `#2B3E9E` · Champagne Gold `#D4B26A` |
| 라이트 모드 | 정돈된 지식 연구 노트 | 종이 아이보리 `#FAF7F0` · 잉크 `#1A1D24` · 딥 골드 `#9A7B3A` |

---

## 페이지 구성

| 섹션 | 전달하는 메시지 | 주요 내용 |
|---|---|---|
| Home | 나는 어떤 사람인가 | Hero 문장, 프로젝트 보기 / 콘텐츠 보기 버튼, WHO I AM |
| About | 무엇을 탐구하는가 | 자기소개, 프로필 이미지, 관심 분야 4개 |
| Skills | 무엇을 활용하는가 | 배우는 중 / 써 본 것 / 배울 예정 |
| Projects | 무엇을 만들었는가 | 학습 프로젝트, LAPIS 브랜드 프로젝트, GitHub 저장소 목록 자리 |
| 라피스의 탐구 노트 (메뉴: Journal) | 어떻게 생각하는가 | 작업 방식 순환, 탐구 질문 4개 |
| Contents | 생각을 어떻게 나누는가 | 유튜브 채널 3개, 블로그 2개 |
| Contact | 무엇을 함께할 수 있는가 | 문의 폼 |
| Footer | | 저작권, 소셜 링크 |

---

## 구현한 기능

| 기능 | 동작 |
|---|---|
| 다크·라이트 모드 | 처음 방문하면 다크로 표시하고, 버튼으로 바꾼 선택을 브라우저에 저장합니다. |
| 모바일 메뉴 | 메뉴 버튼으로 열고 닫으며, 페이지 내부 링크를 누르면 메뉴가 닫힙니다. |
| 부드러운 스크롤 | 페이지 내부 링크와 맨 위로 버튼으로 이동합니다. |
| 헤더와 맨 위로 버튼 | 스크롤이 60px을 넘으면 헤더가 바뀌고, 300px을 넘으면 맨 위로 버튼이 나타납니다. |
| 연결 지도 | WHO I AM의 지도가 20% 보이면 한 번 부드럽게 나타납니다. |
| 타이핑 효과 | 첫 화면 제목은 페이지를 열 때, WHO I AM의 질문은 질문 상자가 화면에 들어올 때 한 글자씩 나타납니다. |
| 문의 폼 | 이름·이메일·메시지를 검사하고 Formspree로 전송하며 처리 상태를 표시합니다. 실제 테스트 문의의 메일 수신을 확인했습니다. |

움직임 줄이기 설정이 켜져 있으면 타이핑과 등장 애니메이션을 생략하고 내용을 바로 표시합니다.

### 직접 확인하기

1. `index.html`을 Live Server로 열고 페이지를 새로고침합니다. 첫 화면 제목이 한 글자씩 표시되는지 봅니다.
2. WHO I AM까지 천천히 내려 연결 지도가 나타나고 질문이 타이핑되는지 확인합니다.
3. 화면을 다시 위아래로 움직여 지도와 질문이 그대로 남는지 확인합니다. 새로고침하면 효과가 다시 시작됩니다.
4. 움직임 줄이기가 활성화된 환경에서는 애니메이션 없이 내용이 바로 보이는지 확인합니다. 크롬 개발자 도구의 Rendering 패널에서 `prefers-reduced-motion`을 에뮬레이션해 두 경우를 시험할 수 있습니다.
5. 테마 버튼으로 다크와 라이트를 바꾸고 새로고침해 마지막 선택이 유지되는지 확인합니다.
6. 문의 폼에서 빈 항목과 잘못된 이메일의 오류 안내를 확인하고, 실제 전송 후 Formspree 접수 내역과 메일 수신 여부를 확인합니다.

### 다크·라이트 모드 작업 및 확인 결과

- `js/theme.js`에서 저장된 테마를 화면을 그리기 전에 적용합니다. 저장된 선택이 없으면 다크 모드로 시작합니다.
- `js/main.js`의 테마 버튼은 현재 모드를 표시하고, 클릭하면 반대 모드로 전환하여 `localStorage`에 저장합니다. 버튼의 접근성 이름은 클릭 후 바뀔 모드를 안내합니다.
- 크롬의 모바일 화면 크기 **390px**에서 다크 → 라이트와 라이트 → 다크 전환을 확인했습니다. 각 모드에서 새로고침한 뒤에도 마지막 선택이 유지됐습니다.
- 확인한 범위에서 브라우저 콘솔 오류는 없었습니다. 이 검증은 크롬의 모바일 화면 크기로 진행했습니다.

### 문의 폼 작업 및 확인 결과

- 이름, 이메일, 메시지의 필수 입력과 이메일 형식을 검사합니다. 입력란을 벗어난 뒤에는 수정할 때마다 오류 안내를 갱신합니다.
- `fetch`로 Formspree에 전송하며 전송 중 버튼을 비활성화하고, 성공·서버 오류·네트워크 오류에 따라 안내합니다.
- 최초 테스트 문의는 Formspree의 Formshield 자동 필터에 의해 스팸으로 분류됐습니다. 해당 문의를 **Submissions → Spam → Not Spam**으로 처리해 일반 접수함으로 옮겼습니다. 구체적인 판정 사유는 확인되지 않았습니다.
- 이후 새 테스트 문의를 전송해 Formspree 일반 접수함과 연결된 Gmail 받은편지함에서 같은 메시지의 도착을 확인했습니다. Formshield는 계속 켜져 있습니다.
- 이번 테스트의 성공이 모든 문의의 정상 분류를 보장하지는 않습니다. 문의 메일이 오지 않으면 Formspree의 스팸함도 확인하고, 정상 문의는 `Not Spam`으로 처리합니다.

## 구현 예정 기능

- GitHub 저장소 목록 불러오기 및 언어 필터

### 이벤트 → 상태 → 화면 흐름
1. **다크 모드:** 토글 버튼 클릭 → 테마 상태 변경 → `data-theme`이 바뀌어 전체 색상 변경
2. **GitHub API:** 페이지 로드 / 다시 시도 클릭 → 로딩 · 성공 · 에러 · 빈 상태 변경 → Projects 영역 다시 그리기
3. **문의 폼:** 입력 · 제출 → 유효성 · 전송 상태 변경 → 에러 메시지 표시 / 숨김, 보내는 중 · 성공 · 실패 메시지 표시
4. **언어 필터:** 필터 버튼 클릭 → 선택한 언어 상태 변경 → 저장소 목록 변경

---

## 폴더 구조

```
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── theme.js
├── images/
│   ├── Lapis character.png
│   └── screenshots/
├── videos/
│   └── lapis-brand-ad.mp4
└── docs/               과제 진행 문서
    └── content.md      섹션별 글 초안
```

---

## 진행 기록

| 단계 | 내용 | 결과 |
|---|---|---|
| 1. 준비 | VS Code, Live Server, Git 설치, GitHub 저장소 만들기 | 완료 |
| 2. 첫 화면 확인 | `index.html`을 Live Server로 열어 확인 | 완료 (아래 화면) |
| 3. 콘셉트 | 인터뷰로 정체성과 디자인 방향 확정 | 완료 |
| HTML·CSS | 시맨틱 구조, 섹션별 글, 프로필, 반응형 레이아웃 | 완료 |
| JavaScript | 메뉴, 스크롤, 연결 지도, 타이핑, 다크 모드, 문의 폼 | 구현됨 · 실제 폼 수신 확인 필요 |
| 다음 작업 | GitHub API 및 언어 필터 | 구현 예정 |

**2단계 확인 화면:** Live Server(`127.0.0.1:5500`)에서 "안녕하세요!"가 보이는 것을 확인했어요.

<img src="images/%EC%8A%A4%ED%81%AC%EB%A6%B0%EC%83%B7%202026-12-17%20203235.png" alt="브라우저 주소창에 127.0.0.1:5500이 보이고, 화면에 '안녕하세요!'가 표시된 Live Server 확인 화면" width="600">

---

## 이미지 출처

| 이미지 | 출처 |
|---|---|
| 프로필 이미지 (`images/Lapis character.png`) | Lapis 제공 |
| LAPIS 브랜드 광고 영상 (`videos/lapis-brand-ad.mp4`) | Lapis 제작 (생성형 AI 활용) |

---

## 링크

- GitHub: [modoofighting](https://github.com/modoofighting) · [art-ruby](https://github.com/art-ruby)
- YouTube: [Giants Gaze](https://www.youtube.com/@GiantsGaze) · [The Forbidden K](https://www.youtube.com/@The_Forbidden_K) · [Wendy Reality](https://www.youtube.com/@WendyReality)
- Blog: [거인의 시선](https://blog.naver.com/word01) · [창원 라이프 매거진](https://blog.naver.com/artisticjourney)

© 2026 Lapis
