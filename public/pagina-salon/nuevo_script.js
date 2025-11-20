// Nuevo script (modo oscuro) - misma funcionalidad
const BASE_API = 'https://fi.jcaguilar.dev/v1/escuela/persona';
const botonNuevo = document.getElementById('nuevoBtn');
const botonRefrescar = document.getElementById('refreshBtn');
const loaderGlobal = document.getElementById('globalLoader');
const tablaWrap = document.getElementById('tableWrap');
const cuerpoTabla = document.getElementById('gridBody');
const etiquetaCarga = document.getElementById('loadingLabel');
const vistaVacia = document.getElementById('emptyState');
const modalEl = document.getElementById('personaModal');
const bsModal = modalEl ? new bootstrap.Modal(modalEl) : null;
const tituloModal = document.getElementById('modalTitle');
const formPersona = document.getElementById('personaForm');
const alertaForm = document.getElementById('formAlert');
const btnEnviar = document.getElementById('submitPersona');
const spinnerEnviar = document.getElementById('submitSpinner');
const etiquetaEnviar = document.getElementById('submitLabel');
const fNombre = document.getElementById('inpNombre');
const fApellido = document.getElementById('inpApellido');
const fFecha = document.getElementById('inpFecha');
const fRol = document.getElementById('selRol');
const fSexoRadios = Array.from(document.querySelectorAll('input[name="sexo"]'));
let editId = null;
const ROLE_MAP = { '1': 'Alumno', '2': 'Profesor', '3': 'Administrador', '4': 'Otro' };
const ROLE_LOOKUP = { 'alumno': '1', 'estudiante': '1', 'profesor': '2', 'administrador': '3', 'otro': '4' };
function showLoader(show = true) { loaderGlobal.style.display = show ? 'block' : 'none'; }
function flashMessage(message, isError = false) {
  const area = document.getElementById('feedbackArea');
  area.innerHTML = `<div class="alert ${isError ? 'alert-danger' : 'alert-success'} alert-sm mb-3">${message}</div>`;
  setTimeout(() => area.innerHTML = '', 4000);
}
function showFormAlert(msg, isError = true) {
  alertaForm.classList.remove('d-none', 'alert-success', 'alert-danger');
  alertaForm.classList.add(isError ? 'alert-danger' : 'alert-success');
  alertaForm.textContent = msg;
}
function hideFormAlert() { alertaForm.classList.add('d-none'); alertaForm.textContent = ''; }
function formatoMostrar(fechaISO){ if(!fechaISO)return''; if(fechaISO.includes('-')){const[y,m,d]=fechaISO.split('-');return`${d}/${m}/${y}`;} return fechaISO;}
function formatoAPI(fecha){if(!fecha)return''; if(fecha.includes('/')){const[d,m,y]=fecha.split('/');return`${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`;} return fecha;}
async function obtenerPersonas(){
  showLoader(true); etiquetaCarga.style.display='block'; tablaWrap.classList.add('d-none'); vistaVacia.classList.add('d-none'); cuerpoTabla.innerHTML='';
  try{
    const res=await fetch(BASE_API);
    if(!res.ok)throw new Error(`HTTP ${res.status}`);
    const lista=await res.json();
    etiquetaCarga.style.display='none';
    if(!Array.isArray(lista)||lista.length===0){vistaVacia.classList.remove('d-none');}
    else{tablaWrap.classList.remove('d-none'); lista.forEach(item=>renderRow(item));}
  }catch(e){etiquetaCarga.textContent='Error: '+e.message;}finally{showLoader(false);}
}
function renderRow(p){
  const tr=document.createElement('tr');
  const rolId=resolveRolId(p.rol);
  const rolNom=p.rol||ROLE_MAP[rolId]||'N/A';
  tr.innerHTML=`
  <td>${p.id}</td><td>${p.nombre}</td><td>${p.apellido}</td>
  <td>${p.sexo}</td><td>${formatoMostrar(p.fh_nac)}</td><td>${rolNom}</td>
  <td class="text-center">
    <button class='btn btn-sm btn-outline-light me-2 edit'><i class='bi bi-pencil'></i></button>
    <button class='btn btn-sm btn-outline-danger del'><i class='bi bi-trash'></i></button>
  </td>`;
  tr.querySelector('.edit').addEventListener('click',()=>abrirEdicion(p));
  tr.querySelector('.del').addEventListener('click',()=>borrarPersona(p.id,p.nombre+' '+p.apellido));
  cuerpoTabla.appendChild(tr);
}
function resolveRolId(apiRol){if(!apiRol)return'';const low=String(apiRol).toLowerCase();if(ROLE_LOOKUP[low])return ROLE_LOOKUP[low];if(Object.keys(ROLE_MAP).includes(String(apiRol)))return String(apiRol);return'';}
function abrirNuevo(){editId=null;tituloModal.textContent='Registrar persona';etiquetaEnviar.textContent='Guardar';formPersona.reset();hideFormAlert();bsModal&&bsModal.show();}
function abrirEdicion(d){editId=d.id;formPersona.reset();hideFormAlert();fNombre.value=d.nombre;fApellido.value=d.apellido;fFecha.value=formatoAPI(d.fh_nac);fRol.value=resolveRolId(d.rol);fSexoRadios.forEach(r=>r.checked=(r.value.toLowerCase()===String(d.sexo).toLowerCase()));tituloModal.textContent=`Editar · ID ${d.id}`;etiquetaEnviar.textContent='Actualizar';bsModal&&bsModal.show();}
async function borrarPersona(id,nombre){if(!confirm(`¿Eliminar ${nombre}?`))return;showLoader(true);try{const r=await fetch(BASE_API,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id_persona:id})});if(!r.ok)throw new Error('HTTP '+r.status);flashMessage('Eliminado correctamente');await obtenerPersonas();}catch(e){flashMessage('Error: '+e.message,true);}finally{showLoader(false);}}
formPersona.addEventListener('submit',async e=>{e.preventDefault();hideFormAlert();const sexoVal=(fSexoRadios.find(r=>r.checked)||{}).value;if(!fNombre.value||!fApellido.value||!fFecha.value||!fRol.value||!sexoVal){showFormAlert('Completa todos los campos');return;}const payload={nombre:fNombre.value.trim(),apellido:fApellido.value.trim(),sexo:sexoVal,fh_nac:formatoAPI(fFecha.value),id_rol:Number(fRol.value)};let method='POST';if(editId){payload.id_persona=editId;method='PATCH';}spinnerEnviar.classList.remove('d-none');btnEnviar.disabled=true;try{const res=await fetch(BASE_API,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!res.ok)throw new Error('HTTP '+res.status);flashMessage(editId?'Actualizado':'Creado');bsModal&&bsModal.hide();await obtenerPersonas();}catch(e){showFormAlert('Error: '+e.message);}finally{spinnerEnviar.classList.add('d-none');btnEnviar.disabled=false;}});
botonNuevo.addEventListener('click',abrirNuevo);
botonRefrescar.addEventListener('click',obtenerPersonas);
document.addEventListener('DOMContentLoaded',obtenerPersonas);
