import{A as n,U as d,R as c,a as f}from"./index-GEYqfnsF.js";import{V as l}from"./Validators-CEwuzbcK.js";class p{constructor(){this.viewName="SignupView",this.authService=new n,this.isSubmitting=!1,this.form=null}async render(){return`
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
                            <h1 class="auth-title">Crear cuenta</h1>
                            <p class="auth-subtitle">
                                Únete a TodoList y comienza a organizar tus tareas
                            </p>
                        </div>

                        <!-- Formulario -->
                        <form id="signup-form" class="auth-form" novalidate>
                            <!-- Nombres -->
                            <div class="form-field">
                                <label for="nombres" class="form-field__label">
                                    Nombres *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="text"
                                        id="nombres"
                                        name="nombres"
                                        class="form-field__input"
                                        placeholder="Tu nombre"
                                        autocomplete="given-name"
                                        required
                                        maxlength="50"
                                        aria-describedby="nombres-error"
                                    />
                                    <div class="form-field__icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                        </svg>
                                    </div>
                                </div>
                                <div id="nombres-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Apellidos -->
                            <div class="form-field">
                                <label for="apellidos" class="form-field__label">
                                    Apellidos *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="text"
                                        id="apellidos"
                                        name="apellidos"
                                        class="form-field__input"
                                        placeholder="Tu apellido"
                                        autocomplete="family-name"
                                        required
                                        maxlength="50"
                                        aria-describedby="apellidos-error"
                                    />
                                    <div class="form-field__icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                        </svg>
                                    </div>
                                </div>
                                <div id="apellidos-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Edad -->
                            <div class="form-field">
                                <label for="edad" class="form-field__label">
                                    Edad *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="number"
                                        id="edad"
                                        name="edad"
                                        class="form-field__input"
                                        placeholder="Tu edad"
                                        min="13"
                                        max="120"
                                        required
                                        aria-describedby="edad-error edad-help"
                                    />
                                    <div class="form-field__icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5-9H19V1h-2v1H7V1H5v1H4.5C3.11 2 2.01 3.09 2.01 4.5L2 19.5C2 20.91 3.11 22 4.5 22h15c1.39 0 2.5-1.09 2.5-2.5v-15C22 3.09 20.89 2 19.5 2z"/>
                                        </svg>
                                    </div>
                                </div>
                                <div id="edad-help" class="form-field__help">
                                    Debes tener al menos 13 años para crear una cuenta
                                </div>
                                <div id="edad-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Email -->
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

                            <!-- Contraseña -->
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
                                        placeholder="Crea una contraseña segura"
                                        autocomplete="new-password"
                                        required
                                        aria-describedby="contrasena-error contrasena-help"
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
                                <div id="contrasena-help" class="form-field__help">
                                    Mínimo 8 caracteres, incluye mayúscula, número y carácter especial
                                </div>
                                <div id="contrasena-error" class="form-field__error hidden" role="alert"></div>
                            </div>

                            <!-- Confirmar Contraseña -->
                            <div class="form-field">
                                <label for="confirmarContrasena" class="form-field__label">
                                    Confirmar contraseña *
                                </label>
                                <div class="form-field__input-wrapper">
                                    <input
                                        type="password"
                                        id="confirmarContrasena"
                                        name="confirmarContrasena"
                                        class="form-field__input"
                                        placeholder="Repite tu contraseña"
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
                                id="signup-submit"
                                class="btn btn--primary btn--full btn--disabled"
                                disabled
                            >
                                <span class="btn__text">Crear cuenta</span>
                                <span class="btn__spinner hidden">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                                        <path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z" class="spinner-path"/>
                                    </svg>
                                </span>
                            </button>

                            <!-- Mensaje de error global -->
                            <div id="signup-error" class="auth-error hidden" role="alert"></div>
                        </form>

                        <!-- Footer -->
                        <div class="auth-footer">
                            <p class="auth-footer__text">
                                ¿Ya tienes cuenta?
                                <a href="/login" class="auth-footer__link" data-route="/login">
                                    Iniciar sesión
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `}setupEventListeners(){this.form=document.getElementById("signup-form"),this.form&&(this.setupFormValidation(),this.form.addEventListener("submit",e=>this.handleSubmit(e)),this.setupPasswordToggles(),setTimeout(()=>{const e=document.getElementById("nombres");e&&e.focus()},100))}setupFormValidation(){const e=l.getSignupValidators(this.form);l.setupForm(this.form,e),this.form.querySelectorAll("input").forEach(t=>{t.addEventListener("input",()=>{this.clearGlobalError()})})}setupPasswordToggles(){document.querySelectorAll(".form-field__toggle-password").forEach(r=>{const t=r.closest(".form-field"),s=t==null?void 0:t.querySelector('input[type="password"], input[type="text"]');s&&r.addEventListener("click",()=>{const a=s.type==="password",o=r.querySelector(".toggle-password__icon--hide"),i=r.querySelector(".toggle-password__icon--show");s.type=a?"text":"password",r.setAttribute("aria-label",a?"Ocultar contraseña":"Mostrar contraseña"),o&&i&&(o.classList.toggle("hidden",a),i.classList.toggle("hidden",!a))})})}async handleSubmit(e){if(e.preventDefault(),this.isSubmitting)return;const r=l.getSignupValidators(this.form);if(!l.validateForm(this.form,r).isValid){const o=this.form.querySelector(".form-field__input--error");o&&o.focus();return}const s=new FormData(this.form),a={nombres:s.get("nombres").trim(),apellidos:s.get("apellidos").trim(),edad:s.get("edad"),correo:s.get("correo").trim(),contrasena:s.get("contrasena")};try{this.setSubmittingState(!0),this.clearGlobalError();const o=await this.authService.register(a);o.success?(d.showToast(o.message,"success"),setTimeout(()=>{window.location.href=`${c.LOGIN}?from=signup`},f.REDIRECT_DELAY)):this.showGlobalError(o.message)}catch(o){console.error("❌ Error inesperado en registro:",o),this.showGlobalError("Error inesperado. Inténtalo de nuevo")}finally{this.setSubmittingState(!1)}}setSubmittingState(e){var o;this.isSubmitting=e;const r=document.getElementById("signup-submit"),t=r==null?void 0:r.querySelector(".btn__text"),s=r==null?void 0:r.querySelector(".btn__spinner");r&&t&&s&&(r.disabled=e,r.classList.toggle("btn--loading",e),t.classList.toggle("hidden",e),s.classList.toggle("hidden",!e),e?t.textContent="":t.textContent="Crear cuenta");const a=(o=this.form)==null?void 0:o.querySelectorAll("input, button");a==null||a.forEach(i=>{i.type!=="submit"&&(i.disabled=e)})}showGlobalError(e){const r=document.getElementById("signup-error");r&&(r.textContent=e,r.classList.remove("hidden"),d.announceToScreenReader(e))}clearGlobalError(){const e=document.getElementById("signup-error");e&&(e.textContent="",e.classList.add("hidden"))}destroy(){this.isSubmitting=!1,this.form&&l.clearFormValidation(this.form),console.log("🧹 SignupView destruida")}}export{p as default};
