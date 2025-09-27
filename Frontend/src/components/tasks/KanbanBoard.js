import TaskService from '../../services/TaskService.js';
import { UIUtils } from '../../utils/UIUtils.js';
import { DateUtils } from '../../utils/DateUtils.js';

export default class KanbanBoard {
    constructor(options = {}) {
        this.viewName = 'KanbanBoard';
        this.taskService = new TaskService();
        this.container = options.container || null;
        this.tasks = [];
        this.filteredTasks = [];
        this.draggedTask = null;
        this.draggedElement = null;
        this.filters = options.filters || {};
        this.onTaskUpdate = options.onTaskUpdate || null;
        this.onTaskSelect = options.onTaskSelect || null;
        this.isReadOnly = options.readOnly || false;
    }

    async render() {
        return `
            <div class="kanban-board-container" id="kanbanContainer">
                <!-- Header del Kanban -->
                <div class="kanban-header">
                    <div class="kanban-title-section">
                        <h2 class="kanban-title">
                            <i class="icon-board"></i>
                            Tablero Kanban
                        </h2>
                        <div class="kanban-stats" id="kanbanStats">
                            <span class="kanban-total">0 tareas</span>
                        </div>
                    </div>
                    
                    ${!this.isReadOnly ? `
                        <div class="kanban-actions">
                            <button class="btn btn-primary btn-small" id="addTaskBtn">
                                <i class="icon-plus"></i>
                                Nueva Tarea
                            </button>
                            <button class="btn btn-secondary btn-small" id="refreshBtn">
                                <i class="icon-refresh"></i>
                                Actualizar
                            </button>
                        </div>
                    ` : ''}
                </div>

                <!-- Loading State -->
                <div class="kanban-loading" id="kanbanLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando tablero...</p>
                </div>

                <!-- Kanban Board -->
                <div class="kanban-board" id="kanbanBoard">
                    <!-- Columna Pendiente -->
                    <div class="kanban-column" data-status="pendiente">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-pending">
                                    <i class="icon-clock"></i>
                                </div>
                                <h3>Pendiente</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="pendingCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="pendingTasks" 
                                 data-status="pendiente"
                                 ${!this.isReadOnly ? 'data-droppable="true"' : ''}>
                                <!-- Las tareas pendientes se cargarán aquí -->
                            </div>
                            
                            ${!this.isReadOnly ? `
                                <div class="kanban-add-task" data-status="pendiente">
                                    <button class="kanban-add-btn" title="Agregar tarea pendiente">
                                        <i class="icon-plus"></i>
                                        <span>Agregar tarea</span>
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Columna En Progreso -->
                    <div class="kanban-column" data-status="en_progreso">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-progress">
                                    <i class="icon-play"></i>
                                </div>
                                <h3>En Progreso</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="progressCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="progressTasks" 
                                 data-status="en_progreso"
                                 ${!this.isReadOnly ? 'data-droppable="true"' : ''}>
                                <!-- Las tareas en progreso se cargarán aquí -->
                            </div>
                            
                            ${!this.isReadOnly ? `
                                <div class="kanban-add-task" data-status="en_progreso">
                                    <button class="kanban-add-btn" title="Agregar tarea en progreso">
                                        <i class="icon-plus"></i>
                                        <span>Agregar tarea</span>
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Columna Completada -->
                    <div class="kanban-column" data-status="terminada">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-completed">
                                    <i class="icon-check"></i>
                                </div>
                                <h3>Completada</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="completedCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="completedTasks" 
                                 data-status="terminada"
                                 ${!this.isReadOnly ? 'data-droppable="true"' : ''}>
                                <!-- Las tareas completadas se cargarán aquí -->
                            </div>
                            
                            ${!this.isReadOnly ? `
                                <div class="kanban-add-task" data-status="terminada">
                                    <button class="kanban-add-btn" title="Marcar como completada">
                                        <i class="icon-check"></i>
                                        <span>Marcar completada</span>
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <!-- Estado Vacío -->
                <div class="kanban-empty-state" id="kanbanEmpty" style="display: none;">
                    <div class="empty-kanban-icon">
                        <i class="icon-board-empty"></i>
                    </div>
                    <h3>No hay tareas para mostrar</h3>
                    <p>Las tareas aparecerán aquí organizadas por estado</p>
                    ${!this.isReadOnly ? `
                        <button class="btn btn-primary" id="createFirstKanbanTask">
                            <i class="icon-plus"></i>
                            Crear Primera Tarea
                        </button>
                    ` : ''}
                </div>

                <!-- Drop Indicator -->
                <div class="kanban-drop-indicator" id="dropIndicator" style="display: none;">
                    <div class="drop-indicator-content">
                        <i class="icon-move"></i>
                        <span>Soltar aquí</span>
                    </div>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        if (!this.isReadOnly) {
            // Botón agregar tarea
            const addTaskBtn = document.getElementById('addTaskBtn');
            if (addTaskBtn) {
                addTaskBtn.addEventListener('click', () => {
                    this.handleAddTask();
                });
            }

            // Botón crear primera tarea
            const createFirstKanbanTask = document.getElementById('createFirstKanbanTask');
            if (createFirstKanbanTask) {
                createFirstKanbanTask.addEventListener('click', () => {
                    this.handleAddTask();
                });
            }

            // Botones de agregar por columna
            const addTaskBtns = document.querySelectorAll('.kanban-add-btn');
            addTaskBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const status = e.target.closest('.kanban-add-task').dataset.status;
                    this.handleAddTask(status);
                });
            });

            // Setup Drag and Drop
            this.setupDragAndDrop();
        }

        // Botón refresh
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', async () => {
                await this.refresh();
            });
        }
    }

    async init() {
        if (this.container) {
            this.container.innerHTML = await this.render();
            this.setupEventListeners();
            await this.loadTasks();
        }
    }

    async loadTasks(showLoading = true) {
        const loadingElement = document.getElementById('kanbanLoading');
        const boardElement = document.getElementById('kanbanBoard');
        
        try {
            if (showLoading && loadingElement) {
                loadingElement.style.display = 'block';
                if (boardElement) boardElement.style.display = 'none';
            }

            this.tasks = await this.taskService.getTasks();
            this.applyFilters();
            this.renderTasks();
            this.updateStats();
            
        } catch (error) {
            console.error('Error cargando tareas para Kanban:', error);
            UIUtils.showToast('Error cargando las tareas', 'error');
        } finally {
            if (showLoading && loadingElement) {
                loadingElement.style.display = 'none';
                if (boardElement) boardElement.style.display = 'block';
            }
        }
    }

    applyFilters() {
        this.filteredTasks = this.tasks.filter(task => {
            // Aplicar filtros si existen
            if (this.filters.priority && this.filters.priority !== 'all') {
                if (task.prioridad !== this.filters.priority) return false;
            }
            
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
    }

    renderTasks() {
        if (this.filteredTasks.length === 0) {
            this.showEmptyState();
            return;
        }

        this.hideEmptyState();

        // Agrupar tareas por estado
        const tasksByStatus = {
            pendiente: this.filteredTasks.filter(t => t.estado === 'pendiente'),
            en_progreso: this.filteredTasks.filter(t => t.estado === 'en_progreso'),
            terminada: this.filteredTasks.filter(t => t.estado === 'terminada')
        };

        // Renderizar cada columna
        this.renderColumn('pendingTasks', tasksByStatus.pendiente);
        this.renderColumn('progressTasks', tasksByStatus.en_progreso);
        this.renderColumn('completedTasks', tasksByStatus.terminada);

        // Actualizar contadores
        this.updateColumnCounts(tasksByStatus);

        // Setup listeners para las tareas renderizadas
        this.setupTaskListeners();
    }

    renderColumn(containerId, tasks) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = tasks.map(task => this.renderKanbanCard(task)).join('');
    }

    renderKanbanCard(task) {
        const priorityClass = this.getPriorityClass(task.prioridad);
        const isOverdue = task.fechaVencimiento && new Date(task.fechaVencimiento) < new Date();
        const dueDate = task.fechaVencimiento 
            ? DateUtils.formatRelativeDate(new Date(task.fechaVencimiento))
            : null;

        return `
            <div class="kanban-card ${priorityClass} ${isOverdue ? 'overdue' : ''}" 
                 data-task-id="${task._id}"
                 ${!this.isReadOnly ? 'draggable="true"' : ''}>
                
                <!-- Card Header -->
                <div class="kanban-card-header">
                    <div class="kanban-card-priority">
                        <span class="priority-indicator ${priorityClass}" title="Prioridad ${task.prioridad}">
                            ${this.getPriorityIcon(task.prioridad)}
                        </span>
                    </div>
                    
                    ${!this.isReadOnly ? `
                        <div class="kanban-card-actions">
                            <button class="card-action-btn" data-action="edit" title="Editar">
                                <i class="icon-edit"></i>
                            </button>
                            <div class="card-menu">
                                <button class="card-action-btn menu-trigger" title="Más opciones">
                                    <i class="icon-more"></i>
                                </button>
                                <div class="card-menu-content">
                                    <button data-action="duplicate" class="menu-item">
                                        <i class="icon-copy"></i>
                                        Duplicar
                                    </button>
                                    <button data-action="move" class="menu-item">
                                        <i class="icon-move"></i>
                                        Mover
                                    </button>
                                    <hr class="menu-divider">
                                    <button data-action="delete" class="menu-item danger">
                                        <i class="icon-trash"></i>
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ` : ''}
                </div>

                <!-- Card Content -->
                <div class="kanban-card-content">
                    <h4 class="kanban-card-title" title="${UIUtils.escapeHtml(task.titulo)}">
                        ${UIUtils.escapeHtml(task.titulo)}
                    </h4>
                    
                    ${task.descripcion ? `
                        <p class="kanban-card-description" title="${UIUtils.escapeHtml(task.descripcion)}">
                            ${UIUtils.escapeHtml(task.descripcion.substring(0, 100))}${task.descripcion.length > 100 ? '...' : ''}
                        </p>
                    ` : ''}
                </div>

                <!-- Card Footer -->
                <div class="kanban-card-footer">
                    <div class="kanban-card-info">
                        ${dueDate ? `
                            <div class="kanban-card-due ${isOverdue ? 'overdue' : ''}">
                                <i class="icon-calendar"></i>
                                <span>${dueDate}</span>
                                ${isOverdue ? '<i class="icon-alert-triangle" title="Vencida"></i>' : ''}
                            </div>
                        ` : ''}
                        
                        <div class="kanban-card-created">
                            <i class="icon-time"></i>
                            <span>${DateUtils.formatRelativeDate(new Date(task.createdAt || task.fechaCreacion))}</span>
                        </div>
                    </div>

                    ${!this.isReadOnly ? `
                        <div class="kanban-card-quick-actions">
                            ${this.getQuickActionButton(task)}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    getQuickActionButton(task) {
        const actions = {
            'pendiente': { 
                action: 'start',
                icon: 'icon-play',
                text: 'Iniciar',
                class: 'btn-start'
            },
            'en_progreso': {
                action: 'complete',
                icon: 'icon-check',
                text: 'Completar',
                class: 'btn-complete'
            },
            'terminada': {
                action: 'restart',
                icon: 'icon-refresh',
                text: 'Reiniciar',
                class: 'btn-restart'
            }
        };

        const actionConfig = actions[task.estado] || actions['pendiente'];
        
        return `
            <button class="kanban-quick-btn ${actionConfig.class}" 
                    data-action="${actionConfig.action}"
                    title="${actionConfig.text}">
                <i class="${actionConfig.icon}"></i>
                <span>${actionConfig.text}</span>
            </button>
        `;
    }

    setupTaskListeners() {
        const kanbanCards = document.querySelectorAll('.kanban-card');
        
        kanbanCards.forEach(card => {
            const taskId = card.dataset.taskId;
            
            // Click en la tarjeta para seleccionar/ver detalles
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.kanban-card-actions') && 
                    !e.target.closest('.kanban-card-quick-actions')) {
                    this.handleTaskSelect(taskId);
                }
            });

            // Botones de acción
            const editBtn = card.querySelector('[data-action="edit"]');
            const duplicateBtn = card.querySelector('[data-action="duplicate"]');
            const deleteBtn = card.querySelector('[data-action="delete"]');
            const quickActionBtn = card.querySelector('.kanban-quick-btn');

            if (editBtn) {
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.handleTaskEdit(taskId);
                });
            }

            if (duplicateBtn) {
                duplicateBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.handleTaskDuplicate(taskId);
                });
            }

            if (deleteBtn) {
                deleteBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    await this.handleTaskDelete(taskId);
                });
            }

            if (quickActionBtn) {
                quickActionBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    const action = e.target.closest('.kanban-quick-btn').dataset.action;
                    await this.handleQuickAction(taskId, action);
                });
            }

            // Menu de opciones
            const menuTrigger = card.querySelector('.menu-trigger');
            const menuContent = card.querySelector('.card-menu-content');
            
            if (menuTrigger && menuContent) {
                menuTrigger.addEventListener('click', (e) => {
                    e.stopPropagation();
                    
                    // Cerrar otros menus abiertos
                    document.querySelectorAll('.card-menu-content.active').forEach(menu => {
                        if (menu !== menuContent) menu.classList.remove('active');
                    });
                    
                    menuContent.classList.toggle('active');
                });
            }
        });

        // Cerrar menus al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.card-menu')) {
                document.querySelectorAll('.card-menu-content.active').forEach(menu => {
                    menu.classList.remove('active');
                });
            }
        });
    }

    setupDragAndDrop() {
        if (this.isReadOnly) return;

        const kanbanContainer = document.getElementById('kanbanContainer');
        if (!kanbanContainer) return;

        // Drag start
        kanbanContainer.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('kanban-card')) {
                this.draggedTask = e.target;
                this.draggedElement = e.target;
                
                e.target.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/html', e.target.outerHTML);
                
                // Mostrar indicadores de drop
                this.showDropIndicators();
            }
        });

        // Drag end
        kanbanContainer.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('kanban-card')) {
                e.target.classList.remove('dragging');
                this.draggedTask = null;
                this.draggedElement = null;
                
                // Ocultar indicadores de drop
                this.hideDropIndicators();
            }
        });

        // Drop zones
        const dropZones = document.querySelectorAll('[data-droppable="true"]');
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                
                if (this.draggedTask) {
                    zone.classList.add('drag-over');
                    this.updateDropIndicator(zone);
                }
            });

            zone.addEventListener('dragleave', (e) => {
                if (!zone.contains(e.relatedTarget)) {
                    zone.classList.remove('drag-over');
                }
            });

            zone.addEventListener('drop', async (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                
                if (this.draggedTask) {
                    const newStatus = zone.dataset.status;
                    const taskId = this.draggedTask.dataset.taskId;
                    
                    await this.handleTaskMove(taskId, newStatus);
                }
            });
        });
    }

    showDropIndicators() {
        document.querySelectorAll('[data-droppable="true"]').forEach(zone => {
            zone.classList.add('drop-zone-active');
        });
    }

    hideDropIndicators() {
        document.querySelectorAll('[data-droppable="true"]').forEach(zone => {
            zone.classList.remove('drop-zone-active', 'drag-over');
        });
        
        const dropIndicator = document.getElementById('dropIndicator');
        if (dropIndicator) {
            dropIndicator.style.display = 'none';
        }
    }

    updateDropIndicator(zone) {
        const dropIndicator = document.getElementById('dropIndicator');
        if (!dropIndicator) return;

        const rect = zone.getBoundingClientRect();
        dropIndicator.style.display = 'block';
        dropIndicator.style.left = `${rect.left}px`;
        dropIndicator.style.top = `${rect.top}px`;
        dropIndicator.style.width = `${rect.width}px`;
        dropIndicator.style.height = `${rect.height}px`;
    }

    // Handlers
    handleAddTask(status = 'pendiente') {
        const url = status ? `/tasks/new?status=${status}` : '/tasks/new';
        window.router.navigate(url);
    }

    handleTaskSelect(taskId) {
        if (this.onTaskSelect) {
            this.onTaskSelect(taskId);
        } else {
            window.router.navigate(`/tasks/${taskId}`);
        }
    }

    handleTaskEdit(taskId) {
        window.router.navigate(`/tasks/${taskId}/edit`);
    }

    async handleTaskDuplicate(taskId) {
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

            await this.taskService.createTask(duplicatedTask);
            UIUtils.showToast('Tarea duplicada correctamente', 'success');
            
            await this.refresh();
            
            if (this.onTaskUpdate) {
                this.onTaskUpdate();
            }
            
        } catch (error) {
            console.error('Error duplicando tarea:', error);
            UIUtils.showToast('Error al duplicar la tarea', 'error');
        }
    }

    async handleTaskDelete(taskId) {
        const confirmed = await UIUtils.showConfirm(
            '¿Eliminar tarea?',
            'Esta acción no se puede deshacer'
        );

        if (!confirmed) return;

        try {
            await this.taskService.deleteTask(taskId);
            UIUtils.showToast('Tarea eliminada correctamente', 'success');
            
            await this.refresh();
            
            if (this.onTaskUpdate) {
                this.onTaskUpdate();
            }
            
        } catch (error) {
            console.error('Error eliminando tarea:', error);
            UIUtils.showToast('Error al eliminar la tarea', 'error');
        }
    }

    async handleQuickAction(taskId, action) {
        const task = this.tasks.find(t => t._id === taskId);
        if (!task) return;

        let newStatus;
        switch (action) {
            case 'start':
                newStatus = 'en_progreso';
                break;
            case 'complete':
                newStatus = 'terminada';
                break;
            case 'restart':
                newStatus = 'pendiente';
                break;
            default:
                return;
        }

        await this.handleTaskMove(taskId, newStatus);
    }

    async handleTaskMove(taskId, newStatus) {
        try {
            await this.taskService.updateTaskStatus(taskId, newStatus);
            
            // Actualizar tarea local
            const taskIndex = this.tasks.findIndex(t => t._id === taskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex].estado = newStatus;
            }

            // Re-renderizar sin loading
            this.applyFilters();
            this.renderTasks();
            this.updateStats();

            UIUtils.showToast('Estado actualizado correctamente', 'success');
            
            if (this.onTaskUpdate) {
                this.onTaskUpdate();
            }
            
        } catch (error) {
            console.error('Error moviendo tarea:', error);
            UIUtils.showToast('Error al actualizar el estado', 'error');
        }
    }

    // Utilidades
    updateStats() {
        const statsElement = document.getElementById('kanbanStats');
        if (statsElement) {
            const total = this.filteredTasks.length;
            statsElement.querySelector('.kanban-total').textContent = 
                `${total} tarea${total !== 1 ? 's' : ''}`;
        }
    }

    updateColumnCounts(tasksByStatus) {
        this.updateElementText('pendingCount', tasksByStatus.pendiente.length);
        this.updateElementText('progressCount', tasksByStatus.en_progreso.length);
        this.updateElementText('completedCount', tasksByStatus.terminada.length);
    }

    updateElementText(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    showEmptyState() {
        const emptyElement = document.getElementById('kanbanEmpty');
        const boardElement = document.getElementById('kanbanBoard');
        
        if (emptyElement) emptyElement.style.display = 'block';
        if (boardElement) boardElement.style.display = 'none';
    }

    hideEmptyState() {
        const emptyElement = document.getElementById('kanbanEmpty');
        const boardElement = document.getElementById('kanbanBoard');
        
        if (emptyElement) emptyElement.style.display = 'none';
        if (boardElement) boardElement.style.display = 'block';
    }

    getPriorityClass(priority) {
        const priorityMap = {
            'alta': 'priority-high',
            'media': 'priority-medium',
            'baja': 'priority-low'
        };
        return priorityMap[priority] || 'priority-medium';
    }

    getPriorityIcon(priority) {
        const iconMap = {
            'alta': '🔴',
            'media': '🟡',
            'baja': '🟢'
        };
        return iconMap[priority] || '🟡';
    }

    // Métodos públicos
    async refresh() {
        await this.loadTasks(true);
    }

    updateFilters(filters) {
        this.filters = { ...this.filters, ...filters };
        this.applyFilters();
        this.renderTasks();
        this.updateStats();
    }

    getTasks() {
        return this.filteredTasks;
    }

    getTasksByStatus() {
        return {
            pendiente: this.filteredTasks.filter(t => t.estado === 'pendiente'),
            en_progreso: this.filteredTasks.filter(t => t.estado === 'en_progreso'),
            terminada: this.filteredTasks.filter(t => t.estado === 'terminada')
        };
    }

    destroy() {
        // Cleanup event listeners
        this.hideDropIndicators();
        console.log('KanbanBoard destroyed');
    }
}