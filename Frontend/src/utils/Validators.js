// src/utils/Validators.js - ✅ VALIDACIONES COMPLETAS PARA FORMULARIOS

import { VALIDATION_PATTERNS, UI_CONFIG } from '../config/config.js';
import { DateUtils } from './DateUtils.js';

export class Validators {
    /**
     * 🎯 VALIDADORES BÁSICOS
     */
    static required(message = 'Este campo es requerido') {
        return (value) => ({
            isValid: value.length > 0,
            message: value.length === 0 ? message : ''
        });
    }

    static minLength(min, message) {
        return (value) => ({
            isValid: value.length === 0 || value.length >= min,
            message: value.length > 0 && value.length < min ? 
                (message || `Debe tener al menos ${min} caracteres`) : ''
        });
    }

    static maxLength(max, message) {
        return (value) => ({
            isValid: value.length <= max,
            message: value.length > max ? 
                (message || `No puede exceder ${max} caracteres`) : ''
        });
    }

    static pattern(regex, message = 'Formato inválido') {
        return (value) => ({
            isValid: value === '' || regex.test(value),
            message: value !== '' && !regex.test(value) ? message : ''
        });
    }

    /**
     * 📧 VALIDADOR DE EMAIL
     */
    static email(message = 'Ingrese un correo electrónico válido') {
        return (value) => {
            if (value === '') return { isValid: false, message: 'El correo es requerido' };
            
            const isValid = VALIDATION_PATTERNS.EMAIL.test(value);
            return {
                isValid,
                message: !isValid ? message : ''
            };
        };
    }

    /**
     * 🔒 VALIDADOR DE CONTRASEÑA
     */
    static password(message) {
        return (value) => {
            if (value === '') return { isValid: false, message: 'La contraseña es requerida' };
            
            const checks = {
                length: value.length >= VALIDATION_PATTERNS.PASSWORD.MIN_LENGTH,
                uppercase: VALIDATION_PATTERNS.PASSWORD.HAS_UPPERCASE.test(value),
                number: VALIDATION_PATTERNS.PASSWORD.HAS_NUMBER.test(value),
                special: VALIDATION_PATTERNS.PASSWORD.HAS_SPECIAL_CHAR.test(value)
            };
            
            const isValid = Object.values(checks).every(check => check);
            
            if (!isValid && !message) {
                // Generar mensaje específico
                const missing = [];
                if (!checks.length) missing.push('8 caracteres');
                if (!checks.uppercase) missing.push('1 mayúscula');
                if (!checks.number) missing.push('1 número');
                if (!checks.special) missing.push('1 carácter especial');
                
                message = `La contraseña debe tener: ${missing.join(', ')}`;
            }
            
            return {
                isValid,
                message: !isValid ? (message || 'Contraseña inválida') : ''
            };
        };
    }

    /**
     * 🔄 VALIDADOR DE CONFIRMACIÓN DE CONTRASEÑA
     */
    static confirmPassword(passwordField, message = 'Las contraseñas no coinciden') {
        return (value) => {
            const password = passwordField ? passwordField.value : '';
            return {
                isValid: value === password,
                message: value !== password ? message : ''
            };
        };
    }

    /**
     * 🎂 VALIDADOR DE EDAD
     */
    static age(min = 13, max = 120, message) {
        return (value) => {
            if (value === '') return { isValid: false, message: 'La edad es requerida' };
            
            const age = parseInt(value);
            const isValid = !isNaN(age) && age >= min && age <= max;
            
            if (!message) {
                if (isNaN(age)) message = 'Ingrese una edad válida';
                else if (age < min) message = `La edad mínima es ${min} años`;
                else if (age > max) message = `La edad máxima es ${max} años`;
            }
            
            return {
                isValid,
                message: !isValid ? message : ''
            };
        };
    }

    /**
     * 📅 VALIDADOR DE FECHA FUTURA
     */
    static futureDate(message = 'La fecha debe ser futura') {
        return (value) => {
            if (value === '') return { isValid: true, message: '' }; // Opcional por defecto
            
            if (!DateUtils.isValidDate(value)) {
                return { isValid: false, message: 'Fecha inválida' };
            }
            
            const isValid = DateUtils.isFutureDate(value);
            return {
                isValid,
                message: !isValid ? message : ''
            };
        };
    }

    /**
     * 📅 VALIDADOR DE FECHA REQUERIDA FUTURA
     */
    static requiredFutureDate(message = 'La fecha es requerida y debe ser futura') {
        return (value) => {
            if (value === '') return { isValid: false, message: 'La fecha es requerida' };
            
            if (!DateUtils.isValidDate(value)) {
                return { isValid: false, message: 'Fecha inválida' };
            }
            
            const isValid = DateUtils.isFutureDate(value);
            return {
                isValid,
                message: !isValid ? 'La fecha debe ser futura' : ''
            };
        };
    }

