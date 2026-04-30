# Configurador de Contratos DMS · Andreani

Prototipo web para la configuración validada de contratos comerciales y generación de archivo Excel normalizado para el sistema DMS.

## 🚀 Uso

1. Abrir `index.html` en un navegador (o publicar en GitHub Pages).
2. Completar el formulario con los datos del contrato.
3. Verificar las validaciones en tiempo real.
4. Completar al menos las direcciones obligatorias (Devolución y Devolución Remitos).
5. Clic en **"Generar y Descargar Excel Normalizado"**.
6. El archivo `.xlsx` generado contendrá 4 hojas:
   - `Contrato` (valores planos, sin fórmulas)
   - `Direcciones` (solo las completadas)
   - `NivelEsfuerzo` (códigos DMS resueltos)
   - `CodigoContratoTMS` (placeholder)

## 📁 Estructura

- `index.html` – Interfaz de usuario
- `css/andreani.css` – Sistema de diseño Andreani
- `js/referencias.js` – Datos de referencia (simula VLOOKUP del Excel)
- `js/logica.js` – Validaciones y automatizaciones
- `js/generador.js` – Generación del Excel con SheetJS

## ✅ Validaciones incluidas

- Código Contrato ERP: 9 dígitos comenzando con 35
- Direcciones obligatorias: Devolución y Devolución Remitos
- Nombre del contrato concatenado automáticamente
- Códigos DMS resueltos desde tablas de referencia

## 🛠️ Tecnologías

- HTML5, CSS3, Vanilla JavaScript
- [SheetJS](https://sheetjs.com/) para generación de Excel
- Sin dependencias de backend