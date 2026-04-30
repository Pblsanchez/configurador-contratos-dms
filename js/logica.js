// ============================================
// LÓGICA DE VALIDACIÓN Y AUTOMATIZACIÓN
// Simula VLOOKUP y concatenación de nombre
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    cargarSelects();
    generarSeccionDirecciones();
    configurarListeners();
});

function cargarSelects() {
    // Tipo de Envío
    const selectEnvio = document.getElementById('tipoEnvio');
    referencias.tiposEnvio.forEach(opcion => {
        const opt = document.createElement('option');
        opt.value = opcion;
        opt.textContent = opcion;
        selectEnvio.appendChild(opt);
    });

    // SLA
    const selectSLA = document.getElementById('sla');
    Object.keys(referencias.sla).forEach(opcion => {
        const opt = document.createElement('option');
        opt.value = opcion;
        opt.textContent = opcion;
        selectSLA.appendChild(opt);
    });

    // Logística Solicitada
    const selectLogistica = document.getElementById('logistica');
    Object.keys(referencias.logistica).forEach(opcion => {
        const opt = document.createElement('option');
        opt.value = opcion;
        opt.textContent = opcion + ' (cód. ' + referencias.logistica[opcion].codigoDMS + ')';
        selectLogistica.appendChild(opt);
    });

    // Continente
    const selectContinente = document.getElementById('continente');
    Object.keys(referencias.continente).forEach(opcion => {
        const opt = document.createElement('option');
        opt.value = opcion;
        opt.textContent = opcion + ' (cód. ' + referencias.continente[opcion].codigoDMS + ')';
        selectContinente.appendChild(opt);
    });

    // Formulario Mobile
    const selectFormMobile = document.getElementById('formMobile');
    Object.keys(referencias.formMobile).forEach(opcion => {
        const opt = document.createElement('option');
        opt.value = opcion;
        opt.textContent = opcion + ' (cód. ' + referencias.formMobile[opcion].codigoDMS + ')';
        selectFormMobile.appendChild(opt);
    });
}

