import TaskService from '../../services/TaskService.js';
import AuthService from '../../services/AuthService.js';
import UserService from '../../services/UserService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { DateUtils } from '../../utils/DateUtils.js';

export default class DashboardView {
    constructor() {
        this.viewName = 'DashboardView';
        this.taskService = new TaskService();
        this.authService = new AuthService();
        this.userService = new UserService();
        this.stats = {};
        this.recentTasks = [];
        this.user = null;
    }

    async render() {
        return `
            <div class="dashboard-container">
                <!-- Header del Dashboard -->
                <header class="dashboard-header">
                    <div class="welcome-section">
                        <h1 class="welcome-title">¡Bienvenido de vuelta!</h1>
                        <p class="welcome-subtitle" id="userWelcome">Cargando...</p>
                    </div>
                    <div class="quick-actions">
                        <button class="btn btn-primary" id="newTaskBtn">
                            <i class="icon-plus"></i>
                            Nueva Tarea
                        </button>
                        <button class="btn btn-secondary" id="kanbanViewBtn">
                            <i class="icon-board"></i>
                            Vista Kanban
                        </button>
                    </div>
                </header>

                <!-- Estadísticas Principales -->
                <section class="stats-section">
                    <div class="stats-grid">
                        <div class="stat-card stat-total">
                            <div class="stat-icon">
                                <i class="icon-tasks"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="totalTasks">--</h3>
                                <p class="stat-label">Total de Tareas</p>
                            </div>
                        </div>

                        <div class="stat-card stat-pending">
                            <div class="stat-icon">
                                <i class="icon-clock"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="pendingTasks">--</h3>
                                <p class="stat-label">Pendientes</p>
                            </div>
                        </div>

                        <div class="stat-card stat-progress">
                            <div class="stat-icon">
                                <i class="icon-progress"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="progressTasks">--</h3>
                                <p class="stat-label">En Progreso</p>
                            </div>
                        </div>

                        <div class="stat-card stat-completed">
                            <div class="stat-icon">
                                <i class="icon-check"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="completedTasks">--</h3>
                                <p class="stat-label">Completadas</p>
                            </div>
                        </div>
                    </div>

                    <!-- Barra de Progreso General -->
                    <div class="progress-overview">
                        <div class="progress-header">
                            <h3>Progreso General</h3>
                            <span class="progress-percentage" id="overallProgress">0%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progressFill" style="width: 0%"></div>
                        </div>
                    </div>
                </section>

                <!-- Contenido Principal -->
                <div class="dashboard-content">
                    <!-- Tareas Recientes -->
                    <section class="recent-tasks">
                        <div class="section-header">
                            <h2>Tareas Recientes</h2>
                            <a href="/tasks" class="view-all-link">Ver todas</a>
                        </div>
                        
                        <div class="loading-spinner" id="tasksLoading" style="display: none;">
                            <div class="spinner"></div>
                            <p>Cargando tareas...</p>
                        </div>

                        <div class="tasks-list" id="recentTasksList">
                            <!-- Las tareas se cargarán dinámicamente -->
                        </div>

                        <div class="empty-state" id="emptyTasks" style="display: none;">
                            <div class="empty-icon">📝</div>
                            <h3>No tienes tareas todavía</h3>
                            <p>Crea tu primera tarea para comenzar a organizarte</p>
                            <button class="btn btn-primary" id="createFirstTaskBtn">
                                Crear Primera Tarea
                            </button>
                        </div>
                    </section>

                    <!-- Panel Lateral -->
                    <aside class="dashboard-sidebar">
                        <!-- Tareas Próximas a Vencer -->
                        <div class="sidebar-section">
                            <h3>Próximas a Vencer</h3>
                            <div class="upcoming-tasks" id="upcomingTasks">
                                <!-- Se llenarán dinámicamente -->
                            </div>
                        </div>

                        <!-- Tareas por Prioridad -->
                        <div class="sidebar-section">
                            <h3>Por Prioridad</h3>
                            <div class="priority-breakdown">
                                <div class="priority-item">
                                    <span class="priority-label priority-high">Alta</span>
                                    <span class="priority-count" id="highPriorityCount">0</span>
                                </div>
                                <div class="priority-item">
                                    <span class="priority-label priority-medium">Media</span>
                                    <span class="priority-count" id="mediumPriorityCount">0</span>
                                </div>
                                <div class="priority-item">
                                    <span class="priority-label priority-low">Baja</span>
                                    <span class="priority-count" id="lowPriorityCount">0</span>
                                </div>
                            </div>
                        </div>

                        <!-- Acceso Rápido -->
                        <div class="sidebar-section">
                            <h3>Acceso Rápido</h3>
                            <div class="quick-links">
                                <a href="/profile" class="quick-link">
                                    <i class="icon-user"></i>
                                    Mi Perfil
                                </a>
                                <a href="/tasks/new" class="quick-link">
                                    <i class="icon-plus"></i>
                                    Nueva Tarea
                                </a>
                                <button class="quick-link" id="logoutBtn">
                                    <i class="icon-logout"></i>
                                    Cerrar Sesión
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Navegación a nueva tarea
        const newTaskBtn = document.getElementById('newTaskBtn');
        const createFirstTaskBtn = document.getElementById('createFirstTaskBtn');
        
        if (newTaskBtn) {
            newTaskBtn.addEventListener('click', () => {
                window.router.navigate('/tasks/new');
            });
        }

        if (createFirstTaskBtn) {
            createFirstTaskBtn.addEventListener('click', () => {
                window.router.navigate('/tasks/new');
            });
        }

        // Navegación a vista Kanban
        const kanbanViewBtn = document.getElementById('kanbanViewBtn');
        if (kanbanViewBtn) {
            kanbanViewBtn.addEventListener('click', () => {
                window.router.navigate('/tasks');
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async () => {
                try {
                    await this.authService.logout();
                    UIUtils.showToast('Sesión cerrada correctamente', 'success');
                    window.router.navigate('/');
                } catch (error) {
                    console.error('Error al cerrar sesión:', error);
                    UIUtils.showToast('Error al cerrar sesión', 'error');
                }
            });
        }

        // Listeners para tareas individuales se agregarán dinámicamente
    }

    async afterRender() {
        try {
            // Cargar datos del usuario y tareas en paralelo
            await Promise.all([
                this.loadUserData(),
                this.loadDashboardData()
            ]);
        } catch (error) {
            console.error('Error cargando dashboard:', error);
            UIUtils.showToast('Error cargando el dashboard', 'error');
        }
    }

    async loadUserData() {
        try {
            this.user = await this.userService.getProfile();
            const welcomeElement = document.getElementById('userWelcome');
            if (welcomeElement && this.user) {
                welcomeElement.textContent = `${this.user.nombres} ${this.user.apellidos}`;
            }
        } catch (error) {
            console.error('Error cargando datos del usuario:', error);
        }
    }

    async loadDashboardData() {
        const loadingElement = document.getElementById('tasksLoading');
        
        try {
            if (loadingElement) loadingElement.style.display = 'block';

            // Cargar estadísticas y tareas
            const [stats, tasks] = await Promise.all([
                this.taskService.getTaskStats(),
                this.taskService.getTasks({ limit: 5, sortBy: 'createdAt', order: 'desc' })
            ]);

            this.stats = stats;
            this.recentTasks = tasks;

            // Actualizar estadísticas
            this.updateStats();
            
            // Actualizar lista de tareas recientes
            this.updateRecentTasks();

            // Actualizar tareas próximas a vencer
            await this.updateUpcomingTasks();

            // Actualizar breakdown por prioridad
            this.updatePriorityBreakdown();

        } catch (error) {
            console.error('Error cargando datos del dashboard:', error);
            UIUtils.showToast('Error cargando los datos', 'error');
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
        }
    }

    updateStats() {
        const { totalTasks, pendingTasks, inProgressTasks, completedTasks } = this.stats;

        // Actualizar números
        this.updateStatElement('totalTasks', totalTasks);
        this.updateStatElement('pendingTasks', pendingTasks);
        this.updateStatElement('progressTasks', inProgressTasks);
        this.updateStatElement('completedTasks', completedTasks);

        // Calcular y actualizar progreso general
        const progressPercentage = totalTasks > 0 
            ? Math.round((completedTasks / totalTasks) * 100) 
            : 0;
        
        const progressElement = document.getElementById('overallProgress');
        const progressFill = document.getElementById('progressFill');
        
        if (progressElement) {
            progressElement.textContent = `${progressPercentage}%`;
        }
        
        if (progressFill) {
            progressFill.style.width = `${progressPercentage}%`;
        }
    }

    updateStatElement(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            // Animación de contador
            const startValue = 0;
            const duration = 1000;
            const increment = value / (duration / 16);
            let currentValue = startValue;

            const updateCounter = () => {
                currentValue += increment;
                if (currentValue >= value) {
                    element.textContent = value;
                } else {
                    element.textContent = Math.floor(currentValue);
                    requestAnimationFrame(updateCounter);
                }
            };

            updateCounter();
        }
    }

    updateRecentTasks() {
        const tasksListElement = document.getElementById('recentTasksList');
        const emptyStateElement = document.getElementById('emptyTasks');

        if (!tasksListElement) return;

        if (this.recentTasks.length === 0) {
            tasksListElement.style.display = 'none';
            if (emptyStateElement) emptyStateElement.style.display = 'block';
            return;
        }

        if (emptyStateElement) emptyStateElement.style.display = 'none';
        tasksListElement.style.display = 'block';

        tasksListElement.innerHTML = this.recentTasks.map(task => {
            const statusClass = this.getStatusClass(task.estado);
            const priorityClass = this.getPriorityClass(task.prioridad);
            const dueDate = task.fechaVencimiento 
                ? DateUtils.formatRelativeDate(new Date(task.fechaVencimiento))
                : null;

            return `
                <div class="task-item ${statusClass}" data-task-id="${task._id}">
                    <div class="task-content">
                        <div class="task-header">
                            <h4 class="task-title">${UIUtils.escapeHtml(task.titulo)}</h4>
                            <div class="task-meta">
                                <span class="task-priority ${priorityClass}">${task.prioridad}</span>
                                <span class="task-status">${this.getStatusLabel(task.estado)}</span>
                            </div>
                        </div>
                        ${task.descripcion ? `
                            <p class="task-description">${UIUtils.escapeHtml(task.descripcion)}</p>
                        ` : ''}
                        <div class="task-footer">
                            ${dueDate ? `
                                <span class="task-due-date">
                                    <i class="icon-calendar"></i>
                                    ${dueDate}
                                </span>
                            ` : ''}
                            <div class="task-actions">
                                <button class="btn-icon" data-action="edit" title="Editar">
                                    <i class="icon-edit"></i>
                                </button>
                                <button class="btn-icon" data-action="toggle-status" title="Cambiar estado">
                                    <i class="icon-check"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Agregar listeners para acciones de tareas
        this.setupTaskListeners();
    }

