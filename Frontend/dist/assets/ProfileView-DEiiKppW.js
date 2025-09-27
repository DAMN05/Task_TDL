import{U as u}from"./UserService-CS35PFes.js";import{T as p}from"./TaskService-BqWi_c3Q.js";import{b as v,U as r,D as l}from"./index-GEYqfnsF.js";class g{constructor(){this.viewName="ProfileView",this.userService=new u,this.taskService=new p,this.authService=new v,this.user=null,this.stats=null,this.recentActivity=[]}async render(){return`
            <div class="profile-container">
                <!-- Header del Perfil -->
                <header class="profile-header">
                    <div class="profile-header-content">
                        <div class="profile-avatar-section">
                            <div class="profile-avatar" id="userAvatar">
                                <i class="icon-user"></i>
                            </div>
                            <div class="profile-info">
                                <h1 class="profile-name" id="userName">Cargando...</h1>
                                <p class="profile-email" id="userEmail">...</p>
                                <div class="profile-stats-quick">
                                    <span class="stat-item">
                                        <strong id="totalTasksQuick">-</strong> tareas totales
                                    </span>
                                    <span class="stat-separator">•</span>
                                    <span class="stat-item">
                                        <strong id="completedTasksQuick">-</strong> completadas
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="profile-actions">
                            <button class="btn btn-primary" id="editProfileBtn">
                                <i class="icon-edit"></i>
                                Editar Perfil
                            </button>
                            <div class="profile-menu">
                                <button class="btn-icon" id="profileMenuBtn" title="Más opciones">
                                    <i class="icon-more"></i>
                                </button>
                                <div class="profile-menu-content" id="profileMenuContent">
                                    <button class="menu-item" id="changePasswordBtn">
                                        <i class="icon-lock"></i>
                                        Cambiar Contraseña
                                    </button>
                                    <button class="menu-item" id="exportDataBtn">
                                        <i class="icon-download"></i>
                                        Exportar Datos
                                    </button>
                                    <hr class="menu-divider">
                                    <button class="menu-item danger" id="deleteAccountBtn">
                                        <i class="icon-trash"></i>
                                        Eliminar Cuenta
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Loading State -->
                <div class="loading-spinner" id="profileLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando información del perfil...</p>
                </div>

                <!-- Contenido Principal -->
                <div class="profile-content" id="profileContent">
                    <!-- Información Personal -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-user-info"></i>
                            Información Personal
                        </h2>
                        
                        <div class="info-grid">
                            <div class="info-item">
                                <label class="info-label">Nombres</label>
                                <div class="info-value" id="userNombres">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Apellidos</label>
                                <div class="info-value" id="userApellidos">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Edad</label>
                                <div class="info-value" id="userEdad">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Correo Electrónico</label>
                                <div class="info-value" id="userCorreo">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Miembro desde</label>
                                <div class="info-value" id="memberSince">-</div>
                            </div>
                            
                            <div class="info-item">
                                <label class="info-label">Última actividad</label>
                                <div class="info-value" id="lastActivity">-</div>
                            </div>
                        </div>
                    </section>

                    <!-- Estadísticas de Productividad -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-chart"></i>
                            Estadísticas de Productividad
                        </h2>
                        
                        <div class="stats-container">
                            <!-- Estadísticas principales -->
                            <div class="stats-grid">
                                <div class="stat-card">
                                    <div class="stat-icon stat-total">
                                        <i class="icon-tasks"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="totalTasks">-</h3>
                                        <p class="stat-label">Total de Tareas</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-completed">
                                        <i class="icon-check-circle"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="completedTasks">-</h3>
                                        <p class="stat-label">Completadas</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-pending">
                                        <i class="icon-clock"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="pendingTasks">-</h3>
                                        <p class="stat-label">Pendientes</p>
                                    </div>
                                </div>

                                <div class="stat-card">
                                    <div class="stat-icon stat-progress">
                                        <i class="icon-progress"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number" id="inProgressTasks">-</h3>
                                        <p class="stat-label">En Progreso</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Progreso general -->
                            <div class="progress-section">
                                <div class="progress-header">
                                    <h3>Progreso General</h3>
                                    <span class="progress-percentage" id="overallProgress">0%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" id="progressFill" style="width: 0%"></div>
                                </div>
                                <div class="progress-details">
                                    <span class="progress-text" id="progressText">
                                        0 de 0 tareas completadas
                                    </span>
                                </div>
                            </div>

                            <!-- Breakdown por prioridad -->
                            <div class="priority-section">
                                <h3>Tareas por Prioridad</h3>
                                <div class="priority-breakdown">
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-high">🔴 Alta</span>
                                            <span class="priority-count" id="highPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-high" id="highPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-medium">🟡 Media</span>
                                            <span class="priority-count" id="mediumPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-medium" id="mediumPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="priority-item">
                                        <div class="priority-header">
                                            <span class="priority-label priority-low">🟢 Baja</span>
                                            <span class="priority-count" id="lowPriorityCount">0</span>
                                        </div>
                                        <div class="priority-bar">
                                            <div class="priority-fill priority-low" id="lowPriorityFill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Actividad Reciente -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-activity"></i>
                            Actividad Reciente
                        </h2>
                        
                        <div class="activity-container" id="activityContainer">
                            <div class="activity-loading" id="activityLoading">
                                <div class="spinner-small"></div>
                                <p>Cargando actividad...</p>
                            </div>
                            
                            <div class="activity-list" id="activityList" style="display: none;">
                                <!-- Se llenará dinámicamente -->
                            </div>
                            
                            <div class="activity-empty" id="activityEmpty" style="display: none;">
                                <div class="empty-icon">📋</div>
                                <p>No hay actividad reciente</p>
                            </div>
                        </div>
                    </section>

                    <!-- Acciones Rápidas -->
                    <section class="profile-section">
                        <h2 class="section-title">
                            <i class="icon-zap"></i>
                            Acciones Rápidas
                        </h2>
                        
                        <div class="quick-actions-grid">
                            <button class="quick-action-card" id="newTaskQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-plus"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Nueva Tarea</h3>
                                    <p>Crear una nueva tarea rápidamente</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="viewTasksQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-list"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Ver Mis Tareas</h3>
                                    <p>Ir a la lista completa de tareas</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="kanbanQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-board"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Vista Kanban</h3>
                                    <p>Visualizar tareas en tablero Kanban</p>
                                </div>
                            </button>
                            
                            <button class="quick-action-card" id="dashboardQuickBtn">
                                <div class="quick-action-icon">
                                    <i class="icon-home"></i>
                                </div>
                                <div class="quick-action-content">
                                    <h3>Dashboard</h3>
                                    <p>Volver al panel principal</p>
                                </div>
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        `}setupEventListeners(){const t=document.getElementById("editProfileBtn");t&&t.addEventListener("click",()=>{window.router.navigate("/profile/edit")});const i=document.getElementById("profileMenuBtn"),e=document.getElementById("profileMenuContent");i&&e&&(i.addEventListener("click",o=>{o.stopPropagation(),e.classList.toggle("active")}),document.addEventListener("click",o=>{!e.contains(o.target)&&!i.contains(o.target)&&e.classList.remove("active")}));const s=document.getElementById("changePasswordBtn"),a=document.getElementById("exportDataBtn"),n=document.getElementById("deleteAccountBtn");s&&s.addEventListener("click",()=>{this.handleChangePassword()}),a&&a.addEventListener("click",async()=>{await this.handleExportData()}),n&&n.addEventListener("click",async()=>{await this.handleDeleteAccount()});const c={newTaskQuickBtn:"/tasks/new",viewTasksQuickBtn:"/tasks",kanbanQuickBtn:"/tasks?view=kanban",dashboardQuickBtn:"/dashboard"};Object.keys(c).forEach(o=>{const d=document.getElementById(o);d&&d.addEventListener("click",()=>{window.router.navigate(c[o])})})}async afterRender(){try{await this.loadProfileData()}catch(t){console.error("Error cargando perfil:",t),r.showToast("Error cargando el perfil","error")}}async loadProfileData(){const t=document.getElementById("profileLoading"),i=document.getElementById("profileContent");try{t&&(t.style.display="block"),i&&(i.style.display="none");const[e,s]=await Promise.all([this.userService.getProfile(),this.taskService.getTaskStats()]);this.user=e,this.stats=s,this.updateUserInfo(),this.updateStats(),this.loadRecentActivity()}catch(e){throw console.error("Error cargando datos del perfil:",e),e}finally{t&&(t.style.display="none"),i&&(i.style.display="block")}}updateUserInfo(){if(this.user){if(this.updateElement("userName",`${this.user.nombres} ${this.user.apellidos}`),this.updateElement("userEmail",this.user.correo),this.updateElement("userNombres",this.user.nombres),this.updateElement("userApellidos",this.user.apellidos),this.updateElement("userEdad",`${this.user.edad} años`),this.updateElement("userCorreo",this.user.correo),this.user.createdAt||this.user.fechaRegistro){const t=new Date(this.user.createdAt||this.user.fechaRegistro);this.updateElement("memberSince",l.formatLongDate(t))}if(this.user.updatedAt||this.user.ultimaActividad){const t=new Date(this.user.updatedAt||this.user.ultimaActividad);this.updateElement("lastActivity",l.formatRelativeDate(t))}this.updateUserAvatar()}}updateUserAvatar(){const t=document.getElementById("userAvatar");if(!t||!this.user)return;const i=`${this.user.nombres.charAt(0)}${this.user.apellidos.charAt(0)}`.toUpperCase();t.innerHTML=`<span class="avatar-initials">${i}</span>`}updateStats(){if(!this.stats)return;const{totalTasks:t,pendingTasks:i,inProgressTasks:e,completedTasks:s}=this.stats;this.animateStatNumber("totalTasks",t),this.animateStatNumber("completedTasks",s),this.animateStatNumber("pendingTasks",i),this.animateStatNumber("inProgressTasks",e),this.animateStatNumber("totalTasksQuick",t),this.animateStatNumber("completedTasksQuick",s);const a=t>0?Math.round(s/t*100):0;this.updateElement("overallProgress",`${a}%`),this.updateElement("progressText",`${s} de ${t} tareas completadas`);const n=document.getElementById("progressFill");n&&setTimeout(()=>{n.style.width=`${a}%`},500),this.updatePriorityBreakdown()}updatePriorityBreakdown(){if(!this.stats||!this.stats.priorityBreakdown)return;const{alta:t=0,media:i=0,baja:e=0}=this.stats.priorityBreakdown,s=t+i+e;if(this.updateElement("highPriorityCount",t),this.updateElement("mediumPriorityCount",i),this.updateElement("lowPriorityCount",e),s>0){const a=t/s*100,n=i/s*100,c=e/s*100;setTimeout(()=>{this.updatePriorityBar("highPriorityFill",a),this.updatePriorityBar("mediumPriorityFill",n),this.updatePriorityBar("lowPriorityFill",c)},700)}}updatePriorityBar(t,i){const e=document.getElementById(t);e&&(e.style.width=`${i}%`)}async loadRecentActivity(){const t=document.getElementById("activityLoading"),i=document.getElementById("activityList"),e=document.getElementById("activityEmpty");try{const s=await this.taskService.getTasks({limit:5,sortBy:"updatedAt",order:"desc"});if(this.recentActivity=s.map(a=>({type:"task_update",task:a,date:new Date(a.updatedAt||a.createdAt),action:this.getTaskAction(a)})),t&&(t.style.display="none"),this.recentActivity.length===0){e&&(e.style.display="block");return}this.renderRecentActivity(),i&&(i.style.display="block")}catch(s){console.error("Error cargando actividad reciente:",s),t&&(t.style.display="none"),e&&(e.style.display="block")}}renderRecentActivity(){const t=document.getElementById("activityList");!t||!this.recentActivity.length||(t.innerHTML=this.recentActivity.map(i=>{const e=l.formatRelativeDate(i.date);return`
                <div class="activity-item">
                    <div class="activity-icon ${this.getStatusClass(i.task.estado)}">
                        ${this.getActivityIcon(i.task.estado)}
                    </div>
                    <div class="activity-content">
                        <div class="activity-main">
                            <span class="activity-action">${i.action}</span>
                            <strong class="activity-task-title">${r.escapeHtml(i.task.titulo)}</strong>
                        </div>
                        <div class="activity-meta">
                            <span class="activity-date">${e}</span>
                            <span class="activity-priority priority-${i.task.prioridad}">
                                ${this.getPriorityLabel(i.task.prioridad)}
                            </span>
                        </div>
                    </div>
                </div>
            `}).join(""))}animateStatNumber(t,i){const e=document.getElementById(t);if(!e)return;const s=1500,a=0,n=i/(s/16);let c=a;const o=()=>{c+=n,c>=i?e.textContent=i:(e.textContent=Math.floor(c),requestAnimationFrame(o))};setTimeout(o,300)}updateElement(t,i){const e=document.getElementById(t);e&&(e.textContent=i)}async handleChangePassword(){if(await r.showConfirm("Cambiar Contraseña","Esta funcionalidad estará disponible próximamente. ¿Te gustaría que te enviemos un enlace de restablecimiento por correo?","Enviar enlace","Cancelar"))try{r.showToast("Enlace de restablecimiento enviado a tu correo","success")}catch{r.showToast("Error al enviar el enlace","error")}}async handleExportData(){try{r.showToast("Preparando exportación...","info");const t=await this.taskService.getTasks(),i={user:{nombres:this.user.nombres,apellidos:this.user.apellidos,correo:this.user.correo,edad:this.user.edad,fechaRegistro:this.user.createdAt||this.user.fechaRegistro},statistics:this.stats,tasks:t.map(n=>({titulo:n.titulo,descripcion:n.descripcion,estado:n.estado,prioridad:n.prioridad,fechaCreacion:n.createdAt||n.fechaCreacion,fechaVencimiento:n.fechaVencimiento,fechaActualizacion:n.updatedAt})),exportDate:new Date().toISOString()},e=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),s=URL.createObjectURL(e),a=document.createElement("a");a.href=s,a.download=`todolist-datos-${l.formatDateForFile(new Date)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s),r.showToast("Datos exportados correctamente","success")}catch(t){console.error("Error exportando datos:",t),r.showToast("Error al exportar los datos","error")}}async handleDeleteAccount(){if(!(!await r.showConfirm("Eliminar Cuenta","⚠️ Esta acción eliminará permanentemente tu cuenta y todos tus datos. Esta acción no se puede deshacer.","Continuar","Cancelar")||!await r.showConfirm("Confirmar Eliminación",`Por favor confirma que deseas eliminar tu cuenta. Se eliminarán:

• Tu perfil de usuario
• Todas tus tareas
• Todos tus datos

¿Estás completamente seguro?`,"Sí, eliminar mi cuenta","No, mantener mi cuenta")))try{await this.userService.deleteAccount(),r.showToast("Cuenta eliminada correctamente","success"),await this.authService.logout(),window.router.navigate("/")}catch(e){console.error("Error eliminando cuenta:",e),r.showToast("Error al eliminar la cuenta","error")}}getTaskAction(t){return{pendiente:"Creó",en_progreso:"Inició",terminada:"Completó"}[t.estado]||"Actualizó"}getActivityIcon(t){return{pendiente:"⏳",en_progreso:"🔄",terminada:"✅"}[t]||"📝"}getStatusClass(t){return{pendiente:"status-pending",en_progreso:"status-progress",terminada:"status-completed"}[t]||"status-pending"}getPriorityLabel(t){return{alta:"Alta",media:"Media",baja:"Baja"}[t]||"Media"}destroy(){console.log("ProfileView destroyed")}}export{g as default};
