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
    },

    async forgotPassword(email) {
        const response = await fetch('/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Request failed');
        return data; // contains { message, code } in dev mode
    },

    async resetPassword(email, code, newPassword) {
        const response = await fetch('/reset-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, code, newPassword })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Reset failed');
        return data;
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
        btn.textContent = window.i18n ? window.i18n.t('messages.signingIn') : 'Signing in...';
    }
    
    try {
        await Auth.login(email, password);
        loadHome();
    } catch (err) {
        let errorMsg = err.message;
        if (window.i18n) {
            if (err.message === "INVALID_CREDENTIALS" || err.message === "Invalid credentials") {
                errorMsg = window.i18n.t("messages.invalidCredentials");
            } else if (err.message === "USER_EXISTS" || err.message === "User already exists") {
                errorMsg = window.i18n.t("messages.userExists");
            }
        }
        alert(errorMsg);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = window.i18n ? window.i18n.t('login.signIn') : 'Sign In';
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
        btn.textContent = window.i18n ? window.i18n.t('messages.creatingAccount') : 'Creating account...';
    }
    
    try {
        await Auth.register(username, email, password);
        loadHome();
    } catch (err) {
        let errorMsg = err.message;
        if (window.i18n) {
            if (err.message === "INVALID_CREDENTIALS" || err.message === "Invalid credentials") {
                errorMsg = window.i18n.t("messages.invalidCredentials");
            } else if (err.message === "USER_EXISTS" || err.message === "User already exists") {
                errorMsg = window.i18n.t("messages.userExists");
            }
        }
        alert(errorMsg);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = window.i18n ? window.i18n.t('register.signUp') : 'Create Account';
        }
    }
};

// --- Step 1: Send verification code ---
window.handleForgotPassword = async function(e) {
    if (e) e.preventDefault();
    const email = document.getElementById('forgotEmail').value.trim();
    const btn = document.getElementById('sendCodeBtn');
    const errEl = document.getElementById('fpStep1Error');

    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }

    if (btn) {
        btn.disabled = true;
        btn.textContent = window.i18n ? window.i18n.t('forgotPassword.sending') : 'Sending...';
    }

    try {
        const data = await Auth.forgotPassword(email);

        const devBox = document.getElementById('devCodeBox');
        const devDisplay = document.getElementById('devCodeDisplay');
        const sentMsg = document.getElementById('sentMessage');
        const codeInput = document.getElementById('resetCode');

        if (data.code) {
            // DEV MODE: code returned in response – show it and auto-fill
            if (devBox && devDisplay) {
                devDisplay.textContent = data.code;
                devBox.style.display = 'block';
            }
            if (codeInput) codeInput.value = data.code;
            if (sentMsg) {
                sentMsg.textContent = window.i18n
                    ? window.i18n.t('forgotPassword.verificationSent')
                    : 'Verification code has been sent (check the green box below).';
            }
        } else {
            // REAL EMAIL MODE: hide dev box, show inbox message
            if (devBox) devBox.style.display = 'none';
            if (sentMsg) {
                sentMsg.textContent = `📧 ${window.i18n
                    ? window.i18n.t('forgotPassword.checkInbox')
                    : 'A verification code has been sent to ' + email + '. Please check your inbox.'}`;
                sentMsg.style.color = '#22c55e';
            }
        }

        // Move to step 2
        const step1 = document.getElementById('stepRequestCode');
        const step2 = document.getElementById('stepResetPassword');
        if (step1 && step2) {
            step1.style.display = 'none';
            step2.style.display = 'block';
        }

        // Store email for use in step 2
        window._fpEmail = email;

    } catch (err) {
        if (errEl) {
            errEl.textContent = err.message;
            errEl.style.display = 'block';
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = window.i18n ? window.i18n.t('forgotPassword.submitEmail') : 'Send Verification Code';
        }
    }
};

// --- Step 2: Verify code and reset password ---
window.handleResetPassword = async function(e) {
    if (e) e.preventDefault();
    const code = document.getElementById('resetCode').value.trim();
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const btn = document.getElementById('resetBtn');
    const errEl = document.getElementById('fpStep2Error');
    const email = window._fpEmail;

    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }

    // Passwords match check
    if (newPassword !== confirmPassword) {
        const msg = window.i18n ? window.i18n.t('forgotPassword.passwordsMismatch') : 'Passwords do not match';
        if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.textContent = window.i18n ? window.i18n.t('forgotPassword.resetting') : 'Resetting...';
    }

    try {
        await Auth.resetPassword(email, code, newPassword);
        const successMsg = window.i18n ? window.i18n.t('forgotPassword.resetSuccess') : 'Password reset successfully! Redirecting to login...';
        alert(successMsg);
        window._fpEmail = null;
        loadLogin();
    } catch (err) {
        if (errEl) {
            errEl.textContent = err.message;
            errEl.style.display = 'block';
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = window.i18n ? window.i18n.t('forgotPassword.submitReset') : 'Reset Password';
        }
    }
};
