import{T as l}from"./TaskService-BqWi_c3Q.js";import{U as r,D as d}from"./index-GEYqfnsF.js";import{V as c}from"./Validators-CEwuzbcK.js";class f{constructor(t=null){this.viewName="TaskFormView",this.taskService=new l,this.taskId=t,this.isEditMode=!!t,this.task=null,this.formData={titulo:"",descripcion:"",prioridad:"media",estado:"pendiente",fechaVencimiento:""},this.validationErrors={}}async render(){const t=this.isEditMode?"Editar Tarea":"Nueva Tarea",e=this.isEditMode?"Actualizar Tarea":"Crear Tarea";return`
            <div class="task-form-container">
                <!-- Header -->
                <header class="form-header">
                    <div class="header-left">
                        <button class="btn-back" id="backBtn">
                            <i class="icon-arrow-left"></i>
                        </button>
                        <div class="header-title">
                            <h1>${t}</h1>
                            <p class="form-subtitle">
                                ${this.isEditMode?"Modifica los campos que desees actualizar":"Completa la información de tu nueva tarea"}
                            </p>
                        </div>
                    </div>
                    
                    <div class="header-actions">
                        ${this.isEditMode?`
                            <button class="btn btn-danger btn-outline" id="deleteBtn">
                                <i class="icon-trash"></i>
                                Eliminar
                            </button>
                        `:""}
                    </div>
                </header>

                <!-- Loading state para edición -->
                ${this.isEditMode?`
                    <div class="loading-spinner" id="taskLoading" style="display: none;">
                        <div class="spinner"></div>
                        <p>Cargando tarea...</p>
                    </div>
                `:""}

                <!-- Formulario -->
                <div class="form-content" id="formContent">
                    <form class="task-form" id="taskForm">
                        <!-- Información básica -->
                        <div class="form-section">
                            <h2 class="section-title">Información Básica</h2>
                            
                            <!-- Título -->
                            <div class="form-group">
                                <label for="titulo" class="form-label required">
                                    Título de la tarea
                                </label>
                                <input 
                                    type="text" 
                                    id="titulo" 
                                    name="titulo" 
                                    class="form-input" 
                                    placeholder="Ej: Completar informe mensual"
                                    maxlength="100"
                                    required
                                >
                                <div class="form-error" id="tituloError"></div>
                                <div class="form-hint">
                                    <span class="char-count">
                                        <span id="tituloCount">0</span>/100 caracteres
                                    </span>
                                </div>
                            </div>

                            <!-- Descripción -->
                            <div class="form-group">
                                <label for="descripcion" class="form-label">
                                    Descripción (opcional)
                                </label>
                                <textarea 
                                    id="descripcion" 
                                    name="descripcion" 
                                    class="form-textarea" 
                                    rows="4"
                                    placeholder="Describe los detalles de la tarea, pasos a seguir, notas importantes..."
                                    maxlength="500"
                                ></textarea>
                                <div class="form-error" id="descripcionError"></div>
                                <div class="form-hint">
                                    <span class="char-count">
                                        <span id="descripcionCount">0</span>/500 caracteres
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Configuración -->
                        <div class="form-section">
                            <h2 class="section-title">Configuración</h2>
                            
                            <div class="form-row">
                                <!-- Prioridad -->
                                <div class="form-group">
                                    <label for="prioridad" class="form-label">
                                        Prioridad
                                    </label>
                                    <select id="prioridad" name="prioridad" class="form-select">
                                        <option value="baja">🟢 Baja</option>
                                        <option value="media" selected>🟡 Media</option>
                                        <option value="alta">🔴 Alta</option>
                                    </select>
                                    <div class="form-hint">
                                        La prioridad te ayuda a organizar tus tareas por importancia
                                    </div>
                                </div>

                                <!-- Estado (solo en modo edición) -->
                                ${this.isEditMode?`
                                    <div class="form-group">
                                        <label for="estado" class="form-label">
                                            Estado
                                        </label>
                                        <select id="estado" name="estado" class="form-select">
                                            <option value="pendiente">⏳ Pendiente</option>
                                            <option value="en_progreso">🔄 En Progreso</option>
                                            <option value="terminada">✅ Completada</option>
                                        </select>
                                    </div>
                                `:""}
                            </div>
                        </div>

                        <!-- Fechas -->
                        <div class="form-section">
                            <h2 class="section-title">Fechas</h2>
                            
                            <!-- Fecha de vencimiento -->
                            <div class="form-group">
                                <label for="fechaVencimiento" class="form-label">
                                    Fecha de vencimiento (opcional)
                                </label>
                                <div class="date-input-group">
                                    <input 
                                        type="date" 
                                        id="fechaVencimiento" 
                                        name="fechaVencimiento" 
                                        class="form-input"
                                        min="${this.getTodayDate()}"
                                    >
                                    <button type="button" class="btn-clear-date" id="clearDateBtn" title="Limpiar fecha">
                                        <i class="icon-x"></i>
                                    </button>
                                </div>
                                <div class="form-error" id="fechaVencimientoError"></div>
                                <div class="form-hint">
                                    <span id="dateHint">Selecciona una fecha límite para completar la tarea</span>
                                </div>
                            </div>

                            <!-- Recordatorios rápidos -->
                            <div class="quick-dates">
                                <span class="quick-dates-label">Acceso rápido:</span>
                                <button type="button" class="btn-quick-date" data-days="1">Mañana</button>
                                <button type="button" class="btn-quick-date" data-days="3">En 3 días</button>
                                <button type="button" class="btn-quick-date" data-days="7">En 1 semana</button>
                                <button type="button" class="btn-quick-date" data-days="14">En 2 semanas</button>
                                <button type="button" class="btn-quick-date" data-days="30">En 1 mes</button>
                            </div>
                        </div>

                        <!-- Botones de acción -->
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" id="cancelBtn">
                                Cancelar
                            </button>
                            <button type="submit" class="btn btn-primary" id="submitBtn">
                                <span class="btn-text">${e}</span>
                                <div class="btn-spinner" style="display: none;">
                                    <div class="spinner-small"></div>
                                </div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `}setupEventListeners(){const t=document.getElementById("backBtn");t&&t.addEventListener("click",()=>{this.handleBack()});const e=document.getElementById("cancelBtn");e&&e.addEventListener("click",()=>{this.handleBack()});const i=document.getElementById("deleteBtn");i&&i.addEventListener("click",async()=>{await this.handleDelete()});const a=document.getElementById("taskForm");a&&a.addEventListener("submit",async o=>{o.preventDefault(),await this.handleSubmit()}),this.setupRealTimeValidation(),this.setupCharacterCounters(),this.setupQuickDates();const n=document.getElementById("clearDateBtn");n&&n.addEventListener("click",()=>{document.getElementById("fechaVencimiento").value="",this.updateDateHint("")});const s=document.getElementById("fechaVencimiento");s&&s.addEventListener("change",o=>{this.updateDateHint(o.target.value)})}async afterRender(){if(this.isEditMode)await this.loadTask();else{const t=document.getElementById("titulo");t&&setTimeout(()=>t.focus(),100)}}async loadTask(){const t=document.getElementById("taskLoading"),e=document.getElementById("formContent");try{t&&(t.style.display="block"),e&&(e.style.display="none"),this.task=await this.taskService.getTask(this.taskId),this.populateForm()}catch(i){console.error("Error cargando tarea:",i),r.showToast("Error cargando la tarea","error"),window.router.navigate("/tasks")}finally{t&&(t.style.display="none"),e&&(e.style.display="block")}}populateForm(){if(this.task){if(document.getElementById("titulo").value=this.task.titulo||"",document.getElementById("descripcion").value=this.task.descripcion||"",document.getElementById("prioridad").value=this.task.prioridad||"media",this.isEditMode&&(document.getElementById("estado").value=this.task.estado||"pendiente"),this.task.fechaVencimiento){const t=new Date(this.task.fechaVencimiento);document.getElementById("fechaVencimiento").value=d.formatDateForInput(t),this.updateDateHint(d.formatDateForInput(t))}this.updateCharacterCount("titulo"),this.updateCharacterCount("descripcion"),this.formData={titulo:this.task.titulo||"",descripcion:this.task.descripcion||"",prioridad:this.task.prioridad||"media",estado:this.task.estado||"pendiente",fechaVencimiento:this.task.fechaVencimiento?d.formatDateForInput(new Date(this.task.fechaVencimiento)):""}}}setupRealTimeValidation(){const t=document.getElementById("titulo");t&&(t.addEventListener("input",a=>{this.validateField("titulo",a.target.value),this.updateCharacterCount("titulo")}),t.addEventListener("blur",a=>{this.validateField("titulo",a.target.value)}));const e=document.getElementById("descripcion");e&&e.addEventListener("input",a=>{this.validateField("descripcion",a.target.value),this.updateCharacterCount("descripcion")});const i=document.getElementById("fechaVencimiento");i&&i.addEventListener("change",a=>{this.validateField("fechaVencimiento",a.target.value)})}setupCharacterCounters(){this.updateCharacterCount("titulo"),this.updateCharacterCount("descripcion")}updateCharacterCount(t){const e=document.getElementById(t),i=document.getElementById(`${t}Count`);if(e&&i){const a=e.value.length;i.textContent=a;const s=(t==="titulo"?100:500)*.8;a>=s?i.parentElement.classList.add("warning"):i.parentElement.classList.remove("warning")}}setupQuickDates(){document.querySelectorAll(".btn-quick-date").forEach(e=>{e.addEventListener("click",()=>{const i=parseInt(e.dataset.days),a=new Date;a.setDate(a.getDate()+i);const n=document.getElementById("fechaVencimiento"),s=d.formatDateForInput(a);n.value=s,this.updateDateHint(s),this.validateField("fechaVencimiento",s)})})}updateDateHint(t){const e=document.getElementById("dateHint");if(!e)return;if(!t){e.textContent="Selecciona una fecha límite para completar la tarea";return}const i=new Date(t),a=new Date,n=i.getTime()-a.getTime(),s=Math.ceil(n/(1e3*60*60*24));let o=d.formatLongDate(i);s===0?o+=" (Hoy)":s===1?o+=" (Mañana)":s>1&&(o+=` (En ${s} días)`),e.textContent=o}validateField(t,e){let i=!0,a="";switch(t){case"titulo":const n=c.validateTaskTitle(e);i=n.isValid,a=n.message;break;case"descripcion":const s=c.validateTaskDescription(e);i=s.isValid,a=s.message;break;case"fechaVencimiento":if(e){const o=c.validateFutureDate(e);i=o.isValid,a=o.message}break}return this.updateFieldValidation(t,i,a),i?delete this.validationErrors[t]:this.validationErrors[t]=a,i}updateFieldValidation(t,e,i){const a=document.getElementById(t),n=document.getElementById(`${t}Error`);a&&(e?(a.classList.remove("error"),a.classList.add("valid")):(a.classList.remove("valid"),a.classList.add("error"))),n&&(n.textContent=i,n.style.display=i?"block":"none")}validateForm(){const t=this.getFormData();let e=!0;return Object.keys(t).forEach(i=>{this.validateField(i,t[i])||(e=!1)}),e}getFormData(){return{titulo:document.getElementById("titulo").value.trim(),descripcion:document.getElementById("descripcion").value.trim(),prioridad:document.getElementById("prioridad").value,estado:this.isEditMode?document.getElementById("estado").value:"pendiente",fechaVencimiento:document.getElementById("fechaVencimiento").value}}async handleSubmit(){if(!this.validateForm()){r.showToast("Por favor corrige los errores en el formulario","error");return}const t=document.getElementById("submitBtn"),e=t.querySelector(".btn-text"),i=t.querySelector(".btn-spinner");try{t.disabled=!0,e.style.display="none",i.style.display="block";const a=this.getFormData(),n={titulo:a.titulo,descripcion:a.descripcion||void 0,prioridad:a.prioridad,estado:a.estado,fechaVencimiento:a.fechaVencimiento||void 0};let s;this.isEditMode?(s=await this.taskService.updateTask(this.taskId,n),r.showToast("Tarea actualizada correctamente","success")):(s=await this.taskService.createTask(n),r.showToast("Tarea creada correctamente","success")),this.handleSuccess(s)}catch(a){if(console.error("Error guardando tarea:",a),a.message.includes("validación"))r.showToast("Error de validación: verifica los datos","error");else if(a.message.includes("autenticación"))r.showToast("Sesión expirada","error"),window.router.navigate("/login");else{const n=this.isEditMode?"actualizar":"crear";r.showToast(`Error al ${n} la tarea`,"error")}}finally{t.disabled=!1,e.style.display="block",i.style.display="none"}}handleSuccess(t){const i=new URLSearchParams(window.location.search).get("redirect")||"/tasks";i!=="/tasks"?window.router.navigate(i):!this.isEditMode&&t._id?window.router.navigate(`/tasks/${t._id}`):window.router.navigate("/tasks")}async handleDelete(){if(!(!this.isEditMode||!this.taskId||!await r.showConfirm("¿Eliminar tarea?","Esta acción no se puede deshacer. La tarea será eliminada permanentemente.","Eliminar","Cancelar")))try{await this.taskService.deleteTask(this.taskId),r.showToast("Tarea eliminada correctamente","success"),window.router.navigate("/tasks")}catch(e){console.error("Error eliminando tarea:",e),r.showToast("Error al eliminar la tarea","error")}}handleBack(){this.hasUnsavedChanges()?r.showConfirm("¿Descartar cambios?","Tienes cambios sin guardar que se perderán.","Descartar","Continuar editando").then(e=>{e&&this.navigateBack()}):this.navigateBack()}navigateBack(){const e=new URLSearchParams(window.location.search).get("from")||"/tasks";window.router.navigate(e)}hasUnsavedChanges(){if(this.isEditMode){if(!this.task)return!1;const t=this.getFormData(),e={titulo:this.task.titulo||"",descripcion:this.task.descripcion||"",prioridad:this.task.prioridad||"media",estado:this.task.estado||"pendiente",fechaVencimiento:this.task.fechaVencimiento?d.formatDateForInput(new Date(this.task.fechaVencimiento)):""};return JSON.stringify(t)!==JSON.stringify(e)}else{const t=this.getFormData();return t.titulo.trim()!==""||t.descripcion.trim()!==""||t.fechaVencimiento!==""}}getTodayDate(){return d.formatDateForInput(new Date)}destroy(){console.log("TaskFormView destroyed")}}export{f as default};
