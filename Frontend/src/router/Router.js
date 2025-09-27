// src/router/Router.js - 🛣️ SISTEMA DE ENRUTAMIENTO SPA

import { ROUTES, PROTECTED_ROUTES, PUBLIC_ROUTES } from '../config/config.js';
import { UIUtils } from '../utils/UIUtils.js';

/**
 * 🛣️ Router para Single Page Application
 * - Navegación sin recargar página
 * - Protección de rutas autenticadas
 * - Carga dinámica de vistas
 * - Manejo de historial del navegador
 */
export class Router {
    constructor(authService) {
        this.authService = authService;
        this.currentRoute = null;
        this.currentView = null;
        this.routes = new Map();
        this.beforeRouteChange = null;
        this.afterRouteChange = null;
        
        // Configurar rutas
        this.setupRoutes();
        
        // Configurar eventos
        this.setupEventListeners();
    }

    /**
     * ⚙️ CONFIGURAR RUTAS Y SUS COMPONENTES
     */
    setupRoutes() {
        // Rutas públicas (no requieren autenticación)
        this.routes.set(ROUTES.HOME, {
            component: () => import('../components/shared/HomeView.js'),
            title: 'TodoList - Gestiona tus tareas',
            requiresAuth: false,
            meta: { description: 'Bienvenido a TodoList' }
        });

        this.routes.set(ROUTES.LOGIN, {
            component: () => import('../components/auth/LoginView.js'),
            title: 'Iniciar Sesión - TodoList',
            requiresAuth: false,
            redirectIfAuth: ROUTES.DASHBOARD,
            meta: { description: 'Inicia sesión en tu cuenta' }
        });

        this.routes.set(ROUTES.SIGNUP, {
            component: () => import('../components/auth/SignupView.js'),
            title: 'Crear Cuenta - TodoList',
            requiresAuth: false,
            redirectIfAuth: ROUTES.DASHBOARD,
            meta: { description: 'Crea tu cuenta gratuita' }
        });

        this.routes.set(ROUTES.FORGOT_PASSWORD, {
            component: () => import('../components/auth/ForgotPasswordView.js'),
            title: 'Recuperar Contraseña - TodoList',
            requiresAuth: false,
            redirectIfAuth: ROUTES.DASHBOARD,
            meta: { description: 'Recupera tu contraseña' }
        });

        this.routes.set(ROUTES.RESET_PASSWORD, {
            component: () => import('../components/auth/ResetPasswordView.js'),
            title: 'Nueva Contraseña - TodoList',
            requiresAuth: false,
            redirectIfAuth: ROUTES.DASHBOARD,
            meta: { description: 'Establece tu nueva contraseña' }
        });

        // Rutas protegidas (requieren autenticación)
        this.routes.set(ROUTES.DASHBOARD, {
            component: () => import('../components/dashboard/DashboardView.js'),
            title: 'Dashboard - TodoList',
            requiresAuth: true,
            meta: { description: 'Tu panel de control personal' }
        });

        this.routes.set(ROUTES.TASKS, {
            component: () => import('../components/tasks/TaskListView.js'),
            title: 'Mis Tareas - TodoList',
            requiresAuth: true,
            meta: { description: 'Gestiona todas tus tareas' }
        });

        this.routes.set(ROUTES.TASK_NEW, {
            component: () => import('../components/tasks/TaskFormView.js'),
            title: 'Nueva Tarea - TodoList',
            requiresAuth: true,
            meta: { description: 'Crear una nueva tarea' }
        });

        this.routes.set(ROUTES.PROFILE, {
            component: () => import('../components/profile/ProfileView.js'),
            title: 'Mi Perfil - TodoList',
            requiresAuth: true,
            meta: { description: 'Ver y gestionar tu perfil' }
        });

        this.routes.set(ROUTES.PROFILE_EDIT, {
            component: () => import('../components/profile/ProfileEditView.js'),
            title: 'Editar Perfil - TodoList',
            requiresAuth: true,
            meta: { description: 'Editar información de tu perfil' }
        });

        // Ruta de error 404
        this.routes.set(ROUTES.NOT_FOUND, {
            component: () => import('../components/shared/NotFoundView.js'),
            title: 'Página No Encontrada - TodoList',
            requiresAuth: false,
            meta: { description: 'La página que buscas no existe' }
        });
    }

    /**
     * 🎧 CONFIGURAR EVENT LISTENERS
     */
    setupEventListeners() {
        // Cambios en el historial del navegador (botón atrás/adelante)
        window.addEventListener('popstate', (e) => {
            const path = e.state?.path || window.location.pathname;
            this.navigateToPath(path, false); // false = no agregar al historial
        });

        // Interceptar eventos de sesión expirada
        window.addEventListener('auth:sessionExpired', () => {
            this.navigateTo(ROUTES.LOGIN);
            UIUtils.showToast('Sesión expirada. Inicia sesión de nuevo', 'warning');
        });

        window.addEventListener('auth:redirectToLogin', (e) => {
            this.navigateTo(ROUTES.LOGIN);
            if (e.detail?.message) {
                UIUtils.showToast(e.detail.message, 'warning');
            }
        });
    }