    async updateUpcomingTasks() {
        try {
            // Obtener tareas próximas a vencer (próximos 7 días)
            const upcomingTasks = await this.taskService.getTasks({
                status: ['pendiente', 'en_progreso'],
                dueSoon: 7,
                limit: 5,
                sortBy: 'fechaVencimiento',
                order: 'asc'
            });

            const upcomingElement = document.getElementById('upcomingTasks');
            if (!upcomingElement) return;

            if (upcomingTasks.length === 0) {
                upcomingElement.innerHTML = `
                    <div class="upcoming-empty">
                        <p>No hay tareas próximas a vencer</p>
                    </div>
                `;
                return;
            }

            upcomingElement.innerHTML = upcomingTasks.map(task => {
                const daysUntilDue = DateUtils.getDaysUntilDate(new Date(task.fechaVencimiento));
                const urgencyClass = daysUntilDue <= 1 ? 'urgent' : daysUntilDue <= 3 ? 'warning' : 'normal';

                return `
                    <div class="upcoming-task ${urgencyClass}" data-task-id="${task._id}">
                        <div class="upcoming-task-content">
                            <h5 class="upcoming-task-title">${UIUtils.escapeHtml(task.titulo)}</h5>
                            <p class="upcoming-task-due">
                                ${daysUntilDue === 0 ? 'Vence hoy' : 
                                  daysUntilDue === 1 ? 'Vence mañana' : 
                                  `Vence en ${daysUntilDue} días`}
                            </p>
                        </div>
                    </div>
                `;
            }).join('');

        } catch (error) {
            console.error('Error cargando tareas próximas:', error);
        }
    }

