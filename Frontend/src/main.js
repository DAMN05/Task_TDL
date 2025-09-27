// src/main.js - 🚀 APLICACIÓN PRINCIPAL TODOLIST

import { Router } from './router/Router.js';
import { AuthService } from './services/AuthService.js'; 
import { UIUtils } from './utils/UIUtils.js';
import { MESSAGES } from './config/config.js';

/**
 * 🎯 Clase principal que gestiona toda la aplicación
 * - Inicializa servicios
 * - Maneja autenticación global
 * - Configura eventos globales
 * - Gestiona el router
 */
class App {
    constructor() {
        this.router = null;
        this.authService = null;
        this.currentUser = null;
        this.isInitialized = false;
    }

    /**
     * 🚀 Inicializar aplicación
     */
    async init() {
        try {
            console.log('🚀 Inicializando TodoList App...');
            
            // Inicializar servicios
            this.authService = new AuthService();
            
            // Configurar eventos globales
            this.setupGlobalEvents();
            
            // Verificar estado de autenticación
            await this.checkAuthStatus();
            
            // Inicializar router
            this.router = new Router(this.authService);
            this.router.init();
            
            // Marcar como inicializada
            this.isInitialized = true;
            
            // Ocultar loading inicial
            this.hideInitialLoading();
            
            console.log('✅ App inicializada correctamente');
            
        } catch (error) {
            console.error('❌ Error inicializando app:', error);
            this.handleInitError(error);
        }
    }

    /**
     * 🔧 Configurar eventos globales de la aplicación
     */
    setupGlobalEvents() {
        // 🚪 Logout global
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                await this.handleLogout();
            });
        }

        // 📱 Mobile menu toggle
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // 🛣️ Navegación SPA
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-route]');
            if (link && this.router) {
                e.preventDefault();
                const route = link.dataset.route;
                this.router.navigateTo(route);
            }
        });

        // ⚠️ Manejo de errores globales
        window.addEventListener('error', (event) => {
            console.error('💥 Error global:', event.error);
            this.handleGlobalError(event.error);
        });

        // 🔄 Manejo de promesas rechazadas
        window.addEventListener('unhandledrejection', (event) => {
            console.error('💥 Promise rechazada:', event.reason);
            this.handleGlobalError(event.reason);
        });

        // 🌐 Cambios en la conexión
        window.addEventListener('online', () => {
            UIUtils.showToast('Conexión restaurada', 'success');
        });

        window.addEventListener('offline', () => {
            UIUtils.showToast('Sin conexión a internet', 'warning');
        });
    }

    /**
     * 🔐 Verificar estado de autenticación al iniciar
     */
    async checkAuthStatus() {
        try {
            const token = this.authService.getToken();
            
            if (token) {
                console.log('🔍 Verificando token existente...');
                
                const isValid = await this.authService.verifyToken();
                
                if (isValid) {
                    // Token válido, obtener datos del usuario
                    this.currentUser = this.authService.getCurrentUser();
                    this.showAuthenticatedUI();
                    console.log('✅ Usuario autenticado:', this.currentUser?.nombres);
                    return true;
                } else {
                    // Token inválido, limpiar
                    console.log('❌ Token inválido, limpiando sesión');
                    await this.authService.logout();
                }
            }
            
            // No hay token o es inválido
            this.showUnauthenticatedUI();
            return false;
            
        } catch (error) {
            console.error('❌ Error verificando autenticación:', error);
            await this.authService.logout();
            this.showUnauthenticatedUI();
            return false;
        }
    }

    /**
     * 🎨 Mostrar UI para usuario autenticado
     */
    showAuthenticatedUI() {
        const header = document.getElementById('app-header');
        const greeting = document.getElementById('user-greeting');
        
        if (header) {
            header.classList.remove('hidden');
        }

        if (greeting && this.currentUser) {
            greeting.textContent = `Hola, ${this.currentUser.nombres}`;
            greeting.classList.remove('hidden');
        }
    }

    /**
     * 🎨 Mostrar UI para usuario no autenticado
     */
    showUnauthenticatedUI() {
        const header = document.getElementById('app-header');
        const greeting = document.getElementById('user-greeting');
        
        if (header) {
            header.classList.add('hidden');
        }

        if (greeting) {
            greeting.classList.add('hidden');
        }

        this.currentUser = null;
    }

    /**
     * 🚪 Manejar logout
     */
    async handleLogout() {
        try {
            UIUtils.showSpinner();
            
            await this.authService.logout();
            this.showUnauthenticatedUI();
            
            if (this.router) {
                this.router.navigateTo('/');
            }
            
            UIUtils.showToast(MESSAGES.SUCCESS.LOGOUT, 'success');
            
        } catch (error) {
            console.error('❌ Error en logout:', error);
            UIUtils.showToast('Error cerrando sesión', 'error');
        } finally {
            UIUtils.hideSpinner();
        }
    }

    /**
     * 📱 Toggle mobile menu
     */
    toggleMobileMenu() {
        const header = document.getElementById('app-header');
        if (header) {
            header.classList.toggle('mobile-menu-open');
        }
    }

    /**
     * 🔄 Ocultar loading inicial
     */
    hideInitialLoading() {
        const loadingView = document.querySelector('.loading-view');
        if (loadingView) {
            loadingView.style.opacity = '0';
            setTimeout(() => {
                loadingView.remove();
            }, 300);
        }
    }

    /**
     * ⚠️ Manejar error de inicialización
     */
    handleInitError(error) {
        const content = document.getElementById('app-content');
        if (content) {
            content.innerHTML = `
                <div class="error-view">
                    <div class="error-content">
                        <h2>Error al cargar la aplicación</h2>
                        <p>Ha ocurrido un error inesperado. Recarga la página para intentar de nuevo.</p>
                        <button onclick="window.location.reload()" class="btn btn--primary">
                            Recargar página
                        </button>
                    </div>
                </div>
            `;
        }
    }

    /**
     * 💥 Manejar errores globales
     */
    handleGlobalError(error) {
        // No mostrar toast para errores muy frecuentes
        if (this.shouldShowErrorToast(error)) {
            UIUtils.showToast(MESSAGES.ERROR.GENERIC, 'error');
        }
    }

    /**
     * 🎯 Determinar si mostrar toast de error
     */
    shouldShowErrorToast(error) {
        const errorMessage = error?.message || '';
        
        // Lista de errores que no queremos mostrar como toast
        const ignoredErrors = [
            'ResizeObserver loop limit exceeded',
            'Non-Error promise rejection captured',
            'Script error'
        ];
        
        return !ignoredErrors.some(ignored => errorMessage.includes(ignored));
    }

    /**
     * 🔄 Actualizar usuario actual (llamar después de login/profile update)
     */
    updateCurrentUser(userData) {
        this.currentUser = userData;
        this.showAuthenticatedUI();
    }

    /**
     * 📊 Obtener estado de la aplicación
     */
    getAppState() {
        return {
            isInitialized: this.isInitialized,
            isAuthenticated: !!this.currentUser,
            currentUser: this.currentUser,
            currentRoute: this.router?.getCurrentRoute()
        };
    }
}

// 🚀 Inicializar aplicación cuando DOM esté listo
let appInstance = null;

function initApp() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            appInstance = new App();
            appInstance.init();
        });
    } else {
        appInstance = new App();
        appInstance.init();
    }
}

// Hacer instancia global disponible para debugging
window.TodoApp = () => appInstance;

// Inicializar
initApp();

export default App;