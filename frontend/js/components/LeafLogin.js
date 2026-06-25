class LeafLogin extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="auth-container fade-in">
    <div class="glass" style="padding: 2.5rem; max-width: 450px; margin: 0 auto;">
        <h2 style="margin-bottom: 0.5rem; text-align: center; font-size: 2rem;" data-i18n="login.welcome">Welcome Back</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 2rem; font-size: 0.9rem;" data-i18n="login.subtitle">Sign in to continue analyzing your plants.</p>
        
        <form id="loginForm" onsubmit="handleLogin(event)">
            <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="login.emailLabel">Email Address</label>
                <input type="email" id="loginEmail" required placeholder="name@company.com" 
                    style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition);">
            </div>
            
            <div style="margin-bottom: 2rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="login.passwordLabel">Password</label>
                <input type="password" id="loginPassword" required placeholder="••••••••" 
                    style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition);">
            </div>
            
            <button type="submit" class="primary full-width" style="width: 100%; padding: 14px; font-size: 1rem; margin-bottom: 1.5rem;" data-i18n="login.signIn">Sign In</button>
        </form>
        
        <p style="text-align: center; margin-bottom: 1rem; font-size: 0.9rem;">
            <a href="#" onclick="loadForgotPassword()" style="color: var(--primary); text-decoration: none;" data-i18n="login.forgotPasswordLink">Forgot password?</a>
        </p>
        
        <p style="text-align: center; font-size: 0.9rem; color: var(--text-muted);"><span data-i18n="login.noAccount">Don't have an account?</span> <a href="#" onclick="loadRegister()" style="color: var(--primary); text-decoration: none; font-weight: 600;" data-i18n="login.signUp">Sign up</a></p>
    </div>
</div>

<style>
    input:focus { border-color: var(--primary) !important; background: rgba(255,255,255,0.1) !important; box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.1); }
</style>
        `;
    }
}

customElements.define('leaf-login', LeafLogin);
