# 02. 개발 환경 설정과 첫 push 따라 하기

> 대상: 코딩 왕초보 / Windows와 Mac 모두
> GitHub 아이디: `modoofighting`
> 작성일: 2026-12-17

**읽는 법**
- 🪟 = Windows만 해당, 🍎 = Mac만 해당, 표시가 없으면 둘 다 같아요.
- ✅ = 잘 됐는지 확인하는 방법
- 회색 상자 안의 명령어는 **한 상자씩** 복사해서 터미널에 붙여 넣고 `Enter`를 누르세요.

---

## 1단계. VS Code 설치와 Live Server 확장 설치

### 1-1. VS Code 설치
1. 브라우저에서 **https://code.visualstudio.com** 에 접속해요.
2. 화면 가운데 파란 **Download** 버튼을 클릭해요. (내 운영체제에 맞는 파일이 자동으로 골라져요.)
3. 🪟 다운로드된 `VSCodeUserSetup-...exe` 파일을 더블클릭해요.
   - **동의합니다** 선택 → **다음**
   - "추가 작업 선택" 화면에서 **PATH에 추가**가 체크되어 있는지 확인해요. (기본으로 체크되어 있어요.)
   - 원하면 **"Code(으)로 열기" 작업을 ... 추가** 두 개도 체크 → **다음** → **설치** → **마침**
4. 🍎 다운로드된 `.zip` 파일을 더블클릭하면 **Visual Studio Code** 앱이 나와요.
   - 이 앱을 **Finder 왼쪽의 "응용 프로그램"** 폴더로 끌어다 놓아요.
   - 응용 프로그램에서 실행하고, "인터넷에서 다운로드한 앱" 경고가 뜨면 **열기**를 클릭해요.

✅ VS Code가 실행되고 "Welcome(시작)" 화면이 보이면 성공이에요.

> 💡 한국어 메뉴가 필요하면: 오른쪽 아래에 "한국어 언어 팩 설치" 알림이 뜨면 **설치 및 다시 시작**을 클릭하세요.

### 1-2. Live Server 확장 설치
1. VS Code 왼쪽 세로 막대에서 **네모 4개 모양 아이콘(확장, Extensions)** 을 클릭해요.
   - 단축키: 🪟 `Ctrl + Shift + X` / 🍎 `Cmd + Shift + X`
2. 위쪽 검색창에 **Live Server** 를 입력해요.
3. 만든 사람이 **Ritwick Dey** 인 것을 클릭해요. (비슷한 이름이 많으니 꼭 확인!)
4. 파란 **Install(설치)** 버튼을 클릭해요.

✅ VS Code 맨 아래 파란 막대 오른쪽에 **"Go Live"** 글자가 보이면 성공이에요. (폴더를 연 뒤에 보일 수도 있어요.)

---

## 2단계. Git 설치와 처음 설정 (이름, 이메일)

### 2-1. Git 설치

🪟 **Windows**
1. **https://git-scm.com/downloads** 접속 → **Windows** 클릭 → **Click here to download** 클릭
2. 다운로드된 `Git-...exe` 실행 → 설치 화면이 여러 장 나와요. **아래 2곳만 바꾸고 나머지는 전부 Next**를 누르세요.
   - **Choosing the default editor used by Git** 화면 → 목록에서 **Use Visual Studio Code as Git's default editor** 선택
   - **Adjusting the name of the initial branch** 화면 → **Override the default branch name** 선택, 칸에 `main` 이 적혀 있는지 확인
3. 마지막에 **Install** → **Finish**
4. ⚠️ **VS Code가 켜져 있었다면 완전히 껐다가 다시 켜세요.** (그래야 VS Code가 Git을 찾아요.)

🍎 **Mac**
1. **Finder → 응용 프로그램 → 유틸리티 → 터미널**을 실행해요. (또는 `Cmd + Space` → "터미널" 입력)
2. 아래 명령어를 붙여 넣고 `Enter`:

```bash
git --version
```

3. "명령어 라인 개발자 도구를 설치하겠습니까?" 창이 뜨면 **설치** → **동의** 클릭 → 끝날 때까지 기다려요. (몇 분 걸려요.)
   - 창이 안 뜨고 `git version 2.xx` 가 바로 나오면 이미 설치된 거예요.