function generarSeccionDirecciones() {
    const container = document.getElementById('seccionDirecciones');
    const direcciones = [
        { id: 'DEVOLUCION', label: 'Devolución', addressType: 1, obligatoria: true, esOrigen: true },
        { id: 'DEVOLUCION_REMITOS', label: 'Devolución Remitos', addressType: 7, obligatoria: true, copiarDe: 'DEVOLUCION' },
        { id: 'LOGISTICA_INVERSA', label: 'Logística Inversa (cambio)', addressType: 10, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'RESCATE', label: 'Rescate', addressType: 2, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'REENVIO', label: 'Reenvío', addressType: 3, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'DESTRUCCION', label: 'Destrucción', addressType: 4, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'SINIESTRO', label: 'Siniestro', addressType: 5, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'DEVOLUCION_CENTRALIZADA', label: 'Devolución Centralizada', addressType: 6, obligatoria: false, copiarDe: 'DEVOLUCION' },
        { id: 'DEVOLUCION_COBROS', label: 'Devolución Cobros', addressType: 8, obligatoria: false, copiarDe: 'DEVOLUCION' }
    ];

    direcciones.forEach(dir => {
        const div = document.createElement('div');
        div.className = 'direccion-subcard';

        let botonCopiar = '';
        if (dir.esOrigen) {
            // Botón maestro: impactar en TODOS los demás
            const idsDestino = direcciones
                .filter(d => d.copiarDe === dir.id)
                .map(d => d.id)
                .join("','");
            botonCopiar = `
                <button type="button" class="btn-impactar-todos" onclick="impactarTodosLosDomicilios('${dir.id}', ['${idsDestino}'])" title="Copiar a todos los domicilios">
                    📋 Impactar en todos los domicilios
                </button>
            `;
        } else if (dir.copiarDe) {
            // Botón individual: copiar solo a este
            botonCopiar = `
                <button type="button" class="btn-copiar-direccion" onclick="copiarDireccion('${dir.copiarDe}', '${dir.id}')" title="Copiar datos de ${dir.copiarDe}">
                    📋 Copiar de Devolución
                </button>
            `;
        }

        div.innerHTML = `
            <div class="direccion-header">
                <h3>${dir.label} ${dir.obligatoria ? '<span style="color:var(--andreani-red);">*</span>' : ''}</h3>
                ${botonCopiar}
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Calle</label>
                    <input type="text" id="calle_${dir.id}" placeholder="Calle" ${dir.obligatoria ? 'required' : ''}>
                </div>
                <div class="form-group">
                    <label>Número</label>
                    <input type="text" id="num_${dir.id}" placeholder="SN">
                </div>
                <div class="form-group">
                    <label>Piso</label>
                    <input type="text" id="piso_${dir.id}" placeholder="-">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Depto</label>
                    <input type="text" id="depto_${dir.id}" placeholder="-">
                </div>
                <div class="form-group">
                    <label>Localidad</label>
                    <input type="text" id="localidad_${dir.id}" placeholder="Localidad">
                </div>
                <div class="form-group">
                    <label>CP</label>
                    <input type="text" id="cp_${dir.id}" placeholder="2126">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Provincia</label>
                    <input type="text" id="provincia_${dir.id}" placeholder="SANTA FE">
                </div>
                <div class="form-group">
                    <label>País</label>
                    <input type="text" id="pais_${dir.id}" placeholder="ARGENTINA" value="ARGENTINA">
                </div>
                <div class="form-group">
                    <label>Teléfono</label>
                    <input type="text" id="tel_${dir.id}" placeholder="3415939680">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Mail</label>
                    <input type="email" id="mail_${dir.id}" placeholder="email@ejemplo.com.ar">
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// Función para copiar datos de una dirección origen a una destino
function copiarDireccion(origenId, destinoId) {
    const campos = ['calle', 'num', 'piso', 'depto', 'localidad', 'cp', 'provincia', 'pais', 'tel', 'mail'];

    campos.forEach(campo => {
        const origen = document.getElementById(`${campo}_${origenId}`);
        const destino = document.getElementById(`${campo}_${destinoId}`);

        if (origen && destino) {
            destino.value = origen.value;
            destino.dispatchEvent(new Event('input', { bubbles: true }));
        }
    });

    // Animación de confirmación en la tarjeta destino
    animarConfirmacion(destinoId);
}

// Función maestra: impactar en TODOS los domicilios
function impactarTodosLosDomicilios(origenId, idsDestino) {
    if (!idsDestino || idsDestino.length === 0) return;

    // Verificar que haya al menos la calle cargada en el origen
    const calleOrigen = document.getElementById(`calle_${origenId}`);
    if (!calleOrigen || !calleOrigen.value.trim()) {
        alert('Primero completá al menos la calle en Devolución antes de impactar.');
        return;
    }

    idsDestino.forEach(destinoId => {
        copiarDireccion(origenId, destinoId);
    });

    // Destacar brevemente todas las tarjetas impactadas
    idsDestino.forEach(destinoId => {
        animarConfirmacion(destinoId);
    });
}

// Efecto visual de confirmación (flash rojo suave en la tarjeta)
function animarConfirmacion(destinoId) {
    const primerCampo = document.getElementById(`calle_${destinoId}`);
    const tarjeta = primerCampo?.closest('.direccion-subcard');
    if (tarjeta) {
        tarjeta.style.transition = 'all 150ms ease';
        tarjeta.style.boxShadow = '0 0 0 3px var(--andreani-red-soft)';
        setTimeout(() => {
            tarjeta.style.boxShadow = '';
        }, 600);
    }
}

function configurarListeners() {
    const selectsConcatenables = ['logistica', 'continente', 'sla', 'formMobile'];
    selectsConcatenables.forEach(id => {
        document.getElementById(id).addEventListener('change', actualizarNombreContrato);
    });

    document.getElementById('codigoContrato').addEventListener('blur', validarCodigoContrato);
}

function validarCodigoContrato() {
    const input = document.getElementById('codigoContrato');
    const errorSpan = document.getElementById('errorCodigo');
    const valor = input.value.trim();
    const regex = /^35\d{7}$/;

    if (valor === '') {
        errorSpan.textContent = '';
        return;
    }
    if (!regex.test(valor)) {
        errorSpan.textContent = 'Debe comenzar con 35 y tener 9 dígitos.';
        input.classList.add('input-error');
    } else {
        errorSpan.textContent = '';
        input.classList.remove('input-error');
    }
}

function actualizarNombreContrato() {
    const logistica = document.getElementById('logistica').value;
    const continente = document.getElementById('continente').value;
    const sla = document.getElementById('sla').value;
    const formMobile = document.getElementById('formMobile').value;
    const campoNombre = document.getElementById('nombreContratoDMS');

    if (logistica && continente && sla && formMobile) {
        campoNombre.value = `${logistica}/${continente}/${sla}/${formMobile}`;
    } else {
        campoNombre.value = '';
    }
}