import{A as c,U as l,R as d,a as u}from"./index-GEYqfnsF.js";import{V as n}from"./Validators-CEwuzbcK.js";class g{constructor(){this.viewName="LoginView",this.authService=new c,this.isSubmitting=!1,this.form=null}async render(){return`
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
                            <h1 class="auth-title">Iniciar sesión</h1>
                            <p class="auth-subtitle">
                                Accede a tu cuenta para gestionar tus tareas
                            </p>
                        </div>

                        <!-- Formulario -->
                        <form id="login-form" class="auth-form" novalidate>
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
                                        aria-describedby="correo-error"
                                    />
                                    <div class="form-field__icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                        </svg>
                                    </div>
                                </div>
                                <div id="correo-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Campo Contraseña -->
                            <div class="form-field">
                                <label for="contrasena" class="form-field__label">
                                    Contraseña *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="password"
                                        id="contrasena"
                                        name="contrasena"
                                        class="form-field__input"
                                        placeholder="Tu contraseña"
                                        autocomplete="current-password"
                                        required
                                        aria-describedby="contrasena-error"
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
                                <div id="contrasena-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Enlace recuperar contraseña -->
                            <div class="auth-link-section">
                                <a href="/forgot-password" class="auth-link" data-route="/forgot-password">
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>

                            <!-- Botón Submit -->
                            <button
                                type="submit"
                                id="login-submit"
                                class="btn btn--primary btn--full btn--disabled"
                                disabled
                            >
                                <span class="btn__text">Iniciar sesión</span>
                                <span class="btn__spinner hidden">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                                        <path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" class="spinner-path"/>
                                    </svg>
                                </span>
                            </button>

                            <!-- Mensaje de error global -->
                            <div id="login-error" class="auth-error hidden" role="alert"></div>
                        </form>

                        <!-- Footer -->
                        <div class="auth-footer">
                            <p class="auth-footer__text">
                                ¿No tienes cuenta?
                                <a href="/signup" class="auth-footer__link" data-route="/signup">
                                    Crear cuenta gratis
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `}setupEventListeners(){this.form=document.getElementById("login-form"),this.form&&(this.setupFormValidation(),this.form.addEventListener("submit",e=>this.handleSubmit(e)),this.setupPasswordToggle(),setTimeout(()=>{const e=document.getElementById("correo");e&&e.focus()},100))}setupFormValidation(){const e=n.getLoginValidators();n.setupForm(this.form,e);const t=document.getElementById("correo"),o=document.getElementById("contrasena");t&&t.addEventListener("input",()=>{this.clearGlobalError()}),o&&o.addEventListener("input",()=>{this.clearGlobalError()})}setupPasswordToggle(){const e=document.querySelector(".form-field__toggle-password"),t=document.getElementById("contrasena");e&&t&&e.addEventListener("click",()=>{const o=t.type==="password",s=e.querySelector(".toggle-password__icon--hide"),a=e.querySelector(".toggle-password__icon--show");t.type=o?"text":"password",e.setAttribute("aria-label",o?"Ocultar contraseña":"Mostrar contraseña"),s&&a&&(s.classList.toggle("hidden",o),a.classList.toggle("hidden",!o))})}async handleSubmit(e){if(e.preventDefault(),this.isSubmitting)return;const t=n.getLoginValidators();if(!n.validateForm(this.form,t).isValid){const r=this.form.querySelector(".form-field__input--error");r&&r.focus();return}const s=new FormData(this.form),a={correo:s.get("correo").trim(),contrasena:s.get("contrasena")};try{this.setSubmittingState(!0),this.clearGlobalError();const r=await this.authService.login(a);r.success?(l.showToast(r.message,"success"),window.dispatchEvent(new CustomEvent("auth:loginSuccess",{detail:{user:r.user}})),setTimeout(()=>{window.location.href=d.DASHBOARD},u.REDIRECT_DELAY)):(this.showGlobalError(r.message),setTimeout(()=>{const i=document.getElementById("correo");i&&i.focus()},100))}catch(r){console.error("❌ Error inesperado en login:",r),this.showGlobalError("Error inesperado. Inténtalo de nuevo")}finally{this.setSubmittingState(!1)}}setSubmittingState(e){var r;this.isSubmitting=e;const t=document.getElementById("login-submit"),o=t==null?void 0:t.querySelector(".btn__text"),s=t==null?void 0:t.querySelector(".btn__spinner");t&&o&&s&&(t.disabled=e,t.classList.toggle("btn--loading",e),o.classList.toggle("hidden",e),s.classList.toggle("hidden",!e),e?o.textContent="":o.textContent="Iniciar sesión");const a=(r=this.form)==null?void 0:r.querySelectorAll("input, button");a==null||a.forEach(i=>{i.type!=="submit"&&(i.disabled=e)})}showGlobalError(e){const t=document.getElementById("login-error");t&&(t.textContent=e,t.classList.remove("hidden"),l.announceToScreenReader(e))}clearGlobalError(){const e=document.getElementById("login-error");e&&(e.textContent="",e.classList.add("hidden"))}async afterRender(){const e=new URLSearchParams(window.location.search),t=e.get("message"),o=e.get("type")||"info";t&&(l.showToast(decodeURIComponent(t),o),window.history.replaceState({},document.title,window.location.pathname)),e.get("from")==="signup"&&l.showToast("Cuenta creada correctamente. Inicia sesión","success")}destroy(){this.isSubmitting=!1,this.form&&n.clearFormValidation(this.form),console.log("🧹 LoginView destruida")}}export{g as default};
