// src/components/auth/ResetPasswordView.js - 🔒 RESTABLECER CONTRASEÑA

import { AuthService } from '../../services/AuthService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { Validators } from '../../utils/Validators.js';
import { ROUTES, UI_CONFIG } from '../../config/config.js';

/**
 * 🔒 Vista de restablecimiento de contraseña
 * - Formulario para nueva contraseña
 * - Validación de token de reset
 * - Confirmación de contraseña
 * - Redirección automática
 */
export default class ResetPasswordView {
    constructor() {
        this.viewName = 'ResetPasswordView';
        this.authService = new AuthService();
        this.isSubmitting = false;
        this.resetToken = null;
        this.tokenValid = false;
        this.form = null;
    }

    /**
     * 🎨 RENDERIZAR VISTA
     */
    async render() {
        // Extraer token de la URL
        this.extractTokenFromURL();

        if (!this.resetToken) {
            return this.renderInvalidTokenState();
        }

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
        `;
    }

    /**
     * ❌ RENDERIZAR ESTADO DE TOKEN INVÁLIDO
     */
    renderInvalidTokenState() {
        return `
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
        `;
    }

    /**
     * 🔗 EXTRAER TOKEN DE LA URL
     */
    extractTokenFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        this.resetToken = urlParams.get('token');
        
        if (!this.resetToken) {
            // También verificar en hash (algunas implementaciones lo usan)
            const hash = window.location.hash.substring(1);
            const hashParams = new URLSearchParams(hash);
            this.resetToken = hashParams.get('token');
        }
    }

    /**
     * 🎯 CONFIGURAR EVENT LISTENERS
     */
    setupEventListeners() {
        if (!this.resetToken) return;

        this.form = document.getElementById('reset-password-form');
        if (!this.form) return;

        // Configurar validación
        this.setupFormValidation();

        // Manejar envío
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Toggle contraseñas
        this.setupPasswordToggles();

        // Auto-focus
        setTimeout(() => {
            const passwordInput = document.getElementById('nuevaContrasena');
            if (passwordInput) passwordInput.focus();
        }, 100);
    }

    /**
     * ✅ CONFIGURAR VALIDACIÓN
     */
    setupFormValidation() {
        const validators = Validators.getResetPasswordValidators(this.form);
        Validators.setupForm(this.form, validators);

        // Limpiar error global al escribir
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
        const validators = Validators.getResetPasswordValidators(this.form);
        const validation = Validators.validateForm(this.form, validators);
        
        if (!validation.isValid) {
            const firstErrorField = this.form.querySelector('.form-field__input--error');
            if (firstErrorField) {
                firstErrorField.focus();
            }
            return;
        }

        // Obtener nueva contraseña
        const formData = new FormData(this.form);
        const newPassword = formData.get('nuevaContrasena');

        try {
            this.setSubmittingState(true);
            this.clearGlobalError();

            // Restablecer contraseña
            const result = await this.authService.resetPassword(this.resetToken, newPassword);

            if (result.success) {
                // Éxito - mostrar mensaje y redireccionar
                UIUtils.showToast(result.message, 'success');
                
                setTimeout(() => {
                    window.location.href = `${ROUTES.LOGIN}?message=${encodeURIComponent('Contraseña actualizada. Inicia sesión con tu nueva contraseña')}&type=success`;
                }, UI_CONFIG.REDIRECT_DELAY);

            } else {
                // Error - mostrar mensaje
                this.showGlobalError(result.message);
                
                // Si el token es inválido, recargar la página para mostrar el estado de error
                if (result.message.includes('inválido') || result.message.includes('caducado')) {
                    setTimeout(() => {
                        this.resetToken = null;
                        window.location.reload();
                    }, 2000);
                }
            }

        } catch (error) {
            console.error('❌ Error restableciendo contraseña:', error);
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
        
        const submitBtn = document.getElementById('reset-submit');
        const btnText = submitBtn?.querySelector('.btn__text');
        const btnSpinner = submitBtn?.querySelector('.btn__spinner');
        
        if (submitBtn && btnText && btnSpinner) {
            submitBtn.disabled = isSubmitting;
            submitBtn.classList.toggle('btn--loading', isSubmitting);
            
            btnText.classList.toggle('hidden', isSubmitting);
            btnSpinner.classList.toggle('hidden', !isSubmitting);
        }

        // Deshabilitar campos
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
        const errorElement = document.getElementById('reset-error');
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
        const errorElement = document.getElementById('reset-error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
        }
    }

    /**
     * 🎯 POST-RENDER
     */
    async afterRender() {
        // Si no hay token, no hacer nada más
        if (!this.resetToken) {
            return;
        }

        // Opcionalmente, verificar token con el backend
        // await this.validateToken();
    }

    /**
     * ✅ VALIDAR TOKEN CON BACKEND (opcional)
     */
    async validateToken() {
        try {
            // Este endpoint tendría que implementarse en tu backend
            // const response = await this.authService.validateResetToken(this.resetToken);
            // this.tokenValid = response.success;
            
            // Por ahora asumimos que el token es válido si existe
            this.tokenValid = true;
            
        } catch (error) {
            console.error('❌ Error validando token:', error);
            this.tokenValid = false;
            
            // Recargar para mostrar estado de error
            setTimeout(() => {
                this.resetToken = null;
                window.location.reload();
            }, 1000);
        }
    }

    /**
     * 🧹 LIMPIAR RECURSOS
     */
    destroy() {
        this.isSubmitting = false;
        this.resetToken = null;
        this.tokenValid = false;
        
        if (this.form) {
            Validators.clearFormValidation(this.form);
        }
        
        console.log('🧹 ResetPasswordView destruida');
    }
}