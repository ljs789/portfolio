// =========================================
// 0. 요소 찾기 (querySelector / querySelectorAll)
// =========================================
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const typingEl = document.querySelector('.typing');
const projectList = document.querySelector('.project-list');
const filterButtons = document.querySelector('.filter-buttons');
const form = document.querySelector('.contact-form');
const successMsg = document.querySelector('.success-msg');

// 기준값 (README에 명시)
const SCROLL_TOP_SHOW = 300;   // 스크롤 탑 버튼이 나타나는 위치(px)
const HEADER_CHANGE = 60;      // 헤더 배경색이 바뀌는 위치(px)
const OBSERVER_THRESHOLD = 0.2; // 섹션이 20% 보이면 애니메이션
const GITHUB_USER = 'ljs789';

// =========================================
// a. 햄버거 메뉴 토글
//    클릭 → 메뉴 열림 상태 변경 → active 클래스로 화면 변경
// =========================================
const renderMenuButton = () => {
    const isOpen = navMenu.classList.contains('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.textContent = isOpen ? '✕' : '☰';
};

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');   // 있으면 빼고 없으면 붙이기
    renderMenuButton();
});

// b. 부드러운 스크롤: CSS의 scroll-behavior: smooth가 처리
//    모바일에서 메뉴 링크를 누르면 메뉴를 닫는다
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        renderMenuButton();
    });
});

// =========================================
// c. 스크롤 탑 버튼 + d. 헤더 스타일 변경
// =========================================
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_SHOW);
    header.classList.toggle('scrolled', y > HEADER_CHANGE);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// e. 다크 모드 (상태 → 렌더링)
//    테마 반영 방식은 <html data-theme="..."> 속성 하나로 통일한다. (클래스 토글은 쓰지 않음)
//    CSS의 [data-theme="dark"] 변수 묶음이 이 속성 하나에만 반응한다.
//    저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다
// =========================================
const getInitialTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
};

let theme = getInitialTheme();

const renderTheme = () => {
    document.documentElement.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';   // 상태 변경
    localStorage.setItem('theme', theme);          // 새로고침 후에도 유지
    renderTheme();                                 // 화면 업데이트
});

renderTheme();

// =========================================
// f. 스크롤 애니메이션 (IntersectionObserver)
// =========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: OBSERVER_THRESHOLD });

document.querySelectorAll('section:not(.hero)').forEach((section) => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// =========================================
// 보너스: Hero 타이핑 효과
// =========================================
const typeText = (el, text, index = 0) => {
    el.textContent = text.slice(0, index);
    if (index < text.length) {
        setTimeout(() => typeText(el, text, index + 1), 120);
    }
};

typeText(typingEl, typingEl.dataset.text);

// =========================================
// 6. 문의 폼 유효성 검사
//    입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
// =========================================
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fields = form.querySelectorAll('input, textarea');

// 칸 하나를 검사해서 에러 문구를 돌려줌 (문제 없으면 빈 문자열)
const validate = (input) => {
    const value = input.value.trim();
    if (value === '') return '필수 입력 항목입니다.';
    if (input.type === 'email' && !EMAIL_PATTERN.test(value)) {
        return '이메일 형식이 올바르지 않습니다.';
    }
    return '';
};

// 에러 문구를 입력칸 바로 아래에 표시
const renderError = (input, message) => {
    const errorEl = input.nextElementSibling;
    errorEl.textContent = message;
    input.classList.toggle('invalid', message !== '');
};

fields.forEach((input) => {
    input.addEventListener('input', () => {
        renderError(input, validate(input));
        successMsg.textContent = '';
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();   // 새로고침(기본 동작) 막기

    let isValid = true;
    fields.forEach((input) => {
        const message = validate(input);
        renderError(input, message);
        if (message) isValid = false;
    });

    if (!isValid) {
        successMsg.textContent = '';
        return;
    }

    successMsg.textContent = '메시지가 전송되었습니다. 감사합니다!';
    form.reset();
});

// =========================================
// 8. GitHub API 연동
//    API 호출 → 로딩/성공/에러 상태 변경 → Projects 다시 그리기
//    필터 클릭 → 필터 상태 변경 → 목록 다시 그리기
// =========================================
let projectState = {
    status: 'loading',   // 'loading' | 'success' | 'error'
    repos: [],
    error: '',
    filter: 'All',
};

const setProjectState = (next) => {
    projectState = { ...projectState, ...next };
    renderProjects();
};

// API에서 온 글자를 HTML로 넣기 전에 특수문자를 바꿔 안전하게 만든다
const escapeHTML = (text) => String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// 저장소 하나 → 카드 HTML (구조분해 할당 + 템플릿 리터럴)
const createCard = ({ name, description, html_url, stargazers_count, language }) => `
    <article class="project-card">
        <h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(description ?? '설명이 없습니다.')}</p>
        <p class="meta">${escapeHTML(language ?? '-')} · ⭐ ${stargazers_count}</p>
        <a href="${escapeHTML(html_url)}" class="card-link" target="_blank" rel="noopener">GitHub에서 보기 →</a>
    </article>
`;

// 언어 목록으로 필터 버튼 그리기
const renderFilters = () => {
    const { status, repos, filter } = projectState;
    if (status !== 'success' || repos.length === 0) {
        filterButtons.innerHTML = '';
        return;
    }

    const languages = ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))];
    filterButtons.innerHTML = languages
        .map((lang) => `
            <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">
                ${escapeHTML(lang)}
            </button>
        `)
        .join('');
};

