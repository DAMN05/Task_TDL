import{T as l}from"./TaskService-BqWi_c3Q.js";import{b as p,U as n,D as d}from"./index-GEYqfnsF.js";import{U as u}from"./UserService-CS35PFes.js";class k{constructor(){this.viewName="DashboardView",this.taskService=new l,this.authService=new p,this.userService=new u,this.stats={},this.recentTasks=[],this.user=null}async render(){return`
            <div class="dashboard-container">
                <!-- Header del Dashboard -->
                <header class="dashboard-header">
                    <div class="welcome-section">
                        <h1 class="welcome-title">¡Bienvenido de vuelta!</h1>
                        <p class="welcome-subtitle" id="userWelcome">Cargando...</p>
                    </div>
                    <div class="quick-actions">
                        <button class="btn btn-primary" id="newTaskBtn">
                            <i class="icon-plus"></i>
                            Nueva Tarea
                        </button>
                        <button class="btn btn-secondary" id="kanbanViewBtn">
                            <i class="icon-board"></i>
                            Vista Kanban
                        </button>
                    </div>
                </header>

                <!-- Estadísticas Principales -->
                <section class="stats-section">
                    <div class="stats-grid">
                        <div class="stat-card stat-total">
                            <div class="stat-icon">
                                <i class="icon-tasks"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="totalTasks">--</h3>
                                <p class="stat-label">Total de Tareas</p>
                            </div>
                        </div>

                        <div class="stat-card stat-pending">
                            <div class="stat-icon">
                                <i class="icon-clock"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="pendingTasks">--</h3>
                                <p class="stat-label">Pendientes</p>
                            </div>
                        </div>

                        <div class="stat-card stat-progress">
                            <div class="stat-icon">
                                <i class="icon-progress"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="progressTasks">--</h3>
                                <p class="stat-label">En Progreso</p>
                            </div>
                        </div>

                        <div class="stat-card stat-completed">
                            <div class="stat-icon">
                                <i class="icon-check"></i>
                            </div>
                            <div class="stat-content">
                                <h3 class="stat-number" id="completedTasks">--</h3>
                                <p class="stat-label">Completadas</p>
                            </div>
                        </div>
                    </div>

                    <!-- Barra de Progreso General -->
                    <div class="progress-overview">
                        <div class="progress-header">
                            <h3>Progreso General</h3>
                            <span class="progress-percentage" id="overallProgress">0%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progressFill" style="width: 0%"></div>
                        </div>
                    </div>
                </section>

                <!-- Contenido Principal -->
                <div class="dashboard-content">
                    <!-- Tareas Recientes -->
                    <section class="recent-tasks">
                        <div class="section-header">
                            <h2>Tareas Recientes</h2>
                            <a href="/tasks" class="view-all-link">Ver todas</a>
                        </div>
                        
                        <div class="loading-spinner" id="tasksLoading" style="display: none;">
                            <div class="spinner"></div>
                            <p>Cargando tareas...</p>
                        </div>

                        <div class="tasks-list" id="recentTasksList">
                            <!-- Las tareas se cargarán dinámicamente -->
                        </div>

                        <div class="empty-state" id="emptyTasks" style="display: none;">
                            <div class="empty-icon">📝</div>
                            <h3>No tienes tareas todavía</h3>
                            <p>Crea tu primera tarea para comenzar a organizarte</p>
                            <button class="btn btn-primary" id="createFirstTaskBtn">
                                Crear Primera Tarea
                            </button>
                        </div>
                    </section>

                    <!-- Panel Lateral -->
                    <aside class="dashboard-sidebar">
                        <!-- Tareas Próximas a Vencer -->
                        <div class="sidebar-section">
                            <h3>Próximas a Vencer</h3>
                            <div class="upcoming-tasks" id="upcomingTasks">
                                <!-- Se llenarán dinámicamente -->
                            </div>
                        </div>

                        <!-- Tareas por Prioridad -->
                        <div class="sidebar-section">
                            <h3>Por Prioridad</h3>
                            <div class="priority-breakdown">
                                <div class="priority-item">
                                    <span class="priority-label priority-high">Alta</span>
                                    <span class="priority-count" id="highPriorityCount">0</span>
                                </div>
                                <div class="priority-item">
                                    <span class="priority-label priority-medium">Media</span>
                                    <span class="priority-count" id="mediumPriorityCount">0</span>
                                </div>
                                <div class="priority-item">
                                    <span class="priority-label priority-low">Baja</span>
                                    <span class="priority-count" id="lowPriorityCount">0</span>
                                </div>
                            </div>
                        </div>

                        <!-- Acceso Rápido -->
                        <div class="sidebar-section">
                            <h3>Acceso Rápido</h3>
                            <div class="quick-links">
                                <a href="/profile" class="quick-link">
                                    <i class="icon-user"></i>
                                    Mi Perfil
                                </a>
                                <a href="/tasks/new" class="quick-link">
                                    <i class="icon-plus"></i>
                                    Nueva Tarea
                                </a>
                                <button class="quick-link" id="logoutBtn">
                                    <i class="icon-logout"></i>
                                    Cerrar Sesión
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        `}setupEventListeners(){const t=document.getElementById("newTaskBtn"),a=document.getElementById("createFirstTaskBtn");t&&t.addEventListener("click",()=>{window.router.navigate("/tasks/new")}),a&&a.addEventListener("click",()=>{window.router.navigate("/tasks/new")});const s=document.getElementById("kanbanViewBtn");s&&s.addEventListener("click",()=>{window.router.navigate("/tasks")});const e=document.getElementById("logoutBtn");e&&e.addEventListener("click",async()=>{try{await this.authService.logout(),n.showToast("Sesión cerrada correctamente","success"),window.router.navigate("/")}catch(r){console.error("Error al cerrar sesión:",r),n.showToast("Error al cerrar sesión","error")}})}async afterRender(){try{await Promise.all([this.loadUserData(),this.loadDashboardData()])}catch(t){console.error("Error cargando dashboard:",t),n.showToast("Error cargando el dashboard","error")}}async loadUserData(){try{this.user=await this.userService.getProfile();const t=document.getElementById("userWelcome");t&&this.user&&(t.textContent=`${this.user.nombres} ${this.user.apellidos}`)}catch(t){console.error("Error cargando datos del usuario:",t)}}async loadDashboardData(){const t=document.getElementById("tasksLoading");try{t&&(t.style.display="block");const[a,s]=await Promise.all([this.taskService.getTaskStats(),this.taskService.getTasks({limit:5,sortBy:"createdAt",order:"desc"})]);this.stats=a,this.recentTasks=s,this.updateStats(),this.updateRecentTasks(),await this.updateUpcomingTasks(),this.updatePriorityBreakdown()}catch(a){console.error("Error cargando datos del dashboard:",a),n.showToast("Error cargando los datos","error")}finally{t&&(t.style.display="none")}}updateStats(){const{totalTasks:t,pendingTasks:a,inProgressTasks:s,completedTasks:e}=this.stats;this.updateStatElement("totalTasks",t),this.updateStatElement("pendingTasks",a),this.updateStatElement("progressTasks",s),this.updateStatElement("completedTasks",e);const r=t>0?Math.round(e/t*100):0,i=document.getElementById("overallProgress"),o=document.getElementById("progressFill");i&&(i.textContent=`${r}%`),o&&(o.style.width=`${r}%`)}updateStatElement(t,a){const s=document.getElementById(t);if(s){const i=a/62.5;let o=0;const c=()=>{o+=i,o>=a?s.textContent=a:(s.textContent=Math.floor(o),requestAnimationFrame(c))};c()}}updateRecentTasks(){const t=document.getElementById("recentTasksList"),a=document.getElementById("emptyTasks");if(t){if(this.recentTasks.length===0){t.style.display="none",a&&(a.style.display="block");return}a&&(a.style.display="none"),t.style.display="block",t.innerHTML=this.recentTasks.map(s=>{const e=this.getStatusClass(s.estado),r=this.getPriorityClass(s.prioridad),i=s.fechaVencimiento?d.formatRelativeDate(new Date(s.fechaVencimiento)):null;return`
                <div class="task-item ${e}" data-task-id="${s._id}">
                    <div class="task-content">
                        <div class="task-header">
                            <h4 class="task-title">${n.escapeHtml(s.titulo)}</h4>
                            <div class="task-meta">
                                <span class="task-priority ${r}">${s.prioridad}</span>
                                <span class="task-status">${this.getStatusLabel(s.estado)}</span>
                            </div>
                        </div>
                        ${s.descripcion?`
                            <p class="task-description">${n.escapeHtml(s.descripcion)}</p>
                        `:""}
                        <div class="task-footer">
                            ${i?`
                                <span class="task-due-date">
                                    <i class="icon-calendar"></i>
                                    ${i}
                                </span>
                            `:""}
                            <div class="task-actions">
                                <button class="btn-icon" data-action="edit" title="Editar">
                                    <i class="icon-edit"></i>
                                </button>
                                <button class="btn-icon" data-action="toggle-status" title="Cambiar estado">
                                    <i class="icon-check"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `}).join(""),this.setupTaskListeners()}}async updateUpcomingTasks(){try{const t=await this.taskService.getTasks({status:["pendiente","en_progreso"],dueSoon:7,limit:5,sortBy:"fechaVencimiento",order:"asc"}),a=document.getElementById("upcomingTasks");if(!a)return;if(t.length===0){a.innerHTML=`
                    <div class="upcoming-empty">
                        <p>No hay tareas próximas a vencer</p>
                    </div>
                `;return}a.innerHTML=t.map(s=>{const e=d.getDaysUntilDate(new Date(s.fechaVencimiento));return`
                    <div class="upcoming-task ${e<=1?"urgent":e<=3?"warning":"normal"}" data-task-id="${s._id}">
                        <div class="upcoming-task-content">
                            <h5 class="upcoming-task-title">${n.escapeHtml(s.titulo)}</h5>
                            <p class="upcoming-task-due">
                                ${e===0?"Vence hoy":e===1?"Vence mañana":`Vence en ${e} días`}
                            </p>
                        </div>
                    </div>
                `}).join("")}catch(t){console.error("Error cargando tareas próximas:",t)}}updatePriorityBreakdown(){if(!this.stats.priorityBreakdown)return;const{alta:t=0,media:a=0,baja:s=0}=this.stats.priorityBreakdown;this.updatePriorityCount("highPriorityCount",t),this.updatePriorityCount("mediumPriorityCount",a),this.updatePriorityCount("lowPriorityCount",s)}updatePriorityCount(t,a){const s=document.getElementById(t);s&&(s.textContent=a)}setupTaskListeners(){document.querySelectorAll(".task-item").forEach(a=>{const s=a.dataset.taskId;a.addEventListener("click",i=>{i.target.closest(".task-actions")||window.router.navigate(`/tasks/${s}`)});const e=a.querySelector('[data-action="edit"]'),r=a.querySelector('[data-action="toggle-status"]');e&&e.addEventListener("click",i=>{i.stopPropagation(),window.router.navigate(`/tasks/${s}/edit`)}),r&&r.addEventListener("click",async i=>{i.stopPropagation(),await this.toggleTaskStatus(s)})})}async toggleTaskStatus(t){try{const a=this.recentTasks.find(e=>e._id===t);if(!a)return;let s;switch(a.estado){case"pendiente":s="en_progreso";break;case"en_progreso":s="terminada";break;case"terminada":s="pendiente";break;default:s="en_progreso"}await this.taskService.updateTaskStatus(t,s),n.showToast("Estado de la tarea actualizado","success"),await this.loadDashboardData()}catch(a){console.error("Error actualizando estado de tarea:",a),n.showToast("Error al actualizar la tarea","error")}}getStatusClass(t){return{pendiente:"status-pending",en_progreso:"status-progress",terminada:"status-completed"}[t]||"status-pending"}getPriorityClass(t){return{alta:"priority-high",media:"priority-medium",baja:"priority-low"}[t]||"priority-medium"}getStatusLabel(t){return{pendiente:"Pendiente",en_progreso:"En Progreso",terminada:"Completada"}[t]||"Desconocido"}destroy(){console.log("DashboardView destroyed")}}export{k as default};
