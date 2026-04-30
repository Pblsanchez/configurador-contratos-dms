// ============================================
// DATOS DE REFERENCIA (Hoja "Referencias" del Excel)
// Simula las funciones VLOOKUP del archivo original
// ============================================

const referencias = {
    logistica: {
        "Entrega":                            { codigoDMS: 1 },
        "Entrega con un unidad exclusiva":    { codigoDMS: 2 },
        "Logística inversa":                 { codigoDMS: 3 },
        "Logística inversa con unidad exclusiva": { codigoDMS: 4 },
        "Punto a punto":                     { codigoDMS: 5 },
        "Retiro":                            { codigoDMS: 6 },
        "Cambio":                            { codigoDMS: 7 }
    },
    continente: {
        "Contenedor de 2 a 8 °C":           { codigoDMS: 1, descripcion: "Contenedor especializado que mantiene una temperatura controlada entre 2 y 8 °C." },
        "Contenedor de 15 a 25 °C":         { codigoDMS: 2, descripcion: "Contenedor especializado que mantiene una temperatura controlada entre 15 y 25 °C." },
        "Bulto/Paquete":                    { codigoDMS: 3, descripcion: "Unidad de transporte que contiene mercancía embalada." },
        "Pallet":                           { codigoDMS: 4, descripcion: "" },
        "Contenedor -30 °C":                { codigoDMS: 5, descripcion: "Contenedor diseñado para mantener temperaturas de congelación hasta -30 °C." },
        "Equipos":                          { codigoDMS: 6, descripcion: "Aparatos o dispositivos específicos que requieren transporte seguro." },
        "Sobre":                            { codigoDMS: 7, descripcion: "Embalaje plano y delgado utilizado para documentos." },
        "Bodega":                           { codigoDMS: 8, descripcion: "Espacio de almacenamiento reservado exclusivamente." },
        "Contenedor Nitrógeno -190° C":     { codigoDMS: 9, descripcion: "Contenedor criogénico que utiliza nitrógeno líquido." },
        "Bultos Bigger":                    { codigoDMS: 10, descripcion: "Embalajes de gran tamaño que exceden las dimensiones estándar." },
        "Bultos irregulares":               { codigoDMS: 11, descripcion: "Mercancías de forma no estándar." },
        "Pallets irregulares":              { codigoDMS: 12, descripcion: "Pallets con mercancías no apilables de manera uniforme." }
    },
    sla: {
        "SLA 1 - Estandar B2B":             { codigoDMS: 1, descripcion: "Plazo de llegada habitual de Origen X a Destino Y" },
        "SLA 2 - Acordado con el cliente":  { codigoDMS: 2, descripcion: "Mix de condiciones de plazo acordadas ad hoc con el cliente" },
        "SLA 3 - Urgente":                  { codigoDMS: 3, descripcion: "Plazo de llegada extraordinario de Origen X a Destino Y" }
    },
    formMobile: {
        "Formulario B2B 1":                 { codigoDMS: 1, codigoMobile: "", descripcion: "Foto Remito", aplicaA: "Tipos de envío" },
        "Formulario B2B 2":                 { codigoDMS: 2, codigoMobile: "", descripcion: "Solicitar DNI + Foto remito", aplicaA: "Cadena de frío" },
        "Formulario B2B 3":                 { codigoDMS: 3, codigoMobile: "", descripcion: "Solicitar DNI + Foto remito + Retiro de valores", aplicaA: "Gestión Cobranza" },
        "Formulario B2B 4":                 { codigoDMS: 4, codigoMobile: "", descripcion: "Solicitar DNI + Foto remito + Retiro de Documentación", aplicaA: "" },
        "Formulario B2B 5":                 { codigoDMS: 5, codigoMobile: "", descripcion: "Solicitar DNI + Foto remito + Retiro de insumo", aplicaA: "Conservadoras retornables" },
        "Formulario B2B 6":                 { codigoDMS: 6, codigoMobile: "", descripcion: "Firma y sello remito + Foto remito + Retiro de insumo", aplicaA: "Conservadoras retornables" },
        "Formulario B2B 7":                 { codigoDMS: 7, codigoMobile: "", descripcion: "Firma y sello remito + Foto remito", aplicaA: "" },
        "Formulario B2B 8":                 { codigoDMS: 8, codigoMobile: "", descripcion: "Foto Hoja de Ruta Firmada (Retira depósito)", aplicaA: "" },
        "Formulario B2B 9":                 { codigoDMS: 9, codigoMobile: "", descripcion: "Lectura conservadora retornable - Reingreso stock", aplicaA: "No se migrará" },
        "Formulario B2B 10":                { codigoDMS: 10, codigoMobile: "", descripcion: "Solicitar DNI + Firma y sello DOCUMENTACION + Foto remito", aplicaA: "" },
        "Formulario B2B 11":                { codigoDMS: 11, codigoMobile: "", descripcion: "Solicitar DNI + Firma y Sello + Foto remito + Retiro de valores", aplicaA: "Gestión Cobranza" },
        "Formulario B2B 12":                { codigoDMS: 12, codigoMobile: "", descripcion: "Solicitar DNI + Firma y Sello + Foto remito + Retiro de valores + Retiro de insumo", aplicaA: "Conservadoras retornables + Gestión Cobranza" },
        "Formulario B2B 13":                { codigoDMS: 13, codigoMobile: "", descripcion: "Foto del producto Retirado", aplicaA: "" }
    },
    tiposEnvio: ["Minorista", "Mayorista", "Paquetería", "Retira depósito", "Cargas completas", "Congelado", "Cadena de frío"]
};