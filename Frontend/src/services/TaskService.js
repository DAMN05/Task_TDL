// src/services/TaskService.js - ✅ SERVICIO DE GESTIÓN DE TAREAS

import { httpService } from './HttpService.js';
import { API_CONFIG, MESSAGES, TASK_STATUS } from '../config/config.js';
import { DateUtils } from '../utils/DateUtils.js';

/**
 * ✅ Servicio para operaciones de tareas
 * - CRUD completo de tareas
 * - Tablero Kanban
 * - Filtros y búsqueda
 * - Estadísticas
 */
class TaskService {
    constructor() {
        this.tasks = [];
        this.kanbanBoard = {
            pendiente: [],
            en_progreso: [],
            terminada: []
        };
        this.totalTasks = 0;
        this.currentPage = 1;
        this.filters = {};
    }

    /**
     * ✅ CREAR NUEVA TAREA
     */
    async createTask(taskData) {
        try {
            const newTask = {
                titulo: taskData.titulo?.trim(),
                descripcion: taskData.descripcion?.trim() || '',
                estado: taskData.estado || TASK_STATUS.PENDING,
                prioridad: taskData.prioridad || 'media',
                fechaVencimiento: this.formatDateForAPI(taskData.fechaVencimiento, taskData.hora)
            };

            const response = await httpService.post(API_CONFIG.ENDPOINTS.TASKS, newTask);

            if (response.success && response.data) {
                const createdTask = response.data;
                
                // Agregar a la lista local
                this.tasks.unshift(createdTask);
                this.updateKanbanBoard();
                
                console.log('✅ Tarea creada:', createdTask);
                return {
                    success: true,
                    data: createdTask,
                    message: MESSAGES.SUCCESS.TASK_CREATED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error creando tarea:', error);
            return this.handleTaskError(error, 'crear');
        }
    }

    /**
     * 📋 OBTENER TODAS LAS TAREAS
     */
    async getTasks(options = {}) {
        try {
            const params = new URLSearchParams();
            
            // Filtros
            if (options.estado) params.append('estado', options.estado);
            if (options.prioridad) params.append('prioridad', options.prioridad);
            if (options.fechaDesde) params.append('fechaDesde', options.fechaDesde);
            if (options.fechaHasta) params.append('fechaHasta', options.fechaHasta);
            if (options.search) params.append('search', options.search);
            
            // Paginación
            if (options.page) params.append('page', options.page);
            if (options.limit) params.append('limit', options.limit);
            
            // Ordenamiento
            if (options.sortBy) params.append('sortBy', options.sortBy);
            if (options.sortOrder) params.append('sortOrder', options.sortOrder);

            const queryString = params.toString();
            const endpoint = queryString ? 
                `${API_CONFIG.ENDPOINTS.TASKS}?${queryString}` : 
                API_CONFIG.ENDPOINTS.TASKS;

            const response = await httpService.get(endpoint);

            if (response.success && response.data) {
                // Si es array simple (sin paginación)
                if (Array.isArray(response.data)) {
                    this.tasks = response.data;
                    this.totalTasks = response.data.length;
                } else {
                    // Con paginación
                    this.tasks = response.data.tasks || response.data.data || [];
                    this.totalTasks = response.data.total || this.tasks.length;
                    this.currentPage = response.data.page || 1;
                }
                
                this.updateKanbanBoard();
                
                console.log(`✅ ${this.tasks.length} tareas obtenidas`);
                return {
                    success: true,
                    data: this.tasks,
                    total: this.totalTasks,
                    page: this.currentPage
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error obteniendo tareas:', error);
            return this.handleTaskError(error, 'obtener');
        }
    }

    /**
     * 📊 OBTENER TABLERO KANBAN
     */
    async getKanbanBoard() {
        try {
            const response = await httpService.get(API_CONFIG.ENDPOINTS.KANBAN_BOARD);

            if (response.success && response.data) {
                this.kanbanBoard = response.data;
                
                // También actualizar lista plana
                this.tasks = [
                    ...this.kanbanBoard.pendiente,
                    ...this.kanbanBoard.en_progreso,
                    ...this.kanbanBoard.terminada
                ];
                
                console.log('✅ Tablero Kanban obtenido');
                return {
                    success: true,
                    data: this.kanbanBoard
                };
            }

            // Si el endpoint no existe, crear tablero desde tareas actuales
            await this.getTasks();
            return {
                success: true,
                data: this.kanbanBoard
            };
            
        } catch (error) {
            console.error('❌ Error obteniendo tablero Kanban:', error);
            
            // Fallback: crear tablero desde tareas existentes
            if (error.status === 404) {
                await this.getTasks();
                return {
                    success: true,
                    data: this.kanbanBoard
                };
            }
            
            return this.handleTaskError(error, 'obtener tablero');
        }
    }

    /**
     * 👁️ OBTENER TAREA POR ID
     */
    async getTaskById(taskId) {
        try {
            const response = await httpService.get(API_CONFIG.ENDPOINTS.TASK_BY_ID(taskId));

            if (response.success && response.data) {
                console.log('✅ Tarea obtenida:', response.data);
                return {
                    success: true,
                    data: response.data
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error obteniendo tarea:', error);
            
            if (error.status === 404) {
                return {
                    success: false,
                    message: MESSAGES.ERROR.TASK_NOT_FOUND
                };
            }
            
            return this.handleTaskError(error, 'obtener');
        }
    }

    /**
     * ✏️ ACTUALIZAR TAREA
     */
    async updateTask(taskId, taskData) {
        try {
            const updateData = {
                titulo: taskData.titulo?.trim(),
                descripcion: taskData.descripcion?.trim() || '',
                estado: taskData.estado,
                prioridad: taskData.prioridad,
                fechaVencimiento: this.formatDateForAPI(taskData.fechaVencimiento, taskData.hora)
            };

            // Remover campos undefined
            Object.keys(updateData).forEach(key => {
                if (updateData[key] === undefined) {
                    delete updateData[key];
                }
            });

            const response = await httpService.put(API_CONFIG.ENDPOINTS.TASK_BY_ID(taskId), updateData);

            if (response.success && response.data) {
                const updatedTask = response.data;
                
                // Actualizar en lista local
                const index = this.tasks.findIndex(task => task.id === taskId || task._id === taskId);
                if (index !== -1) {
                    this.tasks[index] = updatedTask;
                }
                
                this.updateKanbanBoard();
                
                console.log('✅ Tarea actualizada:', updatedTask);
                return {
                    success: true,
                    data: updatedTask,
                    message: MESSAGES.SUCCESS.TASK_UPDATED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error actualizando tarea:', error);
            
            if (error.status === 400 && error.response?.data?.message?.includes('fecha')) {
                return {
                    success: false,
                    message: MESSAGES.ERROR.FUTURE_DATE
                };
            }
            
            return this.handleTaskError(error, 'actualizar');
        }
    }

    /**
     * 🔄 CAMBIAR ESTADO DE TAREA
     */
    async updateTaskStatus(taskId, newStatus) {
        try {
            const response = await httpService.patch(
                API_CONFIG.ENDPOINTS.UPDATE_TASK_STATUS(taskId), 
                { estado: newStatus }
            );

            if (response.success && response.data) {
                const updatedTask = response.data;
                
                // Actualizar en lista local
                const index = this.tasks.findIndex(task => task.id === taskId || task._id === taskId);
                if (index !== -1) {
                    this.tasks[index] = updatedTask;
                }
                
                this.updateKanbanBoard();
                
                console.log('✅ Estado de tarea actualizado:', updatedTask);
                return {
                    success: true,
                    data: updatedTask,
                    message: MESSAGES.SUCCESS.TASK_UPDATED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error cambiando estado de tarea:', error);
            return this.handleTaskError(error, 'actualizar estado');
        }
    }

    /**
     * 🗑️ ELIMINAR TAREA
     */
    async deleteTask(taskId) {
        try {
            const response = await httpService.delete(API_CONFIG.ENDPOINTS.TASK_BY_ID(taskId));

            if (response.success || response.status === 204) {
                // Remover de lista local
                this.tasks = this.tasks.filter(task => 
                    task.id !== taskId && task._id !== taskId
                );
                
                this.updateKanbanBoard();
                
                console.log('✅ Tarea eliminada:', taskId);
                return {
                    success: true,
                    message: MESSAGES.SUCCESS.TASK_DELETED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error eliminando tarea:', error);
            return this.handleTaskError(error, 'eliminar');
        }
    }

    /**
     * 🔄 ACTUALIZAR TABLERO KANBAN DESDE LISTA
     */
    updateKanbanBoard() {
        this.kanbanBoard = {
            pendiente: this.tasks.filter(task => task.estado === TASK_STATUS.PENDING),
            en_progreso: this.tasks.filter(task => task.estado === TASK_STATUS.IN_PROGRESS),
            terminada: this.tasks.filter(task => task.estado === TASK_STATUS.COMPLETED)
        };
    }

    /**
     * 📅 FORMATEAR FECHA PARA API
     */
    formatDateForAPI(date, time) {
        if (!date) return null;
        
        const dateTime = DateUtils.combineDateTime(date, time);
        return dateTime ? dateTime.toISOString() : null;
    }

    /**
     * ⚠️ MANEJAR ERRORES DE TAREAS
     */
    handleTaskError(error, action = 'procesar') {
        let message = `No pudimos ${action} la tarea`;
        
        if (error.status === 401) {
            message = MESSAGES.ERROR.SESSION_EXPIRED;
        } else if (error.status === 403) {
            message = MESSAGES.ERROR.UNAUTHORIZED;
        } else if (error.status === 404) {
            message = MESSAGES.ERROR.TASK_NOT_FOUND;
        } else if (error.code === 'NETWORK_ERROR') {
            message = MESSAGES.ERROR.NETWORK;
        } else if (error.status >= 500) {
            message = MESSAGES.ERROR.SERVER;
        } else if (error.response?.data?.message) {
            message = error.response.data.message;
        }

        return {
            success: false,
            message
        };
    }

    /**
     * 📊 OBTENER ESTADÍSTICAS
     */
    getTaskStats() {
        const total = this.tasks.length;
        const pendiente = this.kanbanBoard.pendiente.length;
        const en_progreso = this.kanbanBoard.en_progreso.length;
        const terminada = this.kanbanBoard.terminada.length;
        
        const vencidas = this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isOverdue(task.fechaVencimiento)
        ).length;

        const hoy = this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isSameDay(task.fechaVencimiento, new Date())
        ).length;

        return {
            total,
            pendiente,
            en_progreso,
            terminada,
            vencidas,
            hoy,
            completionRate: total > 0 ? Math.round((terminada / total) * 100) : 0
        };
    }

    /**
     * 🔍 FILTRAR TAREAS
     */
    filterTasks(filters = {}) {
        let filteredTasks = [...this.tasks];

        // Filtro por estado
        if (filters.estado) {
            filteredTasks = filteredTasks.filter(task => task.estado === filters.estado);
        }

        // Filtro por prioridad
        if (filters.prioridad) {
            filteredTasks = filteredTasks.filter(task => task.prioridad === filters.prioridad);
        }

        // Filtro por texto (título o descripción)
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredTasks = filteredTasks.filter(task => 
                task.titulo.toLowerCase().includes(searchTerm) ||
                task.descripcion.toLowerCase().includes(searchTerm)
            );
        }

        // Filtro por fecha
        if (filters.fechaDesde) {
            const fechaDesde = new Date(filters.fechaDesde);
            filteredTasks = filteredTasks.filter(task => 
                task.fechaVencimiento && new Date(task.fechaVencimiento) >= fechaDesde
            );
        }

        if (filters.fechaHasta) {
            const fechaHasta = new Date(filters.fechaHasta);
            filteredTasks = filteredTasks.filter(task => 
                task.fechaVencimiento && new Date(task.fechaVencimiento) <= fechaHasta
            );
        }

        // Filtro por vencimiento
        if (filters.vencimiento === 'vencidas') {
            filteredTasks = filteredTasks.filter(task => 
                task.fechaVencimiento && DateUtils.isOverdue(task.fechaVencimiento)
            );
        } else if (filters.vencimiento === 'hoy') {
            filteredTasks = filteredTasks.filter(task => 
                task.fechaVencimiento && DateUtils.isSameDay(task.fechaVencimiento, new Date())
            );
        } else if (filters.vencimiento === 'proximas') {
            const nextWeek = new Date();
            nextWeek.setDate(nextWeek.getDate() + 7);
            filteredTasks = filteredTasks.filter(task => 
                task.fechaVencimiento && 
                new Date(task.fechaVencimiento) <= nextWeek &&
                !DateUtils.isOverdue(task.fechaVencimiento)
            );
        }

        return filteredTasks;
    }

    /**
     * 📈 ORDENAR TAREAS
     */
    sortTasks(tasks, sortBy = 'createdAt', order = 'desc') {
        return [...tasks].sort((a, b) => {
            let valueA, valueB;

            switch (sortBy) {
                case 'titulo':
                    valueA = a.titulo.toLowerCase();
                    valueB = b.titulo.toLowerCase();
                    break;
                case 'fechaVencimiento':
                    valueA = a.fechaVencimiento ? new Date(a.fechaVencimiento) : new Date(0);
                    valueB = b.fechaVencimiento ? new Date(b.fechaVencimiento) : new Date(0);
                    break;
                case 'prioridad':
                    const prioridadOrder = { alta: 3, media: 2, baja: 1 };
                    valueA = prioridadOrder[a.prioridad] || 0;
                    valueB = prioridadOrder[b.prioridad] || 0;
                    break;
                case 'estado':
                    const estadoOrder = { pendiente: 1, en_progreso: 2, terminada: 3 };
                    valueA = estadoOrder[a.estado] || 0;
                    valueB = estadoOrder[b.estado] || 0;
                    break;
                case 'createdAt':
                default:
                    valueA = new Date(a.createdAt || 0);
                    valueB = new Date(b.createdAt || 0);
                    break;
            }

            if (valueA < valueB) return order === 'asc' ? -1 : 1;
            if (valueA > valueB) return order === 'asc' ? 1 : -1;
            return 0;
        });
    }

    /**
     * 🔍 BUSCAR TAREAS
     */
    searchTasks(query) {
        if (!query || query.trim() === '') {
            return this.tasks;
        }

        const searchTerm = query.toLowerCase().trim();
        return this.tasks.filter(task => 
            task.titulo.toLowerCase().includes(searchTerm) ||
            task.descripcion.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * 📱 OBTENER TAREAS PARA DASHBOARD
     */
    getDashboardData() {
        const stats = this.getTaskStats();
        const vencidas = this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isOverdue(task.fechaVencimiento)
        );
        const hoy = this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isSameDay(task.fechaVencimiento, new Date())
        );
        const proximas = this.tasks.filter(task => {
            if (!task.fechaVencimiento) return false;
            const days = DateUtils.getDaysUntil(task.fechaVencimiento);
            return days > 0 && days <= 7;
        });

        const recientes = this.sortTasks(
            this.tasks.filter(task => task.estado !== TASK_STATUS.COMPLETED), 
            'createdAt', 
            'desc'
        ).slice(0, 5);

        return {
            stats,
            vencidas: vencidas.slice(0, 5),
            hoy: hoy.slice(0, 5),
            proximas: proximas.slice(0, 5),
            recientes
        };
    }

    /**
     * 🎯 GETTERS Y UTILIDADES
     */
    
    getAllTasks() {
        return this.tasks;
    }

    getKanbanData() {
        return this.kanbanBoard;
    }

    getTaskById(id) {
        return this.tasks.find(task => task.id === id || task._id === id);
    }

    getTasksByStatus(status) {
        return this.tasks.filter(task => task.estado === status);
    }

    getTasksByPriority(priority) {
        return this.tasks.filter(task => task.prioridad === priority);
    }

    getOverdueTasks() {
        return this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isOverdue(task.fechaVencimiento)
        );
    }

    getTodayTasks() {
        return this.tasks.filter(task => 
            task.fechaVencimiento && DateUtils.isSameDay(task.fechaVencimiento, new Date())
        );
    }

    getUpcomingTasks(days = 7) {
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + days);
        
        return this.tasks.filter(task => {
            if (!task.fechaVencimiento) return false;
            const taskDate = new Date(task.fechaVencimiento);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            return taskDate >= today && taskDate <= futureDate;
        });
    }

    /**
     * 🎯 VALIDAR DATOS DE TAREA
     */
    validateTaskData(taskData) {
        const errors = {};

        // Validar título
        if (!taskData.titulo || taskData.titulo.trim().length < 2) {
            errors.titulo = 'El título debe tener al menos 2 caracteres';
        } else if (taskData.titulo.trim().length > 100) {
            errors.titulo = 'El título no puede exceder 100 caracteres';
        }

        // Validar descripción
        if (taskData.descripcion && taskData.descripcion.length > 500) {
            errors.descripcion = 'La descripción no puede exceder 500 caracteres';
        }

        // Validar estado
        const validStates = [TASK_STATUS.PENDING, TASK_STATUS.IN_PROGRESS, TASK_STATUS.COMPLETED];
        if (taskData.estado && !validStates.includes(taskData.estado)) {
            errors.estado = 'Estado inválido';
        }

        // Validar prioridad
        const validPriorities = ['baja', 'media', 'alta'];
        if (taskData.prioridad && !validPriorities.includes(taskData.prioridad)) {
            errors.prioridad = 'Prioridad inválida';
        }

        // Validar fecha de vencimiento
        if (taskData.fechaVencimiento) {
            if (!DateUtils.isValidDate(taskData.fechaVencimiento)) {
                errors.fechaVencimiento = 'Fecha inválida';
            } else if (!DateUtils.isFutureDate(taskData.fechaVencimiento)) {
                errors.fechaVencimiento = 'La fecha debe ser futura';
            }
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * 🧹 LIMPIAR DATOS
     */
    clearTasks() {
        this.tasks = [];
        this.kanbanBoard = {
            pendiente: [],
            en_progreso: [],
            terminada: []
        };
        this.totalTasks = 0;
        this.currentPage = 1;
    }

    refreshTasks() {
        return this.getTasks();
    }

    /**
     * 📊 OBTENER ESTADO DEL SERVICIO
     */
    getServiceState() {
        return {
            totalTasks: this.tasks.length,
            kanbanCounts: {
                pendiente: this.kanbanBoard.pendiente.length,
                en_progreso: this.kanbanBoard.en_progreso.length,
                terminada: this.kanbanBoard.terminada.length
            },
            stats: this.getTaskStats(),
            currentPage: this.currentPage,
            hasData: this.tasks.length > 0
        };
    }

    /**
     * 🔄 MOVER TAREA ENTRE ESTADOS (para drag & drop)
     */
    moveTask(taskId, newStatus) {
        const task = this.getTaskById(taskId);
        if (task) {
            task.estado = newStatus;
            this.updateKanbanBoard();
            return this.updateTaskStatus(taskId, newStatus);
        }
        return Promise.resolve({ success: false, message: 'Tarea no encontrada' });
    }

    /**
     * 📋 DUPLICAR TAREA
     */
    async duplicateTask(taskId) {
        const originalTask = this.getTaskById(taskId);
        if (!originalTask) {
            return { success: false, message: 'Tarea no encontrada' };
        }

        const duplicatedTask = {
            titulo: `${originalTask.titulo} (copia)`,
            descripcion: originalTask.descripcion,
            estado: TASK_STATUS.PENDING,
            prioridad: originalTask.prioridad,
            fechaVencimiento: originalTask.fechaVencimiento
        };

        return this.createTask(duplicatedTask);
    }
}

// Crear instancia singleton
export default new TaskService();
