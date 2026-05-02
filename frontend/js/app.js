const app = document.getElementById("app");
const nav = document.getElementById("mainNav");

function updateNav() {
    if (Auth.isAuthenticated()) {
        const user = Auth.getUser();
        nav.innerHTML = `
            <span style="font-size: 0.8rem; color: var(--text-muted);">Hi, ${user.username}</span>
            <button class="secondary" onclick="Auth.logout()" style="padding: 6px 12px; font-size: 0.8rem;">Logout</button>
        `;
    } else {
        nav.innerHTML = `
            <button class="secondary" onclick="loadLogin()" style="padding: 6px 12px; font-size: 0.8rem;">Login</button>
            <button class="primary" onclick="loadRegister()" style="padding: 6px 16px; font-size: 0.8rem;">Join</button>
        `;
    }
}

function loadComponent(tagName, callback) {
    app.innerHTML = `<${tagName}></${tagName}>`;
    updateNav();
    if (callback) callback();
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
            };
            document.body.appendChild(script);
        } else {
            if (typeof initLiveScan === 'function') initLiveScan();
        }
    });
}

// Initial Load
loadHome();