    /**
     * ⏰ VALIDADOR DE HORA
     */
    static time(message = 'Formato de hora inválido') {
        return (value) => {
            if (value === '') return { isValid: true, message: '' }; // Opcional
            
            const timePattern = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
            const isValid = timePattern.test(value);
            
            return {
                isValid,
                message: !isValid ? message : ''
            };
        };
    }

    /**
     * 🔢 VALIDADOR NUMÉRICO
     */
    static number(min, max, message) {
        return (value) => {
            if (value === '') return { isValid: false, message: 'Este campo es requerido' };
            
            const num = parseFloat(value);
            const isNumber = !isNaN(num);
            
            if (!isNumber) {
                return { isValid: false, message: 'Debe ser un número válido' };
            }
            
            const withinRange = (min === undefined || num >= min) && 
                              (max === undefined || num <= max);
            
            if (!withinRange && !message) {
                if (min !== undefined && max !== undefined) {
                    message = `Debe estar entre ${min} y ${max}`;
                } else if (min !== undefined) {
                    message = `Debe ser mayor o igual a ${min}`;
                } else if (max !== undefined) {
                    message = `Debe ser menor o igual a ${max}`;
                }
            }
            
            return {
                isValid: withinRange,
                message: !withinRange ? message : ''
            };
        };
    }

    /**
     * 📝 VALIDADORES ESPECÍFICOS PARA TAREAS
     */
    static taskTitle() {
        return [
            this.required('El título es requerido'),
            this.minLength(2, 'El título debe tener al menos 2 caracteres'),
            this.maxLength(UI_CONFIG.MAX_TITLE_LENGTH, `El título no puede exceder ${UI_CONFIG.MAX_TITLE_LENGTH} caracteres`)
        ];
    }

    static taskDescription() {
        return [
            this.maxLength(UI_CONFIG.MAX_DESCRIPTION_LENGTH, `La descripción no puede exceder ${UI_CONFIG.MAX_DESCRIPTION_LENGTH} caracteres`)
        ];
    }

    static taskDate() {
        return [
            this.requiredFutureDate()
        ];
    }

    static taskTime() {
        return [
            this.required('La hora es requerida'),
            this.time()
        ];
    }

    static taskStatus() {
        return [
            this.required('El estado es requerido'),
            (value) => ({
                isValid: ['pendiente', 'en_progreso', 'terminada'].includes(value),
                message: !['pendiente', 'en_progreso', 'terminada'].includes(value) ? 
                    'Estado inválido' : ''
            })
        ];
    }

    static taskPriority() {
        return [
            (value) => ({
                isValid: value === '' || ['baja', 'media', 'alta'].includes(value),
                message: value !== '' && !['baja', 'media', 'alta'].includes(value) ? 
                    'Prioridad inválida' : ''
            })
        ];
    }

    /**
     * 👤 VALIDADORES ESPECÍFICOS PARA USUARIOS
     */
    static userName() {
        return [
            this.required('Este campo es requerido'),
            this.minLength(2, 'Debe tener al menos 2 caracteres'),
            this.maxLength(50, 'No puede exceder 50 caracteres'),
            this.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras y espacios')
        ];
    }

    static userEmail() {
        return [
            this.email()
        ];
    }

    static userAge() {
        return [
            this.age(13, 120)
        ];
    }

    static userPassword() {
        return [
            this.password()
        ];
    }

    static userConfirmPassword(passwordField) {
        return [
            this.required('Confirme la contraseña'),
            this.confirmPassword(passwordField)
        ];
    }

    /**
     * 🎯 CONJUNTOS DE VALIDACIONES PARA FORMULARIOS COMPLETOS
     */
    static getSignupValidators(form) {
        const passwordField = form.querySelector('[name="contrasena"]');
        
        return {
            nombres: this.userName(),
            apellidos: this.userName(),
            edad: this.userAge(),
            correo: this.userEmail(),
            contrasena: this.userPassword(),
            confirmarContrasena: this.userConfirmPassword(passwordField)
        };
    }

    static getLoginValidators() {
        return {
            correo: this.userEmail(),
            contrasena: [this.required('La contraseña es requerida')]
        };
    }

    static getTaskValidators() {
        return {
            titulo: this.taskTitle(),
            descripcion: this.taskDescription(),
            fechaVencimiento: this.taskDate(),
            hora: this.taskTime(),
            estado: this.taskStatus(),
            prioridad: this.taskPriority()
        };
    }

    static getProfileValidators() {
        return {
            nombres: this.userName(),
            apellidos: this.userName(),
            edad: this.userAge(),
            correo: this.userEmail()
        };
    }

    static getForgotPasswordValidators() {
        return {
            correo: this.userEmail()
        };
    }

    static getResetPasswordValidators(form) {
        const passwordField = form.querySelector('[name="nuevaContrasena"]');
        
        return {
            nuevaContrasena: this.userPassword(),
            confirmarContrasena: this.userConfirmPassword(passwordField)
        };
    }

