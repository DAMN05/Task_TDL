import{U as r}from"./UserService-CS35PFes.js";import{U as o}from"./index-GEYqfnsF.js";class u{constructor(){this.viewName="ProfileEditView",this.userService=new r,this.originalUser=null,this.validationErrors={}}async render(){return`
            <div class="profile-edit-container">
                <!-- Header -->
                <header class="edit-header">
                    <div class="header-left">
                        <button class="btn-back" id="backBtn">
                            <i class="icon-arrow-left"></i>
                        </button>
                        <div class="header-title">
                            <h1>Editar Perfil</h1>
                            <p class="form-subtitle">
                                Actualiza tu información personal
                            </p>
                        </div>
                    </div>
                </header>

                <!-- Loading state -->
                <div class="loading-spinner" id="profileLoading" style="display: none;">
                    <div class="spinner"></div>
                    <p>Cargando información del perfil...</p>
                </div>

                <!-- Formulario -->
                <div class="form-content" id="formContent">
                    <form class="profile-edit-form" id="profileForm">
                        <!-- Avatar Section -->
                        <div class="form-section">
                            <h2 class="section-title">Foto de Perfil</h2>
                            <div class="avatar-section">
                                <div class="current-avatar" id="currentAvatar">
                                    <i class="icon-user"></i>
                                </div>
                                <div class="avatar-info">
                                    <h3>Avatar con Iniciales</h3>
                                    <p>Tu avatar se genera automáticamente con las iniciales de tu nombre</p>
                                </div>
                            </div>
                        </div>

                        <!-- Información Personal -->
                        <div class="form-section">
                            <h2 class="section-title">Información Personal</h2>
                            
                            <div class="form-row">
                                <!-- Nombres -->
                                <div class="form-group">
                                    <label for="nombres" class="form-label required">
                                        Nombres
                                    </label>
                                    <input 
                                        type="text" 
                                        id="nombres" 
                                        name="nombres" 
                                        class="form-input" 
                                        placeholder="Tus nombres"
                                        minlength="2"
                                        maxlength="50"
                                        required
                                    >
                                    <div class="form-error" id="nombresError"></div>
                                    <div class="form-hint">
                                        <span class="char-count">
                                            <span id="nombresCount">0</span>/50 caracteres
                                        </span>
                                    </div>
                                </div>

                                <!-- Apellidos -->
                                <div class="form-group">
                                    <label for="apellidos" class="form-label required">
                                        Apellidos
                                    </label>
                                    <input 
                                        type="text" 
                                        id="apellidos" 
                                        name="apellidos" 
                                        class="form-input" 
                                        placeholder="Tus apellidos"
                                        minlength="2"
                                        maxlength="50"
                                        required
                                    >
                                    <div class="form-error" id="apellidosError"></div>
                                    <div class="form-hint">
                                        <span class="char-count">
                                            <span id="apellidosCount">0</span>/50 caracteres
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- Edad -->
                            <div class="form-group">
                                <label for="edad" class="form-label required">
                                    Edad
                                </label>
                                <input 
                                    type="number" 
                                    id="edad" 
                                    name="edad" 
                                    class="form-input" 
                                    placeholder="Tu edad"
                                    min="13"
                                    max="120"
                                    required
                                >
                                <div class="form-error" id="edadError"></div>
                                <div class="form-hint">
                                    Debes tener entre 13 y 120 años para usar la plataforma
                                </div>
                            </div>
                        </div>

                        <!-- Información de Contacto -->
                        <div class="form-section">
                            <h2 class="section-title">Información de Contacto</h2>
                            
                            <!-- Email -->
                            <div class="form-group">
                                <label for="correo" class="form-label required">
                                    Correo Electrónico
                                </label>
                                <input 
                                    type="email" 
                                    id="correo" 
                                    name="correo" 
                                    class="form-input" 
                                    placeholder="tu@correo.com"
                                    required
                                >
                                <div class="form-error" id="correoError"></div>
                                <div class="form-hint">
                                    <i class="icon-info"></i>
                                    <span>Este correo se usa para iniciar sesión y notificaciones importantes</span>
                                </div>
                            </div>
                        </div>

                        <!-- Seguridad -->
                        <div class="form-section">
                            <h2 class="section-title">Seguridad</h2>
                            
                            <div class="security-info">
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-lock"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Contraseña</h3>
                                        <p>Tu contraseña está segura y encriptada</p>
                                        <button type="button" class="btn btn-secondary btn-small" id="changePasswordBtn">
                                            Cambiar Contraseña
                                        </button>
                                    </div>
                                </div>
                                
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-calendar"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Cuenta creada</h3>
                                        <p id="accountCreated">Cargando...</p>
                                    </div>
                                </div>
                                
                                <div class="security-item">
                                    <div class="security-icon">
                                        <i class="icon-activity"></i>
                                    </div>
                                    <div class="security-content">
                                        <h3>Última actualización</h3>
                                        <p id="lastUpdate">Cargando...</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Zona de Peligro -->
                        <div class="form-section danger-zone">
                            <h2 class="section-title danger">
                                <i class="icon-alert-triangle"></i>
                                Zona de Peligro
                            </h2>
                            
                            <div class="danger-content">
                                <div class="danger-item">
                                    <div class="danger-info">
                                        <h3>Eliminar Cuenta</h3>
                                        <p>Elimina permanentemente tu cuenta y todos tus datos. Esta acción no se puede deshacer.</p>
                                    </div>
                                    <button type="button" class="btn btn-danger" id="deleteAccountBtn">
                                        Eliminar Cuenta
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Botones de acción -->
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" id="cancelBtn">
                                Cancelar
                            </button>
                            <button type="submit" class="btn btn-primary" id="submitBtn">
                                <span class="btn-text">Guardar Cambios</span>
                                <div class="btn-spinner" style="display: none;">
                                    <div class="spinner-small"></div>
                                </div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `}setupEventListeners(){const t=document.getElementById("backBtn");t&&t.addEventListener("click",()=>{this.handleBack()});const e=document.getElementById("cancelBtn");e&&e.addEventListener("click",()=>{this.handleBack()});const a=document.getElementById("profileForm");a&&a.addEventListener("submit",async n=>{n.preventDefault(),await this.handleSubmit()});const i=document.getElementById("changePasswordBtn");i&&i.addEventListener("click",()=>{this.handleChangePassword()});const s=document.getElementById("deleteAccountBtn");s&&s.addEventListener("click",async()=>{await this.handleDeleteAccount()}),this.setupRealTimeValidation(),this.setupCharacterCounters()}async afterRender(){try{await this.loadUserData()}catch(t){console.error("Error cargando datos del usuario:",t),o.showToast("Error cargando el perfil","error"),window.router.navigate("/profile")}}async loadUserData(){const t=document.getElementById("profileLoading"),e=document.getElementById("formContent");try{t&&(t.style.display="block"),e&&(e.style.display="none"),this.originalUser=await this.userService.getProfile(),this.populateForm(),this.updateAvatar(),this.updateSecurityInfo()}catch(a){throw console.error("Error cargando perfil:",a),a}finally{t&&(t.style.display="none"),e&&(e.style.display="block")}}populateForm(){this.originalUser&&(document.getElementById("nombres").value=this.originalUser.nombres||"",document.getElementById("apellidos").value=this.originalUser.apellidos||"",document.getElementById("edad").value=this.originalUser.edad||"",document.getElementById("correo").value=this.originalUser.correo||"",this.updateCharacterCount("nombres"),this.updateCharacterCount("apellidos"))}updateAvatar(){var e,a;if(!this.originalUser)return;const t=document.getElementById("currentAvatar");if(t){const i=`${((e=this.originalUser.nombres)==null?void 0:e.charAt(0))||""}${((a=this.originalUser.apellidos)==null?void 0:a.charAt(0))||""}`.toUpperCase();t.innerHTML=`<span class="avatar-initials">${i}</span>`}}updateSecurityInfo(){if(this.originalUser){if(this.originalUser.createdAt||this.originalUser.fechaRegistro){const t=new Date(this.originalUser.createdAt||this.originalUser.fechaRegistro),e=document.getElementById("accountCreated");e&&(e.textContent=t.toLocaleDateString("es-ES",{year:"numeric",month:"long",day:"numeric"}))}if(this.originalUser.updatedAt||this.originalUser.fechaActualizacion){const t=new Date(this.originalUser.updatedAt||this.originalUser.fechaActualizacion),e=document.getElementById("lastUpdate");e&&(e.textContent=t.toLocaleDateString("es-ES",{year:"numeric",month:"long",day:"numeric"}))}}}setupRealTimeValidation(){["nombres","apellidos","edad","correo"].forEach(e=>{const a=document.getElementById(e);a&&(a.addEventListener("input",i=>{this.validateField(e,i.target.value),(e==="nombres"||e==="apellidos")&&(this.updateCharacterCount(e),this.updateLiveAvatar())}),a.addEventListener("blur",i=>{this.validateField(e,i.target.value)}))})}setupCharacterCounters(){["nombres","apellidos"].forEach(t=>{this.updateCharacterCount(t)})}updateCharacterCount(t){const e=document.getElementById(t),a=document.getElementById(`${t}Count`);if(e&&a){const i=e.value.length;a.textContent=i;const s=50,n=s*.8;i>=n?(a.classList.add("text-warning"),i>=s&&(a.classList.remove("text-warning"),a.classList.add("text-danger"))):a.classList.remove("text-warning","text-danger")}}}export{u as default};
