import{T as h}from"./TaskService-BqWi_c3Q.js";import{U as r,D as p}from"./index-GEYqfnsF.js";class k{constructor(t={}){this.viewName="KanbanBoard",this.taskService=new h,this.container=t.container||null,this.tasks=[],this.filteredTasks=[],this.draggedTask=null,this.draggedElement=null,this.filters=t.filters||{},this.onTaskUpdate=t.onTaskUpdate||null,this.onTaskSelect=t.onTaskSelect||null,this.isReadOnly=t.readOnly||!1}async render(){return`
            <div class="kanban-board-container" id="kanbanContainer">
                <!-- Header del Kanban -->
                <div class="kanban-header">
                    <div class="kanban-title-section">
                        <h2 class="kanban-title">
                            <i class="icon-board"></i>
                            Tablero Kanban
                        </h2>
                        <div class="kanban-stats" id="kanbanStats">
                            <span class="kanban-total">0 tareas</span>
                        </div>
                    </div>
                    
                    ${this.isReadOnly?"":`
                        <div class="kanban-actions">
                            <button class="btn btn-primary btn-small" id="addTaskBtn">
                                <i class="icon-plus"></i>
                                Nueva Tarea
                            </button>
                            <button class="btn btn-secondary btn-small" id="refreshBtn">
                                <i class="icon-refresh"></i>
                                Actualizar
                            </button>
                        </div>
                    `}
                </div>

                <!-- Loading State -->
                <div class="kanban-loading" id="kanbanLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando tablero...</p>
                </div>

                <!-- Kanban Board -->
                <div class="kanban-board" id="kanbanBoard">
                    <!-- Columna Pendiente -->
                    <div class="kanban-column" data-status="pendiente">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-pending">
                                    <i class="icon-clock"></i>
                                </div>
                                <h3>Pendiente</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="pendingCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="pendingTasks" 
                                 data-status="pendiente"
                                 ${this.isReadOnly?"":'data-droppable="true"'}>
                                <!-- Las tareas pendientes se cargarán aquí -->
                            </div>
                            
                            ${this.isReadOnly?"":`
                                <div class="kanban-add-task" data-status="pendiente">
                                    <button class="kanban-add-btn" title="Agregar tarea pendiente">
                                        <i class="icon-plus"></i>
                                        <span>Agregar tarea</span>
                                    </button>
                                </div>
                            `}
                        </div>
                    </div>

                    <!-- Columna En Progreso -->
                    <div class="kanban-column" data-status="en_progreso">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-progress">
                                    <i class="icon-play"></i>
                                </div>
                                <h3>En Progreso</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="progressCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="progressTasks" 
                                 data-status="en_progreso"
                                 ${this.isReadOnly?"":'data-droppable="true"'}>
                                <!-- Las tareas en progreso se cargarán aquí -->
                            </div>
                            
                            ${this.isReadOnly?"":`
                                <div class="kanban-add-task" data-status="en_progreso">
                                    <button class="kanban-add-btn" title="Agregar tarea en progreso">
                                        <i class="icon-plus"></i>
                                        <span>Agregar tarea</span>
                                    </button>
                                </div>
                            `}
                        </div>
                    </div>

                    <!-- Columna Completada -->
                    <div class="kanban-column" data-status="terminada">
                        <div class="kanban-column-header">
                            <div class="kanban-column-title">
                                <div class="kanban-status-indicator status-completed">
                                    <i class="icon-check"></i>
                                </div>
                                <h3>Completada</h3>
                            </div>
                            <div class="kanban-column-count">
                                <span class="count-badge" id="completedCount">0</span>
                            </div>
                        </div>
                        
                        <div class="kanban-column-content">
                            <div class="kanban-tasks-container" 
                                 id="completedTasks" 
                                 data-status="terminada"
                                 ${this.isReadOnly?"":'data-droppable="true"'}>
                                <!-- Las tareas completadas se cargarán aquí -->
                            </div>
                            
                            ${this.isReadOnly?"":`
                                <div class="kanban-add-task" data-status="terminada">
                                    <button class="kanban-add-btn" title="Marcar como completada">
                                        <i class="icon-check"></i>
                                        <span>Marcar completada</span>
                                    </button>
                                </div>
                            `}
                        </div>
                    </div>
                </div>

                <!-- Estado Vacío -->
                <div class="kanban-empty-state" id="kanbanEmpty" style="display: none;">
                    <div class="empty-kanban-icon">
                        <i class="icon-board-empty"></i>
                    </div>
                    <h3>No hay tareas para mostrar</h3>
                    <p>Las tareas aparecerán aquí organizadas por estado</p>
                    ${this.isReadOnly?"":`
                        <button class="btn btn-primary" id="createFirstKanbanTask">
                            <i class="icon-plus"></i>
                            Crear Primera Tarea
                        </button>
                    `}
                </div>

                <!-- Drop Indicator -->
                <div class="kanban-drop-indicator" id="dropIndicator" style="display: none;">
                    <div class="drop-indicator-content">
                        <i class="icon-move"></i>
                        <span>Soltar aquí</span>
                    </div>
                </div>
            </div>
        `}setupEventListeners(){if(!this.isReadOnly){const e=document.getElementById("addTaskBtn");e&&e.addEventListener("click",()=>{this.handleAddTask()});const a=document.getElementById("createFirstKanbanTask");a&&a.addEventListener("click",()=>{this.handleAddTask()}),document.querySelectorAll(".kanban-add-btn").forEach(n=>{n.addEventListener("click",o=>{const d=o.target.closest(".kanban-add-task").dataset.status;this.handleAddTask(d)})}),this.setupDragAndDrop()}const t=document.getElementById("refreshBtn");t&&t.addEventListener("click",async()=>{await this.refresh()})}async init(){this.container&&(this.container.innerHTML=await this.render(),this.setupEventListeners(),await this.loadTasks())}async loadTasks(t=!0){const e=document.getElementById("kanbanLoading"),a=document.getElementById("kanbanBoard");try{t&&e&&(e.style.display="block",a&&(a.style.display="none")),this.tasks=await this.taskService.getTasks(),this.applyFilters(),this.renderTasks(),this.updateStats()}catch(s){console.error("Error cargando tareas para Kanban:",s),r.showToast("Error cargando las tareas","error")}finally{t&&e&&(e.style.display="none",a&&(a.style.display="block"))}}applyFilters(){this.filteredTasks=this.tasks.filter(t=>{var e,a;if(this.filters.priority&&this.filters.priority!=="all"&&t.prioridad!==this.filters.priority)return!1;if(this.filters.search){const s=this.filters.search.toLowerCase();if(![((e=t.titulo)==null?void 0:e.toLowerCase())||"",((a=t.descripcion)==null?void 0:a.toLowerCase())||""].some(o=>o.includes(s)))return!1}return!0})}renderTasks(){if(this.filteredTasks.length===0){this.showEmptyState();return}this.hideEmptyState();const t={pendiente:this.filteredTasks.filter(e=>e.estado==="pendiente"),en_progreso:this.filteredTasks.filter(e=>e.estado==="en_progreso"),terminada:this.filteredTasks.filter(e=>e.estado==="terminada")};this.renderColumn("pendingTasks",t.pendiente),this.renderColumn("progressTasks",t.en_progreso),this.renderColumn("completedTasks",t.terminada),this.updateColumnCounts(t),this.setupTaskListeners()}renderColumn(t,e){const a=document.getElementById(t);a&&(a.innerHTML=e.map(s=>this.renderKanbanCard(s)).join(""))}renderKanbanCard(t){const e=this.getPriorityClass(t.prioridad),a=t.fechaVencimiento&&new Date(t.fechaVencimiento)<new Date,s=t.fechaVencimiento?p.formatRelativeDate(new Date(t.fechaVencimiento)):null;return`
            <div class="kanban-card ${e} ${a?"overdue":""}" 
                 data-task-id="${t._id}"
                 ${this.isReadOnly?"":'draggable="true"'}>
                
                <!-- Card Header -->
                <div class="kanban-card-header">
                    <div class="kanban-card-priority">
                        <span class="priority-indicator ${e}" title="Prioridad ${t.prioridad}">
                            ${this.getPriorityIcon(t.prioridad)}
                        </span>
                    </div>
                    
                    ${this.isReadOnly?"":`
                        <div class="kanban-card-actions">
                            <button class="card-action-btn" data-action="edit" title="Editar">
                                <i class="icon-edit"></i>
                            </button>
                            <div class="card-menu">
                                <button class="card-action-btn menu-trigger" title="Más opciones">
                                    <i class="icon-more"></i>
                                </button>
                                <div class="card-menu-content">
                                    <button data-action="duplicate" class="menu-item">
                                        <i class="icon-copy"></i>
                                        Duplicar
                                    </button>
                                    <button data-action="move" class="menu-item">
                                        <i class="icon-move"></i>
                                        Mover
                                    </button>
                                    <hr class="menu-divider">
                                    <button data-action="delete" class="menu-item danger">
                                        <i class="icon-trash"></i>
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    `}
                </div>

                <!-- Card Content -->
                <div class="kanban-card-content">
                    <h4 class="kanban-card-title" title="${r.escapeHtml(t.titulo)}">
                        ${r.escapeHtml(t.titulo)}
                    </h4>
                    
                    ${t.descripcion?`
                        <p class="kanban-card-description" title="${r.escapeHtml(t.descripcion)}">
                            ${r.escapeHtml(t.descripcion.substring(0,100))}${t.descripcion.length>100?"...":""}
                        </p>
                    `:""}
                </div>

                <!-- Card Footer -->
                <div class="kanban-card-footer">
                    <div class="kanban-card-info">
                        ${s?`
                            <div class="kanban-card-due ${a?"overdue":""}">
                                <i class="icon-calendar"></i>
                                <span>${s}</span>
                                ${a?'<i class="icon-alert-triangle" title="Vencida"></i>':""}
                            </div>
                        `:""}
                        
                        <div class="kanban-card-created">
                            <i class="icon-time"></i>
                            <span>${p.formatRelativeDate(new Date(t.createdAt||t.fechaCreacion))}</span>
                        </div>
                    </div>

                    ${this.isReadOnly?"":`
                        <div class="kanban-card-quick-actions">
                            ${this.getQuickActionButton(t)}
                        </div>
                    `}
                </div>
            </div>
        `}getQuickActionButton(t){const e={pendiente:{action:"start",icon:"icon-play",text:"Iniciar",class:"btn-start"},en_progreso:{action:"complete",icon:"icon-check",text:"Completar",class:"btn-complete"},terminada:{action:"restart",icon:"icon-refresh",text:"Reiniciar",class:"btn-restart"}},a=e[t.estado]||e.pendiente;return`
            <button class="kanban-quick-btn ${a.class}" 
                    data-action="${a.action}"
                    title="${a.text}">
                <i class="${a.icon}"></i>
                <span>${a.text}</span>
            </button>
        `}setupTaskListeners(){document.querySelectorAll(".kanban-card").forEach(e=>{const a=e.dataset.taskId;e.addEventListener("click",i=>{!i.target.closest(".kanban-card-actions")&&!i.target.closest(".kanban-card-quick-actions")&&this.handleTaskSelect(a)});const s=e.querySelector('[data-action="edit"]'),n=e.querySelector('[data-action="duplicate"]'),o=e.querySelector('[data-action="delete"]'),d=e.querySelector(".kanban-quick-btn");s&&s.addEventListener("click",i=>{i.stopPropagation(),this.handleTaskEdit(a)}),n&&n.addEventListener("click",async i=>{i.stopPropagation(),await this.handleTaskDuplicate(a)}),o&&o.addEventListener("click",async i=>{i.stopPropagation(),await this.handleTaskDelete(a)}),d&&d.addEventListener("click",async i=>{i.stopPropagation();const u=i.target.closest(".kanban-quick-btn").dataset.action;await this.handleQuickAction(a,u)});const l=e.querySelector(".menu-trigger"),c=e.querySelector(".card-menu-content");l&&c&&l.addEventListener("click",i=>{i.stopPropagation(),document.querySelectorAll(".card-menu-content.active").forEach(u=>{u!==c&&u.classList.remove("active")}),c.classList.toggle("active")})}),document.addEventListener("click",e=>{e.target.closest(".card-menu")||document.querySelectorAll(".card-menu-content.active").forEach(a=>{a.classList.remove("active")})})}setupDragAndDrop(){if(this.isReadOnly)return;const t=document.getElementById("kanbanContainer");if(!t)return;t.addEventListener("dragstart",a=>{a.target.classList.contains("kanban-card")&&(this.draggedTask=a.target,this.draggedElement=a.target,a.target.classList.add("dragging"),a.dataTransfer.effectAllowed="move",a.dataTransfer.setData("text/html",a.target.outerHTML),this.showDropIndicators())}),t.addEventListener("dragend",a=>{a.target.classList.contains("kanban-card")&&(a.target.classList.remove("dragging"),this.draggedTask=null,this.draggedElement=null,this.hideDropIndicators())}),document.querySelectorAll('[data-droppable="true"]').forEach(a=>{a.addEventListener("dragover",s=>{s.preventDefault(),s.dataTransfer.dropEffect="move",this.draggedTask&&(a.classList.add("drag-over"),this.updateDropIndicator(a))}),a.addEventListener("dragleave",s=>{a.contains(s.relatedTarget)||a.classList.remove("drag-over")}),a.addEventListener("drop",async s=>{if(s.preventDefault(),a.classList.remove("drag-over"),this.draggedTask){const n=a.dataset.status,o=this.draggedTask.dataset.taskId;await this.handleTaskMove(o,n)}})})}showDropIndicators(){document.querySelectorAll('[data-droppable="true"]').forEach(t=>{t.classList.add("drop-zone-active")})}hideDropIndicators(){document.querySelectorAll('[data-droppable="true"]').forEach(e=>{e.classList.remove("drop-zone-active","drag-over")});const t=document.getElementById("dropIndicator");t&&(t.style.display="none")}updateDropIndicator(t){const e=document.getElementById("dropIndicator");if(!e)return;const a=t.getBoundingClientRect();e.style.display="block",e.style.left=`${a.left}px`,e.style.top=`${a.top}px`,e.style.width=`${a.width}px`,e.style.height=`${a.height}px`}handleAddTask(t="pendiente"){const e=t?`/tasks/new?status=${t}`:"/tasks/new";window.router.navigate(e)}handleTaskSelect(t){this.onTaskSelect?this.onTaskSelect(t):window.router.navigate(`/tasks/${t}`)}handleTaskEdit(t){window.router.navigate(`/tasks/${t}/edit`)}async handleTaskDuplicate(t){try{const e=this.tasks.find(s=>s._id===t);if(!e)return;const a={titulo:`${e.titulo} (Copia)`,descripcion:e.descripcion,prioridad:e.prioridad,fechaVencimiento:e.fechaVencimiento,estado:"pendiente"};await this.taskService.createTask(a),r.showToast("Tarea duplicada correctamente","success"),await this.refresh(),this.onTaskUpdate&&this.onTaskUpdate()}catch(e){console.error("Error duplicando tarea:",e),r.showToast("Error al duplicar la tarea","error")}}async handleTaskDelete(t){if(await r.showConfirm("¿Eliminar tarea?","Esta acción no se puede deshacer"))try{await this.taskService.deleteTask(t),r.showToast("Tarea eliminada correctamente","success"),await this.refresh(),this.onTaskUpdate&&this.onTaskUpdate()}catch(a){console.error("Error eliminando tarea:",a),r.showToast("Error al eliminar la tarea","error")}}async handleQuickAction(t,e){if(!this.tasks.find(n=>n._id===t))return;let s;switch(e){case"start":s="en_progreso";break;case"complete":s="terminada";break;case"restart":s="pendiente";break;default:return}await this.handleTaskMove(t,s)}async handleTaskMove(t,e){try{await this.taskService.updateTaskStatus(t,e);const a=this.tasks.findIndex(s=>s._id===t);a!==-1&&(this.tasks[a].estado=e),this.applyFilters(),this.renderTasks(),this.updateStats(),r.showToast("Estado actualizado correctamente","success"),this.onTaskUpdate&&this.onTaskUpdate()}catch(a){console.error("Error moviendo tarea:",a),r.showToast("Error al actualizar el estado","error")}}updateStats(){const t=document.getElementById("kanbanStats");if(t){const e=this.filteredTasks.length;t.querySelector(".kanban-total").textContent=`${e} tarea${e!==1?"s":""}`}}updateColumnCounts(t){this.updateElementText("pendingCount",t.pendiente.length),this.updateElementText("progressCount",t.en_progreso.length),this.updateElementText("completedCount",t.terminada.length)}updateElementText(t,e){const a=document.getElementById(t);a&&(a.textContent=e)}showEmptyState(){const t=document.getElementById("kanbanEmpty"),e=document.getElementById("kanbanBoard");t&&(t.style.display="block"),e&&(e.style.display="none")}hideEmptyState(){const t=document.getElementById("kanbanEmpty"),e=document.getElementById("kanbanBoard");t&&(t.style.display="none"),e&&(e.style.display="block")}getPriorityClass(t){return{alta:"priority-high",media:"priority-medium",baja:"priority-low"}[t]||"priority-medium"}getPriorityIcon(t){return{alta:"🔴",media:"🟡",baja:"🟢"}[t]||"🟡"}async refresh(){await this.loadTasks(!0)}updateFilters(t){this.filters={...this.filters,...t},this.applyFilters(),this.renderTasks(),this.updateStats()}getTasks(){return this.filteredTasks}getTasksByStatus(){return{pendiente:this.filteredTasks.filter(t=>t.estado==="pendiente"),en_progreso:this.filteredTasks.filter(t=>t.estado==="en_progreso"),terminada:this.filteredTasks.filter(t=>t.estado==="terminada")}}destroy(){this.hideDropIndicators(),console.log("KanbanBoard destroyed")}}class y{constructor(){this.viewName="TaskListView",this.taskService=new h,this.kanbanBoard=null,this.tasks=[],this.filteredTasks=[],this.currentView="list",this.filters={status:"all",priority:"all",search:"",sortBy:"createdAt",order:"desc"}}async render(){return`
            <div class="task-list-container">
                <!-- Header con controles -->
                <header class="task-list-header">
                    <div class="header-left">
                        <h1 class="page-title">Mis Tareas</h1>
                        <div class="task-count" id="taskCount">
                            <span>0 tareas</span>
                        </div>
                    </div>
                    
                    <div class="header-actions">
                        <div class="view-toggle">
                            <button class="view-btn active" id="listViewBtn" data-view="list">
                                <i class="icon-list"></i>
                                Lista
                            </button>
                            <button class="view-btn" id="kanbanViewBtn" data-view="kanban">
                                <i class="icon-board"></i>
                                Kanban
                            </button>
                        </div>
                        
                        <button class="btn btn-primary" id="newTaskBtn">
                            <i class="icon-plus"></i>
                            Nueva Tarea
                        </button>
                    </div>
                </header>

                <!-- Filtros y búsqueda -->
                <div class="filters-section">
                    <div class="search-box">
                        <input 
                            type="text" 
                            id="searchInput" 
                            placeholder="Buscar tareas..." 
                            class="search-input"
                        >
                        <i class="icon-search search-icon"></i>
                    </div>
                    
                    <div class="filters">
                        <select id="statusFilter" class="filter-select">
                            <option value="all">Todos los estados</option>
                            <option value="pendiente">Pendiente</option>
                            <option value="en_progreso">En Progreso</option>
                            <option value="terminada">Completada</option>
                        </select>
                        
                        <select id="priorityFilter" class="filter-select">
                            <option value="all">Todas las prioridades</option>
                            <option value="alta">Alta</option>
                            <option value="media">Media</option>
                            <option value="baja">Baja</option>
                        </select>
                        
                        <select id="sortSelect" class="filter-select">
                            <option value="createdAt">Fecha de creación</option>
                            <option value="fechaVencimiento">Fecha de vencimiento</option>
                            <option value="titulo">Título</option>
                            <option value="prioridad">Prioridad</option>
                        </select>
                        
                        <button class="filter-toggle" id="orderToggle" title="Cambiar orden">
                            <i class="icon-sort-desc"></i>
                        </button>
                        
                        <button class="btn btn-secondary" id="clearFiltersBtn">
                            Limpiar Filtros
                        </button>
                    </div>
                </div>

                <!-- Loading state -->
                <div class="loading-spinner" id="tasksLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando tareas...</p>
                </div>

                <!-- Vista Lista -->
                <div class="list-view" id="listView">
                    <div class="tasks-list" id="tasksList">
                        <!-- Las tareas se cargarán dinámicamente -->
                    </div>
                </div>

                <!-- Vista Kanban -->
                <div class="kanban-view" id="kanbanView" style="display: none;">
                    <div id="kanbanBoardContainer">
                        <!-- El KanbanBoard se inicializará aquí -->
                    </div>
                </div>

                <!-- Estado vacío -->
                <div class="empty-state" id="emptyState" style="display: none;">
                    <div class="empty-icon">📝</div>
                    <h3>No hay tareas</h3>
                    <p>Crea tu primera tarea o ajusta los filtros</p>
                    <button class="btn btn-primary" id="createFirstTaskBtn">
                        Crear Primera Tarea
                    </button>
                </div>
            </div>
        `}setupEventListeners(){document.querySelectorAll(".view-btn").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.view;this.switchView(u)})});const e=document.getElementById("newTaskBtn"),a=document.getElementById("createFirstTaskBtn");e&&e.addEventListener("click",()=>{window.router.navigate("/tasks/new")}),a&&a.addEventListener("click",()=>{window.router.navigate("/tasks/new")});const s=document.getElementById("searchInput"),n=document.getElementById("statusFilter"),o=document.getElementById("priorityFilter"),d=document.getElementById("sortSelect"),l=document.getElementById("orderToggle"),c=document.getElementById("clearFiltersBtn");s&&s.addEventListener("input",r.debounce(i=>{this.filters.search=i.target.value,this.applyFilters()},300)),n&&n.addEventListener("change",i=>{this.filters.status=i.target.value,this.applyFilters()}),o&&o.addEventListener("change",i=>{this.filters.priority=i.target.value,this.applyFilters()}),d&&d.addEventListener("change",i=>{this.filters.sortBy=i.target.value,this.applyFilters()}),l&&l.addEventListener("click",()=>{this.filters.order=this.filters.order==="desc"?"asc":"desc",this.updateOrderToggleIcon(),this.applyFilters()}),c&&c.addEventListener("click",()=>{this.clearFilters()})}async afterRender(){try{await this.loadTasks()}catch(t){console.error("Error cargando tareas:",t),r.showToast("Error cargando las tareas","error")}}async loadTasks(){const t=document.getElementById("tasksLoading");try{t&&(t.style.display="block"),this.tasks=await this.taskService.getTasks(),this.applyFilters()}catch(e){console.error("Error cargando tareas:",e),r.showToast("Error cargando las tareas","error")}finally{t&&(t.style.display="none")}}applyFilters(){this.filteredTasks=this.tasks.filter(t=>{var e,a;if(this.filters.status!=="all"&&t.estado!==this.filters.status||this.filters.priority!=="all"&&t.prioridad!==this.filters.priority)return!1;if(this.filters.search){const s=this.filters.search.toLowerCase();if(![((e=t.titulo)==null?void 0:e.toLowerCase())||"",((a=t.descripcion)==null?void 0:a.toLowerCase())||""].some(o=>o.includes(s)))return!1}return!0}),this.filteredTasks.sort((t,e)=>{var n,o;let a,s;switch(this.filters.sortBy){case"titulo":a=((n=t.titulo)==null?void 0:n.toLowerCase())||"",s=((o=e.titulo)==null?void 0:o.toLowerCase())||"";break;case"fechaVencimiento":a=t.fechaVencimiento?new Date(t.fechaVencimiento):new Date("9999-12-31"),s=e.fechaVencimiento?new Date(e.fechaVencimiento):new Date("9999-12-31");break;case"prioridad":const d={alta:3,media:2,baja:1};a=d[t.prioridad]||0,s=d[e.prioridad]||0;break;case"createdAt":default:a=new Date(t.createdAt||t.fechaCreacion),s=new Date(e.createdAt||e.fechaCreacion);break}return a<s?this.filters.order==="asc"?-1:1:a>s?this.filters.order==="asc"?1:-1:0}),this.updateTaskCount(),this.renderTasks()}updateTaskCount(){const t=document.getElementById("taskCount");if(t){const e=this.filteredTasks.length,a=this.tasks.length;let s=`${e} tarea${e!==1?"s":""}`;e!==a&&(s+=` (de ${a})`),t.querySelector("span").textContent=s}}renderTasks(){if(this.filteredTasks.length===0){this.showEmptyState();return}this.hideEmptyState(),this.currentView==="list"?this.renderListView():this.renderKanbanView()}renderListView(){const t=document.getElementById("tasksList");t&&(t.innerHTML=this.filteredTasks.map(e=>this.renderTaskCard(e,"list")).join(""),this.setupTaskListeners())}renderKanbanView(){if(!this.kanbanBoard){const t=document.getElementById("kanbanBoardContainer");t&&(this.kanbanBoard=new k({container:t,filters:this.getKanbanFilters(),onTaskUpdate:()=>{this.loadTasks()},onTaskSelect:e=>{window.router.navigate(`/tasks/${e}`)}}))}this.kanbanBoard&&(this.kanbanBoard.container&&!this.kanbanBoard.container.innerHTML?this.kanbanBoard.init():this.kanbanBoard.updateFilters(this.getKanbanFilters()))}getKanbanFilters(){const t={};return this.filters.priority&&this.filters.priority!=="all"&&(t.priority=this.filters.priority),this.filters.search&&(t.search=this.filters.search),t}renderTaskCard(t,e="list"){const a=this.getStatusClass(t.estado),s=this.getPriorityClass(t.prioridad),n=t.fechaVencimiento&&new Date(t.fechaVencimiento)<new Date,o=t.fechaVencimiento?p.formatRelativeDate(new Date(t.fechaVencimiento)):null;return`
            <div class="${e==="kanban"?"kanban-card":"task-card"} ${a} ${n?"overdue":""}" 
                 data-task-id="${t._id}"
                 draggable="${e==="kanban"?"true":"false"}">
                
                <div class="task-header">
                    <div class="task-title-section">
                        <h4 class="task-title">${r.escapeHtml(t.titulo)}</h4>
                        <div class="task-meta">
                            <span class="task-priority ${s}" title="Prioridad ${t.prioridad}">
                                ${this.getPriorityIcon(t.prioridad)}
                            </span>
                            ${e==="list"?`
                                <span class="task-status ${a}">
                                    ${this.getStatusLabel(t.estado)}
                                </span>
                            `:""}
                        </div>
                    </div>
                    
                    <div class="task-actions">
                        <button class="btn-icon" data-action="edit" title="Editar">
                            <i class="icon-edit"></i>
                        </button>
                        <button class="btn-icon" data-action="delete" title="Eliminar">
                            <i class="icon-trash"></i>
                        </button>
                        <div class="task-menu">
                            <button class="btn-icon menu-trigger" title="Más opciones">
                                <i class="icon-more"></i>
                            </button>
                            <div class="task-menu-content">
                                <button data-action="duplicate">Duplicar</button>
                                <button data-action="change-priority">Cambiar prioridad</button>
                                ${e==="list"?`
                                    <button data-action="change-status">Cambiar estado</button>
                                `:""}
                            </div>
                        </div>
                    </div>
                </div>

                ${t.descripcion?`
                    <div class="task-description">
                        <p>${r.escapeHtml(t.descripcion)}</p>
                    </div>
                `:""}

                <div class="task-footer">
                    <div class="task-info">
                        ${o?`
                            <div class="task-due-date ${n?"overdue":""}">
                                <i class="icon-calendar"></i>
                                <span>${o}</span>
                                ${n?'<i class="icon-alert" title="Vencida"></i>':""}
                            </div>
                        `:""}
                        
                        <div class="task-created">
                            <i class="icon-time"></i>
                            <span>${p.formatRelativeDate(new Date(t.createdAt||t.fechaCreacion))}</span>
                        </div>
                    </div>

                    ${e==="list"?`
                        <div class="task-quick-actions">
                            <button class="btn-quick ${t.estado==="pendiente"?"btn-start":t.estado==="en_progreso"?"btn-complete":"btn-restart"}" 
                                    data-action="toggle-status">
                                ${t.estado==="pendiente"?"Iniciar":t.estado==="en_progreso"?"Completar":"Reiniciar"}
                            </button>
                        </div>
                    `:""}
                </div>
            </div>
        `}setupTaskListeners(){document.querySelectorAll(".task-card, .kanban-card").forEach(e=>{const a=e.dataset.taskId;e.addEventListener("click",i=>{!i.target.closest(".task-actions")&&!i.target.closest(".task-quick-actions")&&window.router.navigate(`/tasks/${a}`)});const s=e.querySelector('[data-action="edit"]'),n=e.querySelector('[data-action="delete"]'),o=e.querySelector('[data-action="toggle-status"]'),d=e.querySelector('[data-action="duplicate"]');s&&s.addEventListener("click",i=>{i.stopPropagation(),window.router.navigate(`/tasks/${a}/edit`)}),n&&n.addEventListener("click",async i=>{i.stopPropagation(),await this.deleteTask(a)}),o&&o.addEventListener("click",async i=>{i.stopPropagation(),await this.toggleTaskStatus(a)}),d&&d.addEventListener("click",async i=>{i.stopPropagation(),await this.duplicateTask(a)});const l=e.querySelector(".menu-trigger"),c=e.querySelector(".task-menu-content");l&&c&&(l.addEventListener("click",i=>{i.stopPropagation(),c.classList.toggle("active")}),document.addEventListener("click",i=>{e.contains(i.target)||c.classList.remove("active")}))})}async updateTaskStatus(t,e){try{await this.taskService.updateTaskStatus(t,e),r.showToast("Estado actualizado correctamente","success");const a=this.tasks.findIndex(s=>s._id===t);a!==-1&&(this.tasks[a].estado=e,this.applyFilters()),this.currentView==="kanban"&&this.kanbanBoard&&this.kanbanBoard.refresh()}catch(a){console.error("Error actualizando estado:",a),r.showToast("Error al actualizar el estado","error")}}async toggleTaskStatus(t){try{const e=this.tasks.find(s=>s._id===t);if(!e)return;let a;switch(e.estado){case"pendiente":a="en_progreso";break;case"en_progreso":a="terminada";break;case"terminada":a="pendiente";break;default:a="en_progreso"}await this.updateTaskStatus(t,a)}catch(e){console.error("Error cambiando estado:",e),r.showToast("Error al cambiar el estado","error")}}async deleteTask(t){if(await r.showConfirm("¿Eliminar tarea?","Esta acción no se puede deshacer"))try{await this.taskService.deleteTask(t),r.showToast("Tarea eliminada correctamente","success"),this.tasks=this.tasks.filter(a=>a._id!==t),this.applyFilters()}catch(a){console.error("Error eliminando tarea:",a),r.showToast("Error al eliminar la tarea","error")}}async duplicateTask(t){try{const e=this.tasks.find(n=>n._id===t);if(!e)return;const a={titulo:`${e.titulo} (Copia)`,descripcion:e.descripcion,prioridad:e.prioridad,fechaVencimiento:e.fechaVencimiento,estado:"pendiente"},s=await this.taskService.createTask(a);r.showToast("Tarea duplicada correctamente","success"),this.tasks.unshift(s),this.applyFilters()}catch(e){console.error("Error duplicando tarea:",e),r.showToast("Error al duplicar la tarea","error")}}switchView(t){this.currentView=t,document.querySelectorAll(".view-btn").forEach(s=>{s.classList.remove("active")}),document.querySelector(`[data-view="${t}"]`).classList.add("active");const e=document.getElementById("listView"),a=document.getElementById("kanbanView");t==="list"?(e.style.display="block",a.style.display="none"):(e.style.display="none",a.style.display="block"),this.renderTasks()}clearFilters(){this.filters={status:"all",priority:"all",search:"",sortBy:"createdAt",order:"desc"},document.getElementById("searchInput").value="",document.getElementById("statusFilter").value="all",document.getElementById("priorityFilter").value="all",document.getElementById("sortSelect").value="createdAt",this.updateOrderToggleIcon(),this.applyFilters()}updateOrderToggleIcon(){const t=document.getElementById("orderToggle"),e=t.querySelector("i");this.filters.order==="desc"?(e.className="icon-sort-desc",t.title="Orden descendente"):(e.className="icon-sort-asc",t.title="Orden ascendente")}showEmptyState(){document.getElementById("emptyState").style.display="block",document.getElementById("listView").style.display="none",document.getElementById("kanbanView").style.display="none"}hideEmptyState(){document.getElementById("emptyState").style.display="none",this.currentView==="list"?(document.getElementById("listView").style.display="block",document.getElementById("kanbanView").style.display="none"):(document.getElementById("listView").style.display="none",document.getElementById("kanbanView").style.display="block")}getStatusClass(t){return{pendiente:"status-pending",en_progreso:"status-progress",terminada:"status-completed"}[t]||"status-pending"}getPriorityClass(t){return{alta:"priority-high",media:"priority-medium",baja:"priority-low"}[t]||"priority-medium"}getStatusLabel(t){return{pendiente:"Pendiente",en_progreso:"En Progreso",terminada:"Completada"}[t]||"Desconocido"}getPriorityIcon(t){return{alta:"🔴",media:"🟡",baja:"🟢"}[t]||"🟡"}destroy(){this.kanbanBoard&&(this.kanbanBoard.destroy(),this.kanbanBoard=null),console.log("TaskListView destroyed")}}export{y as default};
