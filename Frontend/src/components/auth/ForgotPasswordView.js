// src/components/auth/ForgotPasswordView.js - 🔄 RECUPERAR CONTRASEÑA

import { AuthService } from '../../services/AuthService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { Validators } from '../../utils/Validators.js';
import { ROUTES, UI_CONFIG } from '../../config/config.js';

/**
 * 🔄 Vista de recuperación de contraseña
 * - Formulario para solicitar reset de contraseña
 * - Validación de email
 * - Manejo de estados de envío
 * - Feedback visual del proceso
 */
export default class ForgotPasswordView {
    constructor() {
        this.viewName = 'ForgotPasswordView';
        this.authService = new AuthService();
        this.isSubmitting = false;
        this.emailSent = false;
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
        `;
    }

    /**
     * 📝 RENDERIZAR FORMULARIO
     */
    renderForm() {
        if (this.emailSent) {
            return this.renderSuccessState();
        }

        return `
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
        `;
    }

    /**
     * ✅ RENDERIZAR ESTADO DE ÉXITO
     */
    renderSuccessState() {
        return `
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
        `;
    }

    /**
     * 🎯 CONFIGURAR EVENT LISTENERS
     */
    setupEventListeners() {
        if (this.emailSent) {
            this.setupSuccessEventListeners();
        } else {
            this.setupFormEventListeners();
        }
    }

    /**
     * 📝 CONFIGURAR EVENTS DEL FORMULARIO
     */
    setupFormEventListeners() {
        this.form = document.getElementById('forgot-password-form');
        if (!this.form) return;

        // Configurar validación
        this.setupFormValidation();

        // Manejar envío
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Auto-focus
        setTimeout(() => {
            const emailInput = document.getElementById('correo');
            if (emailInput) emailInput.focus();
        }, 100);
    }

    /**
     * ✅ CONFIGURAR EVENTS DEL ESTADO DE ÉXITO
     */
    setupSuccessEventListeners() {
        const resendBtn = document.getElementById('resend-email');
        if (resendBtn) {
            resendBtn.addEventListener('click', () => this.handleResendEmail());
        }
    }

    /**
     * ✅ CONFIGURAR VALIDACIÓN
     */
    setupFormValidation() {
        const validators = Validators.getForgotPasswordValidators();
        Validators.setupForm(this.form, validators);

        // Limpiar error global al escribir
        const emailInput = document.getElementById('correo');
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                this.clearGlobalError();
            });
        }
    }

    /**
     * 📤 MANEJAR ENVÍO DEL FORMULARIO
     */
    async handleSubmit(e) {
        e.preventDefault();
        
        if (this.isSubmitting) return;

        // Validar formulario
        const validators = Validators.getForgotPasswordValidators();
        const validation = Validators.validateForm(this.form, validators);
        
        if (!validation.isValid) {
            const emailInput = document.getElementById('correo');
            if (emailInput) emailInput.focus();
            return;
        }

        // Obtener email
        const formData = new FormData(this.form);
        const email = formData.get('correo').trim();

        try {
            this.setSubmittingState(true);
            this.clearGlobalError();

            // Solicitar recuperación
            const result = await this.authService.requestPasswordReset(email);

            if (result.success) {
                // Cambiar a estado de éxito
                this.emailSent = true;
                this.updateFormContainer();
                this.setupSuccessEventListeners();
                
                UIUtils.showToast(result.message, 'success');

            } else {
                // Mostrar error
                this.showGlobalError(result.message);
            }

        } catch (error) {
            console.error('❌ Error solicitando recuperación:', error);
            this.showGlobalError('Error inesperado. Inténtalo de nuevo');
        } finally {
            this.setSubmittingState(false);
        }
    }

    /**
     * 🔄 MANEJAR REENVÍO DE EMAIL
     */
    async handleResendEmail() {
        const resendBtn = document.getElementById('resend-email');
        if (!resendBtn) return;

        // Obtener email del estado previo o solicitar
        const email = this.lastEmail || prompt('Confirma tu correo electrónico:');
        if (!email) return;

        try {
            // Deshabilitar botón temporalmente
            resendBtn.disabled = true;
            resendBtn.textContent = 'Enviando...';

            const result = await this.authService.requestPasswordReset(email);
            
            if (result.success) {
                UIUtils.showToast('Correo reenviado correctamente', 'success');
                
                // Countdown para reenvío
                this.startResendCountdown(resendBtn);
            } else {
                UIUtils.showToast(result.message, 'error');
                resendBtn.disabled = false;
                resendBtn.textContent = 'Reenviar correo';
            }

        } catch (error) {
            console.error('❌ Error reenviando correo:', error);
            UIUtils.showToast('Error reenviando correo', 'error');
            resendBtn.disabled = false;
            resendBtn.textContent = 'Reenviar correo';
        }
    }

    /**
     * ⏱️ COUNTDOWN PARA REENVÍO
     */
    startResendCountdown(button, seconds = 60) {
        let countdown = seconds;
        
        const updateButton = () => {
            if (countdown > 0) {
                button.textContent = `Reenviar en ${countdown}s`;
                button.disabled = true;
                countdown--;
                setTimeout(updateButton, 1000);
            } else {
                button.textContent = 'Reenviar correo';
                button.disabled = false;
            }
        };
        
        updateButton();
    }

    /**
     * 🔄 ACTUALIZAR CONTENEDOR DEL FORMULARIO
     */
    updateFormContainer() {
        const container = document.getElementById('forgot-password-form-container');
        if (container) {
            container.innerHTML = this.renderForm();
        }
    }

    /**
     * 🔄 ESTABLECER ESTADO DE ENVÍO
     */
    setSubmittingState(isSubmitting) {
        this.isSubmitting = isSubmitting;
        
        const submitBtn = document.getElementById('forgot-submit');
        const btnText = submitBtn?.querySelector('.btn__text');
        const btnSpinner = submitBtn?.querySelector('.btn__spinner');
        
        if (submitBtn && btnText && btnSpinner) {
            submitBtn.disabled = isSubmitting;
            submitBtn.classList.toggle('btn--loading', isSubmitting);
            
            btnText.classList.toggle('hidden', isSubmitting);
            btnSpinner.classList.toggle('hidden', !isSubmitting);
        }

        // Deshabilitar campo email
        const emailInput = document.getElementById('correo');
        if (emailInput) {
            emailInput.disabled = isSubmitting;
            if (isSubmitting) {
                this.lastEmail = emailInput.value.trim();
            }
        }
    }

    /**
     * ⚠️ MOSTRAR ERROR GLOBAL
     */
    showGlobalError(message) {
        const errorElement = document.getElementById('forgot-error');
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
        const errorElement = document.getElementById('forgot-error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
        }
    }

    /**
     * 🎯 POST-RENDER
     */
    async afterRender() {
        // Verificar si hay parámetros en la URL
        const urlParams = new URLSearchParams(window.location.search);
        const email = urlParams.get('email');
        
        if (email && !this.emailSent) {
            // Pre-llenar email si viene en la URL
            setTimeout(() => {
                const emailInput = document.getElementById('correo');
                if (emailInput) {
                    emailInput.value = decodeURIComponent(email);
                    emailInput.dispatchEvent(new Event('input'));
                }
            }, 100);
        }
    }

    /**
     * 🧹 LIMPIAR RECURSOS
     */
    destroy() {
        this.isSubmitting = false;
        this.emailSent = false;
        this.lastEmail = null;
        
        if (this.form) {
            Validators.clearFormValidation(this.form);
        }
        
        console.log('🧹 ForgotPasswordView destruida');
    }
}