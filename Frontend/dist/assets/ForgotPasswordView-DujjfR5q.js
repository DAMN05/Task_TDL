import{A as l,U as i}from"./index-GEYqfnsF.js";import{V as n}from"./Validators-CEwuzbcK.js";class m{constructor(){this.viewName="ForgotPasswordView",this.authService=new l,this.isSubmitting=!1,this.emailSent=!1,this.form=null}async render(){return`
            <div class="auth-view">
                <div class="auth-container">
                    <div class="auth-card">
                        <!-- Header -->
                        <div class="auth-header">
                            <div class="auth-logo">
                                <a href="/" data-route="/">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
                                    </svg>
                                </a>
                            </div>
                            <h1 class="auth-title">Recuperar contraseña</h1>
                            <p class="auth-subtitle">
                                Te enviaremos un enlace para restablecer tu contraseña
                            </p>
                        </div>

                        <!-- Formulario -->
                        <div id="forgot-password-form-container">
                            ${this.renderForm()}
                        </div>

                        <!-- Footer -->
                        <div class="auth-footer">
                            <p class="auth-footer__text">
                                ¿Recordaste tu contraseña?
                                <a href="/login" class="auth-footer__link" data-route="/login">
                                    Iniciar sesión
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `}renderForm(){return this.emailSent?this.renderSuccessState():`
            <form id="forgot-password-form" class="auth-form" novalidate>
                <!-- Campo Email -->
                <div class="form-field">
                    <label for="correo" class="form-field__label">
                        Correo electrónico *
                    </label>
                    <div class="form-field__input-wrapper">
                        <input
                            type="email"
                            id="correo"
                            name="correo"
                            class="form-field__input"
                            placeholder="ejemplo@correo.com"
                            autocomplete="email"
                            required
                            aria-describedby="correo-error correo-help"
                        />
                        <div class="form-field__icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                            </svg>
                        </div>
                    </div>
                    <div id="correo-help" class="form-field__help">
                        Ingresa el correo asociado a tu cuenta
                    </div>
                    <div id="correo-error" class="form-field__error hidden" role="alert"></div>
                </div>

                <!-- Botón Submit -->
                <button
                    type="submit"
                    id="forgot-submit"
                    class="btn btn--primary btn--full btn--disabled"
                    disabled
                >
                    <span class="btn__text">Enviar enlace de recuperación</span>
                    <span class="btn__spinner hidden">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                            <path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" class="spinner-path"/>
                        </svg>
                    </span>
                </button>

                <!-- Mensaje de error global -->
                <div id="forgot-error" class="auth-error hidden" role="alert"></div>
            </form>
        `}renderSuccessState(){return`
            <div class="auth-success">
                <div class="auth-success__icon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                </div>
                <h2 class="auth-success__title">Correo enviado</h2>
                <p class="auth-success__message">
                    Hemos enviado un enlace de recuperación a tu correo electrónico.
                    Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
                </p>
                <div class="auth-success__actions">
                    <button
                        id="resend-email"
                        class="btn btn--outline btn--full"
                        type="button"
                    >
                        Reenviar correo
                    </button>
                    <a href="/login" class="btn btn--primary btn--full" data-route="/login">
                        Volver al inicio de sesión
                    </a>
                </div>
                <div class="auth-success__note">
                    <p>
                        <strong>¿No encuentras el correo?</strong><br>
                        Revisa tu carpeta de spam o correo no deseado. El enlace será válido por 1 hora.
                    </p>
                </div>
            </div>
        `}setupEventListeners(){this.emailSent?this.setupSuccessEventListeners():this.setupFormEventListeners()}setupFormEventListeners(){this.form=document.getElementById("forgot-password-form"),this.form&&(this.setupFormValidation(),this.form.addEventListener("submit",e=>this.handleSubmit(e)),setTimeout(()=>{const e=document.getElementById("correo");e&&e.focus()},100))}setupSuccessEventListeners(){const e=document.getElementById("resend-email");e&&e.addEventListener("click",()=>this.handleResendEmail())}setupFormValidation(){const e=n.getForgotPasswordValidators();n.setupForm(this.form,e);const t=document.getElementById("correo");t&&t.addEventListener("input",()=>{this.clearGlobalError()})}async handleSubmit(e){if(e.preventDefault(),this.isSubmitting)return;const t=n.getForgotPasswordValidators();if(!n.validateForm(this.form,t).isValid){const s=document.getElementById("correo");s&&s.focus();return}const a=new FormData(this.form).get("correo").trim();try{this.setSubmittingState(!0),this.clearGlobalError();const s=await this.authService.requestPasswordReset(a);s.success?(this.emailSent=!0,this.updateFormContainer(),this.setupSuccessEventListeners(),i.showToast(s.message,"success")):this.showGlobalError(s.message)}catch(s){console.error("❌ Error solicitando recuperación:",s),this.showGlobalError("Error inesperado. Inténtalo de nuevo")}finally{this.setSubmittingState(!1)}}async handleResendEmail(){const e=document.getElementById("resend-email");if(!e)return;const t=this.lastEmail||prompt("Confirma tu correo electrónico:");if(t)try{e.disabled=!0,e.textContent="Enviando...";const r=await this.authService.requestPasswordReset(t);r.success?(i.showToast("Correo reenviado correctamente","success"),this.startResendCountdown(e)):(i.showToast(r.message,"error"),e.disabled=!1,e.textContent="Reenviar correo")}catch(r){console.error("❌ Error reenviando correo:",r),i.showToast("Error reenviando correo","error"),e.disabled=!1,e.textContent="Reenviar correo"}}startResendCountdown(e,t=60){let r=t;const o=()=>{r>0?(e.textContent=`Reenviar en ${r}s`,e.disabled=!0,r--,setTimeout(o,1e3)):(e.textContent="Reenviar correo",e.disabled=!1)};o()}updateFormContainer(){const e=document.getElementById("forgot-password-form-container");e&&(e.innerHTML=this.renderForm())}setSubmittingState(e){this.isSubmitting=e;const t=document.getElementById("forgot-submit"),r=t==null?void 0:t.querySelector(".btn__text"),o=t==null?void 0:t.querySelector(".btn__spinner");t&&r&&o&&(t.disabled=e,t.classList.toggle("btn--loading",e),r.classList.toggle("hidden",e),o.classList.toggle("hidden",!e));const a=document.getElementById("correo");a&&(a.disabled=e,e&&(this.lastEmail=a.value.trim()))}showGlobalError(e){const t=document.getElementById("forgot-error");t&&(t.textContent=e,t.classList.remove("hidden"),i.announceToScreenReader(e))}clearGlobalError(){const e=document.getElementById("forgot-error");e&&(e.textContent="",e.classList.add("hidden"))}async afterRender(){const t=new URLSearchParams(window.location.search).get("email");t&&!this.emailSent&&setTimeout(()=>{const r=document.getElementById("correo");r&&(r.value=decodeURIComponent(t),r.dispatchEvent(new Event("input")))},100)}destroy(){this.isSubmitting=!1,this.emailSent=!1,this.lastEmail=null,this.form&&n.clearFormValidation(this.form),console.log("🧹 ForgotPasswordView destruida")}}export{m as default};
