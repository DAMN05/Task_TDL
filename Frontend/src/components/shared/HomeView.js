// src/components/shared/HomeView.js - 🏠 PÁGINA DE INICIO

import { ROUTES } from '../../config/config.js';

/**
 * 🏠 Vista de página de inicio
 * - Landing page para usuarios no autenticados
 * - Información sobre la aplicación
 * - Enlaces a login y registro
 */
export default class HomeView {
    constructor() {
        this.viewName = 'HomeView';
    }

    /**
     * 🎨 RENDERIZAR VISTA
     */
    async render() {
        return `
            <div class="home-view">
                <!-- Hero Section -->
                <section class="hero">
                    <div class="container">
                        <div class="hero-content">
                            <div class="hero-text">
                                <h1 class="hero-title">
                                    Organiza tu vida con 
                                    <span class="hero-title__highlight">TodoList</span>
                                </h1>
                                <p class="hero-description">
                                    La aplicación más simple y efectiva para gestionar tus tareas diarias. 
                                    Mantén el control de tus proyectos y aumenta tu productividad.
                                </p>
                                <div class="hero-actions">
                                    <a href="/signup" class="btn btn--primary btn--large" data-route="/signup">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                                        </svg>
                                        Crear cuenta gratis
                                    </a>
                                    <a href="/login" class="btn btn--outline btn--large" data-route="/login">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v12z"/>
                                        </svg>
                                        Iniciar sesión
                                    </a>
                                </div>
                            </div>
                            <div class="hero-visual">
                                <div class="hero-mockup">
                                    <!-- Mockup visual de la aplicación -->
                                    <div class="mockup-window">
                                        <div class="mockup-header">
                                            <div class="mockup-controls">
                                                <span class="mockup-control"></span>
                                                <span class="mockup-control"></span>
                                                <span class="mockup-control"></span>
                                            </div>
                                            <div class="mockup-title">TodoList</div>
                                        </div>
                                        <div class="mockup-content">
                                            <div class="mockup-task completed">
                                                <div class="mockup-task__check">✓</div>
                                                <div class="mockup-task__text">Diseñar nueva landing page</div>
                                            </div>
                                            <div class="mockup-task">
                                                <div class="mockup-task__check"></div>
                                                <div class="mockup-task__text">Revisar feedback del cliente</div>
                                            </div>
                                            <div class="mockup-task">
                                                <div class="mockup-task__check"></div>
                                                <div class="mockup-task__text">Preparar presentación del proyecto</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Features Section -->
                <section class="features">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title">Todo lo que necesitas para ser más productivo</h2>
                            <p class="section-description">
                                Herramientas simples pero poderosas para organizar tu trabajo y vida personal
                            </p>
                        </div>
                        <div class="features-grid">
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Gestión Simple</h3>
                                <p class="feature-description">
                                    Crea, edita y marca tus tareas como completadas con unos pocos clics. 
                                    Interfaz intuitiva y fácil de usar.
                                </p>
                            </div>
                            
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Tablero Kanban</h3>
                                <p class="feature-description">
                                    Visualiza el progreso de tus tareas con nuestro tablero Kanban. 
                                    Organiza por estados: Por hacer, Haciendo y Hecho.
                                </p>
                            </div>
                            
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Prioridades</h3>
                                <p class="feature-description">
                                    Asigna prioridades a tus tareas para enfocarte en lo más importante. 
                                    Nunca más olvides las tareas críticas.
                                </p>
                            </div>
                            
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Fechas Límite</h3>
                                <p class="feature-description">
                                    Establece fechas límite para tus tareas y recibe recordatorios. 
                                    Mantén el control de tus plazos.
                                </p>
                            </div>
                            
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Dashboard Personal</h3>
                                <p class="feature-description">
                                    Vista general de tus tareas, estadísticas de productividad 
                                    y resumen de actividades recientes.
                                </p>
                            </div>
                            
                            <div class="feature-card">
                                <div class="feature-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1M10 17L6 13L7.41 11.59L10 14.17L16.59 7.58L18 9L10 17Z"/>
                                    </svg>
                                </div>
                                <h3 class="feature-title">Seguro y Privado</h3>
                                <p class="feature-description">
                                    Tus datos están protegidos con autenticación segura. 
                                    Solo tú puedes acceder a tus tareas personales.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- CTA Section -->
                <section class="cta">
                    <div class="container">
                        <div class="cta-content">
                            <h2 class="cta-title">¿Listo para ser más productivo?</h2>
                            <p class="cta-description">
                                Únete a miles de usuarios que ya organizan mejor su tiempo con TodoList
                            </p>
                            <div class="cta-actions">
                                <a href="/signup" class="btn btn--primary btn--large" data-route="/signup">
                                    Empezar gratis ahora
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Footer -->
                <footer class="footer">
                    <div class="container">
                        <div class="footer-content">
                            <div class="footer-brand">
                                <h3 class="footer-logo">TodoList</h3>
                                <p class="footer-tagline">Organiza tu vida, alcanza tus metas</p>
                            </div>
                            <div class="footer-links">
                                <div class="footer-section">
                                    <h4 class="footer-title">Producto</h4>
                                    <ul class="footer-list">
                                        <li><a href="/signup" data-route="/signup">Crear cuenta</a></li>
                                        <li><a href="/login" data-route="/login">Iniciar sesión</a></li>
                                    </ul>
                                </div>
                                <div class="footer-section">
                                    <h4 class="footer-title">Funcionalidades</h4>
                                    <ul class="footer-list">
                                        <li>Gestión de tareas</li>
                                        <li>Tablero Kanban</li>
                                        <li>Dashboard personal</li>
                                        <li>Fechas límite</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="footer-bottom">
                            <p class="footer-copyright">
                                © 2024 TodoList. Hecho con ❤️ para aumentar tu productividad.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        `;
    }

    /**
     * 🎯 CONFIGURAR EVENT LISTENERS
     */
    setupEventListeners() {
        // Los enlaces ya están configurados con data-route en el HTML
        // El router se encarga automáticamente de la navegación
        
        // Animaciones de entrada
        this.animateOnScroll();
    }

    /**
     * 🎬 ANIMACIONES EN SCROLL
     */
    animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observar elementos animables
        const animatableElements = document.querySelectorAll('.feature-card, .hero-text, .hero-visual');
        animatableElements.forEach(el => observer.observe(el));
    }

    /**
     * 🎯 POST-RENDER
     */
    async afterRender() {
        // Verificar si hay mensajes en la URL (ej: después de logout)
        const urlParams = new URLSearchParams(window.location.search);
        const message = urlParams.get('message');
        
        if (message) {
            const { UIUtils } = await import('../../utils/UIUtils.js');
            UIUtils.showToast(decodeURIComponent(message), 'info');
            
            // Limpiar URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    /**
     * 🧹 LIMPIAR RECURSOS
     */
    destroy() {
        // Limpiar observers si es necesario
        console.log('🧹 HomeView destruida');
    }
}