    /**
     * 🚀 INICIALIZAR ROUTER
     */
    init() {
        console.log('🛣️ Inicializando Router...');
        
        // Obtener ruta actual
        const currentPath = window.location.pathname;
        
        // Navegar a la ruta actual o home
        this.navigateToPath(currentPath || ROUTES.HOME, false);
        
        console.log('✅ Router inicializado');
    }

    /**
     * 🧭 NAVEGAR A RUTA
     */
    async navigateTo(path, addToHistory = true) {
        return this.navigateToPath(path, addToHistory);
    }

    /**
     * 🧭 NAVEGAR A RUTA INTERNA
     */
    async navigateToPath(path, addToHistory = true) {
        try {
            console.log(`🧭 Navegando a: ${path}`);

            // Verificar si la ruta existe
            let route = this.routes.get(path);
            
            // Si no existe, buscar ruta 404
            if (!route) {
                console.warn(`⚠️ Ruta no encontrada: ${path}`);
                path = ROUTES.NOT_FOUND;
                route = this.routes.get(ROUTES.NOT_FOUND);
            }

            // Hook antes del cambio de ruta
            if (this.beforeRouteChange) {
                const canNavigate = await this.beforeRouteChange(path, this.currentRoute);
                if (canNavigate === false) {
                    return false;
                }
            }

            // Verificar autenticación
            const authCheck = await this.checkAuthentication(path, route);
            if (!authCheck) {
                return false; // La verificación ya manejó la redirección
            }

            // Agregar al historial si es necesario
            if (addToHistory && path !== window.location.pathname) {
                history.pushState({ path }, '', path);
            }

            // Cargar y renderizar vista
            await this.loadAndRenderView(path, route);

            // Hook después del cambio de ruta
            if (this.afterRouteChange) {
                this.afterRouteChange(path, this.currentRoute);
            }

            // Actualizar ruta actual
            this.currentRoute = path;
            
            return true;

        } catch (error) {
            console.error('❌ Error navegando:', error);
            this.handleNavigationError(error);
            return false;
        }
    }

    /**
     * 🔐 VERIFICAR AUTENTICACIÓN
     */
    async checkAuthentication(path, route) {
        const isAuthenticated = this.authService.isAuthenticated();
        const requiresAuth = route.requiresAuth;
        const redirectIfAuth = route.redirectIfAuth;

        // Ruta requiere autenticación pero usuario no está autenticado
        if (requiresAuth && !isAuthenticated) {
            console.log('🔐 Ruta protegida, redirigiendo a login...');
            this.navigateToPath(ROUTES.LOGIN, true);
            UIUtils.showToast('Inicia sesión para acceder', 'warning');
            return false;
        }

        // Usuario autenticado accediendo a ruta que debe redirigir
        if (isAuthenticated && redirectIfAuth) {
            console.log('🔐 Usuario autenticado, redirigiendo...');
            this.navigateToPath(redirectIfAuth, true);
            return false;
        }

        return true;
    }

    /**
     * 📱 CARGAR Y RENDERIZAR VISTA
     */
    async loadAndRenderView(path, route) {
        const container = document.getElementById('app-content');
        if (!container) {
            throw new Error('Container app-content no encontrado');
        }

        try {
            // Mostrar loading
            this.showLoadingState(container);

            // Cargar componente dinámicamente
            const componentModule = await route.component();
            const ViewComponent = componentModule.default || componentModule;

            // Crear instancia del componente
            if (typeof ViewComponent === 'function') {
                this.currentView = new ViewComponent();
            } else {
                throw new Error(`Componente inválido para la ruta: ${path}`);
            }

            // Renderizar vista
            const viewHTML = await this.currentView.render();
            container.innerHTML = viewHTML;

            // Ejecutar lógica post-render si existe
            if (this.currentView.afterRender) {
                await this.currentView.afterRender();
            }

            // Configurar eventos si existe el método
            if (this.currentView.setupEventListeners) {
                this.currentView.setupEventListeners();
            }

            // Actualizar metadatos de la página
            this.updatePageMeta(route);

            // Actualizar navegación activa
            this.updateActiveNavigation(path);

            console.log(`✅ Vista cargada: ${path}`);

        } catch (error) {
            console.error(`❌ Error cargando vista ${path}:`, error);
            this.showErrorState(container, error);
        }
    }

    /**
     * 🔄 MOSTRAR ESTADO DE CARGA
     */
    showLoadingState(container) {
        container.innerHTML = `
            <div class="loading-view">
                <div class="spinner">
                    <div class="spinner__circle"></div>
                </div>
                <p>Cargando vista...</p>
            </div>
        `;
    }

