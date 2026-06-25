class LeafForgotPassword extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="auth-container fade-in">
    <div class="glass" style="padding: 2.5rem; max-width: 480px; margin: 0 auto;">

        <!-- Step 1: Request Code -->
        <div id="stepRequestCode">
            <div style="text-align:center; margin-bottom: 1.5rem;">
                <div style="font-size: 3rem; margin-bottom: 0.75rem;">🔑</div>
                <h2 style="margin-bottom: 0.5rem; font-size: 1.8rem;" data-i18n="forgotPassword.title">Forgot Password</h2>
                <p style="color: var(--text-muted); font-size: 0.9rem;" data-i18n="forgotPassword.subtitle">Enter your email to receive a password reset verification code.</p>
            </div>

            <form id="forgotPasswordForm" onsubmit="handleForgotPassword(event)">
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="forgotPassword.emailLabel">Email Address</label>
                    <input type="email" id="forgotEmail" required placeholder="name@company.com"
                        style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition); box-sizing: border-box;">
                </div>

                <button type="submit" id="sendCodeBtn" class="primary" style="width: 100%; padding: 14px; font-size: 1rem; margin-bottom: 1.5rem;" data-i18n="forgotPassword.submitEmail">Send Verification Code</button>
            </form>

            <!-- Dev helper: will show the code here -->
            <div id="devCodeBox" style="display:none; background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.3); border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; text-align: center;">
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.4rem;">🛠 رمز التحقق (وضع التطوير):</p>
                <p id="devCodeDisplay" style="font-size: 2rem; font-weight: 800; letter-spacing: 0.4rem; color: var(--primary);"></p>
                <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">صالح لمدة 10 دقائق</p>
            </div>

            <p id="fpStep1Error" style="color:#f87171; text-align:center; font-size:0.9rem; display:none; margin-bottom:1rem;"></p>

            <p style="text-align: center; font-size: 0.9rem; color: var(--text-muted);">
                <a href="#" onclick="loadLogin()" style="color: var(--primary); text-decoration: none;" data-i18n="forgotPassword.backToLogin">Back to Login</a>
            </p>
        </div>

        <!-- Step 2: Enter Code + New Password (hidden initially) -->
        <div id="stepResetPassword" style="display:none;">
            <div style="text-align:center; margin-bottom: 1.5rem;">
                <div style="font-size: 3rem; margin-bottom: 0.75rem;">🔒</div>
                <h2 style="margin-bottom: 0.5rem; font-size: 1.8rem;">Reset Password</h2>
                <p id="sentMessage" style="color: var(--text-muted); font-size: 0.9rem;" data-i18n="forgotPassword.verificationSent">Verification code has been sent.</p>
            </div>

            <form id="resetPasswordForm" onsubmit="handleResetPassword(event)">
                <div style="margin-bottom: 1.25rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="forgotPassword.codeLabel">Verification Code</label>
                    <input type="text" id="resetCode" required placeholder="• • • • • •" maxlength="6"
                        style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition); text-align: center; font-size: 1.5rem; letter-spacing: 0.5rem; box-sizing: border-box;">
                </div>

                <div style="margin-bottom: 1.25rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="forgotPassword.newPasswordLabel">New Password</label>
                    <input type="password" id="newPassword" required placeholder="••••••••" minlength="6"
                        style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition); box-sizing: border-box;">
                </div>

                <div style="margin-bottom: 1.75rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted);" data-i18n="forgotPassword.confirmPasswordLabel">Confirm New Password</label>
                    <input type="password" id="confirmPassword" required placeholder="••••••••" minlength="6"
                        style="width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: white; outline: none; transition: var(--transition); box-sizing: border-box;">
                </div>

                <p id="fpStep2Error" style="color:#f87171; text-align:center; font-size:0.9rem; display:none; margin-bottom:1rem;"></p>

                <button type="submit" id="resetBtn" class="primary" style="width: 100%; padding: 14px; font-size: 1rem; margin-bottom: 1.5rem;" data-i18n="forgotPassword.submitReset">Reset Password</button>
            </form>

            <p style="text-align: center; font-size: 0.9rem; color: var(--text-muted);">
                <a href="#" onclick="loadLogin()" style="color: var(--primary); text-decoration: none;" data-i18n="forgotPassword.backToLogin">Back to Login</a>
            </p>
        </div>

    </div>
</div>

<style>
    #stepRequestCode input:focus,
    #stepResetPassword input:focus {
        border-color: var(--primary) !important;
        background: rgba(255,255,255,0.1) !important;
        box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.1);
    }
    #resetCode {
        font-family: 'Outfit', monospace;
    }
</style>
        `;

        if (window.i18n && typeof window.i18n.translatePage === 'function') {
            window.i18n.translatePage();
        }
    }
}

customElements.define('leaf-forgot-password', LeafForgotPassword);
