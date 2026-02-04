document.addEventListener('DOMContentLoaded', () => {
    const themeIcon = document.getElementById('theme-icon');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const startLearningBtn = document.getElementById('start-learning-btn');
    const exploreSubjectsBtn = document.getElementById('explore-subjects-btn');

    // Theme toggle
    const setTheme = (theme) => {
        document.body.dataset.theme = theme;
        localStorage.setItem('hackhub_theme', theme);
        if (themeIcon) {
            themeIcon.src = theme === 'dark' ? '../Additional Resources/icons/sun.svg' : '../Additional Resources/icons/moon.svg';
        }
    };

    if (themeIcon) {
        themeIcon.addEventListener('click', () => {
            const currentTheme = document.body.dataset.theme;
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // Load theme from localStorage
    const savedTheme = localStorage.getItem('hackhub_theme') || 'light';
    setTheme(savedTheme);

    // Hamburger menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // "Start Learning" button
    if (startLearningBtn) {
        startLearningBtn.addEventListener('click', () => {
            window.location.href = 'learn.html';
        });
    }

    // "Explore Subjects" button
    if (exploreSubjectsBtn) {
        exploreSubjectsBtn.addEventListener('click', () => {
            window.location.href = 'learn.html';
        });
    }

    // Page-wide state simulation
    const bubble_fn_setTheme = (theme) => {
        setTheme(theme);
    };

    const bubble_fn_setLogin = (isLoggedIn) => {
        const session = JSON.parse(localStorage.getItem('hackhub_session') || '{}');
        session.isLoggedIn = isLoggedIn;
        localStorage.setItem('hackhub_session', JSON.stringify(session));
    };

    const bubble_fn_setUser = (username) => {
        const session = JSON.parse(localStorage.getItem('hackhub_session') || '{}');
        session.username = username;
        localStorage.setItem('hackhub_session', JSON.stringify(session));
    };

    // Initial session load
    const session = JSON.parse(localStorage.getItem('hackhub_session') || '{}');
    if (session.isLoggedIn === undefined) {
        bubble_fn_setLogin(false);
    }
    if (session.username === undefined) {
        bubble_fn_setUser('');
    }
});