    /**
     * ❌ MOSTRAR ESTADO DE ERROR
     */
    showErrorState(container, error) {
        container.innerHTML = `
            <div class="error-view">
                <div class="error-content">
                    <h2>Error cargando la página</h2>
                    <p>Ha ocurrido un error inesperado al cargar esta vista.</p>
                    <div class="error-actions">
                        <button onclick="window.location.reload()" class="btn btn--primary">
                            Recargar página
                        </button>
                        <button onclick="history.back()" class="btn btn--secondary">
                            Volver atrás
                        </button>
                    </div>
                </div>
            </div>
        `;

        UIUtils.showToast('Error cargando la página', 'error');
    }

    /**
     * 📄 ACTUALIZAR METADATOS DE LA PÁGINA
     */
    updatePageMeta(route) {
        // Actualizar título
        if (route.title) {
            document.title = route.title;
        }

        // Actualizar meta descripción
        if (route.meta?.description) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
                metaDesc = document.createElement('meta');
                metaDesc.name = 'description';
                document.head.appendChild(metaDesc);
            }
            metaDesc.content = route.meta.description;
        }
    }

    /**
     * 🧭 ACTUALIZAR NAVEGACIÓN ACTIVA
     */
    updateActiveNavigation(currentPath) {
        // Remover clases activas existentes
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('nav-link--active'));

        // Agregar clase activa al enlace correspondiente
        const activeLink = document.querySelector(`[data-route="${currentPath}"]`);
        if (activeLink) {
            activeLink.classList.add('nav-link--active');
        }
    }

    /**
     * ⚠️ MANEJAR ERROR DE NAVEGACIÓN
     */
    handleNavigationError(error) {
        console.error('💥 Error crítico en navegación:', error);
        
        // Intentar navegar a home como fallback
        try {
            this.navigateToPath(ROUTES.HOME, false);
        } catch (fallbackError) {
            console.error('💥 Error en fallback:', fallbackError);
            // Recargar página como último recurso
            window.location.href = ROUTES.HOME;
        }
    }

    /**
     * 🔧 MÉTODOS PÚBLICOS PARA CONFIGURACIÓN
     */
    
    // Hook antes de cambiar de ruta
    setBeforeRouteChange(callback) {
        this.beforeRouteChange = callback;
    }

    // Hook después de cambiar de ruta
    setAfterRouteChange(callback) {
        this.afterRouteChange = callback;
    }

    // Agregar ruta personalizada
    addRoute(path, routeConfig) {
        this.routes.set(path, routeConfig);
    }

    // Remover ruta
    removeRoute(path) {
        this.routes.delete(path);
    }

    /**
     * 🎯 GETTERS Y UTILIDADES
     */
    
    getCurrentRoute() {
        return this.currentRoute;
    }

    getCurrentView() {
        return this.currentView;
    }

    getRoutes() {
        return Array.from(this.routes.keys());
    }

    isCurrentRoute(path) {
        return this.currentRoute === path;
    }

    // Verificar si una ruta requiere autenticación
    isProtectedRoute(path) {
        return PROTECTED_ROUTES.includes(path);
    }

    // Verificar si una ruta es pública
    isPublicRoute(path) {
        return PUBLIC_ROUTES.includes(path);
    }

    /**
     * 🧭 MÉTODOS DE NAVEGACIÓN ESPECÍFICOS
     */
    
    goHome() {
        return this.navigateTo(ROUTES.HOME);
    }

    goToLogin() {
        return this.navigateTo(ROUTES.LOGIN);
    }

    goToSignup() {
        return this.navigateTo(ROUTES.SIGNUP);
    }

    goToDashboard() {
        return this.navigateTo(ROUTES.DASHBOARD);
    }

    goToTasks() {
        return this.navigateTo(ROUTES.TASKS);
    }

    goToProfile() {
        return this.navigateTo(ROUTES.PROFILE);
    }

    goBack() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            this.goHome();
        }
    }

    goForward() {
        window.history.forward();
    }

    // Recargar vista actual
    async reload() {
        if (this.currentRoute) {
            await this.navigateToPath(this.currentRoute, false);
        }
    }

    /**
     * 🔧 MÉTODOS DE DEBUGGING
     */
    
    getRouterState() {
        return {
            currentRoute: this.currentRoute,
            currentView: this.currentView?.constructor.name,
            totalRoutes: this.routes.size,
            isAuthenticated: this.authService.isAuthenticated(),
            availableRoutes: this.getRoutes()
        };
    }

    // Listar todas las rutas configuradas
    listRoutes() {
        const routeList = [];
        this.routes.forEach((config, path) => {
            routeList.push({
                path,
                title: config.title,
                requiresAuth: config.requiresAuth,
                redirectIfAuth: config.redirectIfAuth
            });
        });
        return routeList;
    }

    /**
     * 🧹 LIMPIAR ROUTER
     */
    destroy() {
        // Remover event listeners
        window.removeEventListener('popstate', this.handlePopstate);
        window.removeEventListener('auth:sessionExpired', this.handleSessionExpired);
        window.removeEventListener('auth:redirectToLogin', this.handleRedirectToLogin);
        
        // Limpiar vista actual
        if (this.currentView && this.currentView.destroy) {
            this.currentView.destroy();
        }
        
        this.currentView = null;
        this.currentRoute = null;
        
        console.log('🧹 Router destruido');
    }
}