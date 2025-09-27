import TaskService from '../../services/TaskService.js';
import KanbanBoard from './KanbanBoard.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { DateUtils } from '../../utils/DateUtils.js';

export default class TaskListView {
    constructor() {
        this.viewName = 'TaskListView';
        this.taskService = new TaskService();
        this.kanbanBoard = null;
        this.tasks = [];
        this.filteredTasks = [];
        this.currentView = 'list'; // 'list' or 'kanban'
        this.filters = {
            status: 'all',
            priority: 'all',
            search: '',
            sortBy: 'createdAt',
            order: 'desc'
        };
    }

    async render() {
        return `
            <div class="task-list-container">
                <!-- Header con controles -->
                <header class="task-list-header">
                    <div class="header-left">
                        <h1 class="page-title">Mis Tareas</h1>
                        <div class="task-count" id="taskCount">
                            <span>0 tareas</span>
                        </div>
                    </div>
                    
                    <div class="header-actions">
                        <div class="view-toggle">
                            <button class="view-btn active" id="listViewBtn" data-view="list">
                                <i class="icon-list"></i>
                                Lista
                            </button>
                            <button class="view-btn" id="kanbanViewBtn" data-view="kanban">
                                <i class="icon-board"></i>
                                Kanban
                            </button>
                        </div>
                        
                        <button class="btn btn-primary" id="newTaskBtn">
                            <i class="icon-plus"></i>
                            Nueva Tarea
                        </button>
                    </div>
                </header>

                <!-- Filtros y búsqueda -->
                <div class="filters-section">
                    <div class="search-box">
                        <input 
                            type="text" 
                            id="searchInput" 
                            placeholder="Buscar tareas..." 
                            class="search-input"
                        >
                        <i class="icon-search search-icon"></i>
                    </div>
                    
                    <div class="filters">
                        <select id="statusFilter" class="filter-select">
                            <option value="all">Todos los estados</option>
                            <option value="pendiente">Pendiente</option>
                            <option value="en_progreso">En Progreso</option>
                            <option value="terminada">Completada</option>
                        </select>
                        
                        <select id="priorityFilter" class="filter-select">
                            <option value="all">Todas las prioridades</option>
                            <option value="alta">Alta</option>
                            <option value="media">Media</option>
                            <option value="baja">Baja</option>
                        </select>
                        
                        <select id="sortSelect" class="filter-select">
                            <option value="createdAt">Fecha de creación</option>
                            <option value="fechaVencimiento">Fecha de vencimiento</option>
                            <option value="titulo">Título</option>
                            <option value="prioridad">Prioridad</option>
                        </select>
                        
                        <button class="filter-toggle" id="orderToggle" title="Cambiar orden">
                            <i class="icon-sort-desc"></i>
                        </button>
                        
                        <button class="btn btn-secondary" id="clearFiltersBtn">
                            Limpiar Filtros
                        </button>
                    </div>
                </div>

                <!-- Loading state -->
                <div class="loading-spinner" id="tasksLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando tareas...</p>
                </div>

                <!-- Vista Lista -->
                <div class="list-view" id="listView">
                    <div class="tasks-list" id="tasksList">
                        <!-- Las tareas se cargarán dinámicamente -->
                    </div>
                </div>

                <!-- Vista Kanban -->
                <div class="kanban-view" id="kanbanView" style="display: none;">
                    <div id="kanbanBoardContainer">
                        <!-- El KanbanBoard se inicializará aquí -->
                    </div>
                </div>

                <!-- Estado vacío -->
                <div class="empty-state" id="emptyState" style="display: none;">
                    <div class="empty-icon">📝</div>
                    <h3>No hay tareas</h3>
                    <p>Crea tu primera tarea o ajusta los filtros</p>
                    <button class="btn btn-primary" id="createFirstTaskBtn">
                        Crear Primera Tarea
                    </button>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Toggle de vista
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.dataset.view;
                this.switchView(view);
            });
        });

        // Nueva tarea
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

        // Filtros y búsqueda
        const searchInput = document.getElementById('searchInput');
        const statusFilter = document.getElementById('statusFilter');
        const priorityFilter = document.getElementById('priorityFilter');
        const sortSelect = document.getElementById('sortSelect');
        const orderToggle = document.getElementById('orderToggle');
        const clearFiltersBtn = document.getElementById('clearFiltersBtn');

        if (searchInput) {
            searchInput.addEventListener('input', UIUtils.debounce((e) => {
                this.filters.search = e.target.value;
                this.applyFilters();
            }, 300));
        }

        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filters.status = e.target.value;
                this.applyFilters();
            });
        }

        if (priorityFilter) {
            priorityFilter.addEventListener('change', (e) => {
                this.filters.priority = e.target.value;
                this.applyFilters();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.filters.sortBy = e.target.value;
                this.applyFilters();
            });
        }

        if (orderToggle) {
            orderToggle.addEventListener('click', () => {
                this.filters.order = this.filters.order === 'desc' ? 'asc' : 'desc';
                this.updateOrderToggleIcon();
                this.applyFilters();
            });
        }

        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        // Setup drag and drop solo para vista lista si es necesario
        // El KanbanBoard maneja su propio drag & drop
    }

    async afterRender() {
        try {
            await this.loadTasks();
        } catch (error) {
            console.error('Error cargando tareas:', error);
            UIUtils.showToast('Error cargando las tareas', 'error');
        }
    }

    async loadTasks() {
        const loadingElement = document.getElementById('tasksLoading');
        
        try {
            if (loadingElement) loadingElement.style.display = 'block';
            
            this.tasks = await this.taskService.getTasks();
            this.applyFilters();
            
        } catch (error) {
            console.error('Error cargando tareas:', error);
            UIUtils.showToast('Error cargando las tareas', 'error');
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
        }
    }

    applyFilters() {
        this.filteredTasks = this.tasks.filter(task => {
            // Filtro por estado
            if (this.filters.status !== 'all' && task.estado !== this.filters.status) {
                return false;
            }

            // Filtro por prioridad
            if (this.filters.priority !== 'all' && task.prioridad !== this.filters.priority) {
                return false;
            }

            // Filtro por búsqueda
            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase();
                const searchFields = [
                    task.titulo?.toLowerCase() || '',
                    task.descripcion?.toLowerCase() || ''
                ];
                
                if (!searchFields.some(field => field.includes(searchTerm))) {
                    return false;
                }
            }

            return true;
        });

        // Ordenamiento
        this.filteredTasks.sort((a, b) => {
            let aValue, bValue;
            
            switch (this.filters.sortBy) {
                case 'titulo':
                    aValue = a.titulo?.toLowerCase() || '';
                    bValue = b.titulo?.toLowerCase() || '';
                    break;
                case 'fechaVencimiento':
                    aValue = a.fechaVencimiento ? new Date(a.fechaVencimiento) : new Date('9999-12-31');
                    bValue = b.fechaVencimiento ? new Date(b.fechaVencimiento) : new Date('9999-12-31');
                    break;
                case 'prioridad':
                    const priorityOrder = { 'alta': 3, 'media': 2, 'baja': 1 };
                    aValue = priorityOrder[a.prioridad] || 0;
                    bValue = priorityOrder[b.prioridad] || 0;
                    break;
                case 'createdAt':
                default:
                    aValue = new Date(a.createdAt || a.fechaCreacion);
                    bValue = new Date(b.createdAt || b.fechaCreacion);
                    break;
            }

            if (aValue < bValue) return this.filters.order === 'asc' ? -1 : 1;
            if (aValue > bValue) return this.filters.order === 'asc' ? 1 : -1;
            return 0;
        });

        this.updateTaskCount();
        this.renderTasks();
    }

    updateTaskCount() {
        const countElement = document.getElementById('taskCount');
        if (countElement) {
            const count = this.filteredTasks.length;
            const total = this.tasks.length;
            
            let text = `${count} tarea${count !== 1 ? 's' : ''}`;
            if (count !== total) {
                text += ` (de ${total})`;
            }
            
            countElement.querySelector('span').textContent = text;
        }
    }

    renderTasks() {
        if (this.filteredTasks.length === 0) {
            this.showEmptyState();
            return;
        }

        this.hideEmptyState();

        if (this.currentView === 'list') {
            this.renderListView();
        } else {
            this.renderKanbanView();
        }
    }

    renderListView() {
        const tasksListElement = document.getElementById('tasksList');
        if (!tasksListElement) return;

        tasksListElement.innerHTML = this.filteredTasks.map(task => {
            return this.renderTaskCard(task, 'list');
        }).join('');

        this.setupTaskListeners();
    }

    renderKanbanView() {
        // Inicializar KanbanBoard si no existe
        if (!this.kanbanBoard) {
            const kanbanContainer = document.getElementById('kanbanBoardContainer');
            if (kanbanContainer) {
                this.kanbanBoard = new KanbanBoard({
                    container: kanbanContainer,
                    filters: this.getKanbanFilters(),
                    onTaskUpdate: () => {
                        // Callback cuando se actualiza una tarea desde el Kanban
                        this.loadTasks();
                    },
                    onTaskSelect: (taskId) => {
                        // Callback cuando se selecciona una tarea
                        window.router.navigate(`/tasks/${taskId}`);
                    }
                });
            }
        }

        // Inicializar o actualizar el Kanban
        if (this.kanbanBoard) {
            if (this.kanbanBoard.container && !this.kanbanBoard.container.innerHTML) {
                // Primera inicialización
                this.kanbanBoard.init();
            } else {
                // Actualizar filtros y refrescar
                this.kanbanBoard.updateFilters(this.getKanbanFilters());
            }
        }
    }

    getKanbanFilters() {
        // Convertir filtros de TaskListView a formato de KanbanBoard
        const kanbanFilters = {};
        
        if (this.filters.priority && this.filters.priority !== 'all') {
            kanbanFilters.priority = this.filters.priority;
        }
        
        if (this.filters.search) {
            kanbanFilters.search = this.filters.search;
        }

        return kanbanFilters;
    }

    renderTaskCard(task, viewType = 'list') {
        const statusClass = this.getStatusClass(task.estado);
        const priorityClass = this.getPriorityClass(task.prioridad);
        const isOverdue = task.fechaVencimiento && new Date(task.fechaVencimiento) < new Date();
        const dueDate = task.fechaVencimiento 
            ? DateUtils.formatRelativeDate(new Date(task.fechaVencimiento))
            : null;

        const cardClass = viewType === 'kanban' ? 'kanban-card' : 'task-card';
        const overdueClass = isOverdue ? 'overdue' : '';

        return `
            <div class="${cardClass} ${statusClass} ${overdueClass}" 
                 data-task-id="${task._id}"
                 draggable="${viewType === 'kanban' ? 'true' : 'false'}">
                
                <div class="task-header">
                    <div class="task-title-section">
                        <h4 class="task-title">${UIUtils.escapeHtml(task.titulo)}</h4>
                        <div class="task-meta">
                            <span class="task-priority ${priorityClass}" title="Prioridad ${task.prioridad}">
                                ${this.getPriorityIcon(task.prioridad)}
                            </span>
                            ${viewType === 'list' ? `
                                <span class="task-status ${statusClass}">
                                    ${this.getStatusLabel(task.estado)}
                                </span>
                            ` : ''}
                        </div>
                    </div>
                    
                    <div class="task-actions">
                        <button class="btn-icon" data-action="edit" title="Editar">
                            <i class="icon-edit"></i>
                        </button>
                        <button class="btn-icon" data-action="delete" title="Eliminar">
                            <i class="icon-trash"></i>
                        </button>
                        <div class="task-menu">
                            <button class="btn-icon menu-trigger" title="Más opciones">
                                <i class="icon-more"></i>
                            </button>
                            <div class="task-menu-content">
                                <button data-action="duplicate">Duplicar</button>
                                <button data-action="change-priority">Cambiar prioridad</button>
                                ${viewType === 'list' ? `
                                    <button data-action="change-status">Cambiar estado</button>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                </div>

                ${task.descripcion ? `
                    <div class="task-description">
                        <p>${UIUtils.escapeHtml(task.descripcion)}</p>
                    </div>
                ` : ''}

                <div class="task-footer">
                    <div class="task-info">
                        ${dueDate ? `
                            <div class="task-due-date ${isOverdue ? 'overdue' : ''}">
                                <i class="icon-calendar"></i>
                                <span>${dueDate}</span>
                                ${isOverdue ? '<i class="icon-alert" title="Vencida"></i>' : ''}
                            </div>
                        ` : ''}
                        
                        <div class="task-created">
                            <i class="icon-time"></i>
                            <span>${DateUtils.formatRelativeDate(new Date(task.createdAt || task.fechaCreacion))}</span>
                        </div>
                    </div>

                    ${viewType === 'list' ? `
                        <div class="task-quick-actions">
                            <button class="btn-quick ${task.estado === 'pendiente' ? 'btn-start' : task.estado === 'en_progreso' ? 'btn-complete' : 'btn-restart'}" 
                                    data-action="toggle-status">
                                ${task.estado === 'pendiente' ? 'Iniciar' : 
                                  task.estado === 'en_progreso' ? 'Completar' : 
                                  'Reiniciar'}
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    setupTaskListeners() {
        // Listeners para cada tarea
        const taskCards = document.querySelectorAll('.task-card, .kanban-card');
        
        taskCards.forEach(card => {
            const taskId = card.dataset.taskId;
            
            // Click en la tarjeta para ver detalles (excepto en acciones)
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.task-actions') && !e.target.closest('.task-quick-actions')) {
                    window.router.navigate(`/tasks/${taskId}`);
                }
            });

            // Botones de acción
            const editBtn = card.querySelector('[data-action="edit"]');
            const deleteBtn = card.querySelector('[data-action="delete"]');
            const toggleBtn = card.querySelector('[data-action="toggle-status"]');
            const duplicateBtn = card.querySelector('[data-action="duplicate"]');

            if (editBtn) {
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.router.navigate(`/tasks/${taskId}/edit`);
                });
            }