### 2-2. VS Code 안에서 터미널 열기 (지금부터 계속 쓰는 방법)
1. VS Code 위쪽 메뉴에서 **Terminal(터미널) → New Terminal(새 터미널)** 을 클릭해요.
   - 단축키: `` Ctrl + ` `` (숫자 1 왼쪽 키, Mac도 Ctrl)
2. 화면 아래에 글자를 입력하는 창이 열려요. 여기가 **터미널**이에요.

✅ 터미널에 아래를 입력했을 때 `git version 2.xx.x` 처럼 숫자가 나오면 설치 성공이에요.

```bash
git --version
```

### 2-3. Git에 내 이름과 이메일 알려 주기 (컴퓨터당 딱 한 번)

> 💡 **이메일은 무엇을 쓸까요?** GitHub의 비공개 noreply 주소를 사용하세요.
> 이메일을 공개하고 싶지 않다면: GitHub 오른쪽 위 프로필 사진 → **Settings** → 왼쪽 **Emails** → **Keep my email addresses private** 체크 → 그 아래 나오는 `숫자+modoofighting@users.noreply.github.com` 주소를 복사해서 쓰세요.

아래 명령어를 하나씩 입력해요. (내 정보로 미리 채워 두었어요.)

```bash
git config --global user.name "modoofighting"
```

```bash
git config --global user.email "본인의-GitHub-noreply-주소"
```

> ⚠️ **알아 두기:** 저장소가 Public이라서 커밋에 적힌 이메일은 **누구나 볼 수 있어요.** 공개하고 싶지 않다면 위의 💡 안내대로 `...@users.noreply.github.com` 주소를 대신 쓰세요. 지금 정하지 않아도 이 명령어를 다시 입력하면 언제든 바꿀 수 있어요.

기본 브랜치 이름을 `main`으로 맞춰요. (Windows에서 설치 때 이미 했어도 한 번 더 해도 괜찮아요.)

```bash
git config --global init.defaultBranch main
```

✅ 아래를 입력했을 때 `user.name=...`, `user.email=...` 이 내가 적은 대로 나오면 성공이에요.

```bash
git config --global --list
```

> 목록이 길어서 끝에 `:` 이 보이면 키보드 `q` 를 누르면 빠져나와요.

---

## 3단계. GitHub에서 새 저장소 만들기

> 💡 **저장소 이름 추천: `modoofighting.github.io`**
> 이 이름으로 만들면 나중에 배포 주소가 `https://modoofighting.github.io` 로 깔끔해져요.
> (다른 이름, 예를 들어 `portfolio` 로 만들면 주소가 `https://modoofighting.github.io/portfolio` 가 돼요. 이것도 괜찮아요.)

1. **https://github.com** 접속 → 로그인(**Sign in**)
2. 오른쪽 위 **`+` 버튼** → **New repository** 클릭
3. 칸을 이렇게 채워요.
   - **Owner**: `modoofighting` (자동으로 선택되어 있어요)
   - **Repository name**: `modoofighting.github.io`
   - **Description**(선택): `나를 소개하는 포트폴리오 웹사이트`
   - **Public** 선택 (⚠️ 무료로 GitHub Pages를 쓰려면 Public이어야 해요)
4. ⚠️ 아래 **Add a README file / .gitignore / license 는 모두 체크하지 마세요.** (내 컴퓨터에서 만든 파일을 올릴 거라서, 저장소는 비어 있어야 충돌이 안 나요.)
5. 초록색 **Create repository** 버튼 클릭

✅ "Quick setup" 이라는 화면이 나오고 `https://github.com/modoofighting/modoofighting.github.io.git` 주소가 보이면 성공이에요. **이 화면은 닫지 말고 그대로 두세요.**

---

## 4단계. 내 컴퓨터에 폴더와 파일 만들기

### 4-1. 프로젝트 폴더 만들고 VS Code로 열기
1. 🪟 **파일 탐색기 → 문서** 폴더로 가요. 🍎 **Finder → 문서(Documents)** 폴더로 가요.
2. 빈 곳에서 오른쪽 클릭 → **새로 만들기 → 폴더**(🍎 **새로운 폴더**) → 이름을 `modoofighting.github.io` 로 입력
3. VS Code로 돌아와 위쪽 메뉴 **File(파일) → Open Folder(폴더 열기)**(🍎 **Open...**) 클릭
4. 방금 만든 `modoofighting.github.io` 폴더를 선택 → **폴더 선택**(🍎 **열기**)
5. "이 폴더의 작성자를 신뢰하십니까?" 창이 뜨면 **예, 작성자를 신뢰합니다** 클릭

