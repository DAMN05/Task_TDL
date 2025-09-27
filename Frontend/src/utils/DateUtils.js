// src/utils/DateUtils.js - 📅 UTILIDADES PARA FECHAS

export class DateUtils {
    /**
     * 📅 Formatear fecha para display
     */
    static formatDate(date, options = {}) {
        if (!date) return '';
        
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';
        
        const defaultOptions = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        };
        
        return d.toLocaleDateString('es-ES', { ...defaultOptions, ...options });
    }

    /**
     * ⏰ Formatear fecha y hora para display
     */
    static formatDateTime(date, options = {}) {
        if (!date) return '';
        
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';
        
        const defaultOptions = {
            year: 'numeric',
            month: '2-digit', 
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        return d.toLocaleString('es-ES', { ...defaultOptions, ...options });
    }

    /**
     * 📝 Formatear fecha para input HTML (YYYY-MM-DD)
     */
    static formatForInput(date) {
        if (!date) return '';
        
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';
        
        return d.toISOString().split('T')[0];
    }

    /**
     * ⏰ Formatear tiempo para input HTML (HH:MM)
     */
    static formatTimeForInput(date) {
        if (!date) return '';
        
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';
        
        return d.toISOString().split('T')[1].substring(0, 5);
    }

    /**
     * 🔮 Verificar si fecha es futura
     */
    static isFutureDate(date) {
        if (!date) return false;
        
        const inputDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return inputDate >= today;
    }

    /**
     * 📊 Calcular días restantes
     */
    static getDaysUntil(date) {
        if (!date) return null;
        
        const targetDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        targetDate.setHours(0, 0, 0, 0);
        
        const diffTime = targetDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return diffDays;
    }

    /**
     * ⚠️ Verificar si fecha está vencida
     */
    static isOverdue(date) {
        if (!date) return false;
        
        const daysUntil = this.getDaysUntil(date);
        return daysUntil < 0;
    }

    /**
     * 🎯 Obtener texto relativo de fecha ("Hoy", "Mañana", "En 3 días")
     */
    static getRelativeText(date) {
        if (!date) return '';
        
        const days = this.getDaysUntil(date);
        
        if (days === null) return '';
        
        if (days < 0) {
            return `Vencida hace ${Math.abs(days)} ${Math.abs(days) === 1 ? 'día' : 'días'}`;
        } else if (days === 0) {
            return 'Hoy';
        } else if (days === 1) {
            return 'Mañana';
        } else if (days <= 7) {
            return `En ${days} días`;
        } else {
            return this.formatDate(date);
        }
    }

    /**
     * 🎨 Obtener clase CSS según urgencia
     */
    static getUrgencyClass(date) {
        if (!date) return '';
        
        const days = this.getDaysUntil(date);
        
        if (days === null) return '';
        
        if (days < 0) return 'date-overdue';
        if (days === 0) return 'date-today';
        if (days === 1) return 'date-tomorrow'; 
        if (days <= 3) return 'date-soon';
        if (days <= 7) return 'date-upcoming';
        
        return 'date-future';
    }

    /**
     * 📅 Combinar fecha y hora
     */
    static combineDateTime(dateStr, timeStr) {
        if (!dateStr) return null;
        
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return null;
        
        if (timeStr) {
            const [hours, minutes] = timeStr.split(':');
            date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        }
        
        return date;
    }

    /**
     * 🗓️ Obtener inicio del día
     */
    static startOfDay(date = new Date()) {
        const d = new Date(date);
        d.setHours(0, 0, 0, 0);
        return d;
    }

    /**
     * 🌅 Obtener final del día
     */
    static endOfDay(date = new Date()) {
        const d = new Date(date);
        d.setHours(23, 59, 59, 999);
        return d;
    }

    /**
     * 📊 Obtener inicio de la semana (Lunes)
     */
    static startOfWeek(date = new Date()) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        d.setDate(diff);
        d.setHours(0, 0, 0, 0);
        return d;
    }

    /**
     * 📊 Obtener final de la semana (Domingo)
     */
    static endOfWeek(date = new Date()) {
        const d = this.startOfWeek(date);
        d.setDate(d.getDate() + 6);
        d.setHours(23, 59, 59, 999);
        return d;
    }

    /**
     * 📅 Verificar si dos fechas son el mismo día
     */
    static isSameDay(date1, date2) {
        if (!date1 || !date2) return false;
        
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        
        return (
            d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate()
        );
    }

    /**
     * 🎯 Validar formato de fecha
     */
    static isValidDate(dateString) {
        if (!dateString) return false;
        
        const date = new Date(dateString);
        return !isNaN(date.getTime());
    }

    /**
     * 📱 Formatear para diferentes dispositivos
     */
    static formatResponsive(date, isMobile = false) {
        if (!date) return '';
        
        const d = new Date(date);
        if (isNaN(d.getTime())) return '';
        
        if (isMobile) {
            // Formato corto para móviles
            return d.toLocaleDateString('es-ES', {
                month: 'short',
                day: 'numeric'
            });
        } else {
            return this.formatDate(date);
        }
    }

    /**
     * ⏰ Obtener timestamp actual
     */
    static now() {
        return new Date();
    }

    /**
     * 🎯 Crear fecha desde componentes
     */
    static createDate(year, month, day, hour = 0, minute = 0) {
        return new Date(year, month - 1, day, hour, minute);
    }
}