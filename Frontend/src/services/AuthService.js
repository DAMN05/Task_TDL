// src/services/AuthService.js - 🔐 SERVICIO DE AUTENTICACIÓN

import { httpService } from './HttpService.js';
import { API_CONFIG, LOCAL_STORAGE_KEYS, MESSAGES } from '../config/config.js';

/**
 * 🔐 Servicio que maneja toda la autenticación
 * - Login/Logout
 * - Registro de usuarios
 * - Recuperación de contraseña
 * - Verificación de tokens
 * - Gestión de sesión
 */
export class AuthService {
    constructor() {
        this.currentUser = null;
        this.token = null;
        this.init();
    }

    /**
     * 🚀 Inicializar servicio
     */
    init() {
        // Cargar datos del localStorage
        this.loadFromStorage();
        
        // Escuchar evento de sesión expirada
        window.addEventListener('auth:sessionExpired', () => {
            this.handleSessionExpired();
        });
    }

    /**
     * 💾 Cargar datos del localStorage
     */
    loadFromStorage() {
        try {
            const token = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN);
            const userData = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_DATA);

            if (token) {
                this.token = token;
            }

            if (userData) {
                this.currentUser = JSON.parse(userData);
            }
        } catch (error) {
            console.error('Error cargando datos del localStorage:', error);
            this.clearStorage();
        }
    }

    /**
     * 💾 Guardar en localStorage
     */
    saveToStorage(token, userData) {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, token);
            localStorage.setItem(LOCAL_STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
        }
    }

    /**
     * 🗑️ Limpiar localStorage
     */
    clearStorage() {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
        localStorage.removeItem(LOCAL_STORAGE_KEYS.USER_DATA);
    }

    /**
     * 🔑 LOGIN
     */
    async login(credentials) {
        try {
            const response = await httpService.post(API_CONFIG.ENDPOINTS.LOGIN, {
                correo: credentials.correo.trim().toLowerCase(),
                contrasena: credentials.contrasena
            });

            if (response.success && response.data) {
                // Guardar token y datos del usuario
                this.token = response.data.token;
                this.currentUser = response.data.user || response.data.usuario;
                
                // Persistir en localStorage
                this.saveToStorage(this.token, this.currentUser);

                console.log('✅ Login exitoso:', this.currentUser);
                return {
                    success: true,
                    user: this.currentUser,
                    message: MESSAGES.SUCCESS.LOGIN
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error en login:', error);
            
            // Mapear errores específicos
            let message = MESSAGES.ERROR.INVALID_CREDENTIALS;
            
            if (error.status === 401) {
                message = MESSAGES.ERROR.INVALID_CREDENTIALS;
            } else if (error.status === 423) {
                message = MESSAGES.ERROR.ACCOUNT_BLOCKED;
            } else if (error.code === 'NETWORK_ERROR') {
                message = MESSAGES.ERROR.NETWORK;
            } else if (error.status >= 500) {
                message = MESSAGES.ERROR.SERVER;
            }

            return {
                success: false,
                message
            };
        }
    }

    /**
     * 🔄 RESTABLECER CONTRASEÑA
     */
    async resetPassword(token, newPassword) {
        try {
            const response = await httpService.post(API_CONFIG.ENDPOINTS.RESET_PASSWORD, {
                token,
                nuevaContrasena: newPassword
            });

            if (response.success) {
                return {
                    success: true,
                    message: MESSAGES.SUCCESS.PASSWORD_UPDATED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error restableciendo contraseña:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 400 || error.status === 401) {
                message = MESSAGES.ERROR.INVALID_TOKEN;
            } else if (error.code === 'NETWORK_ERROR') {
                message = MESSAGES.ERROR.NETWORK;
            } else if (error.status >= 500) {
                message = MESSAGES.ERROR.SERVER;
            }

            return {
                success: false,
                message
            };
        }
    }

    /**
     * 🔐 MANEJAR TOKEN INVÁLIDO
     */
    handleInvalidToken() {
        console.log('🔐 Token inválido, limpiando sesión...');
        this.token = null;
        this.currentUser = null;
        this.clearStorage();
    }

    /**
     * ⏰ MANEJAR SESIÓN EXPIRADA
     */
    handleSessionExpired() {
        console.log('⏰ Sesión expirada');
        this.handleInvalidToken();
        
        // Emitir evento para que la app redirija al login
        window.dispatchEvent(new CustomEvent('auth:redirectToLogin', {
            detail: { message: MESSAGES.ERROR.SESSION_EXPIRED }
        }));
    }

    /**
     * 📊 GETTERS
     */
    
    isAuthenticated() {
        return !!(this.token && this.currentUser);
    }

    getCurrentUser() {
        return this.currentUser;
    }

    getToken() {
        return this.token;
    }

    getUserId() {
        return this.currentUser?._id || this.currentUser?.id;
    }

    getUserName() {
        if (!this.currentUser) return '';
        return `${this.currentUser.nombres} ${this.currentUser.apellidos}`;
    }

    getUserEmail() {
        return this.currentUser?.correo;
    }

    /**
     * 🔄 ACTUALIZAR DATOS DEL USUARIO
     */
    updateCurrentUser(userData) {
        this.currentUser = { ...this.currentUser, ...userData };
        this.saveToStorage(this.token, this.currentUser);
    }

    /**
     * 🎯 VERIFICAR PERMISOS
     */
    hasPermission(permission) {
        // Implementar según tu lógica de permisos
        if (!this.isAuthenticated()) return false;
        
        // Por ahora, todos los usuarios autenticados tienen todos los permisos
        return true;
    }

    canAccessRoute(route) {
        // Verificar si el usuario puede acceder a una ruta específica
        return this.isAuthenticated();
    }

    /**
     * 📱 UTILIDADES
     */
    
    getAuthHeaders() {
        return this.token ? { 'Authorization': `Bearer ${this.token}` } : {};
    }

    isTokenExpired() {
        if (!this.token) return true;
        
        try {
            // Decodificar JWT básico (sin verificar firma)
            const payload = JSON.parse(atob(this.token.split('.')[1]));
            const now = Date.now() / 1000;
            return payload.exp < now;
        } catch (error) {
            console.error('Error decodificando token:', error);
            return true;
        }
    }

    getTokenExpirationTime() {
        if (!this.token) return null;
        
        try {
            const payload = JSON.parse(atob(this.token.split('.')[1]));
            return new Date(payload.exp * 1000);
        } catch (error) {
            console.error('Error obteniendo expiración del token:', error);
            return null;
        }
    }

    /**
     * 🔧 MÉTODOS DE DEBUGGING
     */
    
    getAuthState() {
        return {
            isAuthenticated: this.isAuthenticated(),
            user: this.currentUser,
            token: this.token ? '***' : null,
            tokenExpired: this.isTokenExpired(),
            expirationTime: this.getTokenExpirationTime()
        };
    }

    /**
     * 🧹 LIMPIAR COMPLETAMENTE LA AUTENTICACIÓN
     */
    clearAuth() {
        this.token = null;
        this.currentUser = null;
        this.clearStorage();
        console.log('🧹 Autenticación limpiada completamente');
    }

    /**
     * 📝 REGISTRO
     */
    async register(userData) {
        try {
            const response = await httpService.post(API_CONFIG.ENDPOINTS.REGISTER, {
                nombres: userData.nombres.trim(),
                apellidos: userData.apellidos.trim(),
                edad: parseInt(userData.edad),
                correo: userData.correo.trim().toLowerCase(),
                contrasena: userData.contrasena
            });

            if (response.success) {
                console.log('✅ Registro exitoso');
                return {
                    success: true,
                    message: MESSAGES.SUCCESS.SIGNUP
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error en registro:', error);
            
            // Mapear errores específicos
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 409) {
                message = MESSAGES.ERROR.EMAIL_EXISTS;
            } else if (error.status === 400) {
                message = error.response?.data?.message || 'Datos inválidos';
            } else if (error.code === 'NETWORK_ERROR') {
                message = MESSAGES.ERROR.NETWORK;
            } else if (error.status >= 500) {
                message = MESSAGES.ERROR.SERVER;
            }

            return {
                success: false,
                message
            };
        }
    }

    /**
     * 🚪 LOGOUT
     */
    async logout() {
        try {
            // Limpiar datos locales
            this.token = null;
            this.currentUser = null;
            this.clearStorage();

            console.log('✅ Logout exitoso');
            
            // No necesitamos llamada al backend según tus rutas
            return {
                success: true,
                message: MESSAGES.SUCCESS.LOGOUT
            };
            
        } catch (error) {
            console.error('❌ Error en logout:', error);
            
            // Limpiar de todas formas
            this.token = null;
            this.currentUser = null;
            this.clearStorage();
            
            return {
                success: true,
                message: MESSAGES.SUCCESS.LOGOUT
            };
        }
    }

    /**
     * ✅ VERIFICAR TOKEN
     */
    async verifyToken() {
        if (!this.token) {
            return false;
        }

        try {
            const response = await httpService.post(API_CONFIG.ENDPOINTS.VERIFY_TOKEN, {
                token: this.token
            });

            if (response.success && response.data) {
                // Actualizar datos del usuario si vienen en la respuesta
                if (response.data.user || response.data.usuario) {
                    this.currentUser = response.data.user || response.data.usuario;
                    this.saveToStorage(this.token, this.currentUser);
                }
                
                return true;
            }

            // Token inválido
            this.handleInvalidToken();
            return false;
            
        } catch (error) {
            console.error('❌ Error verificando token:', error);
            
            if (error.status === 401) {
                this.handleInvalidToken();
            }
            
            return false;
        }
    }

    /**
     * 📧 SOLICITAR RECUPERACIÓN DE CONTRASEÑA
     */
    async requestPasswordReset(email) {
        try {
            const response = await httpService.post(API_CONFIG.ENDPOINTS.REQUEST_PASSWORD_RESET, {
                correo: email.trim().toLowerCase()
            });

            if (response.success) {
                return {
                    success: true,
                    message: MESSAGES.SUCCESS.PASSWORD_RESET_SENT
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error solicitando reset de contraseña:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 404) {
                // Por seguridad, no revelar si el email existe o no
                message = MESSAGES.SUCCESS.PASSWORD_RESET_SENT;
            } else if (error.code === 'NETWORK_ERROR') {
                message = MESSAGES.ERROR.NETWORK;
            } else if (error.status >= 500) {
                message = MESSAGES.ERROR.SERVER;
            }

            return {
                success: false,
                message
            };
        }
    }
}

export default new AuthService();
