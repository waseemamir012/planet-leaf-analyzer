class LeafRegister extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="auth-container fade-in">
    <div class="glass" style="padding: 2.5rem; max-width: 450px; margin: 0 auto;">
        <h2 style="margin-bottom: 0.5rem; text-align: center; font-size: 2rem;" data-i18n="register.welcome">Join LeafAI</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 2rem; font-size: 0.9rem;" data-i18n="register.subtitle">Start monitoring your plant health today.</p>
        
        <form id="registerForm" onsubmit="handleRegister(event)">
            <div style="margin-bottom: 1.2rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="register.usernameLabel">Username</label>
                <input type="text" id="regUsername" required placeholder="plantlover42" 
                    style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition);">
            </div>

            <div style="margin-bottom: 1.2rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="register.emailLabel">Email Address</label>
                <input type="email" id="regEmail" required placeholder="name@company.com" 
                    style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition);">
            </div>
            
            <div style="margin-bottom: 2rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="register.passwordLabel">Password</label>
                <input type="password" id="regPassword" required placeholder="••••••••" 
                    style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition);">
            </div>
            
            <button type="submit" class="primary full-width" style="width: 100%; padding: 14px; font-size: 1rem; margin-bottom: 1.5rem;" data-i18n="register.signUp">Create Account</button>
        </form>
        
        <p style="text-align: center; font-size: 0.9rem; color: var(--text-muted);">
            <span data-i18n="register.haveAccount">Already have an account?</span> <a href="#" onclick="loadLogin()" style="color: var(--primary); text-decoration: none; font-weight: 600;" data-i18n="register.signIn">Sign in</a>
        </p>
    </div>
</div>

<style>
    input:focus { border-color: var(--primary) !important; background: rgba(255,255,255,0.1) !important; box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.1); }
</style>
        `;
    }
}

customElements.define('leaf-register', LeafRegister);