            if (deleteBtn) {
                deleteBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.deleteTask(taskId);
                });
            }

            if (toggleBtn) {
                toggleBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.toggleTaskStatus(taskId);
                });
            }

            if (duplicateBtn) {
                duplicateBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.duplicateTask(taskId);
                });
            }

            // Menu de opciones
            const menuTrigger = card.querySelector('.menu-trigger');
            const menuContent = card.querySelector('.task-menu-content');
            
            if (menuTrigger && menuContent) {
                menuTrigger.addEventListener('click', (e) => {
                    e.stopPropagation();
                    menuContent.classList.toggle('active');
                });

                // Cerrar menu al hacer click fuera
                document.addEventListener('click', (e) => {
                    if (!card.contains(e.target)) {
                        menuContent.classList.remove('active');
                    }
                });
            }
        });
    }

    async updateTaskStatus(taskId, newStatus) {
        try {
            await this.taskService.updateTaskStatus(taskId, newStatus);
            UIUtils.showToast('Estado actualizado correctamente', 'success');
            
            // Actualizar tarea localmente
            const taskIndex = this.tasks.findIndex(t => t._id === taskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex].estado = newStatus;
                this.applyFilters();
            }
            
            // Si estamos en vista Kanban, también refrescar el KanbanBoard
            if (this.currentView === 'kanban' && this.kanbanBoard) {
                this.kanbanBoard.refresh();
            }
            
        } catch (error) {
            console.error('Error actualizando estado:', error);
            UIUtils.showToast('Error al actualizar el estado', 'error');
        }
    }

    async toggleTaskStatus(taskId) {
        try {
            const task = this.tasks.find(t => t._id === taskId);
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

            await this.updateTaskStatus(taskId, newStatus);
            
        } catch (error) {
            console.error('Error cambiando estado:', error);
            UIUtils.showToast('Error al cambiar el estado', 'error');
        }
    }

    async deleteTask(taskId) {
        const confirmed = await UIUtils.showConfirm(
            '¿Eliminar tarea?',
            'Esta acción no se puede deshacer'
        );

        if (!confirmed) return;

        try {
            await this.taskService.deleteTask(taskId);
            UIUtils.showToast('Tarea eliminada correctamente', 'success');
            
            // Remover de la lista local
            this.tasks = this.tasks.filter(t => t._id !== taskId);
            this.applyFilters();
            
        } catch (error) {
            console.error('Error eliminando tarea:', error);
            UIUtils.showToast('Error al eliminar la tarea', 'error');
        }
    }

    async duplicateTask(taskId) {
        try {
            const task = this.tasks.find(t => t._id === taskId);
            if (!task) return;

            const duplicatedTask = {
                titulo: `${task.titulo} (Copia)`,
                descripcion: task.descripcion,
                prioridad: task.prioridad,
                fechaVencimiento: task.fechaVencimiento,
                estado: 'pendiente'
            };

            const newTask = await this.taskService.createTask(duplicatedTask);
            UIUtils.showToast('Tarea duplicada correctamente', 'success');
            
            // Agregar a la lista local
            this.tasks.unshift(newTask);
            this.applyFilters();
            
        } catch (error) {
            console.error('Error duplicando tarea:', error);
            UIUtils.showToast('Error al duplicar la tarea', 'error');
        }
    }

    switchView(view) {
        this.currentView = view;
        
        // Actualizar botones
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Mostrar/ocultar vistas
        const listView = document.getElementById('listView');
        const kanbanView = document.getElementById('kanbanView');

        if (view === 'list') {
            listView.style.display = 'block';
            kanbanView.style.display = 'none';
        } else {
            listView.style.display = 'none';
            kanbanView.style.display = 'block';
        }

        this.renderTasks();
    }

    clearFilters() {
        this.filters = {
            status: 'all',
            priority: 'all',
            search: '',
            sortBy: 'createdAt',
            order: 'desc'
        };

        // Actualizar controles UI
        document.getElementById('searchInput').value = '';
        document.getElementById('statusFilter').value = 'all';
        document.getElementById('priorityFilter').value = 'all';
        document.getElementById('sortSelect').value = 'createdAt';
        
        this.updateOrderToggleIcon();
        this.applyFilters();
    }

    updateOrderToggleIcon() {
        const orderToggle = document.getElementById('orderToggle');
        const icon = orderToggle.querySelector('i');
        
        if (this.filters.order === 'desc') {
            icon.className = 'icon-sort-desc';
            orderToggle.title = 'Orden descendente';
        } else {
            icon.className = 'icon-sort-asc';
            orderToggle.title = 'Orden ascendente';
        }
    }

    showEmptyState() {
        document.getElementById('emptyState').style.display = 'block';
        document.getElementById('listView').style.display = 'none';
        document.getElementById('kanbanView').style.display = 'none';
    }

    hideEmptyState() {
        document.getElementById('emptyState').style.display = 'none';
        
        if (this.currentView === 'list') {
            document.getElementById('listView').style.display = 'block';
            document.getElementById('kanbanView').style.display = 'none';
        } else {
            document.getElementById('listView').style.display = 'none';
            document.getElementById('kanbanView').style.display = 'block';
        }
    }

    // Utilidades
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

    getPriorityIcon(priority) {
        const iconMap = {
            'alta': '🔴',
            'media': '🟡',
            'baja': '🟢'
        };
        return iconMap[priority] || '🟡';
    }

    destroy() {
        // Cleanup KanbanBoard si existe
        if (this.kanbanBoard) {
            this.kanbanBoard.destroy();
            this.kanbanBoard = null;
        }
        
        console.log('TaskListView destroyed');
    }
}