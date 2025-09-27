// src/utils/UIUtils.js - 🎨 UTILIDADES COMPLETAS PARA LA UI

import { UI_CONFIG } from '../config/config.js';
import { DateUtils } from './DateUtils.js';

export class UIUtils {
    /**
     * 🔄 SPINNERS Y LOADING
     */
    static showSpinner() {
        const spinner = document.getElementById('global-spinner');
        if (spinner) {
            spinner.classList.remove('hidden');
        }
    }

    static hideSpinner() {
        const spinner = document.getElementById('global-spinner');
        if (spinner) {
            spinner.classList.add('hidden');
        }
    }

    static async withSpinner(asyncFunction, minDelay = UI_CONFIG.SPINNER_DELAY) {
        this.showSpinner();
        const startTime = Date.now();
        
        try {
            const result = await asyncFunction();
            
            // Asegurar delay mínimo para evitar flashing
            const elapsed = Date.now() - startTime;
            if (elapsed < minDelay) {
                await this.delay(minDelay - elapsed);
            }
            
            return result;
        } finally {
            this.hideSpinner();
        }
    }

    /**
     * 🍞 TOAST NOTIFICATIONS
     */
    static showToast(message, type = 'info', duration = UI_CONFIG.TOAST_DURATION) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        
        const icon = this.getToastIcon(type);
        
        toast.innerHTML = `
            <div class="toast__content">
                <div class="toast__icon">${icon}</div>
                <div class="toast__message">${message}</div>
            </div>
            <button class="toast__close" aria-label="Cerrar notificación">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
            </button>
        `;

        // Agregar al container
        container.appendChild(toast);

        // Animar entrada
        requestAnimationFrame(() => {
            toast.classList.add('toast--show');
        });

        // Auto-remove
        const autoRemove = setTimeout(() => {
            this.removeToast(toast);
        }, duration);

