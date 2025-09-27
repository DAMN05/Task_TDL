// src/config/config.js - CONFIGURACIÓN COMPLETA DE LA APLICACIÓN

export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
    TIMEOUT: 10000, // 10 segundos
    
    ENDPOINTS: {
        // 🔐 Auth endpoints
        LOGIN: '/auth/login',
        VERIFY_TOKEN: '/auth/verify', 
        REQUEST_PASSWORD_RESET: '/auth/request-password-reset',
        RESET_PASSWORD: '/auth/reset-password',
        
        // 👤 User endpoints  
        REGISTER: '/users/Registro',
        PROFILE: '/users/me', // GET, PUT, DELETE
        
        // ✅ Task endpoints
        TASKS: '/tasks', // GET, POST
        TASK_BY_ID: (id) => `/tasks/${id}`, // GET, PUT, DELETE
        KANBAN_BOARD: '/tasks/kanban', // GET
        UPDATE_TASK_STATUS: (id) => `/tasks/${id}/status` // PATCH
    },

    // Headers por defecto
    DEFAULT_HEADERS: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

// 📋 Estados de tareas (deben coincidir con el backend)
export const TASK_STATUS = {
    PENDING: 'pendiente',
    IN_PROGRESS: 'en_progreso',
    COMPLETED: 'terminada',
    
    // Labels para UI
    LABELS: {
        pendiente: 'Por hacer',
        en_progreso: 'Haciendo', 
        terminada: 'Hecho'
    },

    // Colores para UI
    COLORS: {
        pendiente: '#6B7280', // Gray
        en_progreso: '#3B82F6', // Blue
        terminada: '#10B981' // Green
    }
};

// 🎯 Prioridades de tareas
export const TASK_PRIORITY = {
    LOW: 'baja',
    MEDIUM: 'media', 
    HIGH: 'alta',

    LABELS: {
        baja: 'Baja',
        media: 'Media',
        alta: 'Alta'
    },

    COLORS: {
        baja: '#6B7280',
        media: '#F59E0B', 
        alta: '#EF4444'
    }
};

// 🎨 Configuración UI
export const UI_CONFIG = {
    // Tiempos
    SPINNER_DELAY: 300, // ms antes de mostrar spinner
    TOAST_DURATION: 4000, // ms duración toast
    REDIRECT_DELAY: 500, // ms delay antes de redireccionar
    MODAL_TRANSITION: 300, // ms transición modal
    
    // Límites de texto
    MAX_TITLE_LENGTH: 50, // Basado en tu modelo Task
    MAX_DESCRIPTION_LENGTH: 500, // Basado en tu modelo Task
    MIN_TITLE_LENGTH: 2,
    
    // Paginación
    TASKS_PER_PAGE: 20,
    
    // Responsive breakpoints
    BREAKPOINTS: {
        MOBILE: 768,
        TABLET: 1024,
        DESKTOP: 1200
    }
};

// ✅ Patrones de validación
export const VALIDATION_PATTERNS = {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    
    PASSWORD: {
        MIN_LENGTH: 8,
        HAS_UPPERCASE: /[A-Z]/,
        HAS_NUMBER: /\d/,
        HAS_SPECIAL_CHAR: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/
    }
};

// 💾 Claves para localStorage
export const LOCAL_STORAGE_KEYS = {
    TOKEN: 'todolist_token',
    USER_DATA: 'todolist_user',
    THEME: 'todolist_theme',
    PREFERENCES: 'todolist_preferences'
};

// 🛣️ Rutas de la aplicación
export const ROUTES = {
    // Públicas
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    FORGOT_PASSWORD: '/forgot-password', 
    RESET_PASSWORD: '/reset-password',
    
    // Protegidas
    DASHBOARD: '/dashboard',
    TASKS: '/tasks',
    TASK_NEW: '/tasks/new',
    PROFILE: '/profile',
    PROFILE_EDIT: '/profile/edit',
    
    // Error
    NOT_FOUND: '/404'
};

// 🔒 Rutas que requieren autenticación
export const PROTECTED_ROUTES = [
    ROUTES.DASHBOARD,
    ROUTES.TASKS,
    ROUTES.TASK_NEW,
    ROUTES.PROFILE,
    ROUTES.PROFILE_EDIT
];

// 🌐 Rutas públicas (no requieren auth)
export const PUBLIC_ROUTES = [
    ROUTES.HOME,
    ROUTES.LOGIN,
    ROUTES.SIGNUP,
    ROUTES.FORGOT_PASSWORD,
    ROUTES.RESET_PASSWORD,
    ROUTES.NOT_FOUND
];

// 📱 Configuración de la aplicación
export const APP_CONFIG = {
    NAME: 'TodoList',
    VERSION: '1.0.0',
    AUTHOR: 'Tu Nombre',
    DESCRIPTION: 'Gestiona tus tareas de manera eficiente'
};

// 🎭 Mensajes del sistema
export const MESSAGES = {
    // Éxito
    SUCCESS: {
        LOGIN: 'Sesión iniciada correctamente',
        LOGOUT: 'Sesión cerrada correctamente',
        SIGNUP: 'Cuenta creada con éxito',
        TASK_CREATED: 'Tarea creada correctamente',
        TASK_UPDATED: 'Tarea actualizada',
        TASK_DELETED: 'Tarea eliminada',
        PROFILE_UPDATED: 'Perfil actualizado',
        ACCOUNT_DELETED: 'Cuenta eliminada',
        PASSWORD_RESET_SENT: 'Revisa tu correo para continuar',
        PASSWORD_UPDATED: 'Contraseña actualizada'
    },

    // Errores
    ERROR: {
        GENERIC: 'Ha ocurrido un error inesperado',
        NETWORK: 'Error de conexión. Inténtalo de nuevo',
        SERVER: 'Error del servidor. Inténtalo más tarde', 
        SESSION_EXPIRED: 'Sesión expirada. Inicia sesión de nuevo',
        INVALID_CREDENTIALS: 'Correo o contraseña inválidos',
        EMAIL_EXISTS: 'Este correo ya está registrado',
        ACCOUNT_BLOCKED: 'Cuenta temporalmente bloqueada',
        INVALID_TOKEN: 'Enlace inválido o caducado',
        FUTURE_DATE: 'La fecha debe ser futura',
        TASK_NOT_FOUND: 'Tarea no encontrada',
        UNAUTHORIZED: 'No tienes permisos para esta acción'
    },

    // Confirmaciones
    CONFIRM: {
        DELETE_TASK: '¿Seguro que deseas borrar esta tarea?',
        DELETE_ACCOUNT: '¿Estás seguro? Esta acción no se puede deshacer',
        LOGOUT: '¿Cerrar sesión?'
    }
};

// 🎨 Configuración de temas (futuro)
export const THEME_CONFIG = {
    DEFAULT: 'light',
    AVAILABLE: ['light', 'dark', 'system']
};