    /**
     * 🔄 VALIDACIÓN COMPLETA DE FORMULARIO
     */
    static validateForm(form, fieldValidators) {
        let isFormValid = true;
        const errors = {};
        const fieldResults = {};

        for (const [fieldName, validators] of Object.entries(fieldValidators)) {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (!field) continue;

            let isFieldValid = true;
            const value = field.value.trim();

            for (const validator of validators) {
                const result = validator(value);
                if (!result.isValid) {
                    isFieldValid = false;
                    errors[fieldName] = result.message;
                    break;
                }
            }

            fieldResults[fieldName] = isFieldValid;
            if (!isFieldValid) {
                isFormValid = false;
            }
        }

        return { 
            isValid: isFormValid, 
            errors, 
            fieldResults 
        };
    }

    /**
     * 🎯 VALIDACIÓN EN TIEMPO REAL
     */
    static setupRealtimeValidation(form, fieldValidators) {
        for (const [fieldName, validators] of Object.entries(fieldValidators)) {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (!field) continue;

            // Validar en blur (cuando pierde el foco)
            field.addEventListener('blur', () => {
                this.validateSingleField(field, validators);
                this.updateSubmitButtonState(form, fieldValidators);
            });

            // Validar en input solo si ya hay error visible
            field.addEventListener('input', () => {
                const container = field.closest('.form-field');
                const hasError = container && container.querySelector('.form-field__input--error');
                
                if (hasError || field.value.trim() === '') {
                    this.validateSingleField(field, validators);
                    this.updateSubmitButtonState(form, fieldValidators);
                }
            });

            // Validación especial para confirm password
            if (fieldName === 'confirmarContrasena') {
                const passwordField = form.querySelector('[name="contrasena"]') || 
                                    form.querySelector('[name="nuevaContrasena"]');
                if (passwordField) {
                    passwordField.addEventListener('input', () => {
                        if (field.value.trim()) {
                            this.validateSingleField(field, validators);
                            this.updateSubmitButtonState(form, fieldValidators);
                        }
                    });
                }
            }
        }
    }

    /**
     * 🎯 VALIDAR CAMPO INDIVIDUAL
     */
    static validateSingleField(field, validators) {
        const value = field.value.trim();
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

        // Actualizar UI del campo
        this.updateFieldUI(field, isValid, errorMessage);
        return isValid;
    }

    /**
     * 🎨 ACTUALIZAR UI DEL CAMPO
     */
    static updateFieldUI(field, isValid, errorMessage = '') {
        const container = field.closest('.form-field');
        if (!container) return;

        const errorElement = container.querySelector('.form-field__error');
        
        // Limpiar clases previas
        field.classList.remove('form-field__input--error', 'form-field__input--valid');
        
        if (isValid) {
            // Solo marcar como válido si tiene contenido
            if (field.value.trim()) {
                field.classList.add('form-field__input--valid');
            }
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.add('hidden');
                errorElement.removeAttribute('aria-live');
            }
        } else {
            field.classList.add('form-field__input--error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.classList.remove('hidden');
                errorElement.setAttribute('aria-live', 'polite');
            }
        }
    }

    /**
     * 🔘 ACTUALIZAR ESTADO DEL BOTÓN SUBMIT
     */
    static updateSubmitButtonState(form, fieldValidators) {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const result = this.validateForm(form, fieldValidators);
        
        if (result.isValid) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn--disabled');
        } else {
            submitBtn.disabled = true;
            submitBtn.classList.add('btn--disabled');
        }
    }

    /**
     * 🎯 CONFIGURAR FORMULARIO COMPLETO
     */
    static setupForm(form, fieldValidators) {
        if (!form) return;

        // Configurar validación en tiempo real
        this.setupRealtimeValidation(form, fieldValidators);

        // Estado inicial del botón
        this.updateSubmitButtonState(form, fieldValidators);

        // Validar al enviar
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const result = this.validateForm(form, fieldValidators);
            
            if (!result.isValid) {
                // Enfocar primer campo con error
                const firstErrorField = form.querySelector('.form-field__input--error');
                if (firstErrorField) {
                    firstErrorField.focus();
                }
                return false;
            }
            
            return true;
        });
    }

    /**
     * 🧹 LIMPIAR VALIDACIONES DE FORMULARIO
     */
    static clearFormValidation(form) {
        if (!form) return;

        // Limpiar clases de campos
        const fields = form.querySelectorAll('.form-field__input');
        fields.forEach(field => {
            field.classList.remove('form-field__input--error', 'form-field__input--valid');
        });

        // Limpiar mensajes de error
        const errorElements = form.querySelectorAll('.form-field__error');
        errorElements.forEach(error => {
            error.textContent = '';
            error.classList.add('hidden');
            error.removeAttribute('aria-live');
        });

        // Habilitar botón submit
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn--disabled');
        }
    }
}