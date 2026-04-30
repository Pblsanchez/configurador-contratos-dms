// ============================================
// GENERADOR DE EXCEL NORMALIZADO (SheetJS)
// Output: 4 hojas → Contrato, Direcciones, NivelEsfuerzo, CodigoContratoTMS
// SIN Hoja Formulario ni Referencias
// ============================================

document.getElementById('btnDescargar').addEventListener('click', () => {
    // --- Validaciones finales ---
    const codigoContrato = document.getElementById('codigoContrato').value.trim();
    const regexCodigo = /^35\d{7}$/;
    if (!regexCodigo.test(codigoContrato)) {
        alert('Error: El Código de Contrato ERP debe comenzar con 35 y tener 9 dígitos.');
        return;
    }

    const descripcionContrato = document.getElementById('descripcionContrato').value.trim();
    if (!descripcionContrato) {
        alert('Error: La Descripción del Contrato es obligatoria.');
        return;
    }

    // Validar direcciones obligatorias (DEVOLUCION y DEVOLUCION_REMITOS)
    const calleDev = document.getElementById('calle_DEVOLUCION').value.trim();
    const calleDevRem = document.getElementById('calle_DEVOLUCION_REMITOS').value.trim();
    if (!calleDev) {
        alert('Error: La dirección de DEVOLUCIÓN es obligatoria. Complete al menos la calle.');
        return;
    }
    if (!calleDevRem) {
        alert('Error: La dirección de DEVOLUCIÓN REMITOS es obligatoria. Complete al menos la calle.');
        return;
    }

    // --- Obtener valores ---
    const nombreContrato = document.getElementById('nombreContratoDMS').value;
    const codigoSolicitante = document.getElementById('codigoSolicitante').value.trim();
    const clientName = document.getElementById('clientName').value.trim();
    const tipoEnvio = document.getElementById('tipoEnvio').value;
    const tipoEntrega = document.getElementById('tipoEntrega').value;
    const slaDesc = document.getElementById('sla').value;
    const logisticaDesc = document.getElementById('logistica').value;
    const continenteDesc = document.getElementById('continente').value;
    const formMobileDesc = document.getElementById('formMobile').value;
    const condicionEntrega = document.getElementById('condicionEntrega').value.trim();
    const deliveryNote = document.getElementById('deliveryNote').value;

    // Resolver códigos DMS (VLOOKUP simulado)
    const slaCod = referencias.sla[slaDesc]?.codigoDMS ?? '';
    const logisticaCod = referencias.logistica[logisticaDesc]?.codigoDMS ?? '';
    const continenteCod = referencias.continente[continenteDesc]?.codigoDMS ?? '';
    const formMobileCod = referencias.formMobile[formMobileDesc]?.codigoDMS ?? '';

    // --- Crear Workbook ---
    const wb = XLSX.utils.book_new();

    // ============================
    // HOJA 1: Contrato
    // ============================
    const encabezadosContrato = [
        'NombreContratoDMS', 'CodigoContratoERP', 'DescripcionContratoERP', 'CodigoSolicitanteERP',
        'IDSociedadSAP', 'TipoDeEnvio', 'CondicionDeEntrega', 'Habilitado', 'TipoEntrega',
        'FechaHabilitado', 'ValidoDesde', 'ValidoHasta', 'ClientName', 'SLA',
        'AllowRescue', 'AllowWithdrawPartialValues', 'ObligatoryGauge', 'AllowPartialDelivery',
        'IsCentralizedReturn', 'HasCollectionManagement', 'DeliveryNote',
        'AllowPrintDocumentationReturn', 'MotiveStateMap', 'AutomaticAdmission',
        'AllowsStorage', 'HasChange'
    ];

    const hoy = new Date().toISOString().split('T')[0] + ' 00:00:00';
    const filaContrato = [
        nombreContrato,
        codigoContrato,
        descripcionContrato,
        codigoSolicitante,
        '1100',                                                      // IDSociedadSAP fijo
        tipoEnvio,
        condicionEntrega,
        1,                                                           // Habilitado fijo
        tipoEntrega,
        hoy,                                                         // FechaHabilitado
        '2025-01-01 00:00:00',                                       // ValidoDesde
        '9999-12-08 00:00:00',                                       // ValidoHasta
        clientName,
        slaDesc,
        document.getElementById('allowRescue').checked,
        document.getElementById('allowWithdraw').checked,
        document.getElementById('obligatoryGauge').checked,
        document.getElementById('allowPartialDelivery').checked,
        document.getElementById('isCentralizedReturn').checked,
        document.getElementById('hasCollection').checked,
        deliveryNote,
        document.getElementById('allowPrint').checked,
        'ALERTRAN ESTANDAR MOTIVES V4',                              // MotiveStateMap fijo
        false,                                                       // AutomaticAdmission fijo
        true,                                                        // AllowsStorage fijo
        document.getElementById('esRecambio').checked                // HasChange
    ];

    const wsContrato = XLSX.utils.aoa_to_sheet([encabezadosContrato, filaContrato]);
    XLSX.utils.book_append_sheet(wb, wsContrato, 'Contrato');

    // ============================
    // HOJA 2: Direcciones
    // ============================
    const encabezadosDirecciones = ['Street', 'Number', 'Floor', 'Department', 'City', 'PostalCode', 'State', 'Country', 'Phone', 'MailBox', 'AddressType'];
    const tiposDireccion = [
        { id: 'DEVOLUCION', addressType: 1 },
        { id: 'DEVOLUCION_REMITOS', addressType: 7 },
        { id: 'LOGISTICA_INVERSA', addressType: 10 },
        { id: 'RESCATE', addressType: 2 },
        { id: 'REENVIO', addressType: 3 },
        { id: 'DESTRUCCION', addressType: 4 },
        { id: 'SINIESTRO', addressType: 5 },
        { id: 'DEVOLUCION_CENTRALIZADA', addressType: 6 },
        { id: 'DEVOLUCION_COBROS', addressType: 8 }
    ];

    const filasDirecciones = tiposDireccion
        .map(td => {
            const calle = document.getElementById(`calle_${td.id}`)?.value.trim() || '';
            if (!calle) return null; // Solo exportar direcciones con calle
            return [
                calle,
                document.getElementById(`num_${td.id}`)?.value.trim() || 'SN',
                document.getElementById(`piso_${td.id}`)?.value.trim() || '',
                document.getElementById(`depto_${td.id}`)?.value.trim() || '',
                document.getElementById(`localidad_${td.id}`)?.value.trim() || '',
                document.getElementById(`cp_${td.id}`)?.value.trim() || '',
                document.getElementById(`provincia_${td.id}`)?.value.trim() || '',
                document.getElementById(`pais_${td.id}`)?.value.trim() || 'ARGENTINA',
                document.getElementById(`tel_${td.id}`)?.value.trim() || '',
                document.getElementById(`mail_${td.id}`)?.value.trim() || '',
                td.addressType
            ];
        })
        .filter(fila => fila !== null);

    const wsDirecciones = XLSX.utils.aoa_to_sheet([encabezadosDirecciones, ...filasDirecciones]);
    XLSX.utils.book_append_sheet(wb, wsDirecciones, 'Direcciones');

    // ============================
    // HOJA 3: NivelEsfuerzo
    // ============================
    const wsNivelEsfuerzo = XLSX.utils.aoa_to_sheet([
        ['EffortLevelKey', 'EffortLevelValue'],
        [1, logisticaCod],
        [2, continenteCod],
        [3, slaCod],
        [4, formMobileCod]
    ]);
    XLSX.utils.book_append_sheet(wb, wsNivelEsfuerzo, 'NivelEsfuerzo');

    // ============================
    // HOJA 4: CodigoContratoTMS
    // ============================
    const wsCodigoTMS = XLSX.utils.aoa_to_sheet([['CodigoContratoTMS'], ['']]);
    XLSX.utils.book_append_sheet(wb, wsCodigoTMS, 'CodigoContratoTMS');

    // --- Descargar archivo ---
    const nombreArchivo = `Contrato_${codigoContrato}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, nombreArchivo);
});