class a{constructor(){this.viewName="NotFoundView"}async render(){return`
            <div class="error-view">
                <div class="container">
                    <div class="error-content">
                        <!-- Ilustración de error -->
                        <div class="error-illustration">
                            <div class="error-number">404</div>
                            <div class="error-icon">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                                </svg>
                            </div>
                        </div>

                        <!-- Mensaje principal -->
                        <div class="error-message">
                            <h1 class="error-title">Página no encontrada</h1>
                            <p class="error-description">
                                Lo sentimos, la página que buscas no existe o ha sido movida. 
                                Puede que hayas escrito mal la URL o que el enlace esté desactualizado.
                            </p>
                        </div>

                        <!-- Acciones sugeridas -->
                        <div class="error-actions">
                            <div class="error-actions-primary">
                                <a href="/" class="btn btn--primary btn--large" data-route="/">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                                    </svg>
                                    Ir al inicio
                                </a>
                                <button onclick="history.back()" class="btn btn--outline btn--large">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                                    </svg>
                                    Volver atrás
                                </button>
                            </div>

                            <!-- Enlaces útiles -->
                            <div class="error-links">
                                <h3 class="error-links__title">O visita estas páginas:</h3>
                                <div class="error-links__grid" id="navigation-links">
                                    ${this.renderNavigationLinks()}
                                </div>
                            </div>
                        </div>

                        <!-- Sugerencias -->
                        <div class="error-suggestions">
                            <h3 class="error-suggestions__title">¿Qué puedes hacer?</h3>
                            <ul class="error-suggestions__list">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                    Verifica que la URL esté escrita correctamente
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 7h-8l-2-2H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z"/>
                                    </svg>
                                    Navega desde el menú principal
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z"/>
                                    </svg>
                                    Usa el botón "Volver atrás" de tu navegador
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/>
                                    </svg>
                                    Recarga la página si crees que es un error temporal
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `}renderNavigationLinks(){return this.isUserAuthenticated()?`
                <a href="/dashboard" class="error-link" data-route="/dashboard">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Dashboard</h4>
                        <p>Tu panel de control personal</p>
                    </div>
                </a>
                <a href="/tasks" class="error-link" data-route="/tasks">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Mis Tareas</h4>
                        <p>Gestiona todas tus tareas</p>
                    </div>
                </a>
                <a href="/profile" class="error-link" data-route="/profile">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Mi Perfil</h4>
                        <p>Ver y editar tu perfil</p>
                    </div>
                </a>
            `:`
                <a href="/login" class="error-link" data-route="/login">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v12z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Iniciar Sesión</h4>
                        <p>Accede a tu cuenta</p>
                    </div>
                </a>
                <a href="/signup" class="error-link" data-route="/signup">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Crear Cuenta</h4>
                        <p>Únete a TodoList gratis</p>
                    </div>
                </a>
                <a href="/" class="error-link" data-route="/">
                    <div class="error-link__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    </div>
                    <div class="error-link__content">
                        <h4>Página de Inicio</h4>
                        <p>Conoce más sobre TodoList</p>
                    </div>
                </a>
            `}isUserAuthenticated(){try{return!!localStorage.getItem("todolist_token")}catch{return!1}}setupEventListeners(){this.setupHoverEffects(),this.setupKeyboardShortcuts()}setupHoverEffects(){document.querySelectorAll(".error-link").forEach(e=>{e.addEventListener("mouseenter",()=>{e.style.transform="translateY(-2px)"}),e.addEventListener("mouseleave",()=>{e.style.transform="translateY(0)"})})}setupKeyboardShortcuts(){const r=e=>{if(!(document.activeElement.tagName==="INPUT"||document.activeElement.tagName==="TEXTAREA"))switch(e.key){case"h":case"H":window.location.href="/";break;case"b":case"B":history.back();break;case"r":case"R":window.location.reload();break;case"Escape":window.location.href="/";break}};document.addEventListener("keydown",r),this.keyboardHandler=r}async afterRender(){this.animateElements(),this.logPageNotFound()}animateElements(){[".error-illustration",".error-message",".error-actions",".error-links",".error-suggestions"].forEach((e,s)=>{const t=document.querySelector(e);t&&setTimeout(()=>{t.style.opacity="0",t.style.transform="translateY(20px)",t.style.transition="opacity 0.5s ease, transform 0.5s ease",requestAnimationFrame(()=>{t.style.opacity="1",t.style.transform="translateY(0)"})},s*100)})}logPageNotFound(){const r=window.location.pathname,e=document.referrer;console.log("📊 404 Error:",{path:r,referrer:e||"Direct access",timestamp:new Date().toISOString(),userAgent:navigator.userAgent})}destroy(){this.keyboardHandler&&(document.removeEventListener("keydown",this.keyboardHandler),this.keyboardHandler=null),console.log("🧹 NotFoundView destruida")}}export{a as default};