    updatePriorityBreakdown() {
        if (!this.stats.priorityBreakdown) return;

        const { alta = 0, media = 0, baja = 0 } = this.stats.priorityBreakdown;

        this.updatePriorityCount('highPriorityCount', alta);
        this.updatePriorityCount('mediumPriorityCount', media);
        this.updatePriorityCount('lowPriorityCount', baja);
    }

    updatePriorityCount(elementId, count) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = count;
        }
    }

    setupTaskListeners() {
        const taskItems = document.querySelectorAll('.task-item');
        
        taskItems.forEach(item => {
            const taskId = item.dataset.taskId;
            
            // Click en la tarea para ver detalles
            item.addEventListener('click', (e) => {
                if (!e.target.closest('.task-actions')) {
                    window.router.navigate(`/tasks/${taskId}`);
                }
            });

            // Botones de acción
            const editBtn = item.querySelector('[data-action="edit"]');
            const toggleBtn = item.querySelector('[data-action="toggle-status"]');

            if (editBtn) {
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.router.navigate(`/tasks/${taskId}/edit`);
                });
            }

            if (toggleBtn) {
                toggleBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.toggleTaskStatus(taskId);
                });
            }
        });
    }

    async toggleTaskStatus(taskId) {
        try {
            const task = this.recentTasks.find(t => t._id === taskId);
            if (!task) return;

            let newStatus;
            switch (task.estado) {
                case 'pendiente':
                    newStatus = 'en_progreso';
                    break;
                case 'en_progreso':
                    newStatus = 'terminada';
                    break;
                case 'terminada':
                    newStatus = 'pendiente';
                    break;
                default:
                    newStatus = 'en_progreso';
            }

            await this.taskService.updateTaskStatus(taskId, newStatus);
            UIUtils.showToast('Estado de la tarea actualizado', 'success');
            
            // Recargar datos
            await this.loadDashboardData();

        } catch (error) {
            console.error('Error actualizando estado de tarea:', error);
            UIUtils.showToast('Error al actualizar la tarea', 'error');
        }
    }

    // Utilidades para clases CSS
    getStatusClass(status) {
        const statusMap = {
            'pendiente': 'status-pending',
            'en_progreso': 'status-progress',
            'terminada': 'status-completed'
        };
        return statusMap[status] || 'status-pending';
    }

    getPriorityClass(priority) {
        const priorityMap = {
            'alta': 'priority-high',
            'media': 'priority-medium', 
            'baja': 'priority-low'
        };
        return priorityMap[priority] || 'priority-medium';
    }

    getStatusLabel(status) {
        const statusLabels = {
            'pendiente': 'Pendiente',
            'en_progreso': 'En Progreso',
            'terminada': 'Completada'
        };
        return statusLabels[status] || 'Desconocido';
    }

    destroy() {
        // Cleanup si es necesario
        console.log('DashboardView destroyed');
    }
}