const app = document.getElementById("app");
const nav = document.getElementById("mainNav");

function updateNav() {
    if (Auth.isAuthenticated()) {
        const user = Auth.getUser();
        const greetingText = window.i18n ? window.i18n.t('greeting', { username: user.username }) : `Hi, ${user.username}`;
        const dashboardText = window.i18n ? window.i18n.t('nav.dashboard') : 'Dashboard';
        const logoutText = window.i18n ? window.i18n.t('nav.logout') : 'Logout';
        nav.innerHTML = `
            <span style="font-size: 0.8rem; color: var(--text-muted);">${greetingText}</span>
            <button class="glass-btn" onclick="loadDashboard()" style="padding: 6px 12px; font-size: 0.8rem; margin-inline-start: 0.5rem; margin-inline-end: 0.5rem;">${dashboardText}</button>
            <button class="secondary" onclick="Auth.logout()" style="padding: 6px 12px; font-size: 0.8rem;">${logoutText}</button>
        `;
    } else {
        const loginText = window.i18n ? window.i18n.t('nav.login') : 'Login';
        const registerText = window.i18n ? window.i18n.t('nav.register') : 'Join';
        nav.innerHTML = `
            <button class="secondary" onclick="loadLogin()" style="padding: 6px 12px; font-size: 0.8rem;">${loginText}</button>
            <button class="primary" onclick="loadRegister()" style="padding: 6px 16px; font-size: 0.8rem;">${registerText}</button>
        `;
    }
}

function loadComponent(tagName, callback) {
    // Page transition out
    if (app.firstChild) {
        app.style.opacity = '0';
        app.style.transform = 'translateY(-12px)';
        app.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    }

    setTimeout(() => {
        app.innerHTML = `<${tagName}></${tagName}>`;
        app.style.opacity = '1';
        app.style.transform = 'translateY(0)';
        app.style.transition = 'opacity 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1)';
        updateNav();
        if (window.i18n && typeof window.i18n.translatePage === 'function') {
            window.i18n.translatePage();
        }
        if (callback) callback();
        if (typeof updateFAB === 'function') updateFAB(tagName);
    }, app.firstChild ? 200 : 0);
}

function loadHome() {
    loadComponent("leaf-home");
}

function loadLogin() {
    loadComponent("leaf-login");
}

function loadRegister() {
    loadComponent("leaf-register");
}

function loadForgotPassword() {
    loadComponent("leaf-forgot-password");
}

function loadUpload() {
    if (!Auth.isAuthenticated()) {
        loadLogin();
        return;
    }
    loadComponent("leaf-upload", initUpload);
}

function loadLiveScan() {
    if (!Auth.isAuthenticated()) {
        loadLogin();
        return;
    }
    loadComponent("leaf-live-scan", () => {
        if (!document.getElementById('liveScanScript')) {
            const script = document.createElement('script');
            script.id = 'liveScanScript';
            script.src = 'js/live_scan.js';
            script.onload = () => {
                if (typeof initLiveScan === 'function') initLiveScan();
                if (window.i18n && typeof window.i18n.translatePage === 'function') {
                    window.i18n.translatePage();
                }
            };
            document.body.appendChild(script);
        } else {
            if (typeof initLiveScan === 'function') initLiveScan();
            if (window.i18n && typeof window.i18n.translatePage === 'function') {
                window.i18n.translatePage();
            }
        }
    });
}

function loadDashboard() {
    if (!Auth.isAuthenticated()) {
        loadLogin();
        return;
    }
    loadComponent("leaf-dashboard");
}

// Theme Toggle
(function initTheme() {
    const btn = document.getElementById('themeToggle');
    const saved = localStorage.getItem('theme') || 'dark';

    function applyTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-mode');
            btn.textContent = '☀️';
            btn.title = 'Switch to Dark Mode';
        } else {
            document.body.classList.remove('light-mode');
            btn.textContent = '🌙';
            btn.title = 'Switch to Light Mode';
        }
        localStorage.setItem('theme', theme);
    }

    applyTheme(saved);

    btn.addEventListener('click', () => {
        const current = document.body.classList.contains('light-mode') ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light');
    });
})();

// Initial Load
i18n.init().then(() => {
    loadHome();
});