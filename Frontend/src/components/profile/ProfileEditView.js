import UserService from '../../services/UserService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { Validators } from '../../utils/Validators.js';

export default class ProfileEditView {
    constructor() {
        this.viewName = 'ProfileEditView';
        this.userService = new UserService();
        this.originalUser = null;
        this.validationErrors = {};
    }

    async render() {
        return `
            <div class="profile-edit-container">
                <!-- Header -->
                <header class="edit-header">
                    <div class="header-left">
                        <button class="btn-back" id="backBtn">
                            <i class="icon-arrow-left"></i>
                        </button>
                        <div class="header-title">
                            <h1>Editar Perfil</h1>
                            <p class="form-subtitle">
                                Actualiza tu información personal
                            </p>
                        </div>
                    </div>
                </header>

                <!-- Loading state -->
                <div class="loading-spinner" id="profileLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando información del perfil...</p>
                </div>

                <!-- Formulario -->
                <div class="form-content" id="formContent">
                    <form class="profile-edit-form" id="profileForm">
                        <!-- Avatar Section -->
                        <div class="form-section">
                            <h2 class="section-title">Foto de Perfil</h2>
                            <div class="avatar-section">
                                <div class="current-avatar" id="currentAvatar">
                                    <i class="icon-user"></i>
                                </div>
                                <div class="avatar-info">
                                    <h3>Avatar con Iniciales</h3>
                                    <p>Tu avatar se genera automáticamente con las iniciales de tu nombre</p>
                                </div>
                            </div>
                        </div>

                        <!-- Información Personal -->
                        <div class="form-section">
                            <h2 class="section-title">Información Personal</h2>
                            
                            <div class="form-row">
                                <!-- Nombres -->
                                <div class="form-group">
                                    <label for="nombres" class="form-label required">
                                        Nombres
                                    </label>
                                    <input 
                                        type="text" 
                                        id="nombres" 
                                        name="nombres" 
                                        class="form-input" 
                                        placeholder="Tus nombres"
                                        minlength="2"
                                        maxlength="50"
                                        required
                                    >
                                    <div class="form-error" id="nombresError"></div>
                                    <div class="form-hint">
                                        <span class="char-count">
                                            <span id="nombresCount">0</span>/50 caracteres
                                        </span>
                                    </div>
                                </div>

                                <!-- Apellidos -->
                                <div class="form-group">
                                    <label for="apellidos" class="form-label required">
                                        Apellidos
                                    </label>
                                    <input 
                                        type="text" 
                                        id="apellidos" 
                                        name="apellidos" 
                                        class="form-input" 
                                        placeholder="Tus apellidos"
                                        minlength="2"
                                        maxlength="50"
                                        required
                                    >
                                    <div class="form-error" id="apellidosError"></div>
                                    <div class="form-hint">
                                        <span class="char-count">
                                            <span id="apellidosCount">0</span>/50 caracteres
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- Edad -->
                            <div class="form-group">
                                <label for="edad" class="form-label required">
                                    Edad
                                </label>
                                <input 
                                    type="number" 
                                    id="edad" 
                                    name="edad" 
                                    class="form-input" 
                                    placeholder="Tu edad"
                                    min="13"
                                    max="120"
                                    required
                                >
                                <div class="form-error" id="edadError"></div>
                                <div class="form-hint">
                                    Debes tener entre 13 y 120 años para usar la plataforma
                                </div>
                            </div>
                        </div>

                        <!-- Información de Contacto -->
                        <div class="form-section">
                            <h2 class="section-title">Información de Contacto</h2>
                            
                            <!-- Email -->
                            <div class="form-group">
                                <label for="correo" class="form-label required">
                                    Correo Electrónico
                                </label>
                                <input 
                                    type="email" 
                                    id="correo" 
                                    name="correo" 
                                    class="form-input" 
                                    placeholder="tu@correo.com"
                                    required
                                >
                                <div class="form-error" id="correoError"></div>
                                <div class="form-hint">
                                    <i class="icon-info"></i>
                                    <span>Este correo se usa para iniciar sesión y notificaciones importantes</span>
                                </div>
                            </div>
                        </div>

                        <!-- Seguridad -->
                        <div class="form-section">
                            <h2 class="section-title">Seguridad</h2>
                            
                            <div class="security-info">
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-lock"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Contraseña</h3>
                                        <p>Tu contraseña está segura y encriptada</p>
                                        <button type="button" class="btn btn-secondary btn-small" id="changePasswordBtn">
                                            Cambiar Contraseña
                                        </button>
                                    </div>
                                </div>
                                
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-calendar"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Cuenta creada</h3>
                                        <p id="accountCreated">Cargando...</p>
                                    </div>
                                </div>
                                
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-activity"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Última actualización</h3>
                                        <p id="lastUpdate">Cargando...</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Zona de Peligro -->
                        <div class="form-section danger-zone">
                            <h2 class="section-title danger">
                                <i class="icon-alert-triangle"></i>
                                Zona de Peligro
                            </h2>
                            
                            <div class="danger-content">
                                <div class="danger-item">
                                    <div class="danger-info">
                                        <h3>Eliminar Cuenta</h3>
                                        <p>Elimina permanentemente tu cuenta y todos tus datos. Esta acción no se puede deshacer.</p>
                                    </div>
                                    <button type="button" class="btn btn-danger" id="deleteAccountBtn">
                                        Eliminar Cuenta
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Botones de acción -->
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" id="cancelBtn">
                                Cancelar
                            </button>
                            <button type="submit" class="btn btn-primary" id="submitBtn">
                                <span class="btn-text">Guardar Cambios</span>
                                <div class="btn-spinner" style="display: none;">
                                    <div class="spinner-small"></div>
                                </div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Botón de volver
        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.handleBack();
            });
        }

        // Botón cancelar
        const cancelBtn = document.getElementById('cancelBtn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.handleBack();
            });
        }

        // Formulario
        const form = document.getElementById('profileForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleSubmit();
            });
        }

        // Cambiar contraseña
        const changePasswordBtn = document.getElementById('changePasswordBtn');
        if (changePasswordBtn) {
            changePasswordBtn.addEventListener('click', () => {
                this.handleChangePassword();
            });
        }

        // Eliminar cuenta
        const deleteAccountBtn = document.getElementById('deleteAccountBtn');
        if (deleteAccountBtn) {
            deleteAccountBtn.addEventListener('click', async () => {
                await this.handleDeleteAccount();
            });
        }

        // Validación en tiempo real
        this.setupRealTimeValidation();
        
        // Contadores de caracteres
        this.setupCharacterCounters();
    }

    async afterRender() {
        try {
            await this.loadUserData();
        } catch (error) {
            console.error('Error cargando datos del usuario:', error);
            UIUtils.showToast('Error cargando el perfil', 'error');
            window.router.navigate('/profile');
        }
    }

    async loadUserData() {
        const loadingElement = document.getElementById('profileLoading');
        const formContent = document.getElementById('formContent');
        
        try {
            if (loadingElement) loadingElement.style.display = 'block';
            if (formContent) formContent.style.display = 'none';

            this.originalUser = await this.userService.getProfile();
            this.populateForm();
            this.updateAvatar();
            this.updateSecurityInfo();
            
        } catch (error) {
            console.error('Error cargando perfil:', error);
            throw error;
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
            if (formContent) formContent.style.display = 'block';
        }
    }

    populateForm() {
        if (!this.originalUser) return;

        // Llenar campos del formulario
        document.getElementById('nombres').value = this.originalUser.nombres || '';
        document.getElementById('apellidos').value = this.originalUser.apellidos || '';
        document.getElementById('edad').value = this.originalUser.edad || '';
        document.getElementById('correo').value = this.originalUser.correo || '';

        // Actualizar contadores
        this.updateCharacterCount('nombres');
        this.updateCharacterCount('apellidos');
    }

    updateAvatar() {
        if (!this.originalUser) return;

        const avatarElement = document.getElementById('currentAvatar');
        if (avatarElement) {
            const initials = `${this.originalUser.nombres?.charAt(0) || ''}${this.originalUser.apellidos?.charAt(0) || ''}`.toUpperCase();
            avatarElement.innerHTML = `<span class="avatar-initials">${initials}</span>`;
        }
    }

    updateSecurityInfo() {
        if (!this.originalUser) return;

        // Fecha de creación de cuenta
        if (this.originalUser.createdAt || this.originalUser.fechaRegistro) {
            const createdDate = new Date(this.originalUser.createdAt || this.originalUser.fechaRegistro);
            const createdElement = document.getElementById('accountCreated');
            if (createdElement) {
                createdElement.textContent = createdDate.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            }
        }

        // Última actualización
        if (this.originalUser.updatedAt || this.originalUser.fechaActualizacion) {
            const updatedDate = new Date(this.originalUser.updatedAt || this.originalUser.fechaActualizacion);
            const updatedElement = document.getElementById('lastUpdate');
            if (updatedElement) {
                updatedElement.textContent = updatedDate.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            }
        }
    }

    setupRealTimeValidation() {
        const fields = ['nombres', 'apellidos', 'edad', 'correo'];
        
        fields.forEach(fieldName => {
            const input = document.getElementById(fieldName);
            if (input) {
                input.addEventListener('input', (e) => {
                    this.validateField(fieldName, e.target.value);
                    
                    // Actualizar avatar en tiempo real
                    if (fieldName === 'nombres' || fieldName === 'apellidos') {
                        this.updateCharacterCount(fieldName);
                        this.updateLiveAvatar();
                    }
                });

                input.addEventListener('blur', (e) => {
                    this.validateField(fieldName, e.target.value);
                });
            }
        });
    }

    setupCharacterCounters() {
        ['nombres', 'apellidos'].forEach(fieldName => {
            this.updateCharacterCount(fieldName);
        });
    }

    updateCharacterCount(fieldName) {
        const input = document.getElementById(fieldName);
        const counter = document.getElementById(`${fieldName}Count`);
        
        if (input && counter) {
            const currentLength = input.value.length;
            counter.textContent = currentLength;

            // Agregar clase de advertencia si está cerca del límite
            const maxLength = 50;
            const warningThreshold = maxLength * 0.8;
            
            if (currentLength >= warningThreshold) {
                counter.classList.add('text-warning');
                if (currentLength >= maxLength) {
                    counter.classList.remove('text-warning');
                    counter.classList.add('text-danger');
                }
            } else {
                counter.classList.remove('text-warning', 'text-danger');
            }
        }
    }
}