import{A as d,U as l,R as c,a as u}from"./index-GEYqfnsF.js";import{V as n}from"./Validators-CEwuzbcK.js";class m{constructor(){this.viewName="ResetPasswordView",this.authService=new d,this.isSubmitting=!1,this.resetToken=null,this.tokenValid=!1,this.form=null}async render(){return this.extractTokenFromURL(),this.resetToken?`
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
                            <h1 class="auth-title">Nueva contraseña</h1>
                            <p class="auth-subtitle">
                                Establece una nueva contraseña segura para tu cuenta
                            </p>
                        </div>

                        <!-- Formulario -->
                        <form id="reset-password-form" class="auth-form" novalidate>
                            <!-- Nueva Contraseña -->
                            <div class="form-field">
                                <label for="nuevaContrasena" class="form-field__label">
                                    Nueva contraseña *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="password"
                                        id="nuevaContrasena"
                                        name="nuevaContrasena"
                                        class="form-field__input"
                                        placeholder="Tu nueva contraseña"
                                        autocomplete="new-password"
                                        required
                                        aria-describedby="nuevaContrasena-error nuevaContrasena-help"
                                    />
                                    <button
                                        type="button"
                                        class="form-field__toggle-password"
                                        aria-label="Mostrar contraseña"
                                        tabindex="-1"
                                    >
                                        <svg class="toggle-password__icon--hide" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                        </svg>
                                        <svg class="toggle-password__icon--show hidden" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                                        </svg>
                                    </button>
                                </div>
                                <div id="nuevaContrasena-help" class="form-field__help">
                                    Mínimo 8 caracteres, incluye mayúscula, número y carácter especial
                                </div>
                                <div id="nuevaContrasena-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Confirmar Nueva Contraseña -->
                            <div class="form-field">
                                <label for="confirmarContrasena" class="form-field__label">
                                    Confirmar nueva contraseña *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="password"
                                        id="confirmarContrasena"
                                        name="confirmarContrasena"
                                        class="form-field__input"
                                        placeholder="Repite tu nueva contraseña"
                                        autocomplete="new-password"
                                        required
                                        aria-describedby="confirmarContrasena-error"
                                    />
                                    <button
                                        type="button"
                                        class="form-field__toggle-password"
                                        aria-label="Mostrar contraseña"
                                        tabindex="-1"
                                    >
                                        <svg class="toggle-password__icon--hide" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                        </svg>
                                        <svg class="toggle-password__icon--show hidden" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                                        </svg>
                                    </button>
                                </div>
                                <div id="confirmarContrasena-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Botón Submit -->
                            <button
                                type="submit"
                                id="reset-submit"
                                class="btn btn--primary btn--full btn--disabled"
                                disabled
                            >
                                <span class="btn__text">Actualizar contraseña</span>
                                <span class="btn__spinner hidden">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                                        <path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" class="spinner-path"/>
                                    </svg>
                                </span>
                            </button>

                            <!-- Mensaje de error global -->
                            <div id="reset-error" class="auth-error hidden" role="alert"></div>
                        </form>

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
        `:this.renderInvalidTokenState()}renderInvalidTokenState(){return`
            <div class="auth-view">
                <div class="auth-container">
                    <div class="auth-card">
                        <div class="auth-error-state">
                            <div class="auth-error-state__icon">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                                </svg>
                            </div>
                            <h2 class="auth-error-state__title">Enlace inválido o caducado</h2>
                            <p class="auth-error-state__message">
                                El enlace de recuperación de contraseña no es válido o ha expirado.
                                Los enlaces de recuperación son válidos por 1 hora solamente.
                            </p>
                            <div class="auth-error-state__actions">
                                <a href="/forgot-password" class="btn btn--primary btn--full" data-route="/forgot-password">
                                    Solicitar nuevo enlace
                                </a>
                                <a href="/login" class="btn btn--outline btn--full" data-route="/login">
                                    Volver al inicio de sesión
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `}extractTokenFromURL(){const e=new URLSearchParams(window.location.search);if(this.resetToken=e.get("token"),!this.resetToken){const t=window.location.hash.substring(1),a=new URLSearchParams(t);this.resetToken=a.get("token")}}setupEventListeners(){this.resetToken&&(this.form=document.getElementById("reset-password-form"),this.form&&(this.setupFormValidation(),this.form.addEventListener("submit",e=>this.handleSubmit(e)),this.setupPasswordToggles(),setTimeout(()=>{const e=document.getElementById("nuevaContrasena");e&&e.focus()},100)))}setupFormValidation(){const e=n.getResetPasswordValidators(this.form);n.setupForm(this.form,e),this.form.querySelectorAll("input").forEach(a=>{a.addEventListener("input",()=>{this.clearGlobalError()})})}setupPasswordToggles(){document.querySelectorAll(".form-field__toggle-password").forEach(t=>{const a=t.closest(".form-field"),o=a==null?void 0:a.querySelector('input[type="password"], input[type="text"]');o&&t.addEventListener("click",()=>{const r=o.type==="password",s=t.querySelector(".toggle-password__icon--hide"),i=t.querySelector(".toggle-password__icon--show");o.type=r?"text":"password",t.setAttribute("aria-label",r?"Ocultar contraseña":"Mostrar contraseña"),s&&i&&(s.classList.toggle("hidden",r),i.classList.toggle("hidden",!r))})})}async handleSubmit(e){if(e.preventDefault(),this.isSubmitting)return;const t=n.getResetPasswordValidators(this.form);if(!n.validateForm(this.form,t).isValid){const s=this.form.querySelector(".form-field__input--error");s&&s.focus();return}const r=new FormData(this.form).get("nuevaContrasena");try{this.setSubmittingState(!0),this.clearGlobalError();const s=await this.authService.resetPassword(this.resetToken,r);s.success?(l.showToast(s.message,"success"),setTimeout(()=>{window.location.href=`${c.LOGIN}?message=${encodeURIComponent("Contraseña actualizada. Inicia sesión con tu nueva contraseña")}&type=success`},u.REDIRECT_DELAY)):(this.showGlobalError(s.message),(s.message.includes("inválido")||s.message.includes("caducado"))&&setTimeout(()=>{this.resetToken=null,window.location.reload()},2e3))}catch(s){console.error("❌ Error restableciendo contraseña:",s),this.showGlobalError("Error inesperado. Inténtalo de nuevo")}finally{this.setSubmittingState(!1)}}setSubmittingState(e){var s;this.isSubmitting=e;const t=document.getElementById("reset-submit"),a=t==null?void 0:t.querySelector(".btn__text"),o=t==null?void 0:t.querySelector(".btn__spinner");t&&a&&o&&(t.disabled=e,t.classList.toggle("btn--loading",e),a.classList.toggle("hidden",e),o.classList.toggle("hidden",!e));const r=(s=this.form)==null?void 0:s.querySelectorAll("input, button");r==null||r.forEach(i=>{i.type!=="submit"&&(i.disabled=e)})}showGlobalError(e){const t=document.getElementById("reset-error");t&&(t.textContent=e,t.classList.remove("hidden"),l.announceToScreenReader(e))}clearGlobalError(){const e=document.getElementById("reset-error");e&&(e.textContent="",e.classList.add("hidden"))}async afterRender(){this.resetToken}async validateToken(){try{this.tokenValid=!0}catch(e){console.error("❌ Error validando token:",e),this.tokenValid=!1,setTimeout(()=>{this.resetToken=null,window.location.reload()},1e3)}}destroy(){this.isSubmitting=!1,this.resetToken=null,this.tokenValid=!1,this.form&&n.clearFormValidation(this.form),console.log("🧹 ResetPasswordView destruida")}}export{m as default};
