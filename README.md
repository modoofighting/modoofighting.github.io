# LAPIS Lab

> **생각을 연결하고, 가능성을 구현하다.**
> 지식과 기술, 인간에 대한 탐구를 연결해 새로운 아이디어를 발견하고 콘텐츠와 서비스로 만들어 갑니다.
>
> Explore · Connect · Create

<p align="center">
  <img src="images/Lapis.png" alt="남색 옷을 입고 턱을 괸 Lapis. 청금석빛 밤하늘과 금색 별자리가 뒤에 펼쳐져 있다." width="240">
</p>

지적 탐구자(Intellectual Explorer) Lapis의 포트폴리오 웹사이트입니다.
웹 기초와 프론트엔드 과제로 제작 중인 반응형 사이트입니다. 현재 HTML과 CSS로 페이지를 구성했고, JavaScript 인터랙션은 다음 단계에서 구현합니다.

---

## 링크와 스크린샷

- [GitHub Pages](https://modoofighting.github.io/)
- [GitHub 저장소](https://github.com/modoofighting/modoofighting.github.io)

현재 HTML과 CSS 화면입니다. 다크 모드는 촬영할 때 CSS 테마를 적용한 미리 보기입니다.

| 데스크톱 · 1280px | 모바일 · 390px | 다크 모드 · 1280px |
|---|---|---|
| ![데스크톱에서 본 LAPIS Lab](images/screenshots/desktop.png) | ![모바일에서 본 LAPIS Lab](images/screenshots/mobile.png) | ![다크 CSS 테마를 적용한 LAPIS Lab](images/screenshots/dark.png) |

---

## 사용 기술

| 구분 | 내용 |
|---|---|
| 언어 | HTML5, CSS3, JavaScript (ES6+) |
| 연동 예정 | GitHub REST API · Formspree |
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
| 라이트 모드 (현재 기본) | 정돈된 지식 연구 노트 | 종이 아이보리 `#FAF7F0` · 잉크 `#1A1D24` · 딥 골드 `#9A7B3A` |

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

## 구현 예정 기능

| 기능 | 동작 | 기준값 |
|---|---|---|
| 햄버거 메뉴 | 모바일에서 버튼을 누르면 메뉴가 열리고 닫힘 (`classList.toggle('is-open')`) | 1024px 미만 |
| 부드러운 스크롤 | 메뉴를 누르면 해당 섹션으로 부드럽게 이동 | |
| 네비게이션 배경 변경 | 스크롤하면 Header 배경이 바뀜 | **60px** |
| 맨 위로 버튼 | 스크롤하면 나타나고, 누르면 맨 위로 이동 | **300px** |
| 스크롤 애니메이션 | WHO I AM의 연결 지도가 화면에 들어오면 선이 그려지듯 나타남 (Intersection Observer) | **threshold 0.2** |
| 다크 모드 | 버튼으로 테마 전환, 로컬스토리지에 저장해 새로고침 후에도 유지 | |
| GitHub API | 저장소 목록을 불러와 카드로 표시 | 로딩 · 성공 · 에러 · 빈 상태 |
| 폼 유효성 검사 | 필수값, 이메일 형식 검사, 입력칸 아래 에러 메시지, 성공 메시지 | |
| 폼 실제 전송 (보너스) | Formspree로 메시지를 이메일로 전송 | |
| 타이핑 효과 (보너스) | WHO I AM의 탐구 질문이 한 글자씩 바뀜 | |
| 언어 필터 (보너스) | 저장소를 언어별로 보기 (`array.filter()`) | |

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
│   └── main.js
├── images/
│   ├── Lapis.png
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
| JavaScript | 메뉴, 테마 전환, 폼 검사, GitHub API | 구현 예정 |

**2단계 확인 화면:** Live Server(`127.0.0.1:5500`)에서 "안녕하세요!"가 보이는 것을 확인했어요.

<img src="images/%EC%8A%A4%ED%81%AC%EB%A6%B0%EC%83%B7%202026-12-17%20203235.png" alt="브라우저 주소창에 127.0.0.1:5500이 보이고, 화면에 '안녕하세요!'가 표시된 Live Server 확인 화면" width="600">

---

## 이미지 출처

| 이미지 | 출처 |
|---|---|
| 프로필 사진 (`images/Lapis.png`) | Lapis 본인 |
| LAPIS 브랜드 광고 영상 (`videos/lapis-brand-ad.mp4`) | Lapis 제작 (생성형 AI 활용) |

---

## 링크

- GitHub: [modoofighting](https://github.com/modoofighting) · [art-ruby](https://github.com/art-ruby)
- YouTube: [Giants Gaze](https://www.youtube.com/@GiantsGaze) · [The Forbidden K](https://www.youtube.com/@The_Forbidden_K) · [Wendy Reality](https://www.youtube.com/@WendyReality)
- Blog: [거인의 시선](https://blog.naver.com/word01) · [창원 라이프 매거진](https://blog.naver.com/artisticjourney)

© 2026 Lapis
