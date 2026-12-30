# 이재성 포트폴리오

외부 라이브러리 없이 순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
코디세이 "나를 소개하는 웹페이지 처음부터 만들기" 과제 결과물입니다.

## 배포 주소

https://ljs789.github.io/portfolio/

## 사용 기술

- HTML5 (시맨틱 마크업: header, nav, main, section, article, footer)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (DOM 조작, 이벤트, 화살표 함수, 구조분해 할당, 템플릿 리터럴, map/filter/forEach)
- fetch + async/await, GitHub REST API
- GitHub Pages

## 폴더 구조

```
portfolio/
├── index.html      # 메인 페이지 (구조)
├── css/style.css   # 스타일시트 (과제 4-3에서 지정한 파일명)
├── js/main.js      # JavaScript (동작)
└── images/         # 이미지
```

## 주요 기능

- 반응형 레이아웃: 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱)
- 햄버거 메뉴: 모바일에서 메뉴를 열고 닫기 (`classList.toggle('active')`)
- 부드러운 스크롤: 메뉴 클릭 시 해당 섹션으로 이동
- 스크롤 탑 버튼, 스크롤 시 헤더 배경색 변경
- 다크 모드: localStorage에 저장되어 새로고침 후에도 유지, 저장값이 없으면 시스템 설정을 따름
- 스크롤 애니메이션: IntersectionObserver
- GitHub 저장소 카드: 로딩 / 성공 / 에러(다시 시도) / 빈 상태 표시, 언어별 필터
- 문의 폼 유효성 검사: 필수값, 이메일 형식, 입력칸 아래 에러 메시지, 제출 성공 메시지
- Hero 타이핑 효과

## 기준값

| 항목 | 값 |
| --- | --- |
| 스크롤 탑 버튼이 나타나는 위치 | 300px |
| 헤더 배경색이 바뀌는 위치 | 60px |
| IntersectionObserver threshold | 0.2 |

## 설계 이유

### 시맨틱 태그를 쓴 이유

| 태그 | 쓴 곳 | 이유 |
| --- | --- | --- |
| `<header>` | 로고 + 메뉴 + 버튼 | 페이지 머리 부분임을 화면 낭독기와 검색 엔진에 알린다 |
| `<nav>` | 섹션 이동 메뉴 | 주요 이동 링크 모음이라 낭독기에서 "메뉴로 이동"이 가능해진다 |
| `<main>` | Hero ~ Contact | 페이지의 핵심 본문은 하나뿐이라는 것을 표시한다 |
| `<section>` | Hero, About, Skills, Projects, Contact | 주제별 구역마다 `id`를 붙여 앵커 링크로 이동한다 |
| `<article>` | 프로젝트 카드 하나 | 카드 하나만 떼어 내도 의미가 통하는 독립 콘텐츠다 |
| `<footer>` | 저작권, 소셜 링크 | 페이지 꼬리 정보임을 표시한다 |

`div`만 쓰면 화면 모양은 같지만 구조의 의미가 사라진다. 시맨틱 태그를 쓰면 접근성, 검색 엔진, 코드 가독성이 함께 좋아진다.

### Flexbox와 Grid를 고른 이유

| 위치 | 선택 | 이유 |
| --- | --- | --- |
| 헤더 (로고 · 메뉴 · 버튼) | Flexbox | 가로 한 줄(1차원) 정렬이면 충분하다. `justify-content: space-between`으로 양 끝 배치가 끝난다 |
| 프로젝트 카드 목록 | Grid | 가로 x 세로 바둑판(2차원)이다. `repeat(auto-fit, minmax(260px, 1fr))`로 화면 폭에 따라 1~3칸이 자동으로 바뀐다 |
| 스킬 목록, 버튼 묶음 | Flexbox (`flex-wrap`) | 크기가 제각각인 항목을 한 줄로 늘어놓다가 넘치면 다음 줄로 넘긴다 |

### 모바일 퍼스트를 고른 이유

- **진입점:** 포트폴리오 링크는 메신저나 SNS로 공유되어 휴대폰에서 처음 열리는 경우가 많다
- **성능:** 기본 CSS가 가장 단순한 1단 레이아웃이라, 작은 화면은 추가 규칙 없이 바로 그려지고 넓은 화면만 `min-width` 규칙을 더 읽는다
- **설계:** 좁은 화면에서 꼭 필요한 것만 먼저 배치한 뒤 넓은 화면에서 덧붙이는 편이 반대로 빼는 것보다 단순하고 실수가 적다

### 다크 모드 반영 방식

테마는 `<html data-theme="light | dark">` 속성 하나로만 반영한다 (과제 4-3의 `[data-theme="dark"]` 기준). CSS는 `[data-theme="dark"]`에서 같은 이름의 변수 값만 바꾸고, JS는 이 속성만 바꾼다. 클래스 토글과 섞어 쓰지 않는다.

## 상태 → 렌더링 흐름