        // Close button
        const closeBtn = toast.querySelector('.toast__close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeToast(toast);
        });

        // Anunciar a screen readers
        this.announceToScreenReader(message);
    }

    static getToastIcon(type) {
        const icons = {
            success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
            </svg>`,
            error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>`,
            warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>`,
            info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>`
        };
        return icons[type] || icons.info;
    }

    static removeToast(toast) {
        if (!toast || !toast.parentNode) return;
        
        toast.classList.add('toast--hide');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    /**
     * 🪟 MODALS
     */
    static showModal(content, options = {}) {
        const container = document.getElementById('modal-container');
        if (!container) return null;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal__header">
                    <h3 id="modal-title" class="modal__title">${options.title || 'Modal'}</h3>
                    <button class="modal__close" aria-label="Cerrar modal">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                        </svg>
                    </button>
                </div>
                <div class="modal__body">
                    ${content}
                </div>
            </div>
        `;

        container.appendChild(modal);

        // Focus management
        const modalEl = modal.querySelector('.modal');
        const firstFocusable = modalEl.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        
        // Animar entrada
        requestAnimationFrame(() => {
            modal.classList.add('modal-overlay--show');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        });

        // Event listeners
        const closeBtn = modal.querySelector('.modal__close');
        closeBtn.addEventListener('click', () => {
            this.closeModal(modal);
        });

        // Cerrar con Escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                this.closeModal(modal);
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        // Cerrar clickeando fuera (si está habilitado)
        if (options.closeOnOverlayClick !== false) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
        }

        return modal;
    }

    static closeModal(modal) {
        if (!modal || !modal.parentNode) return;
        
        modal.classList.add('modal-overlay--hide');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, UI_CONFIG.MODAL_TRANSITION);
    }

    /**
     * 🪟 Modal de confirmación
     */
    static showConfirmModal(message, options = {}) {
        return new Promise((resolve) => {
            const content = `
                <div class="confirm-modal">
                    <p class="confirm-modal__message">${message}</p>
                    <div class="confirm-modal__actions">
                        <button class="btn btn--secondary" data-action="cancel">
                            ${options.cancelText || 'Cancelar'}
                        </button>
                        <button class="btn btn--danger" data-action="confirm">
                            ${options.confirmText || 'Confirmar'}
                        </button>
                    </div>
                </div>
            `;

            const modal = this.showModal(content, {
                title: options.title || 'Confirmar acción',
                closeOnOverlayClick: false
            });

            // Event listeners para botones
            modal.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'confirm') {
                    resolve(true);
                    this.closeModal(modal);
                } else if (action === 'cancel') {
                    resolve(false);
                    this.closeModal(modal);
                }
            });
        });
    }

    /**
     * ✅ VALIDACIONES DE FORMULARIO
     */
    static validateField(input, validators) {
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';

        for (const validator of validators) {
            const result = validator(value);
            if (!result.isValid) {
                isValid = false;
                errorMessage = result.message;
                break;
            }
        }

        this.updateFieldUI(input, isValid, errorMessage);
        return isValid;
    }

    static updateFieldUI(input, isValid, errorMessage = '') {
        const container = input.closest('.form-field');
        if (!container) return;

        const errorElement = container.querySelector('.form-field__error');
        
        // Limpiar clases previas
        input.classList.remove('form-field__input--error', 'form-field__input--valid');
        
        if (isValid) {
            if (input.value.trim()) {
                input.classList.add('form-field__input--valid');
            }
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.add('hidden');
            }
        } else {
            input.classList.add('form-field__input--error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.classList.remove('hidden');
                errorElement.setAttribute('aria-live', 'polite');
            }
        }
    }

    static validateForm(form, fieldValidators) {
        let isFormValid = true;
        const results = {};

        for (const [fieldName, validators] of Object.entries(fieldValidators)) {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                const isFieldValid = this.validateField(field, validators);
                results[fieldName] = isFieldValid;
                if (!isFieldValid) {
                    isFormValid = false;
                }
            }
        }

        return { isValid: isFormValid, fieldResults: results };
    }

    /**
     * 🔄 UTILIDADES GENERALES
     */
    static async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    static debounce(func, delay) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }

    static throttle(func, delay) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, delay);
            }
        };
    }

    /**
     * 📱 RESPONSIVE UTILITIES
     */
    static isMobile() {
        return window.innerWidth <= UI_CONFIG.BREAKPOINTS.MOBILE;
    }

    static isTablet() {
        return window.innerWidth <= UI_CONFIG.BREAKPOINTS.TABLET && 
               window.innerWidth > UI_CONFIG.BREAKPOINTS.MOBILE;
    }

    static isDesktop() {
        return window.innerWidth > UI_CONFIG.BREAKPOINTS.TABLET;
    }

    /**
     * 📄 SCROLL UTILITIES
     */
    static scrollToTop(smooth = true) {
        window.scrollTo({
            top: 0,
            behavior: smooth ? 'smooth' : 'auto'
        });
    }

    static scrollIntoView(element, options = {}) {
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
                ...options
            });
        }
    }

    /**
     * 📊 ERROR HANDLING
     */
    static getErrorMessage(error, defaultMessage = 'Ha ocurrido un error') {
        // Error del servidor con respuesta
        if (error?.response?.data?.message) {
            return error.response.data.message;
        }
        
        // Error con mensaje directo
        if (error?.message) {
            return error.message;
        }
        
        // Error de red
        if (error?.code === 'NETWORK_ERROR') {
            return 'Error de conexión. Verifica tu internet';
        }
        
        return defaultMessage;
    }

    /**
     * ♿ ACCESIBILIDAD
     */
    static announceToScreenReader(message) {
        const announcer = document.createElement('div');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        announcer.textContent = message;
        
        document.body.appendChild(announcer);
        
        setTimeout(() => {
            if (announcer.parentNode) {
                document.body.removeChild(announcer);
            }
        }, 1000);
    }

    static setFocusTo(selector) {
        const element = typeof selector === 'string' ? 
            document.querySelector(selector) : selector;
        
        if (element && typeof element.focus === 'function') {
            element.focus();
        }
    }

    /**
     * 🎨 FORMATO Y DISPLAY
     */
    static formatDate(date) {
        return DateUtils.formatDate(date);
    }

    static formatDateTime(date) {
        return DateUtils.formatDateTime(date);
    }

    static formatTaskStatus(status) {
        const statusMap = {
            pendiente: 'Por hacer',
            en_progreso: 'Haciendo',
            terminada: 'Hecho'
        };
        return statusMap[status] || status;
    }

    /**
     * 🎯 CLASE CSS HELPERS
     */
    static addClass(element, className) {
        if (element) element.classList.add(className);
    }

    static removeClass(element, className) {
        if (element) element.classList.remove(className);
    }

    static toggleClass(element, className) {
        if (element) element.classList.toggle(className);
    }

    /**
     * 🔍 DOM UTILITIES
     */
    static createElement(tag, attributes = {}, content = '') {
        const element = document.createElement(tag);
        
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else {
                element.setAttribute(key, value);
            }
        });
        
        if (content) {
            element.innerHTML = content;
        }
        
        return element;
    }

    static empty(element) {
        if (element) {
            element.innerHTML = '';
        }
    }
}