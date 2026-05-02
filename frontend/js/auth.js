const Auth = {
    saveToken(token) {
        localStorage.setItem('leaf_auth_token', token);
    },

    saveUser(user) {
        localStorage.setItem('leaf_auth_user', JSON.stringify(user));
    },

    getToken() {
        return localStorage.getItem('leaf_auth_token');
    },

    getUser() {
        const user = localStorage.getItem('leaf_auth_user');
        return user ? JSON.parse(user) : null;
    },

    isAuthenticated() {
        return !!this.getToken();
    },

    async login(email, password) {
        try {
            const response = await fetch('/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Login failed');
            
            this.saveToken(data.token);
            this.saveUser(data.user);
            return data;
        } catch (err) {
            console.error('Login error:', err);
            throw err;
        }
    },

    async register(username, email, password) {
        try {
            const response = await fetch('/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Registration failed');
            
            this.saveToken(data.token);
            this.saveUser(data.user);
            return data;
        } catch (err) {
            console.error('Registration error:', err);
            throw err;
        }
    },

    logout() {
        localStorage.removeItem('leaf_auth_token');
        localStorage.removeItem('leaf_auth_user');
        window.location.reload();
    }
};

window.Auth = Auth;

// Global Auth Handlers
window.handleLogin = async function(e) {
    if (e) e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const btn = e.target.querySelector('button');
    
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Signing in...';
    }
    
    try {
        await Auth.login(email, password);
        loadHome();
    } catch (err) {
        alert(err.message);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Sign In';
        }
    }
};

window.handleRegister = async function(e) {
    if (e) e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const btn = e.target.querySelector('button');
    
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Creating account...';
    }
    
    try {
        await Auth.register(username, email, password);
        loadHome();
    } catch (err) {
        alert(err.message);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Create Account';
        }
    }
};