// 상태에 맞는 화면 그리기
const renderProjects = () => {
    const { status, repos, error, filter } = projectState;
    renderFilters();

    if (status === 'loading') {
        projectList.innerHTML = `
            <div class="state-msg">
                <span class="spinner"></span>
                <p>로딩 중...</p>
            </div>`;
        return;
    }

    if (status === 'error') {
        projectList.innerHTML = `
            <div class="state-msg">
                <p>프로젝트를 불러올 수 없습니다. ${escapeHTML(error)}</p>
                <button type="button" class="btn retry-btn">다시 시도</button>
            </div>`;
        return;
    }

    const visibleRepos = filter === 'All'
        ? repos
        : repos.filter((repo) => repo.language === filter);

    if (visibleRepos.length === 0) {
        projectList.innerHTML = '<p class="state-msg">표시할 프로젝트가 없습니다.</p>';
        return;
    }

    projectList.innerHTML = visibleRepos.map(createCard).join('');
};

// 데이터 받아 오기 (fetch + async/await + try/catch)
const fetchRepos = async () => {
    setProjectState({ status: 'loading', error: '' });

    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);

        if (response.status === 403) {
            throw new Error('(요청 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.)');
        }
        if (!response.ok) {
            throw new Error(`(오류 코드 ${response.status})`);
        }

        const data = await response.json();
        const repos = data.filter((repo) => !repo.fork);   // 포크한 저장소 제외
        setProjectState({ status: 'success', repos, filter: 'All' });
    } catch (err) {
        setProjectState({ status: 'error', error: err.message });
    }
};

// 다시 시도 버튼: 나중에 생기는 버튼이라 부모에 이벤트를 단다 (이벤트 위임)
// 중복 등록 방지: 이 리스너는 파일이 처음 실행될 때 "딱 한 번"만 등록된다.
// renderProjects()가 innerHTML로 버튼을 몇 번 다시 그려도 버튼마다 리스너를 새로 달지 않으므로
// 같은 클릭에 fetchRepos가 여러 번 실행되는 일이 없다.
projectList.addEventListener('click', (event) => {
    if (event.target.classList.contains('retry-btn')) {
        fetchRepos();
    }
});

// 필터 버튼도 같은 방식
filterButtons.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (button) {
        setProjectState({ filter: button.dataset.lang });
    }
});

fetchRepos();