✅ VS Code 왼쪽 **탐색기(파일 모양 아이콘)** 맨 위에 `MODOOFIGHTING.GITHUB.IO` 라고 보이면 성공이에요.

### 4-2. 파일과 폴더 만들기
탐색기에서 폴더 이름 위에 마우스를 올리면 작은 아이콘 4개가 나타나요. 그중 **종이에 + 모양 = 새 파일**, **폴더에 + 모양 = 새 폴더**예요.

1. **새 파일** 아이콘 클릭 → `index.html` 입력 → `Enter`
2. **새 파일** 아이콘 클릭 → `css/style.css` 입력 → `Enter`
   (슬래시 `/` 를 쓰면 `css` 폴더와 그 안의 파일이 한 번에 만들어져요.)
3. **새 파일** 아이콘 클릭 → `js/main.js` 입력 → `Enter`
4. **새 파일** 아이콘 클릭 → `images/.gitkeep` 입력 → `Enter`
   > ⚠️ 왜 이걸 만드나요? **Git은 빈 폴더를 올리지 않아요.** 그래서 `images` 폴더 안에 이름만 있는 빈 파일(`.gitkeep`)을 하나 넣어 두는 거예요. 나중에 사진을 넣으면 지워도 돼요.
5. **새 파일** 아이콘 클릭 → `README.md` 입력 → `Enter`

### 4-3. 확인용 내용 조금 넣기
1. `README.md` 를 클릭해서 열고, 첫 줄에 `# 모두파이팅의 포트폴리오` 라고 입력 → 저장(🪟 `Ctrl + S` / 🍎 `Cmd + S`)
2. `index.html` 을 클릭해서 열고, 키보드로 느낌표 `!` 하나만 입력한 뒤 **`Tab` 키**를 눌러요.
   → VS Code가 HTML 기본 틀을 자동으로 만들어 줘요. (Emmet 기능)
3. `<body>` 와 `</body>` 사이에 `안녕하세요!` 라고 입력 → 저장

✅ 탐색기가 아래처럼 보이면 성공이에요.

```
MODOOFIGHTING.GITHUB.IO
├── css
│   └── style.css
├── images
│   └── .gitkeep
├── js
│   └── main.js
├── index.html
└── README.md
```

✅ (보너스) 오른쪽 아래 **Go Live** 클릭 → 브라우저가 열리고 "안녕하세요!" 가 보이면 Live Server도 성공이에요. 끌 때는 같은 자리의 **Port: 5500** 을 클릭하세요.

---

## 5단계. 첫 커밋과 GitHub에 올리기(push)

> 💡 **용어 한 줄 정리**
> - **커밋(commit)** = 지금 상태를 "저장 지점"으로 사진 찍어 두기
> - **푸시(push)** = 찍어 둔 사진을 GitHub로 보내기

VS Code에서 **Terminal → New Terminal** 로 터미널을 열어요. (터미널 위치가 내 프로젝트 폴더인지 확인: 줄 앞에 `modoofighting.github.io` 가 보여야 해요.)

### 5-1. 이 폴더를 Git 저장소로 만들기

```bash
git init
```

✅ `Initialized empty Git repository in ...` 이 나오면 성공이에요.

### 5-2. 올릴 파일 담기

```bash
git add .
```

(맨 끝의 점 `.` 은 "이 폴더 전부" 라는 뜻이에요. 빼먹지 마세요!)

✅ 아래를 입력했을 때 파일 이름들이 **초록색**으로 나오면 성공이에요.

```bash
git status
```

### 5-3. 첫 커밋 하기

```bash
git commit -m "첫 커밋: 기본 폴더 구조 만들기"
```

✅ `5 files changed` 처럼 바뀐 파일 개수가 나오면 성공이에요.

