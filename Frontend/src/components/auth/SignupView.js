// src/components/auth/SignupView.js - 📝 REGISTRO DE USUARIO

import { AuthService } from '../../services/AuthService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { Validators } from '../../utils/Validators.js';
import { ROUTES, UI_CONFIG } from '../../config/config.js';

/**
 * 📝 Vista de registro de usuario
 * - Formulario de registro completo
 * - Validación en tiempo real
 * - Confirmación de contraseña
 * - Manejo de errores específicos
 */
export default class SignupView {
    constructor() {
        this.viewName = 'SignupView';
        this.authService = new AuthService();
        this.isSubmitting = false;
        this.form = null;
    }

    /**
     * 🎨 RENDERIZAR VISTA
     */
    async render() {
        return `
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
        `;
    }

    /**
     * 🎯 CONFIGURAR EVENT LISTENERS
     */
    setupEventListeners() {
        this.form = document.getElementById('signup-form');
        if (!this.form) return;

        // Configurar validación en tiempo real
        this.setupFormValidation();

        // Manejar envío del formulario
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Toggle contraseñas
        this.setupPasswordToggles();

        // Auto-focus al primer campo
        setTimeout(() => {
            const nombresInput = document.getElementById('nombres');
            if (nombresInput) nombresInput.focus();
        }, 100);
    }

    /**
     * ✅ CONFIGURAR VALIDACIÓN DEL FORMULARIO
     */
    setupFormValidation() {
        const validators = Validators.getSignupValidators(this.form);
        Validators.setupForm(this.form, validators);

        // Limpiar error global cuando el usuario escribe
        const inputs = this.form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.clearGlobalError();
            });
        });
    }

    /**
     * 👁️ CONFIGURAR TOGGLE DE CONTRASEÑAS
     */
    setupPasswordToggles() {
        const toggleButtons = document.querySelectorAll('.form-field__toggle-password');
        
        toggleButtons.forEach(toggleBtn => {
            const container = toggleBtn.closest('.form-field');
            const passwordInput = container?.querySelector('input[type="password"], input[type="text"]');
            
            if (passwordInput) {
                toggleBtn.addEventListener('click', () => {
                    const isPassword = passwordInput.type === 'password';
                    const hideIcon = toggleBtn.querySelector('.toggle-password__icon--hide');
                    const showIcon = toggleBtn.querySelector('.toggle-password__icon--show');

                    passwordInput.type = isPassword ? 'text' : 'password';
                    toggleBtn.setAttribute('aria-label', isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña');
                    
                    if (hideIcon && showIcon) {
                        hideIcon.classList.toggle('hidden', isPassword);
                        showIcon.classList.toggle('hidden', !isPassword);
                    }
                });
            }
        });
    }

    /**
     * 📤 MANEJAR ENVÍO DEL FORMULARIO
     */
    async handleSubmit(e) {
        e.preventDefault();
        
        if (this.isSubmitting) return;

        // Validar formulario
        const validators = Validators.getSignupValidators(this.form);
        const validation = Validators.validateForm(this.form, validators);
        
        if (!validation.isValid) {
            const firstErrorField = this.form.querySelector('.form-field__input--error');
            if (firstErrorField) {
                firstErrorField.focus();
            }
            return;
        }

        // Obtener datos del formulario
        const formData = new FormData(this.form);
        const userData = {
            nombres: formData.get('nombres').trim(),
            apellidos: formData.get('apellidos').trim(),
            edad: formData.get('edad'),
            correo: formData.get('correo').trim(),
            contrasena: formData.get('contrasena')
        };

        try {
            this.setSubmittingState(true);
            this.clearGlobalError();

            // Realizar registro
            const result = await this.authService.register(userData);

            if (result.success) {
                // Registro exitoso
                UIUtils.showToast(result.message, 'success');
                
                // Redireccionar a login
                setTimeout(() => {
                    window.location.href = `${ROUTES.LOGIN}?from=signup`;
                }, UI_CONFIG.REDIRECT_DELAY);

            } else {
                // Error en registro
                this.showGlobalError(result.message);
            }

        } catch (error) {
            console.error('❌ Error inesperado en registro:', error);
            this.showGlobalError('Error inesperado. Inténtalo de nuevo');
        } finally {
            this.setSubmittingState(false);
        }
    }

    /**
     * 🔄 ESTABLECER ESTADO DE ENVÍO
     */
    setSubmittingState(isSubmitting) {
        this.isSubmitting = isSubmitting;
        
        const submitBtn = document.getElementById('signup-submit');
        const btnText = submitBtn?.querySelector('.btn__text');
        const btnSpinner = submitBtn?.querySelector('.btn__spinner');
        
        if (submitBtn && btnText && btnSpinner) {
            submitBtn.disabled = isSubmitting;
            submitBtn.classList.toggle('btn--loading', isSubmitting);
            
            btnText.classList.toggle('hidden', isSubmitting);
            btnSpinner.classList.toggle('hidden', !isSubmitting);
            
            if (isSubmitting) {
                btnText.textContent = '';
            } else {
                btnText.textContent = 'Crear cuenta';
            }
        }

        // Deshabilitar campos del formulario
        const inputs = this.form?.querySelectorAll('input, button');
        inputs?.forEach(input => {
            if (input.type !== 'submit') {
                input.disabled = isSubmitting;
            }
        });
    }

    /**
     * ⚠️ MOSTRAR ERROR GLOBAL
     */
    showGlobalError(message) {
        const errorElement = document.getElementById('signup-error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
            
            UIUtils.announceToScreenReader(message);
        }
    }

    /**
     * 🧹 LIMPIAR ERROR GLOBAL
     */
    clearGlobalError() {
        const errorElement = document.getElementById('signup-error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
        }
    }

    /**
     * 🧹 LIMPIAR RECURSOS
     */
    destroy() {
        this.isSubmitting = false;
        
        if (this.form) {
            Validators.clearFormValidation(this.form);
        }
        
        console.log('🧹 SignupView destruida');
    }
}