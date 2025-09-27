// src/services/UserService.js - 👤 SERVICIO DE GESTIÓN DE USUARIOS

import { httpService } from './HttpService.js';
import { API_CONFIG, MESSAGES } from '../config/config.js';

/**
 * 👤 Servicio para operaciones de usuario
 * - Ver perfil
 * - Editar perfil
 * - Eliminar cuenta
 */
export class UserService {
    constructor() {
        this.currentProfile = null;
    }

    /**
     * 👤 OBTENER PERFIL DEL USUARIO
     */
    async getProfile() {
        try {
            const response = await httpService.get(API_CONFIG.ENDPOINTS.PROFILE);

            if (response.success && response.data) {
                this.currentProfile = response.data;
                
                console.log('✅ Perfil obtenido:', this.currentProfile);
                return {
                    success: true,
                    data: this.currentProfile
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error obteniendo perfil:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 401) {
                message = MESSAGES.ERROR.SESSION_EXPIRED;
            } else if (error.status === 404) {
                message = 'Perfil no encontrado';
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
     * ✏️ ACTUALIZAR PERFIL DEL USUARIO
     */
    async updateProfile(profileData) {
        try {
            const updateData = {
                nombres: profileData.nombres?.trim(),
                apellidos: profileData.apellidos?.trim(),
                edad: parseInt(profileData.edad),
                correo: profileData.correo?.trim().toLowerCase()
            };

            // Remover campos undefined o null
            Object.keys(updateData).forEach(key => {
                if (updateData[key] === undefined || updateData[key] === null) {
                    delete updateData[key];
                }
            });

            const response = await httpService.put(API_CONFIG.ENDPOINTS.PROFILE, updateData);

            if (response.success && response.data) {
                this.currentProfile = response.data;
                
                console.log('✅ Perfil actualizado:', this.currentProfile);
                return {
                    success: true,
                    data: this.currentProfile,
                    message: MESSAGES.SUCCESS.PROFILE_UPDATED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error actualizando perfil:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 400) {
                message = error.response?.data?.message || 'Datos inválidos';
            } else if (error.status === 401) {
                message = MESSAGES.ERROR.SESSION_EXPIRED;
            } else if (error.status === 409) {
                message = MESSAGES.ERROR.EMAIL_EXISTS;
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
     * 🗑️ ELIMINAR CUENTA DEL USUARIO
     */
    async deleteAccount(password) {
        try {
            const response = await httpService.delete(API_CONFIG.ENDPOINTS.PROFILE, {
                data: { contrasena: password }
            });

            if (response.success || response.status === 204) {
                this.currentProfile = null;
                
                console.log('✅ Cuenta eliminada exitosamente');
                return {
                    success: true,
                    message: MESSAGES.SUCCESS.ACCOUNT_DELETED
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error eliminando cuenta:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 400) {
                message = 'Contraseña incorrecta';
            } else if (error.status === 401) {
                message = MESSAGES.ERROR.SESSION_EXPIRED;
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
     * 🔄 CAMBIAR CONTRASEÑA (si implementas esta función)
     */
    async changePassword(currentPassword, newPassword) {
        try {
            // Este endpoint no existe en tu backend actual, pero podría implementarse
            const response = await httpService.put('/users/change-password', {
                contrasenaActual: currentPassword,
                nuevaContrasena: newPassword
            });

            if (response.success) {
                console.log('✅ Contraseña cambiada exitosamente');
                return {
                    success: true,
                    message: 'Contraseña actualizada correctamente'
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error cambiando contraseña:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 400) {
                message = 'Contraseña actual incorrecta';
            } else if (error.status === 401) {
                message = MESSAGES.ERROR.SESSION_EXPIRED;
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
     * 📊 OBTENER ESTADÍSTICAS DEL USUARIO (si implementas)
     */
    async getUserStats() {
        try {
            // Este endpoint podría implementarse para mostrar estadísticas
            const response = await httpService.get('/users/stats');

            if (response.success && response.data) {
                console.log('✅ Estadísticas obtenidas:', response.data);
                return {
                    success: true,
                    data: response.data
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error obteniendo estadísticas:', error);
            
            return {
                success: false,
                message: MESSAGES.ERROR.GENERIC
            };
        }
    }

    /**
     * 📱 SUBIR AVATAR (si implementas)
     */
    async uploadAvatar(file) {
        try {
            const response = await httpService.uploadFile('/users/avatar', file);

            if (response.success && response.data) {
                // Actualizar perfil actual con nueva URL del avatar
                if (this.currentProfile) {
                    this.currentProfile.avatar = response.data.avatarUrl;
                }
                
                console.log('✅ Avatar subido exitosamente');
                return {
                    success: true,
                    data: response.data,
                    message: 'Avatar actualizado correctamente'
                };
            }

            throw new Error('Respuesta inválida del servidor');
            
        } catch (error) {
            console.error('❌ Error subiendo avatar:', error);
            
            let message = MESSAGES.ERROR.GENERIC;
            
            if (error.status === 400) {
                message = 'Archivo inválido. Use JPG, PNG o GIF';
            } else if (error.status === 413) {
                message = 'El archivo es muy grande. Máximo 5MB';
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
     * 🎯 VALIDAR DATOS DEL PERFIL
     */
    validateProfileData(profileData) {
        const errors = {};

        // Validar nombres
        if (!profileData.nombres || profileData.nombres.trim().length < 2) {
            errors.nombres = 'Los nombres deben tener al menos 2 caracteres';
        }

        // Validar apellidos
        if (!profileData.apellidos || profileData.apellidos.trim().length < 2) {
            errors.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
        }

        // Validar edad
        const edad = parseInt(profileData.edad);
        if (!edad || edad < 13 || edad > 120) {
            errors.edad = 'La edad debe estar entre 13 y 120 años';
        }

        // Validar correo
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!profileData.correo || !emailPattern.test(profileData.correo)) {
            errors.correo = 'Ingrese un correo electrónico válido';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * 🎯 GETTERS Y UTILIDADES
     */
    
    getCurrentProfile() {
        return this.currentProfile;
    }

    clearProfile() {
        this.currentProfile = null;
    }

    getProfileInitials() {
        if (!this.currentProfile) return '';
        
        const nombres = this.currentProfile.nombres || '';
        const apellidos = this.currentProfile.apellidos || '';
        
        return `${nombres.charAt(0)}${apellidos.charAt(0)}`.toUpperCase();
    }

    getFullName() {
        if (!this.currentProfile) return '';
        
        return `${this.currentProfile.nombres} ${this.currentProfile.apellidos}`.trim();
    }

    getAge() {
        return this.currentProfile?.edad || 0;
    }

    getEmail() {
        return this.currentProfile?.correo || '';
    }

    getCreatedDate() {
        return this.currentProfile?.createdAt || null;
    }

    /**
     * 🔧 MÉTODOS DE DEBUGGING
     */
    
    getProfileState() {
        return {
            hasProfile: !!this.currentProfile,
            profile: this.currentProfile,
            fullName: this.getFullName(),
            initials: this.getProfileInitials()
        };
    }
}

// Crear instancia singleton
export default new UserService();