### 5-4. GitHub 저장소 주소 연결하기

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/modoofighting/modoofighting.github.io.git
```

✅ 아래를 입력했을 때 위 주소가 두 줄(fetch, push) 나오면 성공이에요.

```bash
git remote -v
```

### 5-5. GitHub로 올리기

```bash
git push -u origin main
```

**처음 한 번은 로그인 창이 떠요.**
- 🪟 "Connect to GitHub" 창 → **Sign in with your browser** 클릭 → 브라우저에서 **Authorize** 클릭
- 🍎 VS Code에 "GitHub를 사용하여 로그인하시겠습니까?" 창 → **허용** 클릭 → 브라우저에서 **Authorize / Continue** 클릭
- 비밀번호를 터미널에 직접 입력하라고 나오면, **VS Code 안의 터미널**에서 하고 있는지 확인하세요.

✅ 3단계에서 열어 둔 GitHub 저장소 페이지를 **새로고침(F5 / Cmd + R)** 했을 때 `css`, `images`, `js`, `index.html`, `README.md` 가 보이고, 아래에 "모두파이팅의 포트폴리오" 제목이 보이면 **모든 단계 완료**예요! 🎉

---

## 앞으로 매번 하는 저장 3종 세트

파일을 고친 뒤 GitHub에 올리고 싶을 때마다 이 3줄만 반복하면 돼요.

```bash
git add .
```

```bash
git commit -m "무엇을 바꿨는지 짧게"
```

```bash
git push
```

---

## 완성본을 Live Server에서 확인한 기록

1. VS Code에서 `modoofighting.github.io` 프로젝트 폴더를 엽니다.
2. `index.html`을 오른쪽 클릭하고 **Open with Live Server**를 선택합니다.
3. [5500 포트의 LAPIS Lab](http://127.0.0.1:5500/index.html)에서 첫 화면과 About의 프로필 이미지가 보이는지 확인합니다. 이 주소는 Live Server가 실행 중인 PC에서 열립니다.

| 확인 대상 | 결과 |
| --- | --- |
| `index.html` | HTTP 200. Live Server가 자동 새로고침에 쓰는 스크립트와 그 주변 공백을 제외하면 작업 파일과 일치합니다. |
| `css/style.css`, `css/lab.css` | HTTP 200. 작업 파일과 내용이 일치합니다. |
| `js/theme.js`, `js/main.js`, `js/lab.js` | HTTP 200. 작업 파일과 내용이 일치합니다. |
| `images/Lapis character.png` | HTTP 200. 작업 파일과 내용이 일치하고, 기존 화면 확인에서 About에 표시됐습니다. |
| `videos/lapis-brand-ad.mp4` | HTTP 200. 작업 파일과 내용이 일치합니다. |

초기 실습에서는 ‘안녕하세요!’를 표시했고, 이후 완성본의 첫 화면을 같은 5500 포트에서 확인했습니다. 아래 두 기록을 비교할 수 있습니다.

- [초기 실습 화면](../images/screenshots/first-live-server.png)
- [완성본 첫 화면](../images/screenshots/lapis-live-server-current.jpg)

---


## 자주 만나는 오류와 해결

| 이런 글자가 나오면 | 이유 | 해결 |
|---|---|---|
| `git: 'git' 용어가 ... 인식되지 않습니다` / `command not found: git` | Git 설치 전이거나 VS Code가 Git을 아직 모름 | VS Code를 완전히 껐다 켜기. 그래도 안 되면 2-1단계 다시 |
| `Author identity unknown` / `Please tell me who you are` | 이름·이메일 설정을 안 함 | 2-3단계 다시 하고 `git commit` 다시 |
| `error: src refspec main does not match any` | 커밋을 아직 안 함 | 5-2, 5-3단계 하고 다시 push |
| `error: remote origin already exists` | 주소 연결을 두 번 함 | 괜찮아요. 무시하고 5-5단계로 |
| `! [rejected] ... (fetch first)` | GitHub 저장소를 만들 때 README를 체크함 | 아래 명령어 실행 후 다시 `git push -u origin main` |

```bash
git pull origin main --allow-unrelated-histories --no-edit
```

---

## 체크리스트

- [ ] 1단계: VS Code 실행됨 + 아래쪽에 "Go Live" 보임
- [ ] 2단계: `git --version` 숫자 나옴 + `git config --global --list` 에 이름·이메일 보임
- [ ] 3단계: GitHub에 `modoofighting.github.io` 저장소 만들어짐 (Public, 빈 저장소)
- [ ] 4단계: 탐색기에 파일 5개(+폴더 3개) 보임 + Go Live로 "안녕하세요!" 보임
- [ ] 5단계: GitHub 저장소 페이지에 내 파일들이 보임

## 다음 할 일

- [ ] `index.html` 에 시맨틱 태그로 6개 섹션 뼈대 만들기 (작업 순서 2단계)
- [ ] (선택) `docs/` 폴더의 정리 문서들도 이 저장소에 함께 넣어 관리하기