| 흐름 | 이벤트 (핸들러) | 상태 변경 | 렌더 함수 | DOM 업데이트 |
| --- | --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 `click` | `theme`: light ↔ dark, localStorage 저장 | `renderTheme()` | `<html data-theme>` 변경 → 전체 색, 버튼 글자 ☀️/🌙 |
| GitHub API | 페이지 로드, 다시 시도 `click` | `projectState.status`: loading → success / error | `renderProjects()` | 스피너 / 카드 목록 / 에러 문구 + 버튼 / 빈 문구 |
| 폼 검사 | 입력칸 `input`, 폼 `submit` | `validate()` 결과(에러 문구) | `renderError()` | 칸 아래 에러 문구, 빨간 테두리(`invalid`) |
| 언어 필터 | 필터 버튼 `click` | `projectState.filter` | `renderProjects()` | 선택한 언어의 카드만 표시, 버튼 `active` |

### 프로젝트 상태 관리를 한 객체로 모은 이유

`projectState = { status, repos, error, filter }` 하나에 모아 두고, 반드시 `setProjectState()`로만 바꾼다. `setProjectState()`는 상태를 바꾼 뒤 항상 `renderProjects()`를 부른다.

- 화면을 그릴 때 볼 곳이 한 군데라, "로딩 중인데 에러 문구도 보이는" 엇갈린 화면이 생기지 않는다
- 상태가 바뀌면 무조건 다시 그리므로 렌더링 시점이 한 곳으로 정리된다 (React의 `setState`와 같은 생각)

### API 상태 전환 조건

| 조건 | 전환되는 상태 | 화면 |
| --- | --- | --- |
| `fetchRepos()` 시작 (페이지 로드, 다시 시도) | `loading` | 스피너 + "로딩 중..." |
| 응답 `200` + 저장소 1개 이상 | `success` | 카드 목록 |
| 응답 `200` + 저장소 0개 (또는 필터 결과 0개) | `success` + 빈 배열 | "표시할 프로젝트가 없습니다." |
| 응답 `403` (요청 한도 초과) | `error` | "프로젝트를 불러올 수 없습니다. (요청 한도...)" + 다시 시도 |
| 그 밖의 실패 응답 (`!response.ok`) | `error` | 에러 문구 + 오류 코드 + 다시 시도 |
| 네트워크 끊김 등 예외 (`catch`) | `error` | 에러 문구 + 다시 시도 |

#### 상태별 화면

| 로딩 | 성공 | 실패 |
| --- | --- | --- |
| ![로딩 상태: 스피너와 로딩 중 문구](images/state-loading.png) | ![성공 상태: 프로젝트 카드 목록](images/state-success.png) | ![실패 상태: 에러 문구와 다시 시도 버튼](images/state-error.png) |

### 데이터 변환 단계 (map / filter)

1. `await response.json()`: GitHub가 보낸 JSON 글자를 저장소 객체 배열로 바꾼다
2. `data.filter((repo) => !repo.fork)`: 남의 저장소를 복사한 포크는 내 프로젝트가 아니므로 뺀다
3. `repos.filter((repo) => repo.language === filter)`: 필터 버튼으로 고른 언어만 남긴다 (`All`이면 건너뜀)
4. `visibleRepos.map(createCard)`: 저장소 객체 하나하나를 구조분해 할당으로 받아 카드 HTML 문자열로 바꾼다
5. `.join('')`: 카드 HTML 배열을 하나의 문자열로 이어 `innerHTML`에 넣는다

### 폼 피드백 규칙

| 입력 | 규칙 | 피드백 |
| --- | --- | --- |
| 모든 칸 | 앞뒤 공백을 지운 값이 비어 있음 | "필수 입력 항목입니다." |
| 이메일 칸 | `글자@글자.글자` 형식이 아님 | "이메일 형식이 올바르지 않습니다." |
| 입력 중 (`input`) | 그 칸만 즉시 다시 검사 | 에러가 고쳐지면 바로 사라짐, 성공 문구는 지움 |
| 제출 (`submit`) | `preventDefault()` 후 세 칸 전부 검사 | 하나라도 틀리면 성공 문구 없음 / 모두 통과하면 성공 문구 + 폼 초기화 |

### 이벤트 위임과 중복 등록 방지

다시 시도 버튼과 필터 버튼은 `innerHTML`로 다시 그려질 때마다 새로 생긴다. 그래서 버튼마다 리스너를 다는 대신, 항상 그 자리에 있는 부모(`.project-list`, `.filter-buttons`)에 리스너를 **파일이 처음 실행될 때 한 번만** 등록하고 `event.target`으로 누른 버튼을 확인한다. 렌더링 함수 안에서는 `addEventListener`를 부르지 않으므로, 여러 번 다시 그려도 리스너가 쌓이지 않고 한 번 클릭에 한 번만 실행된다.

### 인터랙션 구현 위치

| 기능 | 파일 · 위치 | 핵심 코드 |
| --- | --- | --- |
| 햄버거 메뉴 | `js/main.js` a번 | `navMenu.classList.toggle('active')` |
| 부드러운 스크롤 | `css/style.css` 3번 | `scroll-behavior: smooth` |
| 스크롤 탑 버튼 | `js/main.js` c번 | `classList.toggle('show', scrollY > 300)`, `scrollTo({ top: 0, behavior: 'smooth' })` |
| 헤더 스타일 변경 | `js/main.js` d번 | `classList.toggle('scrolled', scrollY > 60)` |
| 다크 모드 | `js/main.js` e번 | `localStorage`, `renderTheme()` |
| 스크롤 애니메이션 | `js/main.js` f번 | `new IntersectionObserver(..., { threshold: 0.2 })` |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |
