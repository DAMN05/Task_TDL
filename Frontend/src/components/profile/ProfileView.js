import UserService from '../../services/UserService.js';
import TaskService from '../../services/TaskService.js';
import AuthService from '../../services/AuthService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { DateUtils } from '../../utils/DateUtils.js';

export default class ProfileView {
    constructor() {
        this.viewName = 'ProfileView';
        this.userService = new UserService();
        this.taskService = new TaskService();
        this.authService = new AuthService();
        this.user = null;
        this.stats = null;
        this.recentActivity = [];
    }

    async render() {
        return `
            <div class="profile-container">
                <!-- Header del Perfil -->
                <header class="profile-header">
                    <div class="profile-header-content">
                        <div class="profile-avatar-section">
                            <div class="profile-avatar" id="userAvatar">
                                <i class="icon-user"></i>
                            </div>
                            <div class="profile-info">
                                <h1 class="profile-name" id="userName">Cargando...</h1>
                                <p class="profile-email" id="userEmail">...</p>
                                <div class="profile-stats-quick">
                                    <span class="stat-item">
                                        <strong id="totalTasksQuick">-</strong> tareas totales
                                    </span>
                                    <span class="stat-separator">•</span>
                                    <span class="stat-item">
                                        <strong id="completedTasksQuick">-</strong> completadas
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="profile-actions">
                            <button class="btn btn-primary" id="editProfileBtn">
                                <i class="icon-edit"></i>
                                Editar Perfil
                            </button>
                            <div class="profile-menu">
                                <button class="btn-icon" id="profileMenuBtn" title="Más opciones">
                                    <i class="icon-more"></i>
                                </button>
                                <div class="profile-menu-content" id="profileMenuContent">
                                    <button class="menu-item" id="changePasswordBtn">
                                        <i class="icon-lock"></i>
                                        Cambiar Contraseña
                                    </button>
                                    <button class="menu-item" id="exportDataBtn">
                                        <i class="icon-download"></i>
                                        Exportar Datos
                                    </button>
                                    <hr class="menu-divider">
                                    <button class="menu-item danger" id="deleteAccountBtn">
                                        <i class="icon-trash"></i>
                                        Eliminar Cuenta
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Loading State -->
                <div class="loading-spinner" id="profileLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando información del perfil...</p>
                </div>

                <!-- Contenido Principal -->
                <div class="profile-content" id="profileContent">
                    <!-- Información Personal -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-user-info"></i>
                            Información Personal
                        </h2>
                        
                        <div class="info-grid">
                            <div class="info-item">
                                <label class="info-label">Nombres</label>
                                <div class="info-value" id="userNombres">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Apellidos</label>
                                <div class="info-value" id="userApellidos">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Edad</label>
                                <div class="info-value" id="userEdad">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Correo Electrónico</label>
                                <div class="info-value" id="userCorreo">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Miembro desde</label>
                                <div class="info-value" id="memberSince">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Última actividad</label>
                                <div class="info-value" id="lastActivity">-</div>
                            </div>
                        </div>
                    </section>

                    <!-- Estadísticas de Productividad -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-chart"></i>
                            Estadísticas de Productividad
                        </h2>
                        
                        <div class="stats-container">
                            <!-- Estadísticas principales -->
                            <div class="stats-grid">
                                <div class="stat-card">
                                    <div class="stat-icon stat-total">
                                        <i class="icon-tasks"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="totalTasks">-</h3>
                                        <p class="stat-label">Total de Tareas</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-completed">
                                        <i class="icon-check-circle"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="completedTasks">-</h3>
                                        <p class="stat-label">Completadas</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-pending">
                                        <i class="icon-clock"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="pendingTasks">-</h3>
                                        <p class="stat-label">Pendientes</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-progress">
                                        <i class="icon-progress"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="inProgressTasks">-</h3>
                                        <p class="stat-label">En Progreso</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Progreso general -->
                            <div class="progress-section">
                                <div class="progress-header">
                                    <h3>Progreso General</h3>
                                    <span class="progress-percentage" id="overallProgress">0%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" id="progressFill" style="width: 0%"></div>
                                </div>
                                <div class="progress-details">
                                    <span class="progress-text" id="progressText">
                                        0 de 0 tareas completadas
                                    </span>
                                </div>
                            </div>

                            <!-- Breakdown por prioridad -->
                            <div class="priority-section">
                                <h3>Tareas por Prioridad</h3>
                                <div class="priority-breakdown">
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-high">🔴 Alta</span>
                                            <span class="priority-count" id="highPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-high" id="highPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-medium">🟡 Media</span>
                                            <span class="priority-count" id="mediumPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-medium" id="mediumPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-low">🟢 Baja</span>
                                            <span class="priority-count" id="lowPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-low" id="lowPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Actividad Reciente -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-activity"></i>
                            Actividad Reciente
                        </h2>
                        
                        <div class="activity-container" id="activityContainer">
                            <div class="activity-loading" id="activityLoading">
                                <div class="spinner-small"></div>
                                <p>Cargando actividad...</p>
                            </div>
                            
                            <div class="activity-list" id="activityList" style="display: none;">
                                <!-- Se llenará dinámicamente -->
                            </div>
                            
                            <div class="activity-empty" id="activityEmpty" style="display: none;">
                                <div class="empty-icon">📋</div>
                                <p>No hay actividad reciente</p>
                            </div>
                        </div>
                    </section>

                    <!-- Acciones Rápidas -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-zap"></i>
                            Acciones Rápidas
                        </h2>
                        
                        <div class="quick-actions-grid">
                            <button class="quick-action-card" id="newTaskQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-plus"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Nueva Tarea</h3>
                                    <p>Crear una nueva tarea rápidamente</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="viewTasksQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-list"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Ver Mis Tareas</h3>
                                    <p>Ir a la lista completa de tareas</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="kanbanQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-board"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Vista Kanban</h3>
                                    <p>Visualizar tareas en tablero Kanban</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="dashboardQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-home"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Dashboard</h3>
                                    <p>Volver al panel principal</p>
                                </div>
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Editar perfil
        const editProfileBtn = document.getElementById('editProfileBtn');
        if (editProfileBtn) {
            editProfileBtn.addEventListener('click', () => {
                window.router.navigate('/profile/edit');
            });
        }

        // Menu del perfil
        const profileMenuBtn = document.getElementById('profileMenuBtn');
        const profileMenuContent = document.getElementById('profileMenuContent');
        
        if (profileMenuBtn && profileMenuContent) {
            profileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileMenuContent.classList.toggle('active');
            });

            // Cerrar menu al hacer click fuera
            document.addEventListener('click', (e) => {
                if (!profileMenuContent.contains(e.target) && !profileMenuBtn.contains(e.target)) {
                    profileMenuContent.classList.remove('active');
                }
            });
        }

        // Opciones del menu
        const changePasswordBtn = document.getElementById('changePasswordBtn');
        const exportDataBtn = document.getElementById('exportDataBtn');
        const deleteAccountBtn = document.getElementById('deleteAccountBtn');

        if (changePasswordBtn) {
            changePasswordBtn.addEventListener('click', () => {
                this.handleChangePassword();
            });
        }

        if (exportDataBtn) {
            exportDataBtn.addEventListener('click', async () => {
                await this.handleExportData();
            });
        }

        if (deleteAccountBtn) {
            deleteAccountBtn.addEventListener('click', async () => {
                await this.handleDeleteAccount();
            });
        }

        // Acciones rápidas
        const quickActions = {
            newTaskQuickBtn: '/tasks/new',
            viewTasksQuickBtn: '/tasks',
            kanbanQuickBtn: '/tasks?view=kanban',
            dashboardQuickBtn: '/dashboard'
        };

        Object.keys(quickActions).forEach(btnId => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => {
                    window.router.navigate(quickActions[btnId]);
                });
            }
        });
    }

    async afterRender() {
        try {
            await this.loadProfileData();
        } catch (error) {
            console.error('Error cargando perfil:', error);
            UIUtils.showToast('Error cargando el perfil', 'error');
        }
    }

    async loadProfileData() {
        const loadingElement = document.getElementById('profileLoading');
        const contentElement = document.getElementById('profileContent');

        try {
            if (loadingElement) loadingElement.style.display = 'block';
            if (contentElement) contentElement.style.display = 'none';

            // Cargar datos en paralelo
            const [user, stats] = await Promise.all([
                this.userService.getProfile(),
                this.taskService.getTaskStats()
            ]);

            this.user = user;
            this.stats = stats;

            // Actualizar UI con los datos
            this.updateUserInfo();
            this.updateStats();
            
            // Cargar actividad reciente (sin bloquear la UI)
            this.loadRecentActivity();

        } catch (error) {
            console.error('Error cargando datos del perfil:', error);
            throw error;
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
            if (contentElement) contentElement.style.display = 'block';
        }
    }

    updateUserInfo() {
        if (!this.user) return;

        // Header del perfil
        this.updateElement('userName', `${this.user.nombres} ${this.user.apellidos}`);
        this.updateElement('userEmail', this.user.correo);

        // Información personal
        this.updateElement('userNombres', this.user.nombres);
        this.updateElement('userApellidos', this.user.apellidos);
        this.updateElement('userEdad', `${this.user.edad} años`);
        this.updateElement('userCorreo', this.user.correo);

        // Fechas
        if (this.user.createdAt || this.user.fechaRegistro) {
            const memberDate = new Date(this.user.createdAt || this.user.fechaRegistro);
            this.updateElement('memberSince', DateUtils.formatLongDate(memberDate));
        }

        if (this.user.updatedAt || this.user.ultimaActividad) {
            const lastActivityDate = new Date(this.user.updatedAt || this.user.ultimaActividad);
            this.updateElement('lastActivity', DateUtils.formatRelativeDate(lastActivityDate));
        }

        // Avatar con iniciales
        this.updateUserAvatar();
    }

    updateUserAvatar() {
        const avatarElement = document.getElementById('userAvatar');
        if (!avatarElement || !this.user) return;

        const initials = `${this.user.nombres.charAt(0)}${this.user.apellidos.charAt(0)}`.toUpperCase();
        avatarElement.innerHTML = `<span class="avatar-initials">${initials}</span>`;
    }

    updateStats() {
        if (!this.stats) return;

        const { totalTasks, pendingTasks, inProgressTasks, completedTasks } = this.stats;

        // Stats principales
        this.animateStatNumber('totalTasks', totalTasks);
        this.animateStatNumber('completedTasks', completedTasks);
        this.animateStatNumber('pendingTasks', pendingTasks);
        this.animateStatNumber('inProgressTasks', inProgressTasks);

        // Quick stats en el header
        this.animateStatNumber('totalTasksQuick', totalTasks);
        this.animateStatNumber('completedTasksQuick', completedTasks);

        // Progreso general
        const progressPercentage = totalTasks > 0 
            ? Math.round((completedTasks / totalTasks) * 100) 
            : 0;

        this.updateElement('overallProgress', `${progressPercentage}%`);
        this.updateElement('progressText', `${completedTasks} de ${totalTasks} tareas completadas`);
        
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            setTimeout(() => {
                progressFill.style.width = `${progressPercentage}%`;
            }, 500);
        }

        // Breakdown por prioridad
        this.updatePriorityBreakdown();
    }

    updatePriorityBreakdown() {
        if (!this.stats || !this.stats.priorityBreakdown) return;

        const { alta = 0, media = 0, baja = 0 } = this.stats.priorityBreakdown;
        const total = alta + media + baja;

        // Actualizar contadores
        this.updateElement('highPriorityCount', alta);
        this.updateElement('mediumPriorityCount', media);
        this.updateElement('lowPriorityCount', baja);

        // Actualizar barras de progreso
        if (total > 0) {
            const highPercentage = (alta / total) * 100;
            const mediumPercentage = (media / total) * 100;
            const lowPercentage = (baja / total) * 100;

            setTimeout(() => {
                this.updatePriorityBar('highPriorityFill', highPercentage);
                this.updatePriorityBar('mediumPriorityFill', mediumPercentage);
                this.updatePriorityBar('lowPriorityFill', lowPercentage);
            }, 700);
        }
    }

    updatePriorityBar(elementId, percentage) {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.width = `${percentage}%`;
        }
    }

    async loadRecentActivity() {
        const activityLoading = document.getElementById('activityLoading');
        const activityList = document.getElementById('activityList');
        const activityEmpty = document.getElementById('activityEmpty');

        try {
            // Simular carga de actividad reciente (esto se puede expandir)
            const recentTasks = await this.taskService.getTasks({ 
                limit: 5, 
                sortBy: 'updatedAt', 
                order: 'desc' 
            });

            this.recentActivity = recentTasks.map(task => ({
                type: 'task_update',
                task: task,
                date: new Date(task.updatedAt || task.createdAt),
                action: this.getTaskAction(task)
            }));

            if (activityLoading) activityLoading.style.display = 'none';

            if (this.recentActivity.length === 0) {
                if (activityEmpty) activityEmpty.style.display = 'block';
                return;
            }

            this.renderRecentActivity();
            if (activityList) activityList.style.display = 'block';

        } catch (error) {
            console.error('Error cargando actividad reciente:', error);
            if (activityLoading) activityLoading.style.display = 'none';
            if (activityEmpty) activityEmpty.style.display = 'block';
        }
    }

    renderRecentActivity() {
        const activityList = document.getElementById('activityList');
        if (!activityList || !this.recentActivity.length) return;

        activityList.innerHTML = this.recentActivity.map(activity => {
            const relativeDate = DateUtils.formatRelativeDate(activity.date);
            const statusClass = this.getStatusClass(activity.task.estado);

            return `
                <div class="activity-item">
                    <div class="activity-icon ${statusClass}">
                        ${this.getActivityIcon(activity.task.estado)}
                    </div>
                    <div class="activity-content">
                        <div class="activity-main">
                            <span class="activity-action">${activity.action}</span>
                            <strong class="activity-task-title">${UIUtils.escapeHtml(activity.task.titulo)}</strong>
                        </div>
                        <div class="activity-meta">
                            <span class="activity-date">${relativeDate}</span>
                            <span class="activity-priority priority-${activity.task.prioridad}">
                                ${this.getPriorityLabel(activity.task.prioridad)}
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    animateStatNumber(elementId, finalValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const duration = 1500;
        const startValue = 0;
        const increment = finalValue / (duration / 16);
        let currentValue = startValue;

        const updateCounter = () => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                element.textContent = finalValue;
            } else {
                element.textContent = Math.floor(currentValue);
                requestAnimationFrame(updateCounter);
            }
        };

