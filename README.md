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
├── index.html
├── css/style.css
├── js/main.js
└── images/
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

## 상태 → 렌더링 흐름

1. 다크 모드 버튼 클릭 → `theme` 상태 변경 → `<html data-theme>` 변경으로 전체 색 변경
2. GitHub API 호출 → `loading` / `success` / `error` 상태 변경 → Projects 영역 다시 그리기
3. 폼 입력 → 유효성 상태(에러 문구) 변경 → 에러 메시지 표시 / 숨김
4. 필터 버튼 클릭 → `filter` 상태 변경 → 프로젝트 목록 다시 그리기

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |
