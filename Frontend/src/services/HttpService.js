// src/services/HttpService.js - 🌐 CLIENTE HTTP PARA API

import { API_CONFIG, LOCAL_STORAGE_KEYS } from '../config/config.js';

/**
 * 🌐 Cliente HTTP centralizado para todas las peticiones API
 * - Maneja autenticación automática
 * - Intercepta respuestas y errores
 * - Gestiona timeouts y reintentos
 */
export class HttpService {
    constructor() {
        this.baseURL = API_CONFIG.BASE_URL;
        this.timeout = API_CONFIG.TIMEOUT;
        this.defaultHeaders = { ...API_CONFIG.DEFAULT_HEADERS };
    }

    /**
     * 🔐 Obtener headers con autenticación
     */
    getHeaders(additionalHeaders = {}) {
        const headers = { ...this.defaultHeaders, ...additionalHeaders };
        
        // Agregar token si existe
        const token = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN);
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        return headers;
    }

    /**
     * 🌐 Método HTTP genérico
     */
    async request(method, endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const { data, headers: customHeaders, ...otherOptions } = options;
        
        const config = {
            method: method.toUpperCase(),
            headers: this.getHeaders(customHeaders),
            ...otherOptions
        };

        // Agregar body si hay data
        if (data && ['POST', 'PUT', 'PATCH'].includes(config.method)) {
            if (data instanceof FormData) {
                // Para FormData, no establecer Content-Type (se establece automáticamente)
                delete config.headers['Content-Type'];
                config.body = data;
            } else {
                config.body = JSON.stringify(data);
            }
        }

        try {
            console.log(`🌐 ${method.toUpperCase()} ${endpoint}`, data ? { data } : '');
            
            // Crear promesa con timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            config.signal = controller.signal;

            const response = await fetch(url, config);
            clearTimeout(timeoutId);

            // Procesar respuesta
            return await this.handleResponse(response, endpoint);
            
        } catch (error) {
            console.error(`❌ Error en ${method.toUpperCase()} ${endpoint}:`, error);
            throw this.handleError(error, endpoint);
        }
    }

    /**
     * 📨 Procesar respuesta HTTP
     */
    async handleResponse(response, endpoint) {
        const contentType = response.headers.get('content-type');
        const isJSON = contentType && contentType.includes('application/json');

        // Obtener data
        let data = null;
        if (isJSON && response.status !== 204) {
            try {
                data = await response.json();
            } catch (jsonError) {
                console.warn('⚠️ Error parseando JSON:', jsonError);
            }
        }

        // Respuesta exitosa
        if (response.ok) {
            console.log(`✅ ${response.status} ${endpoint}`, data ? { data } : '');
            return {
                data,
                status: response.status,
                headers: response.headers,
                success: true
            };
        }

        // Respuesta de error
        const error = new Error(data?.message || `HTTP ${response.status}`);
        error.status = response.status;
        error.response = { data, status: response.status };
        
        // Manejar casos especiales
        if (response.status === 401) {
            // Token expirado o inválido
            this.handleUnauthorized();
        }
        
        throw error;
    }

    /**
     * ⚠️ Manejar errores HTTP
     */
    handleError(error, endpoint) {
        // Timeout
        if (error.name === 'AbortError') {
            const timeoutError = new Error('Tiempo de espera agotado');
            timeoutError.code = 'TIMEOUT_ERROR';
            return timeoutError;
        }

        // Error de red
        if (error instanceof TypeError && error.message.includes('fetch')) {
            const networkError = new Error('Error de conexión. Verifica tu internet');
            networkError.code = 'NETWORK_ERROR';
            return networkError;
        }

        // Error HTTP con respuesta
        if (error.response) {
            return error;
        }

        // Error desconocido
        const unknownError = new Error('Error inesperado en la comunicación');
        unknownError.originalError = error;
        return unknownError;
    }

    /**
     * 🔐 Manejar 401 Unauthorized
     */
    handleUnauthorized() {
        console.log('🔐 Token expirado, limpiando sesión...');
        
        // Limpiar localStorage
        localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
        localStorage.removeItem(LOCAL_STORAGE_KEYS.USER_DATA);
        
        // Emitir evento personalizado para que la app maneje la redirección
        window.dispatchEvent(new CustomEvent('auth:sessionExpired'));
    }

    /**
     * 📤 MÉTODOS HTTP ESPECÍFICOS
     */
    
    async get(endpoint, options = {}) {
        return await this.request('GET', endpoint, options);
    }

    async post(endpoint, data = null, options = {}) {
        return await this.request('POST', endpoint, { ...options, data });
    }

    async put(endpoint, data = null, options = {}) {
        return await this.request('PUT', endpoint, { ...options, data });
    }

    async patch(endpoint, data = null, options = {}) {
        return await this.request('PATCH', endpoint, { ...options, data });
    }

    async delete(endpoint, options = {}) {
        return await this.request('DELETE', endpoint, options);
    }

    /**
     * 📤 MÉTODOS ESPECIALIZADOS
     */

    /**
     * 📁 Subir archivo
     */
    async uploadFile(endpoint, file, additionalData = {}) {
        const formData = new FormData();
        formData.append('file', file);
        
        // Agregar datos adicionales
        Object.entries(additionalData).forEach(([key, value]) => {
            formData.append(key, value);
        });

        return await this.post(endpoint, formData);
    }

    /**
     * 📥 Descargar archivo
     */
    async downloadFile(endpoint, filename) {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            headers: this.getHeaders()
        });

        if (!response.ok) {
            throw new Error(`Error descargando archivo: ${response.status}`);
        }

        const blob = await response.blob();
        
        // Crear enlace de descarga
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename || 'download';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    /**
     * 🔄 Reintentar petición
     */
    async retry(method, endpoint, options = {}, maxRetries = 3, delay = 1000) {
        let lastError;
        
        for (let i = 0; i < maxRetries; i++) {
            try {
                return await this.request(method, endpoint, options);
            } catch (error) {
                lastError = error;
                
                // No reintentar ciertos errores
                if (error.status >= 400 && error.status < 500) {
                    throw error;
                }
                
                if (i < maxRetries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
                }
            }
        }
        
        throw lastError;
    }

    /**
     * 🔧 CONFIGURACIÓN
     */
    
    setBaseURL(url) {
        this.baseURL = url;
    }
    
    setTimeout(timeout) {
        this.timeout = timeout;
    }
    
    setDefaultHeader(key, value) {
        this.defaultHeaders[key] = value;
    }

    /**
     * 📊 UTILIDADES PARA DEBUGGING
     */
    
    getConfig() {
        return {
            baseURL: this.baseURL,
            timeout: this.timeout,
            defaultHeaders: { ...this.defaultHeaders }
        };
    }
}

// Crear instancia singleton
export const httpService = new HttpService();