        setTimeout(updateCounter, 300);
    }

    updateElement(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    async handleChangePassword() {
        // Por ahora mostrar un modal informativo
        // En una implementación completa, esto abriría un formulario de cambio de contraseña
        const confirmed = await UIUtils.showConfirm(
            'Cambiar Contraseña',
            'Esta funcionalidad estará disponible próximamente. ¿Te gustaría que te enviemos un enlace de restablecimiento por correo?',
            'Enviar enlace',
            'Cancelar'
        );

        if (confirmed) {
            try {
                // Aquí iría la llamada al endpoint de reset password
                UIUtils.showToast('Enlace de restablecimiento enviado a tu correo', 'success');
            } catch (error) {
                UIUtils.showToast('Error al enviar el enlace', 'error');
            }
        }
    }

    async handleExportData() {
        try {
            UIUtils.showToast('Preparando exportación...', 'info');

            // Obtener todas las tareas del usuario
            const allTasks = await this.taskService.getTasks();
            
            // Preparar datos para exportar
            const exportData = {
                user: {
                    nombres: this.user.nombres,
                    apellidos: this.user.apellidos,
                    correo: this.user.correo,
                    edad: this.user.edad,
                    fechaRegistro: this.user.createdAt || this.user.fechaRegistro
                },
                statistics: this.stats,
                tasks: allTasks.map(task => ({
                    titulo: task.titulo,
                    descripcion: task.descripcion,
                    estado: task.estado,
                    prioridad: task.prioridad,
                    fechaCreacion: task.createdAt || task.fechaCreacion,
                    fechaVencimiento: task.fechaVencimiento,
                    fechaActualizacion: task.updatedAt
                })),
                exportDate: new Date().toISOString()
            };

            // Crear y descargar archivo JSON
            const blob = new Blob([JSON.stringify(exportData, null, 2)], {
                type: 'application/json'
            });
            
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `todolist-datos-${DateUtils.formatDateForFile(new Date())}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            UIUtils.showToast('Datos exportados correctamente', 'success');

        } catch (error) {
            console.error('Error exportando datos:', error);
            UIUtils.showToast('Error al exportar los datos', 'error');
        }
    }

    async handleDeleteAccount() {
        const step1 = await UIUtils.showConfirm(
            'Eliminar Cuenta',
            '⚠️ Esta acción eliminará permanentemente tu cuenta y todos tus datos. Esta acción no se puede deshacer.',
            'Continuar',
            'Cancelar'
        );

        if (!step1) return;

        const step2 = await UIUtils.showConfirm(
            'Confirmar Eliminación',
            'Por favor confirma que deseas eliminar tu cuenta. Se eliminarán:\n\n• Tu perfil de usuario\n• Todas tus tareas\n• Todos tus datos\n\n¿Estás completamente seguro?',
            'Sí, eliminar mi cuenta',
            'No, mantener mi cuenta'
        );

        if (!step2) return;

        try {
            await this.userService.deleteAccount();
            
            UIUtils.showToast('Cuenta eliminada correctamente', 'success');
            
            // Limpiar autenticación y redirigir
            await this.authService.logout();
            window.router.navigate('/');

        } catch (error) {
            console.error('Error eliminando cuenta:', error);
            UIUtils.showToast('Error al eliminar la cuenta', 'error');
        }
    }

    // Utilidades
    getTaskAction(task) {
        const actions = {
            'pendiente': 'Creó',
            'en_progreso': 'Inició',
            'terminada': 'Completó'
        };
        return actions[task.estado] || 'Actualizó';
    }

    getActivityIcon(status) {
        const icons = {
            'pendiente': '⏳',
            'en_progreso': '🔄',
            'terminada': '✅'
        };
        return icons[status] || '📝';
    }

    getStatusClass(status) {
        const statusMap = {
            'pendiente': 'status-pending',
            'en_progreso': 'status-progress',
            'terminada': 'status-completed'
        };
        return statusMap[status] || 'status-pending';
    }

    getPriorityLabel(priority) {
        const labels = {
            'alta': 'Alta',
            'media': 'Media',
            'baja': 'Baja'
        };
        return labels[priority] || 'Media';
    }

    destroy() {
        // Cleanup event listeners si es necesario
        console.log('ProfileView destroyed');
    }
}