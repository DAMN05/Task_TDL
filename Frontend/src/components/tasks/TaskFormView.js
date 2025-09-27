import TaskService from '../../services/TaskService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { Validators } from '../../utils/Validators.js';
import { DateUtils } from '../../utils/DateUtils.js';

export default class TaskFormView {
    constructor(taskId = null) {
        this.viewName = 'TaskFormView';
        this.taskService = new TaskService();
        this.taskId = taskId;
        this.isEditMode = !!taskId;
        this.task = null;
        this.formData = {
            titulo: '',
            descripcion: '',
            prioridad: 'media',
            estado: 'pendiente',
            fechaVencimiento: ''
        };
        this.validationErrors = {};
    }

    async render() {
        const pageTitle = this.isEditMode ? 'Editar Tarea' : 'Nueva Tarea';
        const submitButtonText = this.isEditMode ? 'Actualizar Tarea' : 'Crear Tarea';

        return `
            <div class="task-form-container">
                <!-- Header -->
                <header class="form-header">
                    <div class="header-left">
                        <button class="btn-back" id="backBtn">
                            <i class="icon-arrow-left"></i>
                        </button>
                        <div class="header-title">
                            <h1>${pageTitle}</h1>
                            <p class="form-subtitle">
                                ${this.isEditMode ? 'Modifica los campos que desees actualizar' : 'Completa la información de tu nueva tarea'}
                            </p>
                        </div>
                    </div>
                    
                    <div class="header-actions">
                        ${this.isEditMode ? `
                            <button class="btn btn-danger btn-outline" id="deleteBtn">
                                <i class="icon-trash"></i>
                                Eliminar
                            </button>
                        ` : ''}
                    </div>
                </header>

                <!-- Loading state para edición -->
                ${this.isEditMode ? `
                    <div class="loading-spinner" id="taskLoading" style="display: none;">
                        <div class="spinner"></div>
                        <p>Cargando tarea...</p>
                    </div>
                ` : ''}

                <!-- Formulario -->
                <div class="form-content" id="formContent">
                    <form class="task-form" id="taskForm">
                        <!-- Información básica -->
                        <div class="form-section">
                            <h2 class="section-title">Información Básica</h2>
                            
                            <!-- Título -->
                            <div class="form-group">
                                <label for="titulo" class="form-label required">
                                    Título de la tarea
                                </label>
                                <input 
                                    type="text" 
                                    id="titulo" 
                                    name="titulo" 
                                    class="form-input" 
                                    placeholder="Ej: Completar informe mensual"
                                    maxlength="100"
                                    required
                                >
                                <div class="form-error" id="tituloError"></div>
                                <div class="form-hint">
                                    <span class="char-count">
                                        <span id="tituloCount">0</span>/100 caracteres
                                    </span>
                                </div>
                            </div>

                            <!-- Descripción -->
                            <div class="form-group">
                                <label for="descripcion" class="form-label">
                                    Descripción (opcional)
                                </label>
                                <textarea 
                                    id="descripcion" 
                                    name="descripcion" 
                                    class="form-textarea" 
                                    rows="4"
                                    placeholder="Describe los detalles de la tarea, pasos a seguir, notas importantes..."
                                    maxlength="500"
                                ></textarea>
                                <div class="form-error" id="descripcionError"></div>
                                <div class="form-hint">
                                    <span class="char-count">
                                        <span id="descripcionCount">0</span>/500 caracteres
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Configuración -->
                        <div class="form-section">
                            <h2 class="section-title">Configuración</h2>
                            
                            <div class="form-row">
                                <!-- Prioridad -->
                                <div class="form-group">
                                    <label for="prioridad" class="form-label">
                                        Prioridad
                                    </label>
                                    <select id="prioridad" name="prioridad" class="form-select">
                                        <option value="baja">🟢 Baja</option>
                                        <option value="media" selected>🟡 Media</option>
                                        <option value="alta">🔴 Alta</option>
                                    </select>
                                    <div class="form-hint">
                                        La prioridad te ayuda a organizar tus tareas por importancia
                                    </div>
                                </div>

                                <!-- Estado (solo en modo edición) -->
                                ${this.isEditMode ? `
                                    <div class="form-group">
                                        <label for="estado" class="form-label">
                                            Estado
                                        </label>
                                        <select id="estado" name="estado" class="form-select">
                                            <option value="pendiente">⏳ Pendiente</option>
                                            <option value="en_progreso">🔄 En Progreso</option>
                                            <option value="terminada">✅ Completada</option>
                                        </select>
                                    </div>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Fechas -->
                        <div class="form-section">
                            <h2 class="section-title">Fechas</h2>
                            
                            <!-- Fecha de vencimiento -->
                            <div class="form-group">
                                <label for="fechaVencimiento" class="form-label">
                                    Fecha de vencimiento (opcional)
                                </label>
                                <div class="date-input-group">
                                    <input 
                                        type="date" 
                                        id="fechaVencimiento" 
                                        name="fechaVencimiento" 
                                        class="form-input"
                                        min="${this.getTodayDate()}"
                                    >
                                    <button type="button" class="btn-clear-date" id="clearDateBtn" title="Limpiar fecha">
                                        <i class="icon-x"></i>
                                    </button>
                                </div>
                                <div class="form-error" id="fechaVencimientoError"></div>
                                <div class="form-hint">
                                    <span id="dateHint">Selecciona una fecha límite para completar la tarea</span>
                                </div>
                            </div>

                            <!-- Recordatorios rápidos -->
                            <div class="quick-dates">
                                <span class="quick-dates-label">Acceso rápido:</span>
                                <button type="button" class="btn-quick-date" data-days="1">Mañana</button>
                                <button type="button" class="btn-quick-date" data-days="3">En 3 días</button>
                                <button type="button" class="btn-quick-date" data-days="7">En 1 semana</button>
                                <button type="button" class="btn-quick-date" data-days="14">En 2 semanas</button>
                                <button type="button" class="btn-quick-date" data-days="30">En 1 mes</button>
                            </div>
                        </div>

                        <!-- Botones de acción -->
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" id="cancelBtn">
                                Cancelar
                            </button>
                            <button type="submit" class="btn btn-primary" id="submitBtn">
                                <span class="btn-text">${submitButtonText}</span>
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

        // Botón eliminar (solo en modo edición)
        const deleteBtn = document.getElementById('deleteBtn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', async () => {
                await this.handleDelete();
            });
        }

        // Formulario
        const form = document.getElementById('taskForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleSubmit();
            });
        }

        // Validación en tiempo real
        this.setupRealTimeValidation();
        
        // Contadores de caracteres
        this.setupCharacterCounters();
        
        // Fechas rápidas
        this.setupQuickDates();
        
        // Limpiar fecha
        const clearDateBtn = document.getElementById('clearDateBtn');
        if (clearDateBtn) {
            clearDateBtn.addEventListener('click', () => {
                document.getElementById('fechaVencimiento').value = '';
                this.updateDateHint('');
            });
        }

        // Actualizar hint de fecha
        const fechaInput = document.getElementById('fechaVencimiento');
        if (fechaInput) {
            fechaInput.addEventListener('change', (e) => {
                this.updateDateHint(e.target.value);
            });
        }
    }

    async afterRender() {
        if (this.isEditMode) {
            await this.loadTask();
        } else {
            // Enfocar en el campo título para nuevas tareas
            const tituloInput = document.getElementById('titulo');
            if (tituloInput) {
                setTimeout(() => tituloInput.focus(), 100);
            }
        }
    }

    async loadTask() {
        const loadingElement = document.getElementById('taskLoading');
        const formContent = document.getElementById('formContent');
        
        try {
            if (loadingElement) loadingElement.style.display = 'block';
            if (formContent) formContent.style.display = 'none';

            this.task = await this.taskService.getTask(this.taskId);
            
            // Llenar el formulario con los datos de la tarea
            this.populateForm();
            
        } catch (error) {
            console.error('Error cargando tarea:', error);
            UIUtils.showToast('Error cargando la tarea', 'error');
            // Redirigir a la lista si no se puede cargar
            window.router.navigate('/tasks');
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
            if (formContent) formContent.style.display = 'block';
        }
    }

    populateForm() {
        if (!this.task) return;

        // Llenar campos básicos
        document.getElementById('titulo').value = this.task.titulo || '';
        document.getElementById('descripcion').value = this.task.descripcion || '';
        document.getElementById('prioridad').value = this.task.prioridad || 'media';
        
        if (this.isEditMode) {
            document.getElementById('estado').value = this.task.estado || 'pendiente';
        }

        // Fecha de vencimiento
        if (this.task.fechaVencimiento) {
            const date = new Date(this.task.fechaVencimiento);
            document.getElementById('fechaVencimiento').value = DateUtils.formatDateForInput(date);
            this.updateDateHint(DateUtils.formatDateForInput(date));
        }

        // Actualizar contadores
        this.updateCharacterCount('titulo');
        this.updateCharacterCount('descripcion');

        // Actualizar formData
        this.formData = {
            titulo: this.task.titulo || '',
            descripcion: this.task.descripcion || '',
            prioridad: this.task.prioridad || 'media',
            estado: this.task.estado || 'pendiente',
            fechaVencimiento: this.task.fechaVencimiento 
                ? DateUtils.formatDateForInput(new Date(this.task.fechaVencimiento))
                : ''
        };
    }

    setupRealTimeValidation() {
        // Título
        const tituloInput = document.getElementById('titulo');
        if (tituloInput) {
            tituloInput.addEventListener('input', (e) => {
                this.validateField('titulo', e.target.value);
                this.updateCharacterCount('titulo');
            });

            tituloInput.addEventListener('blur', (e) => {
                this.validateField('titulo', e.target.value);
            });
        }

        // Descripción
        const descripcionInput = document.getElementById('descripcion');
        if (descripcionInput) {
            descripcionInput.addEventListener('input', (e) => {
                this.validateField('descripcion', e.target.value);
                this.updateCharacterCount('descripcion');
            });
        }

        // Fecha de vencimiento
        const fechaInput = document.getElementById('fechaVencimiento');
        if (fechaInput) {
            fechaInput.addEventListener('change', (e) => {
                this.validateField('fechaVencimiento', e.target.value);
            });
        }
    }

    setupCharacterCounters() {
        // Inicializar contadores
        this.updateCharacterCount('titulo');
        this.updateCharacterCount('descripcion');
    }

    updateCharacterCount(fieldName) {
        const input = document.getElementById(fieldName);
        const counter = document.getElementById(`${fieldName}Count`);
        
        if (input && counter) {
            const currentLength = input.value.length;
            counter.textContent = currentLength;

            // Agregar clase de advertencia si está cerca del límite
            const maxLength = fieldName === 'titulo' ? 100 : 500;
            const warningThreshold = maxLength * 0.8;
            
            if (currentLength >= warningThreshold) {
                counter.parentElement.classList.add('warning');
            } else {
                counter.parentElement.classList.remove('warning');
            }
        }
    }

    setupQuickDates() {
        const quickDateButtons = document.querySelectorAll('.btn-quick-date');
        
        quickDateButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const days = parseInt(btn.dataset.days);
                const futureDate = new Date();
                futureDate.setDate(futureDate.getDate() + days);
                
                const dateInput = document.getElementById('fechaVencimiento');
                const formattedDate = DateUtils.formatDateForInput(futureDate);
                
                dateInput.value = formattedDate;
                this.updateDateHint(formattedDate);
                
                // Validar la nueva fecha
                this.validateField('fechaVencimiento', formattedDate);
            });
        });
    }

    updateDateHint(dateValue) {
        const hintElement = document.getElementById('dateHint');
        if (!hintElement) return;

        if (!dateValue) {
            hintElement.textContent = 'Selecciona una fecha límite para completar la tarea';
            return;
        }

        const selectedDate = new Date(dateValue);
        const today = new Date();
        const diffTime = selectedDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let hintText = DateUtils.formatLongDate(selectedDate);
        
        if (diffDays === 0) {
            hintText += ' (Hoy)';
        } else if (diffDays === 1) {
            hintText += ' (Mañana)';
        } else if (diffDays > 1) {
            hintText += ` (En ${diffDays} días)`;
        }

        hintElement.textContent = hintText;
    }

    validateField(fieldName, value) {
        let isValid = true;
        let errorMessage = '';

        switch (fieldName) {
            case 'titulo':
                const titleValidation = Validators.validateTaskTitle(value);
                isValid = titleValidation.isValid;
                errorMessage = titleValidation.message;
                break;

            case 'descripcion':
                const descValidation = Validators.validateTaskDescription(value);
                isValid = descValidation.isValid;
                errorMessage = descValidation.message;
                break;

            case 'fechaVencimiento':
                if (value) {
                    const dateValidation = Validators.validateFutureDate(value);
                    isValid = dateValidation.isValid;
                    errorMessage = dateValidation.message;
                }
                break;
        }

        // Actualizar UI
        this.updateFieldValidation(fieldName, isValid, errorMessage);
        
        // Actualizar estado de errores
        if (isValid) {
            delete this.validationErrors[fieldName];
        } else {
            this.validationErrors[fieldName] = errorMessage;
        }

        return isValid;
    }

    updateFieldValidation(fieldName, isValid, errorMessage) {
        const input = document.getElementById(fieldName);
        const errorElement = document.getElementById(`${fieldName}Error`);
        
        if (input) {
            if (isValid) {
                input.classList.remove('error');
                input.classList.add('valid');
            } else {
                input.classList.remove('valid');
                input.classList.add('error');
            }
        }

        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = errorMessage ? 'block' : 'none';
        }
    }

    validateForm() {
        const formData = this.getFormData();
        let isValid = true;

        // Validar cada campo
        Object.keys(formData).forEach(fieldName => {
            const fieldValid = this.validateField(fieldName, formData[fieldName]);
            if (!fieldValid) isValid = false;
        });

        return isValid;
    }

    getFormData() {
        return {
            titulo: document.getElementById('titulo').value.trim(),
            descripcion: document.getElementById('descripcion').value.trim(),
            prioridad: document.getElementById('prioridad').value,
            estado: this.isEditMode ? document.getElementById('estado').value : 'pendiente',
            fechaVencimiento: document.getElementById('fechaVencimiento').value
        };
    }

    async handleSubmit() {
        if (!this.validateForm()) {
            UIUtils.showToast('Por favor corrige los errores en el formulario', 'error');
            return;
        }

        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');

        try {
            // UI Loading state
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnSpinner.style.display = 'block';

            const formData = this.getFormData();
            
            // Preparar datos para envío
            const taskData = {
                titulo: formData.titulo,
                descripcion: formData.descripcion || undefined,
                prioridad: formData.prioridad,
                estado: formData.estado,
                fechaVencimiento: formData.fechaVencimiento || undefined
            };

            let result;
            
            if (this.isEditMode) {
                result = await this.taskService.updateTask(this.taskId, taskData);
                UIUtils.showToast('Tarea actualizada correctamente', 'success');
            } else {
                result = await this.taskService.createTask(taskData);
                UIUtils.showToast('Tarea creada correctamente', 'success');
            }

            // Redirigir según el contexto
            this.handleSuccess(result);

        } catch (error) {
            console.error('Error guardando tarea:', error);
            
            if (error.message.includes('validación')) {
                UIUtils.showToast('Error de validación: verifica los datos', 'error');
            } else if (error.message.includes('autenticación')) {
                UIUtils.showToast('Sesión expirada', 'error');
                window.router.navigate('/login');
            } else {
                const action = this.isEditMode ? 'actualizar' : 'crear';
                UIUtils.showToast(`Error al ${action} la tarea`, 'error');
            }
        } finally {
            // Restaurar botón
            submitBtn.disabled = false;
            btnText.style.display = 'block';
            btnSpinner.style.display = 'none';
        }
    }

    handleSuccess(result) {
        // Redirigir basado en el contexto o preferencias del usuario
        const urlParams = new URLSearchParams(window.location.search);
        const redirectTo = urlParams.get('redirect') || '/tasks';
        
        // Si viene de una página específica, redirigir ahí
        if (redirectTo && redirectTo !== '/tasks') {
            window.router.navigate(redirectTo);
        } else {
            // Si es nueva tarea, ir al detalle; si es edición, volver a la lista
            if (!this.isEditMode && result._id) {
                window.router.navigate(`/tasks/${result._id}`);
            } else {
                window.router.navigate('/tasks');
            }
        }
    }

    async handleDelete() {
        if (!this.isEditMode || !this.taskId) return;

        const confirmed = await UIUtils.showConfirm(
            '¿Eliminar tarea?',
            'Esta acción no se puede deshacer. La tarea será eliminada permanentemente.',
            'Eliminar',
            'Cancelar'
        );

        if (!confirmed) return;

        try {
            await this.taskService.deleteTask(this.taskId);
            UIUtils.showToast('Tarea eliminada correctamente', 'success');
            window.router.navigate('/tasks');
            
        } catch (error) {
            console.error('Error eliminando tarea:', error);
            UIUtils.showToast('Error al eliminar la tarea', 'error');
        }
    }

    handleBack() {
        // Verificar si hay cambios sin guardar
        const hasChanges = this.hasUnsavedChanges();
        
        if (hasChanges) {
            UIUtils.showConfirm(
                '¿Descartar cambios?',
                'Tienes cambios sin guardar que se perderán.',
                'Descartar',
                'Continuar editando'
            ).then(confirmed => {
                if (confirmed) {
                    this.navigateBack();
                }
            });
        } else {
            this.navigateBack();
        }
    }

    navigateBack() {
        // Ir a la página anterior o a la lista de tareas por defecto
        const urlParams = new URLSearchParams(window.location.search);
        const redirectTo = urlParams.get('from') || '/tasks';
        window.router.navigate(redirectTo);
    }

    hasUnsavedChanges() {
        if (!this.isEditMode) {
            // Nueva tarea: verificar si hay algún campo con contenido
            const currentData = this.getFormData();
            return currentData.titulo.trim() !== '' || 
                   currentData.descripcion.trim() !== '' ||
                   currentData.fechaVencimiento !== '';
        } else {
            // Edición: comparar con datos originales
            if (!this.task) return false;
            
            const currentData = this.getFormData();
            const originalData = {
                titulo: this.task.titulo || '',
                descripcion: this.task.descripcion || '',
                prioridad: this.task.prioridad || 'media',
                estado: this.task.estado || 'pendiente',
                fechaVencimiento: this.task.fechaVencimiento 
                    ? DateUtils.formatDateForInput(new Date(this.task.fechaVencimiento))
                    : ''
            };

            return JSON.stringify(currentData) !== JSON.stringify(originalData);
        }
    }

    getTodayDate() {
        return DateUtils.formatDateForInput(new Date());
    }

    destroy() {
        // Cleanup si es necesario
        console.log('TaskFormView destroyed');
    }
}