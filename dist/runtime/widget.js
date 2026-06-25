System.register(["jimu-core","jimu-core/react"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_react__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_react__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_react__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ }),

/***/ "react":
/*!**********************************!*\
  !*** external "jimu-core/react" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
// eslint-disable-next-line
// @ts-ignore
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry need to be wrapped in an IIFE because it need to be in strict mode.
(() => {
"use strict";
/*!***************************************************************!*\
  !*** ./your-extensions/widgets/simple/src/runtime/widget.tsx ***!
  \***************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/** @jsx jsx */
/** @jsxFrag Fragment */


// ─────────────────────────────────────────────────────────────────────────────
// CATÁLOGOS
// ─────────────────────────────────────────────────────────────────────────────
const GRADOS = [
    'COMANDANTE GENERAL',
    'COMANDANTE MAYOR',
    'COMANDANTE PRINCIPAL',
    'COMANDANTE',
    'SEGUNDO COMANDANTE',
    'PRIMER ALFÉREZ',
    'ALFÉREZ',
    'SUBALFÉREZ',
    'SUBOFICIAL MAYOR',
    'SUBOFICIAL PRINCIPAL',
    'SARGENTO AYUDANTE',
    'SARGENTO PRIMERO',
    'SARGENTO',
    'CABO PRIMERO',
    'CABO',
    'GENDARME',
];
const GENEROS = ['MASCULINO', 'FEMENINO', 'OTRO'];
const SITUACIONES = ['ACTIVIDAD', 'BAJA', 'DISPONIBILIDAD', 'PASIVA', 'RETIRO'];
const ESCALAFONES = ['ADI', 'APT', 'APT', 'AUS', 'CLE', 'CLE', 'CMP', 'COM', 'GRL', 'GRL', 'JUS', 'RCL', 'SAN'];
const ESPECIALIDADES = [
    'AAD', 'AAM', 'ABO', 'ACR', 'ADI', 'ANT', 'AOP', 'APO', 'ARQ', 'ASI', 'ATE', 'AVE', 'AXT',
    'BIO', 'CEC', 'CLE', 'CMO', 'COM', 'CON', 'CPN', 'CPU', 'CRI', 'DIN', 'DTX', 'EDF', 'ENF',
    'ESC', 'FAR', 'GEO', 'IAA', 'IAG', 'ICI', 'IEL', 'IEM', 'IIN', 'IME', 'IND', 'INS', 'INT',
    'IPR', 'IQU', 'ISE', 'ISI', 'ISO', 'ITL', 'KIF', 'KIN', 'LAD', 'LAM', 'LAN', 'LAP', 'LBI',
    'LCA', 'LCB', 'LCE', 'LCI', 'LCO', 'LCR', 'LCS', 'LDC', 'LDG', 'LDI', 'LDT', 'LEC', 'LED',
    'LEE', 'LES', 'LFI', 'LFN', 'LFO', 'LFS', 'LGA', 'LGD', 'LGE', 'LGR', 'LHE', 'LHI', 'LHS',
    'LIB', 'LIN', 'LLO', 'LNU', 'LOC', 'LPD', 'LPE', 'LQU', 'LRE', 'LRH', 'LRI', 'LRL', 'LRP',
    'LSI', 'LTS', 'LTU', 'MAR', 'MAU', 'MAV', 'MED', 'MIN', 'MLA', 'MMT', 'MUS', 'ODO', 'OSC',
    'PAD', 'PDG', 'PDR', 'PFP', 'PHI', 'PMA', 'PPA', 'PSI', 'PYR', 'SEG', 'SES', 'SOC', 'SVI',
    'TAE', 'TCA', 'TEC', 'TEF', 'TEL', 'THE', 'TIQ', 'TLA', 'TRA', 'TRO', 'TRS', 'TTA', 'TUM', 'VET',
];
const ESTADO_CIVIL = ['CASADO', 'DIVORCIADO', 'SOLTERO', 'UNIÓN CONVIVENCIAL', 'VIUDO'];
const APTITUDES = [
    'AAC', 'AAD', 'AAM', 'AAP', 'ABO', 'ADC', 'ADE', 'ADI', 'ADR', 'AEN', 'AGC', 'AIF', 'AIT',
    'AMO', 'ANT', 'AOC', 'APC', 'APE', 'API', 'APO', 'APR', 'ARQ', 'ASI', 'ASO', 'ASPC', 'ASV',
    'ATE', 'ATUADM', 'ATUCIN', 'ATUCOM', 'ATUCRI', 'ATUSEG', 'ATUSVI', 'AVE', 'AXLC', 'AXMC', 'AXPR',
    'BAC', 'BGF', 'BIO', 'CAC', 'CAI', 'CAM', 'CAR', 'CDI', 'CHA', 'CLE', 'CMO', 'COC', 'COM',
    'CON', 'CPN', 'CPU', 'CRI', 'CTA', 'DAD', 'DER', 'DGR', 'DIN', 'DMU', 'DTX', 'DWM', 'EDF',
    'EGE', 'EIN', 'EME', 'END', 'ENP', 'ENU', 'ESC', 'EVH', 'FAR', 'FDT', 'GCA', 'GEO', 'GHL',
    'GRA', 'GRL', 'GSE', 'IAA', 'IAG', 'ICB', 'ICI', 'ICIA', 'ICR', 'IEL', 'IEM', 'IES', 'IIN',
    'IJU', 'ILA', 'IME', 'IND', 'INF', 'INS', 'INT', 'IPR', 'IQU', 'ISE', 'ISI', 'ISO', 'ITL',
    'KIN', 'LAD', 'LAM', 'LAN', 'LAP', 'LBI', 'LCA', 'LCB', 'LCE', 'LCI', 'LCO', 'LCR', 'LCS',
    'LDC', 'LDG', 'LDI', 'LDT', 'LEC', 'LED', 'LEE', 'LEF', 'LES', 'LFI', 'LFN', 'LFO', 'LFS',
    'LGA', 'LGD', 'LGE', 'LGR', 'LHE', 'LHI', 'LHS', 'LIB', 'LIN', 'LKF', 'LKI', 'LLO', 'LNU',
    'LOC', 'LPD', 'LPE', 'LPG', 'LPS', 'LQU', 'LRE', 'LRH', 'LRI', 'LRL', 'LRP', 'LSI', 'LTS',
    'LTU', 'MAD', 'MAI', 'MAN', 'MAR', 'MAU', 'MAV', 'MBA', 'MCA', 'MCI', 'MCL', 'MCO', 'MDE',
    'MDI', 'MED', 'MEE', 'MEF', 'MEM', 'MFA', 'MFL', 'MGA', 'MGC', 'MGE', 'MGI', 'MIN', 'MLA',
    'MLB', 'MLE', 'MMA', 'MMD', 'MMO', 'MMT', 'MOB', 'MOF', 'MON', 'MOS', 'MOT', 'MPC', 'MPE',
    'MPQ', 'MPU', 'MRA', 'MRE', 'MRH', 'MTE', 'MTR', 'MUS', 'NEU', 'OAM', 'OBS', 'ODC', 'ODO',
    'OFI', 'OMO', 'ONC', 'OPT', 'OSC', 'OUR', 'PAD', 'PAS', 'PDG', 'PDR', 'PEF', 'PER', 'PFA',
    'PFP', 'PGA', 'PHI', 'PMA', 'POD', 'PPA', 'RAD', 'SAS', 'SEG', 'SEPUB', 'SMB', 'SOC', 'TAB',
    'TAD', 'TAE', 'TAG', 'TAL', 'TAV', 'TCA', 'TCD', 'TCE', 'TCI', 'TCO', 'TCP', 'TCR', 'TDG',
    'TDI', 'TDT', 'TEA', 'TEEM', 'TEF', 'TEG', 'TEL', 'TEM', 'TEV', 'TGR', 'THE', 'THP', 'TIN',
    'TIQ', 'TIS', 'TIV', 'TLA', 'TMA', 'TPR', 'TQU', 'TRA', 'TRD', 'TRE', 'TRF', 'TRH', 'TRO',
    'TRS', 'TSAP', 'TSB', 'TSG', 'TSH', 'TSICN', 'TSO', 'TSPC', 'TSSLAC', 'TSSP', 'TSSVT', 'TSTC',
    'TTA', 'TUM', 'TUSPCADM', 'TUSPCCRI', 'TUSPCGC', 'TUSPCSV', 'TUSPYC', 'TUSPYCICN', 'URO', 'VET', 'ZAP',
];
const SANCIONES = ['APERCIBIMIENTO', 'FALTA LEVE', 'FALTA GRAVE', 'FALTA GRAVÍSIMA'];
const SI_NO = ['SI', 'NO'];
const PARENTESCOS = [
    'PADRE', 'MADRE', 'SUEGRO/A', 'HIJO/A', 'YERNO', 'NUERA', 'ABUELO/A', 'NIETO/O',
    'HERMANO/A', 'CUÑADO/A', 'BISABUELO/A', 'BIZNIETO/A', 'TÍO/A', 'SOBRINO/A',
];
const UNIDAD_REVISTA = [
    'ESCRIBAIRES', 'UNICRICAMAY', 'UNICRIROS', 'UNICRICOR', 'UNICRIMARCA',
    'UNICRISANTERO', 'UNICRIENRIOS', 'UNICRICHACO', 'UNICRIFOR', 'UNICRIMIS',
    'UNICRIGUAZU', 'UNICRICORRIE', 'UNICRIJUY', 'UNICRILAQ', 'UNICRISAL',
    'UNICRIGUAYCHU', 'UNICRITUC', 'UNICRIJUAN', 'UNICRIMEN', 'UNICRICHUB',
    'UNICRILLRGOS', 'UNICRISHUAIA', 'UNICRINEU', 'SECRIBAR',
];
const LICENCIAS_ESP = [
    'LAECO',
    'LES ASUNTOS FAMILIARES',
    'LES CAMBIO DE DESTINO',
    'LES NACIMIENTO DE HIJO CON DISCAPACIDADES PSICO-MOTORAS',
    'LES P/ ENF',
    'LES POR ADOPCIÓN',
    'LES POR ASISTENCIA A EVENTOS DE INTERÉS INSTITUCIONAL',
    'LES POR DONAR SANGRE',
    'LES POR DUELO',
    'LES POR MATERNIDAD',
    'LES POR MATRIMONIO',
    'LES POR NACIMIENTO',
    'LES POR PRESTACIÓN DE SERVICIO EN EL EXTERIOR',
    'LES POR RENDIR EXÁMENES',
];
const CURSOS_ICIA = [
    'APTITUD DE INTELIGENCIA CRIMINAL PARA GENDARMES',
    'APTITUD EN INTELIGENCIA CRIMINAL PARA PROFESIONALES',
    'APTITUD EN INTELIGENCIA CRIMINAL PARA SUBALFERECES (NIVEL TÁCTICO)',
    'APTITUD EN INTELIGENCIA CRIMINAL PARA SUBOFICIALES',
    'AUXILIAR EN INTELIGENCIA PARA GENDARMES',
    'BÁSICO AUXILIAR DE INTELIGENCIA (EJÉRCITO ARGENTINO)',
    'BÁSICO DE INTELIGENCIA (EJÉRCITO ARGENTINO)',
    'CAPACITACIÓN EN INTELIGENCIA PARA PERSONAL SUPERIOR DE GNA (ARA)',
    'BÁSICO DE INTELIGENCIA CRIMINAL (ESID-DNIC)',
    'FORMACIÓN BÁSICA - AUXILIAR OPERATIVO APTITUD INTELIGENCIA (AUX OP ICIA)',
    'DIRECCIÓN DE INTELIGENCIA ESTRATÉGICA MILITAR - DIEM (EA)',
    'MEDIOS DE REUNIÓN DE INFORMACIÓN (MRI)',
    'OFICIAL DE INTELIGENCIA DE GENDARMERÍA NACIONAL',
    'OFICIAL DE INTELIGENCIA DE LA ARMADA ARGENTINA',
    'OFICIAL DE INTELIGENCIA DE LA FUERZA AÉREA',
    'OFICIAL DE PLANA MAYOR - APTITUD INTELIGENCIA',
    'TÉCNICO EN AUXILIAR DE INTELIGENCIA DE GENDARMERÍA (TAI / TAIGEN)',
    'TÉCNICO SUPERIOR EN INVESTIGACIÓN CRIMINAL (TSICN)',
];
const RESTR_TIPO = ['TOTAL', 'PARCIAL'];
const EMPTY = {
    GRADO: '', APELLIDO: '', NOMBRES: '', DNI: '', CE: '', GENERO: '', DIR_RESIDENCIA: '', FECHA_NAC: '', LUGAR_NAC: '', ESTADO_CIVIL: '',
    POC: '', CEL_PART: '', CEL_ALT: '', EMAIL_INST: '', EMAIL_PART: '', CYG_PROPIA_FUERZA: '', CYG_GRADO: '', CYG_APELLIDO: '',
    CYG_DNI: '', CYG_UNIDAD: '', CYG_APT_ICIA: '', CYG_OTRA_APT: '', CYG_OTRA_FUERZA: '', HIJOS: '', CANT_HIJOS: '',
    FAM_SIT_ESP: '', FAM_SIT_PARENT: '', FAM_SIT_DIAG: '', FAM_CARGO: '', FAM_CARGO_PAR: '', FAM_CONVIVEN: '', FAM_CONVIVEN_PAR: '',
    CARGO: '', UNIDAD_REVISTA: '', ESCALAFON: '', ESPECIALIDAD: '', APTITUD: '', CURSO_ICIA: '', CURSOS: '', FECHA_INCORP_ESP: '',
    DESTINOS: '', COMISION_EXT: '', DONDE_COMISION: '', CAUSAS_JUD: '', DET_CAUSAS: '', CASO_GENERO: '', DET_CASO_GEN: '',
    SITUACION: '', RESTR_ARMAMENTO: '', RESTR_DESDE: '', RESTR_TIPO: '', TIPO_SANCION: '', DET_SANCION: '', LAO_DESDE: '', LAO_HASTA: '',
    LEX_DESDE: '', LEX_HASTA: '', LIC_ESPECIALES: '', LICENCIAS_ESP_DESDE: '', LICENCIAS_ESP_HASTA: '', TRAMITE_RETIRO: '',
    ART_DESDE: '', ART_HASTA: '', DAF_DESDE: '', LACTANCIA_DESDE: '', GRAVIDEZ_DESDE: '', FECHA_PARTO: '', AGR_OTRA_UNIDAD: '',
    AGR_OTRA_DONDE: '', AGR_OTRA_FIN: '', AGR_MTO: '', AGR_ESTA_UNIDAD: '', AGR_ESTA_PERTENENCIA: '', AGR_ESTA_FIN: '',
    NRO_EXPEDIENTE: '', SOL_CAMBIO_DEST: '', SOL_ESTADO: '', SOL_FECHA: '', SAN_NRO_ACTUACION: '', SAN_FECHA_INI: '', SAN_FECHA_CIE: '',
    SAN_DIAGNOSTICO: '', SAN_ULT_DILIG: '', ADM_NRO_EXPTE: '', ADM_FECHA_INI: '', ADM_FECHA_CIE: '', ADM_CARATULA: '', ADM_ULT_DILIG: '',
    DISC_NRO_EXPTE: '', DISC_FECHA_INI: '', DISC_FECHA_CIE: '', DISC_CARATULA: '', DISC_ULT_DILIG: '', FOTO: '', TIEMPO_DE_PERMANENCIA: ''
};
// ─────────────────────────────────────────────────────────────────────────────
// ESTILOS MEJORADOS A INTERFAZ CLARA, SOBRIA Y PROFESIONAL
// ─────────────────────────────────────────────────────────────────────────────
const s = {
    widget: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap');

    --bg-primary:     #f8fafc;
    --bg-secondary:   #f1f5f9;
    --bg-card:        #ffffff;
    --bg-hover:       #edf2f7;
    --border:         #cbd5e1;
    --border-accent:  #94a3b8;
    --brand-blue:     #1e3a8a;
    --brand-blue-light:#2563eb;
    --brand-blue-dark: #172554;
    --text-primary:   #1e293b;
    --text-secondary: #475569;
    --text-muted:     #64748b;

    * { box-sizing: border-box; margin: 0; padding: 0; }

    font-family: 'Inter', sans-serif;
    background: var(--bg-primary);
    color: var(--text-primary);
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    & ::-webkit-scrollbar { width: 6px; }
    & ::-webkit-scrollbar-track { background: var(--bg-secondary); }
    & ::-webkit-scrollbar-thumb { background: var(--border-accent); border-radius: 3px; }
  `,
    header: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #ffffff;
    border-bottom: 3px solid var(--brand-blue);
    padding: 14px 20px;
    display: flex; align-items: center; gap: 14px;
    flex-shrink: 0;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  `,
    hicon: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 44px; height: 44px; flex-shrink: 0;
    background: var(--brand-blue);
    border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 700;
    color: #ffffff; letter-spacing: 0.5px;
  `,
    htitle: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif; font-size: 18px; font-weight: 700;
    letter-spacing: 0.5px; color: var(--brand-blue-dark);
    margin: 0;
  `,
    hsub: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-size: 12px; color: var(--text-muted); letter-spacing: 0.5px;
    font-family: 'Roboto', sans-serif; font-weight: 400;
    margin-top: 2px;
  `,
    tabs: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: flex;
    background: #ffffff;
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
    overflow-x: auto;
    padding: 0 10px;
  `,
    tab: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    flex: 1;
    text-align: center;
    padding: 14px 10px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.3px;
    background: transparent;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all .2s;
    border-bottom: 3px solid transparent;
    outline: none;
    white-space: nowrap;
    &:hover {
      color: var(--brand-blue-light);
      background: var(--bg-primary);
    }
  `,
    tabActive: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    color: var(--brand-blue-light) !important;
    border-bottom-color: var(--brand-blue-light) !important;
    background: rgba(37, 99, 235, 0.04);
  `,
    tabErr: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    color: #dc2626 !important;
    border-bottom-color: #dc2626 !important;
  `,
    tabBadge: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: inline-block;
    background: #dc2626;
    color: #fff;
    border-radius: 4px;
    padding: 1px 5px;
    font-family: 'Roboto', sans-serif;
    font-size: 11px;
    font-weight: 700;
    margin-left: 6px;
  `,
    body: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    flex: 1;
    overflow-y: auto;
    padding: 20px 24px;
    position: relative;
  `,
    sec: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    margin-bottom: 20px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 6px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.02);
    overflow: hidden;
  `,
    secH: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--bg-secondary);
    border: none;
    border-bottom: 1px solid var(--border);
    padding: 12px 16px;
    color: var(--brand-blue-dark);
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    cursor: default;
    outline: none;
  `,
    secB: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: #ffffff;
  `,
    g2: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    @media(max-width:600px){ grid-template-columns: 1fr; }
  `,
    g3: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
    @media(max-width:700px){ grid-template-columns: 1fr; }
  `,
    field: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: flex;
    flex-direction: column;
    gap: 6px;
  `,
    label: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-secondary);
  `,
    req: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    color: #dc2626;
    margin-left: 3px;
  `,
    input: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 100%;
    background: #ffffff;
    border: 1px solid var(--border);
    color: var(--text-primary);
    padding: 9px 12px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    outline: none;
    transition: all .2s;
    border-radius: 4px;
    box-sizing: border-box;
    &:focus { border-color: var(--brand-blue-light); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    &::placeholder { color: var(--text-muted); opacity: 0.6; }
  `,
    inputErr: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    border-color: #dc2626 !important;
    &:focus { box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1) !important; }
  `,
    select: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 100%;
    background: #ffffff;
    border: 1px solid var(--border);
    color: var(--text-primary);
    padding: 9px 32px 9px 12px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    outline: none;
    transition: all .2s;
    border-radius: 4px;
    cursor: pointer;
    -webkit-appearance: none;
    box-sizing: border-box;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23475569' d='M6 8.5L2 4.5h8z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    &:focus { border-color: var(--brand-blue-light); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
  `,
    textarea: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 100%;
    background: #ffffff;
    border: 1px solid var(--border);
    color: var(--text-primary);
    padding: 9px 12px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    outline: none;
    transition: all .2s;
    border-radius: 4px;
    resize: vertical;
    min-height: 80px;
    box-sizing: border-box;
    &:focus { border-color: var(--brand-blue-light); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    &::placeholder { color: var(--text-muted); opacity: 0.6; }
  `,
    err: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    color: #dc2626;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    margin: 2px 0 0 0;
  `,
    hint: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    color: var(--text-muted);
    margin: 2px 0 0 0;
  `,
    note: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 700;
    color: var(--brand-blue);
    margin-top: 6px;
    border-bottom: 1px solid var(--bg-secondary);
    padding-bottom: 4px;
  `,
    fotoContainer: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    display: flex;
    gap: 16px;
    align-items: center;
    background: var(--bg-secondary);
    border: 1px dashed var(--border-accent);
    padding: 14px;
    border-radius: 4px;
  `,
    fotoPrevImg: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 72px;
    height: 72px;
    border: 1px solid var(--border);
    border-radius: 4px;
    object-fit: cover;
    background: #ffffff;
  `,
    fotoNoneIcon: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    width: 72px;
    height: 72px;
    border: 1px solid var(--border);
    border-radius: 4px;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: var(--text-muted);
  `,
    fotoFileInput: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    color: var(--text-secondary);
    &::file-selector-button {
      font-family: 'Inter', sans-serif;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 4px;
      color: var(--text-primary);
      cursor: pointer;
      margin-right: 12px;
      transition: all 0.2s;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }
    &::file-selector-button:hover {
      border-color: var(--border-accent);
      background: var(--bg-primary);
    }
  `,
    feedback: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    position: absolute;
    bottom: 16px;
    left: 24px;
    right: 24px;
    padding: 12px 18px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    z-index: 99;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  `,
    fbOk: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #f0fdf4;
    color: #166534;
    border: 1px solid #bbf7d0;
  `,
    fbErr: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
  `,
    footer: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #ffffff;
    border-top: 1px solid var(--border);
    padding: 14px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
    gap: 12px;
    box-shadow: 0 -1px 3px rgba(0,0,0,0.03);
  `,
    fr: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `display: flex; gap: 10px; align-items: center;`,
    btn: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    padding: 9px 16px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: all .2s;
    white-space: nowrap;
    border-radius: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    &:disabled { opacity: .5; cursor: not-allowed; box-shadow: none; }
  `,
    btnPrimary: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: var(--brand-blue-light);
    color: #ffffff;
    &:hover:not(:disabled){ background: #1d4ed8; }
  `,
    btnSave: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #166534;
    color: #ffffff;
    &:hover:not(:disabled){ background: #14532d; }
  `,
    btnSecond: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #ffffff;
    border-color: #dc2626;
    color: #dc2626;
    &:hover:not(:disabled){ background: #fef2f2; }
  `,
    btnGhost: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
    background: #ffffff;
    border-color: var(--border);
    color: var(--text-secondary);
    &:hover:not(:disabled){ background: var(--bg-secondary); color: var(--text-primary); }
  `,
};
// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVOS
// ─────────────────────────────────────────────────────────────────────────────
function Inp({ label, fk, fs, err, onChange, type = 'text', placeholder = '', required = false, hint = '', }) {
    const e = err[fk];
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.field },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { css: s.label },
            label,
            required && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { css: s.req }, "*")),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { css: [s.input, e && s.inputErr], type: type, value: fs[fk], placeholder: placeholder, onChange: ev => onChange(fk, ev.target.value) }),
        hint && !e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.hint }, hint),
        e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.err }, e)));
}
function Sel({ label, fk, fs, err, onChange, opts, required = false, hint = '', }) {
    const e = err[fk];
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.field },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { css: s.label },
            label,
            required && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { css: s.req }, "*")),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("select", { css: [s.select, e && s.inputErr], value: fs[fk], onChange: ev => onChange(fk, ev.target.value) },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "" }, "\u2014 Seleccionar \u2014"),
            opts.map(o => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { key: o, value: o }, o)))),
        hint && !e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.hint }, hint),
        e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.err }, e)));
}
function Txt({ label, fk, fs, err, onChange, placeholder = '', hint = '', }) {
    const e = err[fk];
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.field },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { css: s.label }, label),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("textarea", { css: [s.textarea, e && s.inputErr], value: fs[fk], placeholder: placeholder, onChange: ev => onChange(fk, ev.target.value) }),
        hint && !e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.hint }, hint),
        e && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.err }, e)));
}
// ─────────────────────────────────────────────────────────────────────────────
// PESTAÑAS
// ─────────────────────────────────────────────────────────────────────────────
function TabPersonal({ fs, err, on, fotoPreview, setFotoPreview, setFotoFile, }) {
    const handleFotoChange = (e) => {
        var _a;
        const file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file)
            return;
        const url = URL.createObjectURL(file);
        setFotoPreview(prev => {
            if (prev)
                URL.revokeObjectURL(prev);
            return url;
        });
        setFotoFile(file);
        on('FOTO', file.name);
    };
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCCB Identificaci\u00F3n"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Grado", fk: "GRADO", fs: fs, err: err, onChange: on, opts: GRADOS, required: true }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Apellido", fk: "APELLIDO", fs: fs, err: err, onChange: on, placeholder: "GARC\u00CDA", required: true }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Nombres", fk: "NOMBRES", fs: fs, err: err, onChange: on, placeholder: "JUAN CARLOS", required: true })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "DNI", fk: "DNI", fs: fs, err: err, onChange: on, type: "number", placeholder: "28123456", required: true }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "CE", fk: "CE", fs: fs, err: err, onChange: on, type: "number", placeholder: "Ce Sin puntos" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "G\u00E9nero", fk: "GENERO", fs: fs, err: err, onChange: on, opts: GENEROS, required: true })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCF7 Foto"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.fotoContainer },
                    fotoPreview ? ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", { src: fotoPreview, alt: "Preview", css: s.fotoPrevImg })) : ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.fotoNoneIcon }, "\uD83D\uDC64")),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "file", accept: "image/*", onChange: handleFotoChange, css: s.fotoFileInput })),
                fs.FOTO && !fotoPreview && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.hint },
                    "Archivo cargado: ",
                    fs.FOTO))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83C\uDFE0 Datos Personales"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Nacimiento", fk: "FECHA_NAC", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Lugar de Nacimiento", fk: "LUGAR_NAC", fs: fs, err: err, onChange: on, placeholder: "Provincia / Pa\u00EDs" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Direcci\u00F3n de Residencia", fk: "DIR_RESIDENCIA", fs: fs, err: err, onChange: on, placeholder: "Calle, n\u00FAmero, localidad, provincia" }),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Estado Civil", fk: "ESTADO_CIVIL", fs: fs, err: err, onChange: on, opts: ESTADO_CIVIL })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCDE Contacto"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Nro. POC", fk: "POC", fs: fs, err: err, onChange: on, type: "number", placeholder: "N\u00FAmero interno" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Celular Particular", fk: "CEL_PART", fs: fs, err: err, onChange: on, type: "number", placeholder: "Ej: 1123456789" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Celular Alternativo / Emergencia", fk: "CEL_ALT", fs: fs, err: err, onChange: on, type: "number", placeholder: "Ej: 1198765432" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Correo Institucional", fk: "EMAIL_INST", fs: fs, err: err, onChange: on, type: "email", placeholder: "usuario@gendarmeria.gov.ar" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Correo Particular", fk: "EMAIL_PART", fs: fs, err: err, onChange: on, type: "email", placeholder: "usuario@email.com" })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDC8D Datos del C\u00F3nyuge"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFCasado/a con Personal de la Propia Fuerza?", fk: "CYG_PROPIA_FUERZA", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFCasado/a con Personal de Otra Fuerza?", fk: "CYG_OTRA_FUERZA", fs: fs, err: err, onChange: on, opts: SI_NO })),
                fs.CYG_PROPIA_FUERZA === 'SI' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Grado del C\u00F3nyuge", fk: "CYG_GRADO", fs: fs, err: err, onChange: on, opts: GRADOS }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Apellido y Nombre del C\u00F3nyuge", fk: "CYG_APELLIDO", fs: fs, err: err, onChange: on, placeholder: "Apellido, Nombre" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "DNI del C\u00F3nyuge", fk: "CYG_DNI", fs: fs, err: err, onChange: on, type: "number" })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Unidad de Revista del C\u00F3nyuge", fk: "CYG_UNIDAD", fs: fs, err: err, onChange: on }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFC\u00F3nyuge posee Aptitud en Inteligencia?", fk: "CYG_APT_ICIA", fs: fs, err: err, onChange: on, opts: SI_NO })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Posee otra Aptitud Especial (\u00BFcu\u00E1l?)", fk: "CYG_OTRA_APT", fs: fs, err: err, onChange: on, placeholder: "Describir si corresponde" }))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDC76 Hijos"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFTiene hijos?", fk: "HIJOS", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.HIJOS === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Cantidad de Hijos", fk: "CANT_HIJOS", fs: fs, err: err, onChange: on, type: "number" })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67 Familiares"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFFamiliar con Situaci\u00F3n Especial?", fk: "FAM_SIT_ESP", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.FAM_SIT_ESP === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Grado de Parentesco", fk: "FAM_SIT_PARENT", fs: fs, err: err, onChange: on, opts: PARENTESCOS })),
                fs.FAM_SIT_ESP === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Diagn\u00F3stico del Familiar", fk: "FAM_SIT_DIAG", fs: fs, err: err, onChange: on, placeholder: "Describa la situaci\u00F3n" }),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFFamiliares a Cargo?", fk: "FAM_CARGO", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.FAM_CARGO === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Grado de Parentesco", fk: "FAM_CARGO_PAR", fs: fs, err: err, onChange: on, opts: PARENTESCOS })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFFamiliares que Conviven?", fk: "FAM_CONVIVEN", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.FAM_CONVIVEN === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Grado de Parentesco", fk: "FAM_CONVIVEN_PAR", fs: fs, err: err, onChange: on, opts: PARENTESCOS }))))));
}
function TabInstitucional({ fs, err, on }) {
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83C\uDFDB\uFE0F Cargo y Destino"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Cargo", fk: "CARGO", fs: fs, err: err, onChange: on, placeholder: "Ej: JEFE DE SECCI\u00D3N", required: true }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Unidad de Revista", fk: "UNIDAD_REVISTA", fs: fs, err: err, onChange: on, opts: UNIDAD_REVISTA }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Tiempo de Permanencia", fk: "TIEMPO_DE_PERMANENCIA", fs: fs, err: err, onChange: on, placeholder: "5 a\u00F1os" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Destinos (varios \u2013 indicar fechas)", fk: "DESTINOS", fs: fs, err: err, onChange: on, placeholder: "Indique destinos con fecha de inicio", hint: "Separe m\u00FAltiples destinos por coma" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFComisi\u00F3n al Exterior?", fk: "COMISION_EXT", fs: fs, err: err, onChange: on, opts: SI_NO }),
                        fs.COMISION_EXT === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "\u00BFD\u00F3nde?", fk: "DONDE_COMISION", fs: fs, err: err, onChange: on, placeholder: "Pa\u00EDs, organismo, per\u00EDodo" }))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83C\uDF93 Escalaf\u00F3n, Especialidad e Inteligencia"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Escalaf\u00F3n", fk: "ESCALAFON", fs: fs, err: err, onChange: on, opts: ESCALAFONES }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Especialidad (c\u00F3digo)", fk: "ESPECIALIDAD", fs: fs, err: err, onChange: on, opts: ESPECIALIDADES }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Aptitud", fk: "APTITUD", fs: fs, err: err, onChange: on, opts: APTITUDES })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Curso de Inteligencia ICIA", fk: "CURSO_ICIA", fs: fs, err: err, onChange: on, opts: CURSOS_ICIA }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Incorporaci\u00F3n a la Especialidad", fk: "FECHA_INCORP_ESP", fs: fs, err: err, onChange: on, type: "date", hint: "Se guarda en el campo de fecha del layer" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Cursos Realizados (con fechas de finalizaci\u00F3n)", fk: "CURSOS", fs: fs, err: err, onChange: on, placeholder: "Liste cada curso y su fecha de finalizaci\u00F3n" }))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null,
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u2696\uFE0F Antecedentes Legales")),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFTiene Causas Judiciales?", fk: "CAUSAS_JUD", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.CAUSAS_JUD === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Detalle de Causas (n\u00FAmero, juzgado, car\u00E1tula)", fk: "DET_CAUSAS", fs: fs, err: err, onChange: on, placeholder: "Nro. causa, juzgado, car\u00E1tula, etc." })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFTiene Caso de G\u00E9nero?", fk: "CASO_GENERO", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.CASO_GENERO === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Detalle del Caso de G\u00E9nero", fk: "DET_CASO_GEN", fs: fs, err: err, onChange: on, placeholder: "Nro. actuaci\u00F3n, juzgado, datos del caso" }))))));
}
function TabAdministrativa({ fs, err, on }) {
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCCA Situaci\u00F3n de Revista"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Situaci\u00F3n de Revista", fk: "SITUACION", fs: fs, err: err, onChange: on, opts: SITUACIONES, required: true }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFRestricci\u00F3n de Armamento?", fk: "RESTR_ARMAMENTO", fs: fs, err: err, onChange: on, opts: SI_NO }),
                        fs.RESTR_ARMAMENTO === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Tipo de Restricci\u00F3n", fk: "RESTR_TIPO", fs: fs, err: err, onChange: on, opts: RESTR_TIPO }),
                        fs.RESTR_ARMAMENTO === 'SI' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Desde (Restricci\u00F3n)", fk: "RESTR_DESDE", fs: fs, err: err, onChange: on, type: "date" }))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDD34 Sanciones"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Tipo de Sanci\u00F3n", fk: "TIPO_SANCION", fs: fs, err: err, onChange: on, opts: SANCIONES }),
                    fs.TIPO_SANCION && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Detalle de Sanciones", fk: "DET_SANCION", fs: fs, err: err, onChange: on, placeholder: "N\u00FAmero de expediente, fechas y descripci\u00F3n" })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCC5 Licencias"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "LAO \u2013 Licencia Anual Ordinaria"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "LAO \u2013 Desde", fk: "LAO_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "LAO \u2013 Hasta", fk: "LAO_HASTA", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "LEX \u2013 Licencia Extraordinaria"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "LEX \u2013 Desde", fk: "LEX_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "LEX \u2013 Hasta", fk: "LEX_HASTA", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "Licencias Especiales"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "Tipo de Licencia Especial", fk: "LIC_ESPECIALES", fs: fs, err: err, onChange: on, opts: LICENCIAS_ESP }),
                fs.LIC_ESPECIALES && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Desde", fk: "LICENCIAS_ESP_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Hasta", fk: "LICENCIAS_ESP_HASTA", fs: fs, err: err, onChange: on, type: "date" }))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDCDD Tr\u00E1mites Especiales"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFPosee Tr\u00E1mite de Retiro?", fk: "TRAMITE_RETIRO", fs: fs, err: err, onChange: on, opts: SI_NO }),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "ART \u2013 Accidente de Trabajo"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "ART \u2013 Desde", fk: "ART_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "ART \u2013 Hasta", fk: "ART_HASTA", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "DAF / Lactancia / Gravidez"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "DAF \u2013 Desde", fk: "DAF_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Lactancia \u2013 Desde", fk: "LACTANCIA_DESDE", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Gravidez \u2013 Desde", fk: "GRAVIDEZ_DESDE", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha Probable de Parto", fk: "FECHA_PARTO", fs: fs, err: err, onChange: on, type: "date" }))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDD04 Agregaciones"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "Agregado a Otra Unidad"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFAgregado a Otra Unidad?", fk: "AGR_OTRA_UNIDAD", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.AGR_OTRA_UNIDAD === 'SI' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "\u00BFA qu\u00E9 Unidad?", fk: "AGR_OTRA_DONDE", fs: fs, err: err, onChange: on, placeholder: "Nombre de la unidad" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Finalizaci\u00F3n", fk: "AGR_OTRA_FIN", fs: fs, err: err, onChange: on, type: "date" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Mediante Mto", fk: "AGR_MTO", fs: fs, err: err, onChange: on })))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "Agregado a la Unidad (desde otra)"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFAgregado a la Unidad?", fk: "AGR_ESTA_UNIDAD", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.AGR_ESTA_UNIDAD === 'SI' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Unidad de Pertenencia", fk: "AGR_ESTA_PERTENENCIA", fs: fs, err: err, onChange: on }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Finalizaci\u00F3n", fk: "AGR_ESTA_FIN", fs: fs, err: err, onChange: on, type: "date" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Mediante Mto", fk: "AGR_MTO", fs: fs, err: err, onChange: on })))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { css: s.note }, "Solicitud por Cambio de Destino"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Sel, { label: "\u00BFRealiz\u00F3 Solicitud?", fk: "SOL_CAMBIO_DEST", fs: fs, err: err, onChange: on, opts: SI_NO }),
                    fs.SOL_CAMBIO_DEST === 'SI' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Estado de la Solicitud", fk: "SOL_ESTADO", fs: fs, err: err, onChange: on, placeholder: "En tr\u00E1mite / Aprobado\u2026" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de la Solicitud", fk: "SOL_FECHA", fs: fs, err: err, onChange: on, type: "date" }),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Mediante Nro de Expediente", fk: "NRO_EXPEDIENTE", fs: fs, err: err, onChange: on })))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83C\uDFE5 Informaci\u00F3n Militar Sanitaria"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Nro. Expediente", fk: "SAN_NRO_ACTUACION", fs: fs, err: err, onChange: on }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Inicio", fk: "SAN_FECHA_INI", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Cierre", fk: "SAN_FECHA_CIE", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Diagn\u00F3stico", fk: "SAN_DIAGNOSTICO", fs: fs, err: err, onChange: on, placeholder: "Diagn\u00F3stico o descripci\u00F3n" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "\u00DAltima Diligencia", fk: "SAN_ULT_DILIG", fs: fs, err: err, onChange: on, placeholder: "Descripci\u00F3n de la \u00FAltima actuaci\u00F3n" })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\uD83D\uDDC2\uFE0F Informaci\u00F3n Administrativa"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Nro. Expediente", fk: "ADM_NRO_EXPTE", fs: fs, err: err, onChange: on }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Inicio", fk: "ADM_FECHA_INI", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Cierre", fk: "ADM_FECHA_CIE", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Car\u00E1tula del Hecho", fk: "ADM_CARATULA", fs: fs, err: err, onChange: on, placeholder: "Car\u00E1tula del expediente administrativo" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "\u00DAltima Diligencia", fk: "ADM_ULT_DILIG", fs: fs, err: err, onChange: on, placeholder: "Descripci\u00F3n de la \u00FAltima actuaci\u00F3n" })))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.sec },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", css: s.secH },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u26A0\uFE0F Informaci\u00F3n Disciplinaria"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "\u25B2")),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.secB },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g3 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Nro. Expediente", fk: "DISC_NRO_EXPTE", fs: fs, err: err, onChange: on }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Inicio", fk: "DISC_FECHA_INI", fs: fs, err: err, onChange: on, type: "date" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Inp, { label: "Fecha de Cierre", fk: "DISC_FECHA_CIE", fs: fs, err: err, onChange: on, type: "date" })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.g2 },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "Car\u00E1tula del Hecho", fk: "DISC_CARATULA", fs: fs, err: err, onChange: on, placeholder: "Car\u00E1tula del expediente disciplinario" }),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Txt, { label: "\u00DAltima Diligencia", fk: "DISC_ULT_DILIG", fs: fs, err: err, onChange: on, placeholder: "Descripci\u00F3n de la \u00FAltima actuaci\u00F3n" }))))));
}
// ─────────────────────────────────────────────────────────────────────────────
// ENVÍO AL FEATURE LAYER
// ─────────────────────────────────────────────────────────────────────────────
function uploadAttachment(url, objectId, file, token) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e;
        const attachmentUrl = `${url.replace(/\/$/, '')}/${objectId}/addAttachment`;
        const form = new FormData();
        form.append('f', 'json');
        form.append('attachment', file, file.name);
        if (token)
            form.append('token', token);
        console.log('📷 Enviando foto a:', attachmentUrl);
        const res = yield fetch(attachmentUrl, {
            method: 'POST',
            body: form,
        });
        const json = yield res.json().catch((_) => null);
        console.log('📷 Respuesta foto:', json);
        if (json === null || json === void 0 ? void 0 : json.error) {
            throw new Error((_a = json.error.message) !== null && _a !== void 0 ? _a : JSON.stringify(json.error));
        }
        const r = json === null || json === void 0 ? void 0 : json.addAttachmentResult;
        if (!r)
            throw new Error('El servidor no devolvió addAttachmentResult al subir la foto.');
        if (!r.success)
            throw new Error((_e = (_c = (_b = r.error) === null || _b === void 0 ? void 0 : _b.description) !== null && _c !== void 0 ? _c : (_d = r.error) === null || _d === void 0 ? void 0 : _d.message) !== null && _e !== void 0 ? _e : 'Error al subir la foto como adjunto.');
    });
}
function submitFL(url, fs, token, fotoFile) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f;
        const toArcDate = (d) => (d ? new Date(`${d}T00:00:00`).getTime() : null);
        const joinParts = (...parts) => parts.filter((v) => !!v && v.trim() !== '').join(' | ') || null;
        const rangeText = (from, to) => {
            const a = from === null || from === void 0 ? void 0 : from.trim();
            const b = to === null || to === void 0 ? void 0 : to.trim();
            if (a && b)
                return `${a} a ${b}`;
            return a || b || null;
        };
        const attrs = {
            GRADO: fs.GRADO || null,
            APELLIDO: fs.APELLIDO || null,
            NOMBRES: fs.NOMBRES || null,
            DNI: fs.DNI || null,
            CE: fs.CE || null,
            CARGO: fs.CARGO || null,
            UNIDAD_DE_REVISTA: fs.UNIDAD_REVISTA || null,
            GENERO: fs.GENERO || null,
            DIRECCION_DE_RESIDENCIA: fs.DIR_RESIDENCIA || null,
            FECHA_DE_NACIMIENTO: toArcDate(fs.FECHA_NAC),
            LUGAR_DE_NACIMIENTO: fs.LUGAR_NAC || null,
            ESCALAFON: fs.ESCALAFON || null,
            ESPECIALIDAD: fs.ESPECIALIDAD || null,
            APTITUD: fs.APTITUD || null,
            CURSO_DE_INTELIGENCIA: fs.CURSO_ICIA || null,
            CURSOS_REALIZADOS: fs.CURSOS || null,
            DESTINOS: fs.DESTINOS || null,
            COMISION_AL_EXTERIOR: fs.COMISION_EXT || null,
            NRO_DE_POC: fs.POC || null,
            NRO_DE_CELULAR_PARTICULAR: fs.CEL_PART || null,
            NRO_DE_CELULAR__ALTERNATIVO_EME: fs.CEL_ALT || null,
            CORREO_ELECTRONICO_INSTITUCIONA: fs.EMAIL_INST || null,
            CORREO_ELECTRONICO_PARTICULAR: fs.EMAIL_PART || null,
            CAUSAS_JUDICIALES: fs.CAUSAS_JUD || null,
            CASO_DE_GENERO: fs.CASO_GENERO || null,
            SITUACION_DE_REVISTA: fs.SITUACION || null,
            RESTRICCION_DE_ARMAMENTO: fs.RESTR_ARMAMENTO || null,
            SANCIONES: fs.TIPO_SANCION || null,
            LAO: rangeText(fs.LAO_DESDE, fs.LAO_HASTA),
            LEX: rangeText(fs.LEX_DESDE, fs.LEX_HASTA),
            LICENCIA_ESPECIALES: fs.LIC_ESPECIALES || null,
            POSEE_TRAMITE_DE_RETIRO: fs.TRAMITE_RETIRO || null,
            ART: rangeText(fs.ART_DESDE, fs.ART_HASTA),
            DAF: fs.DAF_DESDE || null,
            LACTANCIA: fs.LACTANCIA_DESDE || null,
            GRAVIDEZ: fs.GRAVIDEZ_DESDE || null,
            AGREGADO_OTRA_UNIDAD: fs.AGR_OTRA_UNIDAD || null,
            AGREGADO_A_LA_UNIDAD: fs.AGR_ESTA_UNIDAD || null,
            REALIZO_SOLICITUD_POR_CAMBIO_DE_DESTINO: fs.SOL_CAMBIO_DEST || null,
            INFORMACION_MILITAR_SANITARIA: joinParts(fs.SAN_NRO_ACTUACION && `Nro: ${fs.SAN_NRO_ACTUACION}`, fs.SAN_FECHA_INI && `Inicio: ${fs.SAN_FECHA_INI}`, fs.SAN_FECHA_CIE && `Cierre: ${fs.SAN_FECHA_CIE}`, fs.SAN_DIAGNOSTICO && `Dx: ${fs.SAN_DIAGNOSTICO}`, fs.SAN_ULT_DILIG && `Última diligencia: ${fs.SAN_ULT_DILIG}`),
            INFORMACION_ADMINISTRATIVA: joinParts(fs.ADM_NRO_EXPTE && `Nro expte: ${fs.ADM_NRO_EXPTE}`, fs.ADM_FECHA_INI && `Inicio: ${fs.ADM_FECHA_INI}`, fs.ADM_FECHA_CIE && `Cierre: ${fs.ADM_FECHA_CIE}`, fs.ADM_CARATULA && `Carátula: ${fs.ADM_CARATULA}`, fs.ADM_ULT_DILIG && `Última diligencia: ${fs.ADM_ULT_DILIG}`),
            INFORMACION_DISCIPLINARIA: joinParts(fs.DISC_NRO_EXPTE && `Nro expte: ${fs.DISC_NRO_EXPTE}`, fs.DISC_FECHA_INI && `Inicio: ${fs.DISC_FECHA_INI}`, fs.DISC_FECHA_CIE && `Cierre: ${fs.DISC_FECHA_CIE}`, fs.DISC_CARATULA && `Carátula: ${fs.DISC_CARATULA}`, fs.DISC_ULT_DILIG && `Última diligencia: ${fs.DISC_ULT_DILIG}`),
            ESTADO_CIVIL: fs.ESTADO_CIVIL || null,
            CASADO_CON_PERSONAL_DE_LA_PROPIA_FUERZA: fs.CYG_PROPIA_FUERZA || null,
            GRADO_DEL_CONYUGE: fs.CYG_GRADO || null,
            APELLIDO_Y_NOMBRE_DEL_CONYUGE: fs.CYG_APELLIDO || null,
            DNI_DEL_CONYUGE: fs.CYG_DNI || null,
            UNIDAD_DE_REVISTA_DEL_CONYUGE: fs.CYG_UNIDAD || null,
            EL_CONYUGE_POSEE_LA_APTITUD_ESP: fs.CYG_APT_ICIA || null,
            POSEE_OTRA_APTITUD_ESPECIAL: fs.CYG_OTRA_APT || null,
            CASADO_CON_PERSONAL_DE_OTRA__FU: fs.CYG_OTRA_FUERZA || null,
            HIJOS: fs.HIJOS || null,
            FAMILIAR_CON_SITUACION_ESPECIAL: fs.FAM_SIT_ESP || null,
            FAMILIARES_A_CARGO: fs.FAM_CARGO || null,
            FAMILIARES_QUE_CONVIVEN: fs.FAM_CONVIVEN || null,
            FECHA_DE_INCORPORACION_A_LA_ESP: toArcDate(fs.FECHA_INCORP_ESP),
            FOTO: fs.FOTO || null,
        };
        const clean = Object.fromEntries(Object.entries(attrs).filter(([, v]) => v !== null && v !== ''));
        const bodyParams = {
            adds: JSON.stringify([{ attributes: clean }]),
            f: 'json',
        };
        if (token)
            bodyParams.token = token;
        const apiUrl = `${url.replace(/\/$/, '')}/applyEdits`;
        console.log('🔗 Enviando a:', apiUrl);
        console.log('📤 Payload:', clean);
        const res = yield fetch(apiUrl, {
            method: 'POST',
            body: new URLSearchParams(bodyParams),
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
        const json = yield res.json().catch((_) => null);
        console.log('📥 Respuesta:', json);
        if (json === null || json === void 0 ? void 0 : json.error) {
            throw new Error((_a = json.error.message) !== null && _a !== void 0 ? _a : JSON.stringify(json.error));
        }
        const r = (_b = json === null || json === void 0 ? void 0 : json.addResults) === null || _b === void 0 ? void 0 : _b[0];
        if (!r)
            throw new Error('El servidor no devolvió addResults.');
        if (!r.success)
            throw new Error((_f = (_d = (_c = r.error) === null || _c === void 0 ? void 0 : _c.description) !== null && _d !== void 0 ? _d : (_e = r.error) === null || _e === void 0 ? void 0 : _e.message) !== null && _f !== void 0 ? _f : 'Error al insertar');
        if (fotoFile) {
            const objectId = typeof r.objectId === 'number' ? r.objectId : Number(r.objectId);
            if (!Number.isFinite(objectId)) {
                throw new Error('El registro se creó, pero el servidor no devolvió objectId para adjuntar la foto.');
            }
            yield uploadAttachment(url, objectId, fotoFile, token);
        }
    });
}
const Widget = (props) => {
    console.log('Configuración recibida:', props.config);
    const flUrl = 'https://portalgis.gna.gob.ar/server/rest/services/carga_datos_dpto_proyecto/FeatureServer/0';
    const [tab, setTab] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('personal');
    const [fs, setFs] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(EMPTY);
    const [err, setErr] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({});
    const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const [fb, setFb] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const [fotoPreview, setFotoPreview] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const [fotoFile, setFotoFile] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const on = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((field, value) => {
        setFs(p => (Object.assign(Object.assign({}, p), { [field]: value })));
        setErr(p => {
            const n = Object.assign({}, p);
            delete n[field];
            return n;
        });
    }, []);
    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useEffect(() => {
        return () => {
            setFotoPreview(prev => {
                if (prev)
                    URL.revokeObjectURL(prev);
                return null;
            });
        };
    }, []);
    const validate = () => {
        const e = {};
        if (!fs.GRADO)
            e.GRADO = 'Grado es obligatorio.';
        if (!fs.APELLIDO)
            e.APELLIDO = 'Apellido es obligatorio.';
        if (!fs.NOMBRES)
            e.NOMBRES = 'Nombres es obligatorio.';
        if (!fs.DNI)
            e.DNI = 'DNI es obligatorio.';
        if (!fs.GENERO)
            e.GENERO = 'Género es obligatorio.';
        if (!fs.CARGO)
            e.CARGO = 'Cargo es obligatorio.';
        if (!fs.UNIDAD_REVISTA)
            e.UNIDAD_REVISTA = 'Unidad de Revista es obligatoria.';
        if (!fs.ESCALAFON)
            e.ESCALAFON = 'Escalafón es obligatorio.';
        if (!fs.SITUACION)
            e.SITUACION = 'Situación de Revista es obligatoria.';
        const numFlds = ['DNI', 'CE', 'POC', 'CEL_PART', 'CEL_ALT', 'CYG_DNI'];
        for (const f of numFlds) {
            if (fs[f] && !/^\d+$/.test(fs[f]))
                e[f] = 'Solo números.';
        }
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (fs.EMAIL_INST && !emailRe.test(fs.EMAIL_INST))
            e.EMAIL_INST = 'Email inválido.';
        if (fs.EMAIL_PART && !emailRe.test(fs.EMAIL_PART))
            e.EMAIL_PART = 'Email inválido.';
        setErr(e);
        return e;
    };
    const clear = () => {
        setFs(EMPTY);
        setErr({});
        setFb(null);
        setTab('personal');
        setFotoPreview(prev => {
            if (prev)
                URL.revokeObjectURL(prev);
            return null;
        });
        setFotoFile(null);
    };
    const save = () => __awaiter(void 0, void 0, void 0, function* () {
        const validation = validate();
        if (Object.keys(validation).length > 0) {
            const persF = ['GRADO', 'APELLIDO', 'NOMBRES', 'DNI', 'CE', 'GENERO', 'EMAIL_INST', 'EMAIL_PART', 'POC', 'CEL_PART', 'CEL_ALT'];
            const instF = ['CARGO', 'UNIDAD_REVISTA', 'ESCALAFON'];
            if (Object.keys(validation).some(f => persF.includes(f)))
                setTab('personal');
            else if (Object.keys(validation).some(f => instF.includes(f)))
                setTab('institucional');
            else
                setTab('administrative');
            setFb({ type: 'error', msg: 'Hay errores en el formulario. Revise los campos marcados.' });
            return;
        }
        if (!flUrl) {
            setFb({ type: 'error', msg: 'Error: URL del Feature Layer no configurada.' });
            return;
        }
        setBusy(true);
        setFb(null);
        try {
            const session = jimu_core__WEBPACK_IMPORTED_MODULE_0__.SessionManager.getInstance().getMainSession();
            if (!session || !session.token) {
                throw new Error('No hay sesión activa de ArcGIS.');
            }
            yield submitFL(flUrl, fs, session.token, fotoFile);
            setFb({ type: 'success', msg: '✅ Registro guardado exitosamente.' });
            setTimeout(clear, 2500);
        }
        catch (ex) {
            console.error('❌ Error completo:', ex);
            const errorMsg = ex instanceof Error ? ex.message : String(ex);
            setFb({ type: 'error', msg: `❌ Error al guardar: ${errorMsg}` });
        }
        finally {
            setBusy(false);
        }
    });
    const PERS_ERR = ['GRADO', 'APELLIDO', 'NOMBRES', 'DNI', 'CE', 'GENERO', 'EMAIL_INST', 'EMAIL_PART', 'POC', 'CEL_PART', 'CEL_ALT'];
    const INST_ERR = ['CARGO', 'UNIDAD_REVISTA', 'ESCALAFON'];
    const hasE = (fields) => fields.some(f => !!err[f]);
    const tabCfg = [
        { id: 'personal', label: '👤 Datos Personales', hasErr: hasE(PERS_ERR) },
        { id: 'institucional', label: '🏛️ Institucional', hasErr: hasE(INST_ERR) },
        { id: 'administrative', label: '📋 Administrativa', hasErr: hasE(Object.keys(err).filter(f => !PERS_ERR.includes(f) && !INST_ERR.includes(f))) },
    ];
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.widget },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.header },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.hicon }, "GNA"),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", null,
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("h1", { css: s.htitle }, "Registro de Personal"),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.hsub }, "Sistema de Gesti\u00F3n \u2013 Dpto. Proyecto"))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("nav", { css: s.tabs, role: "tablist" }, tabCfg.map(t => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { key: t.id, role: "tab", type: "button", css: [s.tab, tab === t.id && s.tabActive, t.hasErr && s.tabErr], onClick: () => setTab(t.id) },
            t.label,
            " ",
            t.hasErr && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { css: s.tabBadge }, "!"))))),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.body },
            tab === 'personal' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(TabPersonal, { fs: fs, err: err, on: on, fotoPreview: fotoPreview, setFotoPreview: setFotoPreview, setFotoFile: setFotoFile })),
            tab === 'institucional' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(TabInstitucional, { fs: fs, err: err, on: on }),
            tab === 'administrative' && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(TabAdministrativa, { fs: fs, err: err, on: on })),
        fb && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: [s.feedback, fb.type === 'success' ? s.fbOk : s.fbErr] }, fb.msg)),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.footer },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { css: [s.btn, s.btnSecond], onClick: clear, disabled: busy, type: "button" }, "\uD83D\uDDD1\uFE0F Limpiar Formulario"),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: s.fr },
                tab !== 'personal' && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { css: [s.btn, s.btnGhost], disabled: busy, type: "button", onClick: () => setTab(tab === 'administrative' ? 'institucional' : 'personal') }, "\u2190 Anterior")),
                tab !== 'administrative' ? ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { css: [s.btn, s.btnPrimary], type: "button", onClick: () => setTab(tab === 'personal' ? 'institucional' : 'administrative') }, "Siguiente \u2192")) : ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { css: [s.btn, s.btnSave], onClick: save, disabled: busy, type: "button" }, busy ? '⏳ Guardando…' : '💾 Guardar registro'))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zaW1wbGUvZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7QUNBQTs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQTs7Ozs7V0NQQTs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0Q7Ozs7O1dDTkE7Ozs7Ozs7Ozs7QUNBQTs7O0tBR0s7QUFDTCwyQkFBMkI7QUFDM0IsYUFBYTtBQUNiLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNObkQsZUFBZTtBQUNmLHdCQUF3QjtBQUNtQztBQUNKO0FBR3ZELGdGQUFnRjtBQUNoRixZQUFZO0FBQ1osZ0ZBQWdGO0FBQ2hGLE1BQU0sTUFBTSxHQUFHO0lBQ2Isb0JBQW9CO0lBQ3BCLGtCQUFrQjtJQUNsQixzQkFBc0I7SUFDdEIsWUFBWTtJQUNaLG9CQUFvQjtJQUNwQixnQkFBZ0I7SUFDaEIsU0FBUztJQUNULFlBQVk7SUFDWixrQkFBa0I7SUFDbEIsc0JBQXNCO0lBQ3RCLG1CQUFtQjtJQUNuQixrQkFBa0I7SUFDbEIsVUFBVTtJQUNWLGNBQWM7SUFDZCxNQUFNO0lBQ04sVUFBVTtDQUNYO0FBRUQsTUFBTSxPQUFPLEdBQUcsQ0FBQyxXQUFXLEVBQUUsVUFBVSxFQUFFLE1BQU0sQ0FBQztBQUNqRCxNQUFNLFdBQVcsR0FBRyxDQUFDLFdBQVcsRUFBRSxNQUFNLEVBQUUsZ0JBQWdCLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQztBQUMvRSxNQUFNLFdBQVcsR0FBRyxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQztBQUUvRyxNQUFNLGNBQWMsR0FBRztJQUNyQixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztDQUNqRztBQUVELE1BQU0sWUFBWSxHQUFHLENBQUMsUUFBUSxFQUFFLFlBQVksRUFBRSxTQUFTLEVBQUUsb0JBQW9CLEVBQUUsT0FBTyxDQUFDO0FBRXZGLE1BQU0sU0FBUyxHQUFHO0lBQ2hCLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsS0FBSztJQUMxRixLQUFLLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTTtJQUNoRyxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQzFGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDekYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUMzRixLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO0lBQ3pGLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDMUYsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztJQUN6RixLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLE1BQU07SUFDN0YsS0FBSyxFQUFFLEtBQUssRUFBRSxVQUFVLEVBQUUsVUFBVSxFQUFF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SCxDQUFDO0FBRUQsaUVBQWUsTUFBTTtBQUNiLFNBQVMsMkJBQTJCLENBQUMsR0FBRyxJQUFJLHFCQUF1QixHQUFHLEdBQUcsRUFBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9yZWFjdFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvc2ltcGxlL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9yZWFjdF9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXHJcbi8vIEB0cy1pZ25vcmVcclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKiBAanN4IGpzeCAqL1xuLyoqIEBqc3hGcmFnIEZyYWdtZW50ICovXG5pbXBvcnQgeyBSZWFjdCwganN4LCBjc3MsIFNlc3Npb25NYW5hZ2VyIH0gZnJvbSAnamltdS1jb3JlJ1xuaW1wb3J0IHsgdXNlU3RhdGUsIHVzZUNhbGxiYWNrLCBGcmFnbWVudCB9IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHR5cGUgeyBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcblxuLy8g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyBDQVTDgUxPR09TXG4vLyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmNvbnN0IEdSQURPUyA9IFtcbiAgJ0NPTUFOREFOVEUgR0VORVJBTCcsXG4gICdDT01BTkRBTlRFIE1BWU9SJyxcbiAgJ0NPTUFOREFOVEUgUFJJTkNJUEFMJyxcbiAgJ0NPTUFOREFOVEUnLFxuICAnU0VHVU5ETyBDT01BTkRBTlRFJyxcbiAgJ1BSSU1FUiBBTEbDiVJFWicsXG4gICdBTEbDiVJFWicsXG4gICdTVUJBTEbDiVJFWicsXG4gICdTVUJPRklDSUFMIE1BWU9SJyxcbiAgJ1NVQk9GSUNJQUwgUFJJTkNJUEFMJyxcbiAgJ1NBUkdFTlRPIEFZVURBTlRFJyxcbiAgJ1NBUkdFTlRPIFBSSU1FUk8nLFxuICAnU0FSR0VOVE8nLFxuICAnQ0FCTyBQUklNRVJPJyxcbiAgJ0NBQk8nLFxuICAnR0VOREFSTUUnLFxuXVxuXG5jb25zdCBHRU5FUk9TID0gWydNQVNDVUxJTk8nLCAnRkVNRU5JTk8nLCAnT1RSTyddXG5jb25zdCBTSVRVQUNJT05FUyA9IFsnQUNUSVZJREFEJywgJ0JBSkEnLCAnRElTUE9OSUJJTElEQUQnLCAnUEFTSVZBJywgJ1JFVElSTyddXG5jb25zdCBFU0NBTEFGT05FUyA9IFsnQURJJywgJ0FQVCcsICdBUFQnLCAnQVVTJywgJ0NMRScsICdDTEUnLCAnQ01QJywgJ0NPTScsICdHUkwnLCAnR1JMJywgJ0pVUycsICdSQ0wnLCAnU0FOJ11cblxuY29uc3QgRVNQRUNJQUxJREFERVMgPSBbXG4gICdBQUQnLCAnQUFNJywgJ0FCTycsICdBQ1InLCAnQURJJywgJ0FOVCcsICdBT1AnLCAnQVBPJywgJ0FSUScsICdBU0knLCAnQVRFJywgJ0FWRScsICdBWFQnLFxuICAnQklPJywgJ0NFQycsICdDTEUnLCAnQ01PJywgJ0NPTScsICdDT04nLCAnQ1BOJywgJ0NQVScsICdDUkknLCAnRElOJywgJ0RUWCcsICdFREYnLCAnRU5GJyxcbiAgJ0VTQycsICdGQVInLCAnR0VPJywgJ0lBQScsICdJQUcnLCAnSUNJJywgJ0lFTCcsICdJRU0nLCAnSUlOJywgJ0lNRScsICdJTkQnLCAnSU5TJywgJ0lOVCcsXG4gICdJUFInLCAnSVFVJywgJ0lTRScsICdJU0knLCAnSVNPJywgJ0lUTCcsICdLSUYnLCAnS0lOJywgJ0xBRCcsICdMQU0nLCAnTEFOJywgJ0xBUCcsICdMQkknLFxuICAnTENBJywgJ0xDQicsICdMQ0UnLCAnTENJJywgJ0xDTycsICdMQ1InLCAnTENTJywgJ0xEQycsICdMREcnLCAnTERJJywgJ0xEVCcsICdMRUMnLCAnTEVEJyxcbiAgJ0xFRScsICdMRVMnLCAnTEZJJywgJ0xGTicsICdMRk8nLCAnTEZTJywgJ0xHQScsICdMR0QnLCAnTEdFJywgJ0xHUicsICdMSEUnLCAnTEhJJywgJ0xIUycsXG4gICdMSUInLCAnTElOJywgJ0xMTycsICdMTlUnLCAnTE9DJywgJ0xQRCcsICdMUEUnLCAnTFFVJywgJ0xSRScsICdMUkgnLCAnTFJJJywgJ0xSTCcsICdMUlAnLFxuICAnTFNJJywgJ0xUUycsICdMVFUnLCAnTUFSJywgJ01BVScsICdNQVYnLCAnTUVEJywgJ01JTicsICdNTEEnLCAnTU1UJywgJ01VUycsICdPRE8nLCAnT1NDJyxcbiAgJ1BBRCcsICdQREcnLCAnUERSJywgJ1BGUCcsICdQSEknLCAnUE1BJywgJ1BQQScsICdQU0knLCAnUFlSJywgJ1NFRycsICdTRVMnLCAnU09DJywgJ1NWSScsXG4gICdUQUUnLCAnVENBJywgJ1RFQycsICdURUYnLCAnVEVMJywgJ1RIRScsICdUSVEnLCAnVExBJywgJ1RSQScsICdUUk8nLCAnVFJTJywgJ1RUQScsICdUVU0nLCAnVkVUJyxcbl1cblxuY29uc3QgRVNUQURPX0NJVklMID0gWydDQVNBRE8nLCAnRElWT1JDSUFETycsICdTT0xURVJPJywgJ1VOScOTTiBDT05WSVZFTkNJQUwnLCAnVklVRE8nXVxuXG5jb25zdCBBUFRJVFVERVMgPSBbXG4gICdBQUMnLCAnQUFEJywgJ0FBTScsICdBQVAnLCAnQUJPJywgJ0FEQycsICdBREUnLCAnQURJJywgJ0FEUicsICdBRU4nLCAnQUdDJywgJ0FJRicsICdBSVQnLFxuICAnQU1PJywgJ0FOVCcsICdBT0MnLCAnQVBDJywgJ0FQRScsICdBUEknLCAnQVBPJywgJ0FQUicsICdBUlEnLCAnQVNJJywgJ0FTTycsICdBU1BDJywgJ0FTVicsXG4gICdBVEUnLCAnQVRVQURNJywgJ0FUVUNJTicsICdBVFVDT00nLCAnQVRVQ1JJJywgJ0FUVVNFRycsICdBVFVTVkknLCAnQVZFJywgJ0FYTEMnLCAnQVhNQycsICdBWFBSJyxcbiAgJ0JBQycsICdCR0YnLCAnQklPJywgJ0NBQycsICdDQUknLCAnQ0FNJywgJ0NBUicsICdDREknLCAnQ0hBJywgJ0NMRScsICdDTU8nLCAnQ09DJywgJ0NPTScsXG4gICdDT04nLCAnQ1BOJywgJ0NQVScsICdDUkknLCAnQ1RBJywgJ0RBRCcsICdERVInLCAnREdSJywgJ0RJTicsICdETVUnLCAnRFRYJywgJ0RXTScsICdFREYnLFxuICAnRUdFJywgJ0VJTicsICdFTUUnLCAnRU5EJywgJ0VOUCcsICdFTlUnLCAnRVNDJywgJ0VWSCcsICdGQVInLCAnRkRUJywgJ0dDQScsICdHRU8nLCAnR0hMJyxcbiAgJ0dSQScsICdHUkwnLCAnR1NFJywgJ0lBQScsICdJQUcnLCAnSUNCJywgJ0lDSScsICdJQ0lBJywgJ0lDUicsICdJRUwnLCAnSUVNJywgJ0lFUycsICdJSU4nLFxuICAnSUpVJywgJ0lMQScsICdJTUUnLCAnSU5EJywgJ0lORicsICdJTlMnLCAnSU5UJywgJ0lQUicsICdJUVUnLCAnSVNFJywgJ0lTSScsICdJU08nLCAnSVRMJyxcbiAgJ0tJTicsICdMQUQnLCAnTEFNJywgJ0xBTicsICdMQVAnLCAnTEJJJywgJ0xDQScsICdMQ0InLCAnTENFJywgJ0xDSScsICdMQ08nLCAnTENSJywgJ0xDUycsXG4gICdMREMnLCAnTERHJywgJ0xESScsICdMRFQnLCAnTEVDJywgJ0xFRCcsICdMRUUnLCAnTEVGJywgJ0xFUycsICdMRkknLCAnTEZOJywgJ0xGTycsICdMRlMnLFxuICAnTEdBJywgJ0xHRCcsICdMR0UnLCAnTEdSJywgJ0xIRScsICdMSEknLCAnTEhTJywgJ0xJQicsICdMSU4nLCAnTEtGJywgJ0xLSScsICdMTE8nLCAnTE5VJyxcbiAgJ0xPQycsICdMUEQnLCAnTFBFJywgJ0xQRycsICdMUFMnLCAnTFFVJywgJ0xSRScsICdMUkgnLCAnTFJJJywgJ0xSTCcsICdMUlAnLCAnTFNJJywgJ0xUUycsXG4gICdMVFUnLCAnTUFEJywgJ01BSScsICdNQU4nLCAnTUFSJywgJ01BVScsICdNQVYnLCAnTUJBJywgJ01DQScsICdNQ0knLCAnTUNMJywgJ01DTycsICdNREUnLFxuICAnTURJJywgJ01FRCcsICdNRUUnLCAnTUVGJywgJ01FTScsICdNRkEnLCAnTUZMJywgJ01HQScsICdNR0MnLCAnTUdFJywgJ01HSScsICdNSU4nLCAnTUxBJyxcbiAgJ01MQicsICdNTEUnLCAnTU1BJywgJ01NRCcsICdNTU8nLCAnTU1UJywgJ01PQicsICdNT0YnLCAnTU9OJywgJ01PUycsICdNT1QnLCAnTVBDJywgJ01QRScsXG4gICdNUFEnLCAnTVBVJywgJ01SQScsICdNUkUnLCAnTVJIJywgJ01URScsICdNVFInLCAnTVVTJywgJ05FVScsICdPQU0nLCAnT0JTJywgJ09EQycsICdPRE8nLFxuICAnT0ZJJywgJ09NTycsICdPTkMnLCAnT1BUJywgJ09TQycsICdPVVInLCAnUEFEJywgJ1BBUycsICdQREcnLCAnUERSJywgJ1BFRicsICdQRVInLCAnUEZBJyxcbiAgJ1BGUCcsICdQR0EnLCAnUEhJJywgJ1BNQScsICdQT0QnLCAnUFBBJywgJ1JBRCcsICdTQVMnLCAnU0VHJywgJ1NFUFVCJywgJ1NNQicsICdTT0MnLCAnVEFCJyxcbiAgJ1RBRCcsICdUQUUnLCAnVEFHJywgJ1RBTCcsICdUQVYnLCAnVENBJywgJ1RDRCcsICdUQ0UnLCAnVENJJywgJ1RDTycsICdUQ1AnLCAnVENSJywgJ1RERycsXG4gICdUREknLCAnVERUJywgJ1RFQScsICdURUVNJywgJ1RFRicsICdURUcnLCAnVEVMJywgJ1RFTScsICdURVYnLCAnVEdSJywgJ1RIRScsICdUSFAnLCAnVElOJyxcbiAgJ1RJUScsICdUSVMnLCAnVElWJywgJ1RMQScsICdUTUEnLCAnVFBSJywgJ1RRVScsICdUUkEnLCAnVFJEJywgJ1RSRScsICdUUkYnLCAnVFJIJywgJ1RSTycsXG4gICdUUlMnLCAnVFNBUCcsICdUU0InLCAnVFNHJywgJ1RTSCcsICdUU0lDTicsICdUU08nLCAnVFNQQycsICdUU1NMQUMnLCAnVFNTUCcsICdUU1NWVCcsICdUU1RDJyxcbiAgJ1RUQScsICdUVU0nLCAnVFVTUENBRE0nLCAnVFVTUENDUkknLCAnVFVTUENHQycsICdUVVNQQ1NWJywgJ1RVU1BZQycsICdUVVNQWUNJQ04nLCAnVVJPJywgJ1ZFVCcsICdaQVAnLFxuXVxuXG5jb25zdCBTQU5DSU9ORVMgPSBbJ0FQRVJDSUJJTUlFTlRPJywgJ0ZBTFRBIExFVkUnLCAnRkFMVEEgR1JBVkUnLCAnRkFMVEEgR1JBVsONU0lNQSddXG5jb25zdCBTSV9OTyA9IFsnU0knLCAnTk8nXVxuY29uc3QgUEFSRU5URVNDT1MgPSBbXG4gICdQQURSRScsICdNQURSRScsICdTVUVHUk8vQScsICdISUpPL0EnLCAnWUVSTk8nLCAnTlVFUkEnLCAnQUJVRUxPL0EnLCAnTklFVE8vTycsXG4gICdIRVJNQU5PL0EnLCAnQ1XDkUFETy9BJywgJ0JJU0FCVUVMTy9BJywgJ0JJWk5JRVRPL0EnLCAnVMONTy9BJywgJ1NPQlJJTk8vQScsXG5dXG5jb25zdCBVTklEQURfUkVWSVNUQSA9IFtcbiAgJ0VTQ1JJQkFJUkVTJywgJ1VOSUNSSUNBTUFZJywgJ1VOSUNSSVJPUycsICdVTklDUklDT1InLCAnVU5JQ1JJTUFSQ0EnLFxuICAnVU5JQ1JJU0FOVEVSTycsICdVTklDUklFTlJJT1MnLCAnVU5JQ1JJQ0hBQ08nLCAnVU5JQ1JJRk9SJywgJ1VOSUNSSU1JUycsXG4gICdVTklDUklHVUFaVScsICdVTklDUklDT1JSSUUnLCAnVU5JQ1JJSlVZJywgJ1VOSUNSSUxBUScsICdVTklDUklTQUwnLFxuICAnVU5JQ1JJR1VBWUNIVScsICdVTklDUklUVUMnLCAnVU5JQ1JJSlVBTicsICdVTklDUklNRU4nLCAnVU5JQ1JJQ0hVQicsXG4gICdVTklDUklMTFJHT1MnLCAnVU5JQ1JJU0hVQUlBJywgJ1VOSUNSSU5FVScsICdTRUNSSUJBUicsXG5dXG5jb25zdCBMSUNFTkNJQVNfRVNQID0gW1xuICAnTEFFQ08nLFxuICAnTEVTIEFTVU5UT1MgRkFNSUxJQVJFUycsXG4gICdMRVMgQ0FNQklPIERFIERFU1RJTk8nLFxuICAnTEVTIE5BQ0lNSUVOVE8gREUgSElKTyBDT04gRElTQ0FQQUNJREFERVMgUFNJQ08tTU9UT1JBUycsXG4gICdMRVMgUC8gRU5GJyxcbiAgJ0xFUyBQT1IgQURPUENJw5NOJyxcbiAgJ0xFUyBQT1IgQVNJU1RFTkNJQSBBIEVWRU5UT1MgREUgSU5URVLDiVMgSU5TVElUVUNJT05BTCcsXG4gICdMRVMgUE9SIERPTkFSIFNBTkdSRScsXG4gICdMRVMgUE9SIERVRUxPJyxcbiAgJ0xFUyBQT1IgTUFURVJOSURBRCcsXG4gICdMRVMgUE9SIE1BVFJJTU9OSU8nLFxuICAnTEVTIFBPUiBOQUNJTUlFTlRPJyxcbiAgJ0xFUyBQT1IgUFJFU1RBQ0nDk04gREUgU0VSVklDSU8gRU4gRUwgRVhURVJJT1InLFxuICAnTEVTIFBPUiBSRU5ESVIgRVjDgU1FTkVTJyxcbl1cbmNvbnN0IENVUlNPU19JQ0lBID0gW1xuICAnQVBUSVRVRCBERSBJTlRFTElHRU5DSUEgQ1JJTUlOQUwgUEFSQSBHRU5EQVJNRVMnLFxuICAnQVBUSVRVRCBFTiBJTlRFTElHRU5DSUEgQ1JJTUlOQUwgUEFSQSBQUk9GRVNJT05BTEVTJyxcbiAgJ0FQVElUVUQgRU4gSU5URUxJR0VOQ0lBIENSSU1JTkFMIFBBUkEgU1VCQUxGRVJFQ0VTIChOSVZFTCBUw4FDVElDTyknLFxuICAnQVBUSVRVRCBFTiBJTlRFTElHRU5DSUEgQ1JJTUlOQUwgUEFSQSBTVUJPRklDSUFMRVMnLFxuICAnQVVYSUxJQVIgRU4gSU5URUxJR0VOQ0lBIFBBUkEgR0VOREFSTUVTJyxcbiAgJ0LDgVNJQ08gQVVYSUxJQVIgREUgSU5URUxJR0VOQ0lBIChFSsOJUkNJVE8gQVJHRU5USU5PKScsXG4gICdCw4FTSUNPIERFIElOVEVMSUdFTkNJQSAoRUrDiVJDSVRPIEFSR0VOVElOTyknLFxuICAnQ0FQQUNJVEFDScOTTiBFTiBJTlRFTElHRU5DSUEgUEFSQSBQRVJTT05BTCBTVVBFUklPUiBERSBHTkEgKEFSQSknLFxuICAnQsOBU0lDTyBERSBJTlRFTElHRU5DSUEgQ1JJTUlOQUwgKEVTSUQtRE5JQyknLFxuICAnRk9STUFDScOTTiBCw4FTSUNBIC0gQVVYSUxJQVIgT1BFUkFUSVZPIEFQVElUVUQgSU5URUxJR0VOQ0lBIChBVVggT1AgSUNJQSknLFxuICAnRElSRUNDScOTTiBERSBJTlRFTElHRU5DSUEgRVNUUkFUw4lHSUNBIE1JTElUQVIgLSBESUVNIChFQSknLFxuICAnTUVESU9TIERFIFJFVU5Jw5NOIERFIElORk9STUFDScOTTiAoTVJJKScsXG4gICdPRklDSUFMIERFIElOVEVMSUdFTkNJQSBERSBHRU5EQVJNRVLDjUEgTkFDSU9OQUwnLFxuICAnT0ZJQ0lBTCBERSBJTlRFTElHRU5DSUEgREUgTEEgQVJNQURBIEFSR0VOVElOQScsXG4gICdPRklDSUFMIERFIElOVEVMSUdFTkNJQSBERSBMQSBGVUVSWkEgQcOJUkVBJyxcbiAgJ09GSUNJQUwgREUgUExBTkEgTUFZT1IgLSBBUFRJVFVEIElOVEVMSUdFTkNJQScsXG4gICdUw4lDTklDTyBFTiBBVVhJTElBUiBERSBJTlRFTElHRU5DSUEgREUgR0VOREFSTUVSw41BIChUQUkgLyBUQUlHRU4pJyxcbiAgJ1TDiUNOSUNPIFNVUEVSSU9SIEVOIElOVkVTVElHQUNJw5NOIENSSU1JTkFMIChUU0lDTiknLFxuXVxuY29uc3QgUkVTVFJfVElQTyA9IFsnVE9UQUwnLCAnUEFSQ0lBTCddXG5cbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gRVNUQURPIERFTCBGT1JNVUxBUklPXG4vLyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbnR5cGUgRlMgPSB7XG4gIEdSQURPOiBzdHJpbmdcbiAgQVBFTExJRE86IHN0cmluZ1xuICBOT01CUkVTOiBzdHJpbmdcbiAgRE5JOiBzdHJpbmdcbiAgQ0U6IHN0cmluZ1xuICBHRU5FUk86IHN0cmluZ1xuICBESVJfUkVTSURFTkNJQTogc3RyaW5nXG4gIEZFQ0hBX05BQzogc3RyaW5nXG4gIExVR0FSX05BQzogc3RyaW5nXG4gIEVTVEFET19DSVZJTDogc3RyaW5nXG4gIFBPQzogc3RyaW5nXG4gIENFTF9QQVJUOiBzdHJpbmdcbiAgQ0VMX0FMVDogc3RyaW5nXG4gIEVNQUlMX0lOU1Q6IHN0cmluZ1xuICBFTUFJTF9QQVJUOiBzdHJpbmdcbiAgQ1lHX1BST1BJQV9GVUVSWkE6IHN0cmluZ1xuICBDWUdfR1JBRE86IHN0cmluZ1xuICBDWUdfQVBFTExJRE86IHN0cmluZ1xuICBDWUdfRE5JOiBzdHJpbmdcbiAgQ1lHX1VOSURBRDogc3RyaW5nXG4gIENZR19BUFRfSUNJQTogc3RyaW5nXG4gIENZR19PVFJBX0FQVDogc3RyaW5nXG4gIENZR19PVFJBX0ZVRVJaQTogc3RyaW5nXG4gIEhJSk9TOiBzdHJpbmdcbiAgQ0FOVF9ISUpPUzogc3RyaW5nXG4gIEZBTV9TSVRfRVNQOiBzdHJpbmdcbiAgRkFNX1NJVF9QQVJFTlQ6IHN0cmluZ1xuICBGQU1fU0lUX0RJQUc6IHN0cmluZ1xuICBGQU1fQ0FSR086IHN0cmluZ1xuICBGQU1fQ0FSR09fUEFSOiBzdHJpbmdcbiAgRkFNX0NPTlZJVkVOOiBzdHJpbmdcbiAgRkFNX0NPTlZJVkVOX1BBUjogc3RyaW5nXG4gIENBUkdPOiBzdHJpbmdcbiAgVU5JREFEX1JFVklTVEE6IHN0cmluZ1xuICBUSUVNUE9fREVfUEVSTUFORU5DSUE6IHN0cmluZ1xuICBFU0NBTEFGT046IHN0cmluZ1xuICBFU1BFQ0lBTElEQUQ6IHN0cmluZ1xuICBBUFRJVFVEOiBzdHJpbmdcbiAgQ1VSU09fSUNJQTogc3RyaW5nXG4gIENVUlNPUzogc3RyaW5nXG4gIEZFQ0hBX0lOQ09SUF9FU1A6IHN0cmluZ1xuICBERVNUSU5PUzogc3RyaW5nXG4gIENPTUlTSU9OX0VYVDogc3RyaW5nXG4gIERPTkRFX0NPTUlTSU9OOiBzdHJpbmdcbiAgQ0FVU0FTX0pVRDogc3RyaW5nXG4gIERFVF9DQVVTQVM6IHN0cmluZ1xuICBDQVNPX0dFTkVSTzogc3RyaW5nXG4gIERFVF9DQVNPX0dFTjogc3RyaW5nXG4gIFNJVFVBQ0lPTjogc3RyaW5nXG4gIFJFU1RSX0FSTUFNRU5UTzogc3RyaW5nXG4gIFJFU1RSX0RFU0RFOiBzdHJpbmdcbiAgUkVTVFJfVElQTzogc3RyaW5nXG4gIFRJUE9fU0FOQ0lPTjogc3RyaW5nXG4gIERFVF9TQU5DSU9OOiBzdHJpbmdcbiAgTEFPX0RFU0RFOiBzdHJpbmdcbiAgTEFPX0hBU1RBOiBzdHJpbmdcbiAgTEVYX0RFU0RFOiBzdHJpbmdcbiAgTEVYX0hBU1RBOiBzdHJpbmdcbiAgTElDX0VTUEVDSUFMRVM6IHN0cmluZ1xuICBMSUNFTkNJQVNfRVNQX0RFU0RFOiBzdHJpbmdcbiAgTElDRU5DSUFTX0VTUF9IQVNUQTogc3RyaW5nXG4gIFRSQU1JVEVfUkVUSVJPOiBzdHJpbmdcbiAgQVJUX0RFU0RFOiBzdHJpbmdcbiAgQVJUX0hBU1RBOiBzdHJpbmdcbiAgREFGX0RFU0RFOiBzdHJpbmdcbiAgTEFDVEFOQ0lBX0RFU0RFOiBzdHJpbmdcbiAgR1JBVklERVpfREVTREU6IHN0cmluZ1xuICBGRUNIQV9QQVJUTzogc3RyaW5nXG4gIEFHUl9PVFJBX1VOSURBRDogc3RyaW5nXG4gIEFHUl9PVFJBX0RPTkRFOiBzdHJpbmdcbiAgQUdSX09UUkFfRklOOiBzdHJpbmdcbiAgQUdSX01UTzogc3RyaW5nXG4gIEFHUl9FU1RBX1VOSURBRDogc3RyaW5nXG4gIEFHUl9FU1RBX1BFUlRFTkVOQ0lBOiBzdHJpbmdcbiAgQUdSX0VTVEFfRklOOiBzdHJpbmdcbiAgTlJPX0VYUEVESUVOVEU6IHN0cmluZ1xuICBTT0xfQ0FNQklPX0RFU1Q6IHN0cmluZ1xuICBTT0xfRVNUQURPOiBzdHJpbmdcbiAgU09MX0ZFQ0hBOiBzdHJpbmdcbiAgU0FOX05ST19BQ1RVQUNJT046IHN0cmluZ1xuICBTQU5fRkVDSEFfSU5JOiBzdHJpbmdcbiAgU0FOX0ZFQ0hBX0NJRTogc3RyaW5nXG4gIFNBTl9ESUFHTk9TVElDTzogc3RyaW5nXG4gIFNBTl9VTFRfRElMSUc6IHN0cmluZ1xuICBBRE1fTlJPX0VYUFRFOiBzdHJpbmdcbiAgQURNX0ZFQ0hBX0lOSTogc3RyaW5nXG4gIEFETV9GRUNIQV9DSUU6IHN0cmluZ1xuICBBRE1fQ0FSQVRVTEE6IHN0cmluZ1xuICBBRE1fVUxUX0RJTElHOiBzdHJpbmdcbiAgRElTQ19OUk9fRVhQVEU6IHN0cmluZ1xuICBESVNDX0ZFQ0hBX0lOSTogc3RyaW5nXG4gIERJU0NfRkVDSEFfQ0lFOiBzdHJpbmdcbiAgRElTQ19DQVJBVFVMQTogc3RyaW5nXG4gIERJU0NfVUxUX0RJTElHOiBzdHJpbmdcbiAgRk9UTzogc3RyaW5nXG59XG5cbmNvbnN0IEVNUFRZOiBGUyA9IHtcbiAgR1JBRE86ICcnLCBBUEVMTElETzogJycsIE5PTUJSRVM6ICcnLCBETkk6ICcnLCBDRTogJycsIEdFTkVSTzogJycsIERJUl9SRVNJREVOQ0lBOiAnJywgRkVDSEFfTkFDOiAnJywgTFVHQVJfTkFDOiAnJywgRVNUQURPX0NJVklMOiAnJyxcbiAgUE9DOiAnJywgQ0VMX1BBUlQ6ICcnLCBDRUxfQUxUOiAnJywgRU1BSUxfSU5TVDogJycsIEVNQUlMX1BBUlQ6ICcnLCBDWUdfUFJPUElBX0ZVRVJaQTogJycsIENZR19HUkFETzogJycsIENZR19BUEVMTElETzogJycsXG4gIENZR19ETkk6ICcnLCBDWUdfVU5JREFEOiAnJywgQ1lHX0FQVF9JQ0lBOiAnJywgQ1lHX09UUkFfQVBUOiAnJywgQ1lHX09UUkFfRlVFUlpBOiAnJywgSElKT1M6ICcnLCBDQU5UX0hJSk9TOiAnJyxcbiAgRkFNX1NJVF9FU1A6ICcnLCBGQU1fU0lUX1BBUkVOVDogJycsIEZBTV9TSVRfRElBRzogJycsIEZBTV9DQVJHTzogJycsIEZBTV9DQVJHT19QQVI6ICcnLCBGQU1fQ09OVklWRU46ICcnLCBGQU1fQ09OVklWRU5fUEFSOiAnJyxcbiAgQ0FSR086ICcnLCBVTklEQURfUkVWSVNUQTogJycsIEVTQ0FMQUZPTjogJycsIEVTUEVDSUFMSURBRDogJycsIEFQVElUVUQ6ICcnLCBDVVJTT19JQ0lBOiAnJywgQ1VSU09TOiAnJywgRkVDSEFfSU5DT1JQX0VTUDogJycsXG4gIERFU1RJTk9TOiAnJywgQ09NSVNJT05fRVhUOiAnJywgRE9OREVfQ09NSVNJT046ICcnLCBDQVVTQVNfSlVEOiAnJywgREVUX0NBVVNBUzogJycsIENBU09fR0VORVJPOiAnJywgREVUX0NBU09fR0VOOiAnJyxcbiAgU0lUVUFDSU9OOiAnJywgUkVTVFJfQVJNQU1FTlRPOiAnJywgUkVTVFJfREVTREU6ICcnLCBSRVNUUl9USVBPOiAnJywgVElQT19TQU5DSU9OOiAnJywgREVUX1NBTkNJT046ICcnLCBMQU9fREVTREU6ICcnLCBMQU9fSEFTVEE6ICcnLFxuICBMRVhfREVTREU6ICcnLCBMRVhfSEFTVEE6ICcnLCBMSUNfRVNQRUNJQUxFUzogJycsIExJQ0VOQ0lBU19FU1BfREVTREU6ICcnLCBMSUNFTkNJQVNfRVNQX0hBU1RBOiAnJywgVFJBTUlURV9SRVRJUk86ICcnLFxuICBBUlRfREVTREU6ICcnLCBBUlRfSEFTVEE6ICcnLCBEQUZfREVTREU6ICcnLCBMQUNUQU5DSUFfREVTREU6ICcnLCBHUkFWSURFWl9ERVNERTogJycsIEZFQ0hBX1BBUlRPOiAnJywgQUdSX09UUkFfVU5JREFEOiAnJyxcbiAgQUdSX09UUkFfRE9OREU6ICcnLCBBR1JfT1RSQV9GSU46ICcnLCBBR1JfTVRPOiAnJywgQUdSX0VTVEFfVU5JREFEOiAnJywgQUdSX0VTVEFfUEVSVEVORU5DSUE6ICcnLCBBR1JfRVNUQV9GSU46ICcnLFxuICBOUk9fRVhQRURJRU5URTogJycsIFNPTF9DQU1CSU9fREVTVDogJycsIFNPTF9FU1RBRE86ICcnLCBTT0xfRkVDSEE6ICcnLCBTQU5fTlJPX0FDVFVBQ0lPTjogJycsIFNBTl9GRUNIQV9JTkk6ICcnLCBTQU5fRkVDSEFfQ0lFOiAnJyxcbiAgU0FOX0RJQUdOT1NUSUNPOiAnJywgU0FOX1VMVF9ESUxJRzogJycsIEFETV9OUk9fRVhQVEU6ICcnLCBBRE1fRkVDSEFfSU5JOiAnJywgQURNX0ZFQ0hBX0NJRTogJycsIEFETV9DQVJBVFVMQTogJycsIEFETV9VTFRfRElMSUc6ICcnLFxuICBESVNDX05ST19FWFBURTogJycsIERJU0NfRkVDSEFfSU5JOiAnJywgRElTQ19GRUNIQV9DSUU6ICcnLCBESVNDX0NBUkFUVUxBOiAnJywgRElTQ19VTFRfRElMSUc6ICcnLCBGT1RPOiAnJywgVElFTVBPX0RFX1BFUk1BTkVOQ0lBOiAnJ1xufVxuXG50eXBlIFRhYiA9ICdwZXJzb25hbCcgfCAnaW5zdGl0dWNpb25hbCcgfCAnYWRtaW5pc3RyYXRpdmUnXG50eXBlIEVycm9ycyA9IFBhcnRpYWw8UmVjb3JkPGtleW9mIEZTLCBzdHJpbmc+PlxuXG4vLyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIEVTVElMT1MgTUVKT1JBRE9TIEEgSU5URVJGQVogQ0xBUkEsIFNPQlJJQSBZIFBST0ZFU0lPTkFMXG4vLyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmNvbnN0IHMgPSB7XG4gIHdpZGdldDogY3NzYFxuICAgIEBpbXBvcnQgdXJsKCdodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PUludGVyOndnaHRANDAwOzUwMDs2MDA7NzAwJmZhbWlseT1Sb2JvdG86d2dodEA0MDA7NTAwOzcwMCZkaXNwbGF5PXN3YXAnKTtcblxuICAgIC0tYmctcHJpbWFyeTogICAgICNmOGZhZmM7XG4gICAgLS1iZy1zZWNvbmRhcnk6ICAgI2YxZjVmOTtcbiAgICAtLWJnLWNhcmQ6ICAgICAgICAjZmZmZmZmO1xuICAgIC0tYmctaG92ZXI6ICAgICAgICNlZGYyZjc7XG4gICAgLS1ib3JkZXI6ICAgICAgICAgI2NiZDVlMTtcbiAgICAtLWJvcmRlci1hY2NlbnQ6ICAjOTRhM2I4O1xuICAgIC0tYnJhbmQtYmx1ZTogICAgICMxZTNhOGE7XG4gICAgLS1icmFuZC1ibHVlLWxpZ2h0OiMyNTYzZWI7XG4gICAgLS1icmFuZC1ibHVlLWRhcms6ICMxNzI1NTQ7XG4gICAgLS10ZXh0LXByaW1hcnk6ICAgIzFlMjkzYjtcbiAgICAtLXRleHQtc2Vjb25kYXJ5OiAjNDc1NTY5O1xuICAgIC0tdGV4dC1tdXRlZDogICAgICM2NDc0OGI7XG5cbiAgICAqIHsgYm94LXNpemluZzogYm9yZGVyLWJveDsgbWFyZ2luOiAwOyBwYWRkaW5nOiAwOyB9XG5cbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy1wcmltYXJ5KTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcbiAgICBoZWlnaHQ6IDEwMCU7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG5cbiAgICAmIDo6LXdlYmtpdC1zY3JvbGxiYXIgeyB3aWR0aDogNnB4OyB9XG4gICAgJiA6Oi13ZWJraXQtc2Nyb2xsYmFyLXRyYWNrIHsgYmFja2dyb3VuZDogdmFyKC0tYmctc2Vjb25kYXJ5KTsgfVxuICAgICYgOjotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7IGJhY2tncm91bmQ6IHZhcigtLWJvcmRlci1hY2NlbnQpOyBib3JkZXItcmFkaXVzOiAzcHg7IH1cbiAgYCxcbiAgaGVhZGVyOiBjc3NgXG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICBib3JkZXItYm90dG9tOiAzcHggc29saWQgdmFyKC0tYnJhbmQtYmx1ZSk7XG4gICAgcGFkZGluZzogMTRweCAyMHB4O1xuICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogMTRweDtcbiAgICBmbGV4LXNocmluazogMDtcbiAgICBib3gtc2hhZG93OiAwIDFweCAzcHggcmdiYSgwLDAsMCwwLjA1KTtcbiAgYCxcbiAgaGljb246IGNzc2BcbiAgICB3aWR0aDogNDRweDsgaGVpZ2h0OiA0NHB4OyBmbGV4LXNocmluazogMDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1icmFuZC1ibHVlKTtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7IGZvbnQtc2l6ZTogMTRweDsgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBjb2xvcjogI2ZmZmZmZjsgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xuICBgLFxuICBodGl0bGU6IGNzc2BcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjsgZm9udC1zaXplOiAxOHB4OyBmb250LXdlaWdodDogNzAwO1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDsgY29sb3I6IHZhcigtLWJyYW5kLWJsdWUtZGFyayk7XG4gICAgbWFyZ2luOiAwO1xuICBgLFxuICBoc3ViOiBjc3NgXG4gICAgZm9udC1zaXplOiAxMnB4OyBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7IGxldHRlci1zcGFjaW5nOiAwLjVweDtcbiAgICBmb250LWZhbWlseTogJ1JvYm90bycsIHNhbnMtc2VyaWY7IGZvbnQtd2VpZ2h0OiA0MDA7XG4gICAgbWFyZ2luLXRvcDogMnB4O1xuICBgLFxuICB0YWJzOiBjc3NgXG4gICAgZGlzcGxheTogZmxleDtcbiAgICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgIG92ZXJmbG93LXg6IGF1dG87XG4gICAgcGFkZGluZzogMCAxMHB4O1xuICBgLFxuICB0YWI6IGNzc2BcbiAgICBmbGV4OiAxO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBwYWRkaW5nOiAxNHB4IDEwcHg7XG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiAxM3B4O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1zZWNvbmRhcnkpO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgLjJzO1xuICAgIGJvcmRlci1ib3R0b206IDNweCBzb2xpZCB0cmFuc3BhcmVudDtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgJjpob3ZlciB7XG4gICAgICBjb2xvcjogdmFyKC0tYnJhbmQtYmx1ZS1saWdodCk7XG4gICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy1wcmltYXJ5KTtcbiAgICB9XG4gIGAsXG4gIHRhYkFjdGl2ZTogY3NzYFxuICAgIGNvbG9yOiB2YXIoLS1icmFuZC1ibHVlLWxpZ2h0KSAhaW1wb3J0YW50O1xuICAgIGJvcmRlci1ib3R0b20tY29sb3I6IHZhcigtLWJyYW5kLWJsdWUtbGlnaHQpICFpbXBvcnRhbnQ7XG4gICAgYmFja2dyb3VuZDogcmdiYSgzNywgOTksIDIzNSwgMC4wNCk7XG4gIGAsXG4gIHRhYkVycjogY3NzYFxuICAgIGNvbG9yOiAjZGMyNjI2ICFpbXBvcnRhbnQ7XG4gICAgYm9yZGVyLWJvdHRvbS1jb2xvcjogI2RjMjYyNiAhaW1wb3J0YW50O1xuICBgLFxuICB0YWJCYWRnZTogY3NzYFxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICBiYWNrZ3JvdW5kOiAjZGMyNjI2O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgICBwYWRkaW5nOiAxcHggNXB4O1xuICAgIGZvbnQtZmFtaWx5OiAnUm9ib3RvJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICBtYXJnaW4tbGVmdDogNnB4O1xuICBgLFxuICBib2R5OiBjc3NgXG4gICAgZmxleDogMTtcbiAgICBvdmVyZmxvdy15OiBhdXRvO1xuICAgIHBhZGRpbmc6IDIwcHggMjRweDtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGAsXG4gIHNlYzogY3NzYFxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmctY2FyZCk7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwwLDAsMC4wMik7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYCxcbiAgc2VjSDogY3NzYFxuICAgIHdpZHRoOiAxMDAlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmctc2Vjb25kYXJ5KTtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgcGFkZGluZzogMTJweCAxNnB4O1xuICAgIGNvbG9yOiB2YXIoLS1icmFuZC1ibHVlLWRhcmspO1xuICAgIGZvbnQtZmFtaWx5OiAnSW50ZXInLCBzYW5zLXNlcmlmO1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBmb250LXdlaWdodDogNzAwO1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcbiAgICBjdXJzb3I6IGRlZmF1bHQ7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgYCxcbiAgc2VjQjogY3NzYFxuICAgIHBhZGRpbmc6IDIwcHg7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMTZweDtcbiAgICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBgLFxuICBnMjogY3NzYFxuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyO1xuICAgIGdhcDogMTZweDtcbiAgICBAbWVkaWEobWF4LXdpZHRoOjYwMHB4KXsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7IH1cbiAgYCxcbiAgZzM6IGNzc2BcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmciAxZnI7XG4gICAgZ2FwOiAxNnB4O1xuICAgIEBtZWRpYShtYXgtd2lkdGg6NzAwcHgpeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjsgfVxuICBgLFxuICBmaWVsZDogY3NzYFxuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDZweDtcbiAgYCxcbiAgbGFiZWw6IGNzc2BcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1zZWNvbmRhcnkpO1xuICBgLFxuICByZXE6IGNzc2BcbiAgICBjb2xvcjogI2RjMjYyNjtcbiAgICBtYXJnaW4tbGVmdDogM3B4O1xuICBgLFxuICBpbnB1dDogY3NzYFxuICAgIHdpZHRoOiAxMDAlO1xuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcbiAgICBwYWRkaW5nOiA5cHggMTJweDtcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHRyYW5zaXRpb246IGFsbCAuMnM7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgJjpmb2N1cyB7IGJvcmRlci1jb2xvcjogdmFyKC0tYnJhbmQtYmx1ZS1saWdodCk7IGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDM3LCA5OSwgMjM1LCAwLjEpOyB9XG4gICAgJjo6cGxhY2Vob2xkZXIgeyBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7IG9wYWNpdHk6IDAuNjsgfVxuICBgLFxuICBpbnB1dEVycjogY3NzYFxuICAgIGJvcmRlci1jb2xvcjogI2RjMjYyNiAhaW1wb3J0YW50O1xuICAgICY6Zm9jdXMgeyBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgyMjAsIDM4LCAzOCwgMC4xKSAhaW1wb3J0YW50OyB9XG4gIGAsXG4gIHNlbGVjdDogY3NzYFxuICAgIHdpZHRoOiAxMDAlO1xuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcbiAgICBwYWRkaW5nOiA5cHggMzJweCA5cHggMTJweDtcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHRyYW5zaXRpb246IGFsbCAuMnM7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAtd2Via2l0LWFwcGVhcmFuY2U6IG5vbmU7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoXCJkYXRhOmltYWdlL3N2Zyt4bWwsJTNDc3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgd2lkdGg9JzEyJyBoZWlnaHQ9JzEyJyB2aWV3Qm94PScwIDAgMTIgMTInJTNFJTNDcGF0aCBmaWxsPSclMjM0NzU1NjknIGQ9J002IDguNUwyIDQuNWg4eicvJTNFJTNDL3N2ZyUzRVwiKTtcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IHJpZ2h0IDEycHggY2VudGVyO1xuICAgICY6Zm9jdXMgeyBib3JkZXItY29sb3I6IHZhcigtLWJyYW5kLWJsdWUtbGlnaHQpOyBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgzNywgOTksIDIzNSwgMC4xKTsgfVxuICBgLFxuICB0ZXh0YXJlYTogY3NzYFxuICAgIHdpZHRoOiAxMDAlO1xuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcbiAgICBwYWRkaW5nOiA5cHggMTJweDtcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHRyYW5zaXRpb246IGFsbCAuMnM7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIHJlc2l6ZTogdmVydGljYWw7XG4gICAgbWluLWhlaWdodDogODBweDtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgICY6Zm9jdXMgeyBib3JkZXItY29sb3I6IHZhcigtLWJyYW5kLWJsdWUtbGlnaHQpOyBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgzNywgOTksIDIzNSwgMC4xKTsgfVxuICAgICY6OnBsYWNlaG9sZGVyIHsgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpOyBvcGFjaXR5OiAwLjY7IH1cbiAgYCxcbiAgZXJyOiBjc3NgXG4gICAgY29sb3I6ICNkYzI2MjY7XG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgbWFyZ2luOiAycHggMCAwIDA7XG4gIGAsXG4gIGhpbnQ6IGNzc2BcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgIG1hcmdpbjogMnB4IDAgMCAwO1xuICBgLFxuICBub3RlOiBjc3NgXG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgY29sb3I6IHZhcigtLWJyYW5kLWJsdWUpO1xuICAgIG1hcmdpbi10b3A6IDZweDtcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tYmctc2Vjb25kYXJ5KTtcbiAgICBwYWRkaW5nLWJvdHRvbTogNHB4O1xuICBgLFxuICBmb3RvQ29udGFpbmVyOiBjc3NgXG4gICAgZGlzcGxheTogZmxleDtcbiAgICBnYXA6IDE2cHg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy1zZWNvbmRhcnkpO1xuICAgIGJvcmRlcjogMXB4IGRhc2hlZCB2YXIoLS1ib3JkZXItYWNjZW50KTtcbiAgICBwYWRkaW5nOiAxNHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgYCxcbiAgZm90b1ByZXZJbWc6IGNzc2BcbiAgICB3aWR0aDogNzJweDtcbiAgICBoZWlnaHQ6IDcycHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyKTtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgb2JqZWN0LWZpdDogY292ZXI7XG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYCxcbiAgZm90b05vbmVJY29uOiBjc3NgXG4gICAgd2lkdGg6IDcycHg7XG4gICAgaGVpZ2h0OiA3MnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIGZvbnQtc2l6ZTogMjhweDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIGAsXG4gIGZvdG9GaWxlSW5wdXQ6IGNzc2BcbiAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgY29sb3I6IHZhcigtLXRleHQtc2Vjb25kYXJ5KTtcbiAgICAmOjpmaWxlLXNlbGVjdG9yLWJ1dHRvbiB7XG4gICAgICBmb250LWZhbWlseTogJ0ludGVyJywgc2Fucy1zZXJpZjtcbiAgICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBwYWRkaW5nOiA2cHggMTJweDtcbiAgICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuICAgICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgICAgY29sb3I6IHZhcigtLXRleHQtcHJpbWFyeSk7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICBtYXJnaW4tcmlnaHQ6IDEycHg7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4ycztcbiAgICAgIGJveC1zaGFkb3c6IDAgMXB4IDJweCByZ2JhKDAsMCwwLDAuMDUpO1xuICAgIH1cbiAgICAmOjpmaWxlLXNlbGVjdG9yLWJ1dHRvbjpob3ZlciB7XG4gICAgICBib3JkZXItY29sb3I6IHZhcigtLWJvcmRlci1hY2NlbnQpO1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tYmctcHJpbWFyeSk7XG4gICAgfVxuICBgLFxuICBmZWVkYmFjazogY3NzYFxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBib3R0b206IDE2cHg7XG4gICAgbGVmdDogMjRweDtcbiAgICByaWdodDogMjRweDtcbiAgICBwYWRkaW5nOiAxMnB4IDE4cHg7XG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiAxM3B4O1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgei1pbmRleDogOTk7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLDAsMCwwLjA4KTtcbiAgYCxcbiAgZmJPazogY3NzYFxuICAgIGJhY2tncm91bmQ6ICNmMGZkZjQ7XG4gICAgY29sb3I6ICMxNjY1MzQ7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2JiZjdkMDtcbiAgYCxcbiAgZmJFcnI6IGNzc2BcbiAgICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICAgIGNvbG9yOiAjOTkxYjFiO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNmZWNhY2E7XG4gIGAsXG4gIGZvb3RlcjogY3NzYFxuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgcGFkZGluZzogMTRweCAyNHB4O1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZmxleC1zaHJpbms6IDA7XG4gICAgZ2FwOiAxMnB4O1xuICAgIGJveC1zaGFkb3c6IDAgLTFweCAzcHggcmdiYSgwLDAsMCwwLjAzKTtcbiAgYCxcbiAgZnI6IGNzc2BkaXNwbGF5OiBmbGV4OyBnYXA6IDEwcHg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7YCxcbiAgYnRuOiBjc3NgXG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIHNhbnMtc2VyaWY7XG4gICAgZm9udC1zaXplOiAxM3B4O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgcGFkZGluZzogOXB4IDE2cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIHRyYW5zaXRpb246IGFsbCAuMnM7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBib3gtc2hhZG93OiAwIDFweCAycHggcmdiYSgwLDAsMCwwLjA1KTtcbiAgICAmOmRpc2FibGVkIHsgb3BhY2l0eTogLjU7IGN1cnNvcjogbm90LWFsbG93ZWQ7IGJveC1zaGFkb3c6IG5vbmU7IH1cbiAgYCxcbiAgYnRuUHJpbWFyeTogY3NzYFxuICAgIGJhY2tncm91bmQ6IHZhcigtLWJyYW5kLWJsdWUtbGlnaHQpO1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgICY6aG92ZXI6bm90KDpkaXNhYmxlZCl7IGJhY2tncm91bmQ6ICMxZDRlZDg7IH1cbiAgYCxcbiAgYnRuU2F2ZTogY3NzYFxuICAgIGJhY2tncm91bmQ6ICMxNjY1MzQ7XG4gICAgY29sb3I6ICNmZmZmZmY7XG4gICAgJjpob3Zlcjpub3QoOmRpc2FibGVkKXsgYmFja2dyb3VuZDogIzE0NTMyZDsgfVxuICBgLFxuICBidG5TZWNvbmQ6IGNzc2BcbiAgICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICAgIGJvcmRlci1jb2xvcjogI2RjMjYyNjtcbiAgICBjb2xvcjogI2RjMjYyNjtcbiAgICAmOmhvdmVyOm5vdCg6ZGlzYWJsZWQpeyBiYWNrZ3JvdW5kOiAjZmVmMmYyOyB9XG4gIGAsXG4gIGJ0bkdob3N0OiBjc3NgXG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWJvcmRlcik7XG4gICAgY29sb3I6IHZhcigtLXRleHQtc2Vjb25kYXJ5KTtcbiAgICAmOmhvdmVyOm5vdCg6ZGlzYWJsZWQpeyBiYWNrZ3JvdW5kOiB2YXIoLS1iZy1zZWNvbmRhcnkpOyBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTsgfVxuICBgLFxufVxuXG4vLyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbi8vIFBSSU1JVElWT1Ncbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gSW5wKHtcbiAgbGFiZWwsXG4gIGZrLFxuICBmcyxcbiAgZXJyLFxuICBvbkNoYW5nZSxcbiAgdHlwZSA9ICd0ZXh0JyxcbiAgcGxhY2Vob2xkZXIgPSAnJyxcbiAgcmVxdWlyZWQgPSBmYWxzZSxcbiAgaGludCA9ICcnLFxufToge1xuICBsYWJlbDogc3RyaW5nXG4gIGZrOiBrZXlvZiBGU1xuICBmczogRlNcbiAgZXJyOiBFcnJvcnNcbiAgb25DaGFuZ2U6IChmOiBrZXlvZiBGUywgdjogc3RyaW5nKSA9PiB2b2lkXG4gIHR5cGU/OiBzdHJpbmdcbiAgcGxhY2Vob2xkZXI/OiBzdHJpbmdcbiAgcmVxdWlyZWQ/OiBib29sZWFuXG4gIGhpbnQ/OiBzdHJpbmdcbn0pIHtcbiAgY29uc3QgZSA9IGVycltma11cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNzcz17cy5maWVsZH0+XG4gICAgICA8bGFiZWwgY3NzPXtzLmxhYmVsfT5cbiAgICAgICAge2xhYmVsfVxuICAgICAgICB7cmVxdWlyZWQgJiYgPHNwYW4gY3NzPXtzLnJlcX0+Kjwvc3Bhbj59XG4gICAgICA8L2xhYmVsPlxuICAgICAgPGlucHV0XG4gICAgICAgIGNzcz17W3MuaW5wdXQsIGUgJiYgcy5pbnB1dEVycl19XG4gICAgICAgIHR5cGU9e3R5cGV9XG4gICAgICAgIHZhbHVlPXtmc1tma119XG4gICAgICAgIHBsYWNlaG9sZGVyPXtwbGFjZWhvbGRlcn1cbiAgICAgICAgb25DaGFuZ2U9e2V2ID0+IG9uQ2hhbmdlKGZrLCBldi50YXJnZXQudmFsdWUpfVxuICAgICAgLz5cbiAgICAgIHtoaW50ICYmICFlICYmIDxwIGNzcz17cy5oaW50fT57aGludH08L3A+fVxuICAgICAge2UgJiYgPHAgY3NzPXtzLmVycn0+e2V9PC9wPn1cbiAgICA8L2Rpdj5cbiAgKVxufVxuXG5mdW5jdGlvbiBTZWwoe1xuICBsYWJlbCxcbiAgZmssXG4gIGZzLFxuICBlcnIsXG4gIG9uQ2hhbmdlLFxuICBvcHRzLFxuICByZXF1aXJlZCA9IGZhbHNlLFxuICBoaW50ID0gJycsXG59OiB7XG4gIGxhYmVsOiBzdHJpbmdcbiAgZms6IGtleW9mIEZTXG4gIGZzOiBGU1xuICBlcnI6IEVycm9yc1xuICBvbkNoYW5nZTogKGY6IGtleW9mIEZTLCB2OiBzdHJpbmcpID0+IHZvaWRcbiAgb3B0czogc3RyaW5nW11cbiAgcmVxdWlyZWQ/OiBib29sZWFuXG4gIGhpbnQ/OiBzdHJpbmdcbn0pIHtcbiAgY29uc3QgZSA9IGVycltma11cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNzcz17cy5maWVsZH0+XG4gICAgICA8bGFiZWwgY3NzPXtzLmxhYmVsfT5cbiAgICAgICAge2xhYmVsfVxuICAgICAgICB7cmVxdWlyZWQgJiYgPHNwYW4gY3NzPXtzLnJlcX0+Kjwvc3Bhbj59XG4gICAgICA8L2xhYmVsPlxuICAgICAgPHNlbGVjdCBjc3M9e1tzLnNlbGVjdCwgZSAmJiBzLmlucHV0RXJyXX0gdmFsdWU9e2ZzW2ZrXX0gb25DaGFuZ2U9e2V2ID0+IG9uQ2hhbmdlKGZrLCBldi50YXJnZXQudmFsdWUpfT5cbiAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIlwiPuKAlCBTZWxlY2Npb25hciDigJQ8L29wdGlvbj5cbiAgICAgICAge29wdHMubWFwKG8gPT4gKFxuICAgICAgICAgIDxvcHRpb24ga2V5PXtvfSB2YWx1ZT17b30+e299PC9vcHRpb24+XG4gICAgICAgICkpfVxuICAgICAgPC9zZWxlY3Q+XG4gICAgICB7aGludCAmJiAhZSAmJiA8cCBjc3M9e3MuaGludH0+e2hpbnR9PC9wPn1cbiAgICAgIHtlICYmIDxwIGNzcz17cy5lcnJ9PntlfTwvcD59XG4gICAgPC9kaXY+XG4gIClcbn1cblxuZnVuY3Rpb24gVHh0KHtcbiAgbGFiZWwsXG4gIGZrLFxuICBmcyxcbiAgZXJyLFxuICBvbkNoYW5nZSxcbiAgcGxhY2Vob2xkZXIgPSAnJyxcbiAgaGludCA9ICcnLFxufToge1xuICBsYWJlbDogc3RyaW5nXG4gIGZrOiBrZXlvZiBGU1xuICBmczogRlNcbiAgZXJyOiBFcnJvcnNcbiAgb25DaGFuZ2U6IChmOiBrZXlvZiBGUywgdjogc3RyaW5nKSA9PiB2b2lkXG4gIHBsYWNlaG9sZGVyPzogc3RyaW5nXG4gIGhpbnQ/OiBzdHJpbmdcbn0pIHtcbiAgY29uc3QgZSA9IGVycltma11cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNzcz17cy5maWVsZH0+XG4gICAgICA8bGFiZWwgY3NzPXtzLmxhYmVsfT57bGFiZWx9PC9sYWJlbD5cbiAgICAgIDx0ZXh0YXJlYVxuICAgICAgICBjc3M9e1tzLnRleHRhcmVhLCBlICYmIHMuaW5wdXRFcnJdfVxuICAgICAgICB2YWx1ZT17ZnNbZmtdfVxuICAgICAgICBwbGFjZWhvbGRlcj17cGxhY2Vob2xkZXJ9XG4gICAgICAgIG9uQ2hhbmdlPXtldiA9PiBvbkNoYW5nZShmaywgZXYudGFyZ2V0LnZhbHVlKX1cbiAgICAgIC8+XG4gICAgICB7aGludCAmJiAhZSAmJiA8cCBjc3M9e3MuaGludH0+e2hpbnR9PC9wPn1cbiAgICAgIHtlICYmIDxwIGNzcz17cy5lcnJ9PntlfTwvcD59XG4gICAgPC9kaXY+XG4gIClcbn1cblxuLy8g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyBQRVNUQcORQVNcbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gVGFiUGVyc29uYWwoe1xuICBmcyxcbiAgZXJyLFxuICBvbixcbiAgZm90b1ByZXZpZXcsXG4gIHNldEZvdG9QcmV2aWV3LFxuICBzZXRGb3RvRmlsZSxcbn06IHtcbiAgZnM6IEZTXG4gIGVycjogRXJyb3JzXG4gIG9uOiAoZjoga2V5b2YgRlMsIHY6IHN0cmluZykgPT4gdm9pZFxuICBmb3RvUHJldmlldzogc3RyaW5nIHwgbnVsbFxuICBzZXRGb3RvUHJldmlldzogUmVhY3QuRGlzcGF0Y2g8UmVhY3QuU2V0U3RhdGVBY3Rpb248c3RyaW5nIHwgbnVsbD4+XG4gIHNldEZvdG9GaWxlOiBSZWFjdC5EaXNwYXRjaDxSZWFjdC5TZXRTdGF0ZUFjdGlvbjxGaWxlIHwgbnVsbD4+XG59KSB7XG4gIGNvbnN0IGhhbmRsZUZvdG9DaGFuZ2UgPSAoZTogUmVhY3QuQ2hhbmdlRXZlbnQ8SFRNTElucHV0RWxlbWVudD4pID0+IHtcbiAgICBjb25zdCBmaWxlID0gZS50YXJnZXQuZmlsZXM/LlswXVxuICAgIGlmICghZmlsZSkgcmV0dXJuXG5cbiAgICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGZpbGUpXG4gICAgc2V0Rm90b1ByZXZpZXcocHJldiA9PiB7XG4gICAgICBpZiAocHJldikgVVJMLnJldm9rZU9iamVjdFVSTChwcmV2KVxuICAgICAgcmV0dXJuIHVybFxuICAgIH0pXG4gICAgc2V0Rm90b0ZpbGUoZmlsZSlcbiAgICBvbignRk9UTycsIGZpbGUubmFtZSlcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6ICc4cHgnIH19PlxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PlxuICAgICAgICAgIDxzcGFuPvCfk4sgSWRlbnRpZmljYWNpw7NuPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmczfT5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCJHcmFkb1wiIGZrPVwiR1JBRE9cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e0dSQURPU30gcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJBcGVsbGlkb1wiIGZrPVwiQVBFTExJRE9cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiR0FSQ8ONQVwiIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiTm9tYnJlc1wiIGZrPVwiTk9NQlJFU1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJKVUFOIENBUkxPU1wiIHJlcXVpcmVkIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkROSVwiIGZrPVwiRE5JXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwibnVtYmVyXCIgcGxhY2Vob2xkZXI9XCIyODEyMzQ1NlwiIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiQ0VcIiBmaz1cIkNFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwibnVtYmVyXCIgcGxhY2Vob2xkZXI9XCJDZSBTaW4gcHVudG9zXCIgLz5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCJHw6luZXJvXCIgZms9XCJHRU5FUk9cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e0dFTkVST1N9IHJlcXVpcmVkIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY3NzPXtzLnNlY30+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNzcz17cy5zZWNIfT48c3Bhbj7wn5O3IEZvdG88L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5mb3RvQ29udGFpbmVyfT5cbiAgICAgICAgICAgIHtmb3RvUHJldmlldyA/IChcbiAgICAgICAgICAgICAgPGltZyBzcmM9e2ZvdG9QcmV2aWV3fSBhbHQ9XCJQcmV2aWV3XCIgY3NzPXtzLmZvdG9QcmV2SW1nfSAvPlxuICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgPGRpdiBjc3M9e3MuZm90b05vbmVJY29ufT7wn5GkPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJmaWxlXCIgYWNjZXB0PVwiaW1hZ2UvKlwiIG9uQ2hhbmdlPXtoYW5kbGVGb3RvQ2hhbmdlfSBjc3M9e3MuZm90b0ZpbGVJbnB1dH0gLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICB7ZnMuRk9UTyAmJiAhZm90b1ByZXZpZXcgJiYgPHAgY3NzPXtzLmhpbnR9PkFyY2hpdm8gY2FyZ2Fkbzoge2ZzLkZPVE99PC9wPn1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfj6AgRGF0b3MgUGVyc29uYWxlczwvc3Bhbj48c3Bhbj7ilrI8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJGZWNoYSBkZSBOYWNpbWllbnRvXCIgZms9XCJGRUNIQV9OQUNcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJMdWdhciBkZSBOYWNpbWllbnRvXCIgZms9XCJMVUdBUl9OQUNcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiUHJvdmluY2lhIC8gUGHDrXNcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxJbnAgbGFiZWw9XCJEaXJlY2Npw7NuIGRlIFJlc2lkZW5jaWFcIiBmaz1cIkRJUl9SRVNJREVOQ0lBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkNhbGxlLCBuw7ptZXJvLCBsb2NhbGlkYWQsIHByb3ZpbmNpYVwiIC8+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIkVzdGFkbyBDaXZpbFwiIGZrPVwiRVNUQURPX0NJVklMXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtFU1RBRE9fQ0lWSUx9IC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY3NzPXtzLnNlY30+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNzcz17cy5zZWNIfT48c3Bhbj7wn5OeIENvbnRhY3RvPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIk5yby4gUE9DXCIgZms9XCJQT0NcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJudW1iZXJcIiBwbGFjZWhvbGRlcj1cIk7Dum1lcm8gaW50ZXJub1wiIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiQ2VsdWxhciBQYXJ0aWN1bGFyXCIgZms9XCJDRUxfUEFSVFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cIm51bWJlclwiIHBsYWNlaG9sZGVyPVwiRWo6IDExMjM0NTY3ODlcIiAvPlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkNlbHVsYXIgQWx0ZXJuYXRpdm8gLyBFbWVyZ2VuY2lhXCIgZms9XCJDRUxfQUxUXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwibnVtYmVyXCIgcGxhY2Vob2xkZXI9XCJFajogMTE5ODc2NTQzMlwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkNvcnJlbyBJbnN0aXR1Y2lvbmFsXCIgZms9XCJFTUFJTF9JTlNUXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZW1haWxcIiBwbGFjZWhvbGRlcj1cInVzdWFyaW9AZ2VuZGFybWVyaWEuZ292LmFyXCIgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJDb3JyZW8gUGFydGljdWxhclwiIGZrPVwiRU1BSUxfUEFSVFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImVtYWlsXCIgcGxhY2Vob2xkZXI9XCJ1c3VhcmlvQGVtYWlsLmNvbVwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY3NzPXtzLnNlY30+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNzcz17cy5zZWNIfT48c3Bhbj7wn5KNIERhdG9zIGRlbCBDw7NueXVnZTwvc3Bhbj48c3Bhbj7ilrI8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCLCv0Nhc2Fkby9hIGNvbiBQZXJzb25hbCBkZSBsYSBQcm9waWEgRnVlcnphP1wiIGZrPVwiQ1lHX1BST1BJQV9GVUVSWkFcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e1NJX05PfSAvPlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/Q2FzYWRvL2EgY29uIFBlcnNvbmFsIGRlIE90cmEgRnVlcnphP1wiIGZrPVwiQ1lHX09UUkFfRlVFUlpBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSV9OT30gLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICB7ZnMuQ1lHX1BST1BJQV9GVUVSWkEgPT09ICdTSScgJiYgKFxuICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgICAgIDxTZWwgbGFiZWw9XCJHcmFkbyBkZWwgQ8Ozbnl1Z2VcIiBmaz1cIkNZR19HUkFET1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17R1JBRE9TfSAvPlxuICAgICAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJBcGVsbGlkbyB5IE5vbWJyZSBkZWwgQ8Ozbnl1Z2VcIiBmaz1cIkNZR19BUEVMTElET1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJBcGVsbGlkbywgTm9tYnJlXCIgLz5cbiAgICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiRE5JIGRlbCBDw7NueXVnZVwiIGZrPVwiQ1lHX0ROSVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cIm51bWJlclwiIC8+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNzcz17cy5nMn0+XG4gICAgICAgICAgICAgICAgPElucCBsYWJlbD1cIlVuaWRhZCBkZSBSZXZpc3RhIGRlbCBDw7NueXVnZVwiIGZrPVwiQ1lHX1VOSURBRFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gLz5cbiAgICAgICAgICAgICAgICA8U2VsIGxhYmVsPVwiwr9Dw7NueXVnZSBwb3NlZSBBcHRpdHVkIGVuIEludGVsaWdlbmNpYT9cIiBmaz1cIkNZR19BUFRfSUNJQVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiUG9zZWUgb3RyYSBBcHRpdHVkIEVzcGVjaWFsICjCv2N1w6FsPylcIiBmaz1cIkNZR19PVFJBX0FQVFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJEZXNjcmliaXIgc2kgY29ycmVzcG9uZGVcIiAvPlxuICAgICAgICAgICAgPC8+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfkbYgSGlqb3M8L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nMn0+XG4gICAgICAgICAgICA8U2VsIGxhYmVsPVwiwr9UaWVuZSBoaWpvcz9cIiBmaz1cIkhJSk9TXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSV9OT30gLz5cbiAgICAgICAgICAgIHtmcy5ISUpPUyA9PT0gJ1NJJyAmJiA8SW5wIGxhYmVsPVwiQ2FudGlkYWQgZGUgSGlqb3NcIiBmaz1cIkNBTlRfSElKT1NcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJudW1iZXJcIiAvPn1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfkajigI3wn5Gp4oCN8J+RpyBGYW1pbGlhcmVzPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/RmFtaWxpYXIgY29uIFNpdHVhY2nDs24gRXNwZWNpYWw/XCIgZms9XCJGQU1fU0lUX0VTUFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICB7ZnMuRkFNX1NJVF9FU1AgPT09ICdTSScgJiYgPFNlbCBsYWJlbD1cIkdyYWRvIGRlIFBhcmVudGVzY29cIiBmaz1cIkZBTV9TSVRfUEFSRU5UXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtQQVJFTlRFU0NPU30gLz59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAge2ZzLkZBTV9TSVRfRVNQID09PSAnU0knICYmIDxUeHQgbGFiZWw9XCJEaWFnbsOzc3RpY28gZGVsIEZhbWlsaWFyXCIgZms9XCJGQU1fU0lUX0RJQUdcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiRGVzY3JpYmEgbGEgc2l0dWFjacOzblwiIC8+fVxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCLCv0ZhbWlsaWFyZXMgYSBDYXJnbz9cIiBmaz1cIkZBTV9DQVJHT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICB7ZnMuRkFNX0NBUkdPID09PSAnU0knICYmIDxTZWwgbGFiZWw9XCJHcmFkbyBkZSBQYXJlbnRlc2NvXCIgZms9XCJGQU1fQ0FSR09fUEFSXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtQQVJFTlRFU0NPU30gLz59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/RmFtaWxpYXJlcyBxdWUgQ29udml2ZW4/XCIgZms9XCJGQU1fQ09OVklWRU5cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e1NJX05PfSAvPlxuICAgICAgICAgICAge2ZzLkZBTV9DT05WSVZFTiA9PT0gJ1NJJyAmJiA8U2VsIGxhYmVsPVwiR3JhZG8gZGUgUGFyZW50ZXNjb1wiIGZrPVwiRkFNX0NPTlZJVkVOX1BBUlwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17UEFSRU5URVNDT1N9IC8+fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApXG59XG5cbmZ1bmN0aW9uIFRhYkluc3RpdHVjaW9uYWwoeyBmcywgZXJyLCBvbiB9OiB7IGZzOiBGUzsgZXJyOiBFcnJvcnM7IG9uOiAoZjoga2V5b2YgRlMsIHY6IHN0cmluZykgPT4gdm9pZCB9KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6ICc4cHgnIH19PlxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfj5vvuI8gQ2FyZ28geSBEZXN0aW5vPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkNhcmdvXCIgZms9XCJDQVJHT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJFajogSkVGRSBERSBTRUNDScOTTlwiIHJlcXVpcmVkIC8+XG4gICAgICAgICAgICA8U2VsIGxhYmVsPVwiVW5pZGFkIGRlIFJldmlzdGFcIiBmaz1cIlVOSURBRF9SRVZJU1RBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtVTklEQURfUkVWSVNUQX0gLz5cbiAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiVGllbXBvIGRlIFBlcm1hbmVuY2lhXCIgZms9XCJUSUVNUE9fREVfUEVSTUFORU5DSUFcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiNSBhw7Fvc1wiLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nMn0+XG4gICAgICAgICAgICA8VHh0IGxhYmVsPVwiRGVzdGlub3MgKHZhcmlvcyDigJMgaW5kaWNhciBmZWNoYXMpXCIgZms9XCJERVNUSU5PU1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJJbmRpcXVlIGRlc3Rpbm9zIGNvbiBmZWNoYSBkZSBpbmljaW9cIiBoaW50PVwiU2VwYXJlIG3Dumx0aXBsZXMgZGVzdGlub3MgcG9yIGNvbWFcIiAvPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6ICc4cHgnIH19PlxuICAgICAgICAgICAgICA8U2VsIGxhYmVsPVwiwr9Db21pc2nDs24gYWwgRXh0ZXJpb3I/XCIgZms9XCJDT01JU0lPTl9FWFRcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e1NJX05PfSAvPlxuICAgICAgICAgICAgICB7ZnMuQ09NSVNJT05fRVhUID09PSAnU0knICYmIDxJbnAgbGFiZWw9XCLCv0TDs25kZT9cIiBmaz1cIkRPTkRFX0NPTUlTSU9OXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIlBhw61zLCBvcmdhbmlzbW8sIHBlcsOtb2RvXCIgLz59XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfjpMgRXNjYWxhZsOzbiwgRXNwZWNpYWxpZGFkIGUgSW50ZWxpZ2VuY2lhPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIkVzY2FsYWbDs25cIiBmaz1cIkVTQ0FMQUZPTlwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17RVNDQUxBRk9ORVN9IC8+XG4gICAgICAgICAgICA8U2VsIGxhYmVsPVwiRXNwZWNpYWxpZGFkIChjw7NkaWdvKVwiIGZrPVwiRVNQRUNJQUxJREFEXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtFU1BFQ0lBTElEQURFU30gLz5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCJBcHRpdHVkXCIgZms9XCJBUFRJVFVEXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtBUFRJVFVERVN9IC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIkN1cnNvIGRlIEludGVsaWdlbmNpYSBJQ0lBXCIgZms9XCJDVVJTT19JQ0lBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtDVVJTT1NfSUNJQX0gLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJGZWNoYSBkZSBJbmNvcnBvcmFjacOzbiBhIGxhIEVzcGVjaWFsaWRhZFwiIGZrPVwiRkVDSEFfSU5DT1JQX0VTUFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiBoaW50PVwiU2UgZ3VhcmRhIGVuIGVsIGNhbXBvIGRlIGZlY2hhIGRlbCBsYXllclwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPFR4dCBsYWJlbD1cIkN1cnNvcyBSZWFsaXphZG9zIChjb24gZmVjaGFzIGRlIGZpbmFsaXphY2nDs24pXCIgZms9XCJDVVJTT1NcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiTGlzdGUgY2FkYSBjdXJzbyB5IHN1IGZlY2hhIGRlIGZpbmFsaXphY2nDs25cIiAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNzcz17cy5zZWN9PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjc3M9e3Muc2VjSH0+PHNwYW4+PHNwYW4+4pqW77iPIEFudGVjZWRlbnRlcyBMZWdhbGVzPC9zcGFuPjwvc3Bhbj48c3Bhbj7ilrI8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCLCv1RpZW5lIENhdXNhcyBKdWRpY2lhbGVzP1wiIGZrPVwiQ0FVU0FTX0pVRFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICB7ZnMuQ0FVU0FTX0pVRCA9PT0gJ1NJJyAmJiA8VHh0IGxhYmVsPVwiRGV0YWxsZSBkZSBDYXVzYXMgKG7Dum1lcm8sIGp1emdhZG8sIGNhcsOhdHVsYSlcIiBmaz1cIkRFVF9DQVVTQVNcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiTnJvLiBjYXVzYSwganV6Z2FkbywgY2Fyw6F0dWxhLCBldGMuXCIgLz59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/VGllbmUgQ2FzbyBkZSBHw6luZXJvP1wiIGZrPVwiQ0FTT19HRU5FUk9cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e1NJX05PfSAvPlxuICAgICAgICAgICAge2ZzLkNBU09fR0VORVJPID09PSAnU0knICYmIDxUeHQgbGFiZWw9XCJEZXRhbGxlIGRlbCBDYXNvIGRlIEfDqW5lcm9cIiBmaz1cIkRFVF9DQVNPX0dFTlwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJOcm8uIGFjdHVhY2nDs24sIGp1emdhZG8sIGRhdG9zIGRlbCBjYXNvXCIgLz59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIClcbn1cblxuZnVuY3Rpb24gVGFiQWRtaW5pc3RyYXRpdmEoeyBmcywgZXJyLCBvbiB9OiB7IGZzOiBGUzsgZXJyOiBFcnJvcnM7IG9uOiAoZjoga2V5b2YgRlMsIHY6IHN0cmluZykgPT4gdm9pZCB9KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6ICc4cHgnIH19PlxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfk4ogU2l0dWFjacOzbiBkZSBSZXZpc3RhPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIlNpdHVhY2nDs24gZGUgUmV2aXN0YVwiIGZrPVwiU0lUVUFDSU9OXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSVRVQUNJT05FU30gcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAnOHB4JyB9fT5cbiAgICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/UmVzdHJpY2Npw7NuIGRlIEFybWFtZW50bz9cIiBmaz1cIlJFU1RSX0FSTUFNRU5UT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICAgIHtmcy5SRVNUUl9BUk1BTUVOVE8gPT09ICdTSScgJiYgPFNlbCBsYWJlbD1cIlRpcG8gZGUgUmVzdHJpY2Npw7NuXCIgZms9XCJSRVNUUl9USVBPXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtSRVNUUl9USVBPfSAvPn1cbiAgICAgICAgICAgICAge2ZzLlJFU1RSX0FSTUFNRU5UTyA9PT0gJ1NJJyAmJiA8SW5wIGxhYmVsPVwiRGVzZGUgKFJlc3RyaWNjacOzbilcIiBmaz1cIlJFU1RSX0RFU0RFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+fVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY3NzPXtzLnNlY30+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNzcz17cy5zZWNIfT48c3Bhbj7wn5S0IFNhbmNpb25lczwvc3Bhbj48c3Bhbj7ilrI8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxTZWwgbGFiZWw9XCJUaXBvIGRlIFNhbmNpw7NuXCIgZms9XCJUSVBPX1NBTkNJT05cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IG9wdHM9e1NBTkNJT05FU30gLz5cbiAgICAgICAgICAgIHtmcy5USVBPX1NBTkNJT04gJiYgPFR4dCBsYWJlbD1cIkRldGFsbGUgZGUgU2FuY2lvbmVzXCIgZms9XCJERVRfU0FOQ0lPTlwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJOw7ptZXJvIGRlIGV4cGVkaWVudGUsIGZlY2hhcyB5IGRlc2NyaXBjacOzblwiIC8+fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNzcz17cy5zZWN9PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjc3M9e3Muc2VjSH0+PHNwYW4+8J+ThSBMaWNlbmNpYXM8L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8cCBjc3M9e3Mubm90ZX0+TEFPIOKAkyBMaWNlbmNpYSBBbnVhbCBPcmRpbmFyaWE8L3A+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkxBTyDigJMgRGVzZGVcIiBmaz1cIkxBT19ERVNERVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkxBTyDigJMgSGFzdGFcIiBmaz1cIkxBT19IQVNUQVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNzcz17cy5ub3RlfT5MRVgg4oCTIExpY2VuY2lhIEV4dHJhb3JkaW5hcmlhPC9wPlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJMRVgg4oCTIERlc2RlXCIgZms9XCJMRVhfREVTREVcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJMRVgg4oCTIEhhc3RhXCIgZms9XCJMRVhfSEFTVEFcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjc3M9e3Mubm90ZX0+TGljZW5jaWFzIEVzcGVjaWFsZXM8L3A+XG4gICAgICAgICAgPFNlbCBsYWJlbD1cIlRpcG8gZGUgTGljZW5jaWEgRXNwZWNpYWxcIiBmaz1cIkxJQ19FU1BFQ0lBTEVTXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtMSUNFTkNJQVNfRVNQfSAvPlxuICAgICAgICAgIHtmcy5MSUNfRVNQRUNJQUxFUyAmJiAoXG4gICAgICAgICAgICA8PlxuICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiRGVzZGVcIiBmaz1cIkxJQ0VOQ0lBU19FU1BfREVTREVcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICAgICAgPElucCBsYWJlbD1cIkhhc3RhXCIgZms9XCJMSUNFTkNJQVNfRVNQX0hBU1RBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICA8Lz5cbiAgICAgICAgICApfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNzcz17cy5zZWN9PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjc3M9e3Muc2VjSH0+PHNwYW4+8J+TnSBUcsOhbWl0ZXMgRXNwZWNpYWxlczwvc3Bhbj48c3Bhbj7ilrI8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDxkaXYgY3NzPXtzLnNlY0J9PlxuICAgICAgICAgIDxTZWwgbGFiZWw9XCLCv1Bvc2VlIFRyw6FtaXRlIGRlIFJldGlybz9cIiBmaz1cIlRSQU1JVEVfUkVUSVJPXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSV9OT30gLz5cbiAgICAgICAgICA8cCBjc3M9e3Mubm90ZX0+QVJUIOKAkyBBY2NpZGVudGUgZGUgVHJhYmFqbzwvcD5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nMn0+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiQVJUIOKAkyBEZXNkZVwiIGZrPVwiQVJUX0RFU0RFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiQVJUIOKAkyBIYXN0YVwiIGZrPVwiQVJUX0hBU1RBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY3NzPXtzLm5vdGV9PkRBRiAvIExhY3RhbmNpYSAvIEdyYXZpZGV6PC9wPlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmczfT5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJEQUYg4oCTIERlc2RlXCIgZms9XCJEQUZfREVTREVcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJMYWN0YW5jaWEg4oCTIERlc2RlXCIgZms9XCJMQUNUQU5DSUFfREVTREVcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHR5cGU9XCJkYXRlXCIgLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJHcmF2aWRleiDigJMgRGVzZGVcIiBmaz1cIkdSQVZJREVaX0RFU0RFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPElucCBsYWJlbD1cIkZlY2hhIFByb2JhYmxlIGRlIFBhcnRvXCIgZms9XCJGRUNIQV9QQVJUT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNzcz17cy5zZWN9PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjc3M9e3Muc2VjSH0+PHNwYW4+8J+UhCBBZ3JlZ2FjaW9uZXM8L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8cCBjc3M9e3Mubm90ZX0+QWdyZWdhZG8gYSBPdHJhIFVuaWRhZDwvcD5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nM30+XG4gICAgICAgICAgICA8U2VsIGxhYmVsPVwiwr9BZ3JlZ2FkbyBhIE90cmEgVW5pZGFkP1wiIGZrPVwiQUdSX09UUkFfVU5JREFEXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSV9OT30gLz5cbiAgICAgICAgICAgIHtmcy5BR1JfT1RSQV9VTklEQUQgPT09ICdTSScgJiYgKFxuICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgIDxJbnAgbGFiZWw9XCLCv0EgcXXDqSBVbmlkYWQ/XCIgZms9XCJBR1JfT1RSQV9ET05ERVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gcGxhY2Vob2xkZXI9XCJOb21icmUgZGUgbGEgdW5pZGFkXCIgLz5cbiAgICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiRmVjaGEgZGUgRmluYWxpemFjacOzblwiIGZrPVwiQUdSX09UUkFfRklOXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICAgICAgPElucCBsYWJlbD1cIk1lZGlhbnRlIE10b1wiIGZrPVwiQUdSX01UT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gLz5cbiAgICAgICAgICAgICAgPC8+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPHAgY3NzPXtzLm5vdGV9PkFncmVnYWRvIGEgbGEgVW5pZGFkIChkZXNkZSBvdHJhKTwvcD5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nM30+XG4gICAgICAgICAgICA8U2VsIGxhYmVsPVwiwr9BZ3JlZ2FkbyBhIGxhIFVuaWRhZD9cIiBmaz1cIkFHUl9FU1RBX1VOSURBRFwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gb3B0cz17U0lfTk99IC8+XG4gICAgICAgICAgICB7ZnMuQUdSX0VTVEFfVU5JREFEID09PSAnU0knICYmIChcbiAgICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiVW5pZGFkIGRlIFBlcnRlbmVuY2lhXCIgZms9XCJBR1JfRVNUQV9QRVJURU5FTkNJQVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gLz5cbiAgICAgICAgICAgICAgICA8SW5wIGxhYmVsPVwiRmVjaGEgZGUgRmluYWxpemFjacOzblwiIGZrPVwiQUdSX0VTVEFfRklOXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICAgICAgPElucCBsYWJlbD1cIk1lZGlhbnRlIE10b1wiIGZrPVwiQUdSX01UT1wiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gLz5cbiAgICAgICAgICAgICAgPC8+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPHAgY3NzPXtzLm5vdGV9PlNvbGljaXR1ZCBwb3IgQ2FtYmlvIGRlIERlc3Rpbm88L3A+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgPFNlbCBsYWJlbD1cIsK/UmVhbGl6w7MgU29saWNpdHVkP1wiIGZrPVwiU09MX0NBTUJJT19ERVNUXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBvcHRzPXtTSV9OT30gLz5cbiAgICAgICAgICAgIHtmcy5TT0xfQ0FNQklPX0RFU1QgPT09ICdTSScgJiYgKFxuICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJFc3RhZG8gZGUgbGEgU29saWNpdHVkXCIgZms9XCJTT0xfRVNUQURPXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkVuIHRyw6FtaXRlIC8gQXByb2JhZG/igKZcIiAvPlxuICAgICAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJGZWNoYSBkZSBsYSBTb2xpY2l0dWRcIiBmaz1cIlNPTF9GRUNIQVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJNZWRpYW50ZSBOcm8gZGUgRXhwZWRpZW50ZVwiIGZrPVwiTlJPX0VYUEVESUVOVEVcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IC8+XG4gICAgICAgICAgICAgIDwvPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjc3M9e3Muc2VjfT5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY3NzPXtzLnNlY0h9PjxzcGFuPvCfj6UgSW5mb3JtYWNpw7NuIE1pbGl0YXIgU2FuaXRhcmlhPC9zcGFuPjxzcGFuPuKWsjwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBjc3M9e3Muc2VjQn0+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzN9PlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIk5yby4gRXhwZWRpZW50ZVwiIGZrPVwiU0FOX05ST19BQ1RVQUNJT05cIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiRmVjaGEgZGUgSW5pY2lvXCIgZms9XCJTQU5fRkVDSEFfSU5JXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiRmVjaGEgZGUgQ2llcnJlXCIgZms9XCJTQU5fRkVDSEFfQ0lFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjc3M9e3MuZzJ9PlxuICAgICAgICAgICAgPFR4dCBsYWJlbD1cIkRpYWduw7NzdGljb1wiIGZrPVwiU0FOX0RJQUdOT1NUSUNPXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkRpYWduw7NzdGljbyBvIGRlc2NyaXBjacOzblwiIC8+XG4gICAgICAgICAgICA8VHh0IGxhYmVsPVwiw5psdGltYSBEaWxpZ2VuY2lhXCIgZms9XCJTQU5fVUxUX0RJTElHXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkRlc2NyaXBjacOzbiBkZSBsYSDDumx0aW1hIGFjdHVhY2nDs25cIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNzcz17cy5zZWN9PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjc3M9e3Muc2VjSH0+PHNwYW4+8J+Xgu+4jyBJbmZvcm1hY2nDs24gQWRtaW5pc3RyYXRpdmE8L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nM30+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiTnJvLiBFeHBlZGllbnRlXCIgZms9XCJBRE1fTlJPX0VYUFRFXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSAvPlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkZlY2hhIGRlIEluaWNpb1wiIGZrPVwiQURNX0ZFQ0hBX0lOSVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgICAgPElucCBsYWJlbD1cIkZlY2hhIGRlIENpZXJyZVwiIGZrPVwiQURNX0ZFQ0hBX0NJRVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxUeHQgbGFiZWw9XCJDYXLDoXR1bGEgZGVsIEhlY2hvXCIgZms9XCJBRE1fQ0FSQVRVTEFcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiQ2Fyw6F0dWxhIGRlbCBleHBlZGllbnRlIGFkbWluaXN0cmF0aXZvXCIgLz5cbiAgICAgICAgICAgIDxUeHQgbGFiZWw9XCLDmmx0aW1hIERpbGlnZW5jaWFcIiBmaz1cIkFETV9VTFRfRElMSUdcIiBmcz17ZnN9IGVycj17ZXJyfSBvbkNoYW5nZT17b259IHBsYWNlaG9sZGVyPVwiRGVzY3JpcGNpw7NuIGRlIGxhIMO6bHRpbWEgYWN0dWFjacOzblwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY3NzPXtzLnNlY30+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNzcz17cy5zZWNIfT48c3Bhbj7imqDvuI8gSW5mb3JtYWNpw7NuIERpc2NpcGxpbmFyaWE8L3NwYW4+PHNwYW4+4payPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICA8ZGl2IGNzcz17cy5zZWNCfT5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5nM30+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiTnJvLiBFeHBlZGllbnRlXCIgZms9XCJESVNDX05ST19FWFBURVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gLz5cbiAgICAgICAgICAgIDxJbnAgbGFiZWw9XCJGZWNoYSBkZSBJbmljaW9cIiBmaz1cIkRJU0NfRkVDSEFfSU5JXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSB0eXBlPVwiZGF0ZVwiIC8+XG4gICAgICAgICAgICA8SW5wIGxhYmVsPVwiRmVjaGEgZGUgQ2llcnJlXCIgZms9XCJESVNDX0ZFQ0hBX0NJRVwiIGZzPXtmc30gZXJyPXtlcnJ9IG9uQ2hhbmdlPXtvbn0gdHlwZT1cImRhdGVcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY3NzPXtzLmcyfT5cbiAgICAgICAgICAgIDxUeHQgbGFiZWw9XCJDYXLDoXR1bGEgZGVsIEhlY2hvXCIgZms9XCJESVNDX0NBUkFUVUxBXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkNhcsOhdHVsYSBkZWwgZXhwZWRpZW50ZSBkaXNjaXBsaW5hcmlvXCIgLz5cbiAgICAgICAgICAgIDxUeHQgbGFiZWw9XCLDmmx0aW1hIERpbGlnZW5jaWFcIiBmaz1cIkRJU0NfVUxUX0RJTElHXCIgZnM9e2ZzfSBlcnI9e2Vycn0gb25DaGFuZ2U9e29ufSBwbGFjZWhvbGRlcj1cIkRlc2NyaXBjacOzbiBkZSBsYSDDumx0aW1hIGFjdHVhY2nDs25cIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApXG59XG5cbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gRU5Ww41PIEFMIEZFQVRVUkUgTEFZRVJcbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuYXN5bmMgZnVuY3Rpb24gdXBsb2FkQXR0YWNobWVudCh1cmw6IHN0cmluZywgb2JqZWN0SWQ6IG51bWJlciwgZmlsZTogRmlsZSwgdG9rZW4/OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgYXR0YWNobWVudFVybCA9IGAke3VybC5yZXBsYWNlKC9cXC8kLywgJycpfS8ke29iamVjdElkfS9hZGRBdHRhY2htZW50YFxuXG4gIGNvbnN0IGZvcm0gPSBuZXcgRm9ybURhdGEoKVxuICBmb3JtLmFwcGVuZCgnZicsICdqc29uJylcbiAgZm9ybS5hcHBlbmQoJ2F0dGFjaG1lbnQnLCBmaWxlLCBmaWxlLm5hbWUpXG4gIGlmICh0b2tlbikgZm9ybS5hcHBlbmQoJ3Rva2VuJywgdG9rZW4pXG5cbiAgY29uc29sZS5sb2coJ/Cfk7cgRW52aWFuZG8gZm90byBhOicsIGF0dGFjaG1lbnRVcmwpXG5cbiAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYXR0YWNobWVudFVybCwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGJvZHk6IGZvcm0sXG4gIH0pXG5cbiAgdHlwZSBBZGRBdHRhY2htZW50UmVzcG9uc2UgPSB7XG4gICAgYWRkQXR0YWNobWVudFJlc3VsdD86IHtcbiAgICAgIHN1Y2Nlc3M/OiBib29sZWFuXG4gICAgICBvYmplY3RJZD86IG51bWJlclxuICAgICAgZ2xvYmFsSWQ/OiBzdHJpbmdcbiAgICAgIGVycm9yPzogeyBkZXNjcmlwdGlvbj86IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9XG4gICAgfVxuICAgIGVycm9yPzogeyBtZXNzYWdlPzogc3RyaW5nOyBkZXRhaWxzPzogc3RyaW5nW10gfVxuICB9XG5cbiAgY29uc3QganNvbjogQWRkQXR0YWNobWVudFJlc3BvbnNlIHwgbnVsbCA9IGF3YWl0IHJlcy5qc29uKCkuY2F0Y2goKF86IHVua25vd24pOiBBZGRBdHRhY2htZW50UmVzcG9uc2UgfCBudWxsID0+IG51bGwpXG4gIGNvbnNvbGUubG9nKCfwn5O3IFJlc3B1ZXN0YSBmb3RvOicsIGpzb24pXG5cbiAgaWYgKGpzb24/LmVycm9yKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGpzb24uZXJyb3IubWVzc2FnZSA/PyBKU09OLnN0cmluZ2lmeShqc29uLmVycm9yKSlcbiAgfVxuXG4gIGNvbnN0IHIgPSBqc29uPy5hZGRBdHRhY2htZW50UmVzdWx0XG4gIGlmICghcikgdGhyb3cgbmV3IEVycm9yKCdFbCBzZXJ2aWRvciBubyBkZXZvbHZpw7MgYWRkQXR0YWNobWVudFJlc3VsdCBhbCBzdWJpciBsYSBmb3RvLicpXG4gIGlmICghci5zdWNjZXNzKSB0aHJvdyBuZXcgRXJyb3Ioci5lcnJvcj8uZGVzY3JpcHRpb24gPz8gci5lcnJvcj8ubWVzc2FnZSA/PyAnRXJyb3IgYWwgc3ViaXIgbGEgZm90byBjb21vIGFkanVudG8uJylcbn1cblxuYXN5bmMgZnVuY3Rpb24gc3VibWl0RkwodXJsOiBzdHJpbmcsIGZzOiBGUywgdG9rZW4/OiBzdHJpbmcsIGZvdG9GaWxlPzogRmlsZSB8IG51bGwpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgdG9BcmNEYXRlID0gKGQ6IHN0cmluZykgPT4gKGQgPyBuZXcgRGF0ZShgJHtkfVQwMDowMDowMGApLmdldFRpbWUoKSA6IG51bGwpXG4gIGNvbnN0IGpvaW5QYXJ0cyA9ICguLi5wYXJ0czogQXJyYXk8c3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZD4pID0+XG4gICAgcGFydHMuZmlsdGVyKCh2KTogdiBpcyBzdHJpbmcgPT4gISF2ICYmIHYudHJpbSgpICE9PSAnJykuam9pbignIHwgJykgfHwgbnVsbFxuICBjb25zdCByYW5nZVRleHQgPSAoZnJvbT86IHN0cmluZywgdG8/OiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCBhID0gZnJvbT8udHJpbSgpXG4gICAgY29uc3QgYiA9IHRvPy50cmltKClcbiAgICBpZiAoYSAmJiBiKSByZXR1cm4gYCR7YX0gYSAke2J9YFxuICAgIHJldHVybiBhIHx8IGIgfHwgbnVsbFxuICB9XG5cbiAgY29uc3QgYXR0cnM6IFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0ge1xuICAgIEdSQURPOiBmcy5HUkFETyB8fCBudWxsLFxuICAgIEFQRUxMSURPOiBmcy5BUEVMTElETyB8fCBudWxsLFxuICAgIE5PTUJSRVM6IGZzLk5PTUJSRVMgfHwgbnVsbCxcbiAgICBETkk6IGZzLkROSSB8fCBudWxsLFxuICAgIENFOiBmcy5DRSB8fCBudWxsLFxuICAgIENBUkdPOiBmcy5DQVJHTyB8fCBudWxsLFxuICAgIFVOSURBRF9ERV9SRVZJU1RBOiBmcy5VTklEQURfUkVWSVNUQSB8fCBudWxsLFxuICAgIEdFTkVSTzogZnMuR0VORVJPIHx8IG51bGwsXG4gICAgRElSRUNDSU9OX0RFX1JFU0lERU5DSUE6IGZzLkRJUl9SRVNJREVOQ0lBIHx8IG51bGwsXG4gICAgRkVDSEFfREVfTkFDSU1JRU5UTzogdG9BcmNEYXRlKGZzLkZFQ0hBX05BQyksXG4gICAgTFVHQVJfREVfTkFDSU1JRU5UTzogZnMuTFVHQVJfTkFDIHx8IG51bGwsXG4gICAgRVNDQUxBRk9OOiBmcy5FU0NBTEFGT04gfHwgbnVsbCxcbiAgICBFU1BFQ0lBTElEQUQ6IGZzLkVTUEVDSUFMSURBRCB8fCBudWxsLFxuICAgIEFQVElUVUQ6IGZzLkFQVElUVUQgfHwgbnVsbCxcbiAgICBDVVJTT19ERV9JTlRFTElHRU5DSUE6IGZzLkNVUlNPX0lDSUEgfHwgbnVsbCxcbiAgICBDVVJTT1NfUkVBTElaQURPUzogZnMuQ1VSU09TIHx8IG51bGwsXG4gICAgREVTVElOT1M6IGZzLkRFU1RJTk9TIHx8IG51bGwsXG4gICAgQ09NSVNJT05fQUxfRVhURVJJT1I6IGZzLkNPTUlTSU9OX0VYVCB8fCBudWxsLFxuICAgIE5ST19ERV9QT0M6IGZzLlBPQyB8fCBudWxsLFxuICAgIE5ST19ERV9DRUxVTEFSX1BBUlRJQ1VMQVI6IGZzLkNFTF9QQVJUIHx8IG51bGwsXG4gICAgTlJPX0RFX0NFTFVMQVJfX0FMVEVSTkFUSVZPX0VNRTogZnMuQ0VMX0FMVCB8fCBudWxsLFxuICAgIENPUlJFT19FTEVDVFJPTklDT19JTlNUSVRVQ0lPTkE6IGZzLkVNQUlMX0lOU1QgfHwgbnVsbCxcbiAgICBDT1JSRU9fRUxFQ1RST05JQ09fUEFSVElDVUxBUjogZnMuRU1BSUxfUEFSVCB8fCBudWxsLFxuICAgIENBVVNBU19KVURJQ0lBTEVTOiBmcy5DQVVTQVNfSlVEIHx8IG51bGwsXG4gICAgQ0FTT19ERV9HRU5FUk86IGZzLkNBU09fR0VORVJPIHx8IG51bGwsXG4gICAgU0lUVUFDSU9OX0RFX1JFVklTVEE6IGZzLlNJVFVBQ0lPTiB8fCBudWxsLFxuICAgIFJFU1RSSUNDSU9OX0RFX0FSTUFNRU5UTzogZnMuUkVTVFJfQVJNQU1FTlRPIHx8IG51bGwsXG4gICAgU0FOQ0lPTkVTOiBmcy5USVBPX1NBTkNJT04gfHwgbnVsbCxcbiAgICBMQU86IHJhbmdlVGV4dChmcy5MQU9fREVTREUsIGZzLkxBT19IQVNUQSksXG4gICAgTEVYOiByYW5nZVRleHQoZnMuTEVYX0RFU0RFLCBmcy5MRVhfSEFTVEEpLFxuICAgIExJQ0VOQ0lBX0VTUEVDSUFMRVM6IGZzLkxJQ19FU1BFQ0lBTEVTIHx8IG51bGwsXG4gICAgUE9TRUVfVFJBTUlURV9ERV9SRVRJUk86IGZzLlRSQU1JVEVfUkVUSVJPIHx8IG51bGwsXG4gICAgQVJUOiByYW5nZVRleHQoZnMuQVJUX0RFU0RFLCBmcy5BUlRfSEFTVEEpLFxuICAgIERBRjogZnMuREFGX0RFU0RFIHx8IG51bGwsXG4gICAgTEFDVEFOQ0lBOiBmcy5MQUNUQU5DSUFfREVTREUgfHwgbnVsbCxcbiAgICBHUkFWSURFWjogZnMuR1JBVklERVpfREVTREUgfHwgbnVsbCxcbiAgICBBR1JFR0FET19PVFJBX1VOSURBRDogZnMuQUdSX09UUkFfVU5JREFEIHx8IG51bGwsXG4gICAgQUdSRUdBRE9fQV9MQV9VTklEQUQ6IGZzLkFHUl9FU1RBX1VOSURBRCB8fCBudWxsLFxuICAgIFJFQUxJWk9fU09MSUNJVFVEX1BPUl9DQU1CSU9fREVfREVTVElOTzogZnMuU09MX0NBTUJJT19ERVNUIHx8IG51bGwsXG4gICAgSU5GT1JNQUNJT05fTUlMSVRBUl9TQU5JVEFSSUE6IGpvaW5QYXJ0cyhcbiAgICAgIGZzLlNBTl9OUk9fQUNUVUFDSU9OICYmIGBOcm86ICR7ZnMuU0FOX05ST19BQ1RVQUNJT059YCxcbiAgICAgIGZzLlNBTl9GRUNIQV9JTkkgJiYgYEluaWNpbzogJHtmcy5TQU5fRkVDSEFfSU5JfWAsXG4gICAgICBmcy5TQU5fRkVDSEFfQ0lFICYmIGBDaWVycmU6ICR7ZnMuU0FOX0ZFQ0hBX0NJRX1gLFxuICAgICAgZnMuU0FOX0RJQUdOT1NUSUNPICYmIGBEeDogJHtmcy5TQU5fRElBR05PU1RJQ099YCxcbiAgICAgIGZzLlNBTl9VTFRfRElMSUcgJiYgYMOabHRpbWEgZGlsaWdlbmNpYTogJHtmcy5TQU5fVUxUX0RJTElHfWAsXG4gICAgKSxcbiAgICBJTkZPUk1BQ0lPTl9BRE1JTklTVFJBVElWQTogam9pblBhcnRzKFxuICAgICAgZnMuQURNX05ST19FWFBURSAmJiBgTnJvIGV4cHRlOiAke2ZzLkFETV9OUk9fRVhQVEV9YCxcbiAgICAgIGZzLkFETV9GRUNIQV9JTkkgJiYgYEluaWNpbzogJHtmcy5BRE1fRkVDSEFfSU5JfWAsXG4gICAgICBmcy5BRE1fRkVDSEFfQ0lFICYmIGBDaWVycmU6ICR7ZnMuQURNX0ZFQ0hBX0NJRX1gLFxuICAgICAgZnMuQURNX0NBUkFUVUxBICYmIGBDYXLDoXR1bGE6ICR7ZnMuQURNX0NBUkFUVUxBfWAsXG4gICAgICBmcy5BRE1fVUxUX0RJTElHICYmIGDDmmx0aW1hIGRpbGlnZW5jaWE6ICR7ZnMuQURNX1VMVF9ESUxJR31gLFxuICAgICksXG4gICAgSU5GT1JNQUNJT05fRElTQ0lQTElOQVJJQTogam9pblBhcnRzKFxuICAgICAgZnMuRElTQ19OUk9fRVhQVEUgJiYgYE5ybyBleHB0ZTogJHtmcy5ESVNDX05ST19FWFBURX1gLFxuICAgICAgZnMuRElTQ19GRUNIQV9JTkkgJiYgYEluaWNpbzogJHtmcy5ESVNDX0ZFQ0hBX0lOSX1gLFxuICAgICAgZnMuRElTQ19GRUNIQV9DSUUgJiYgYENpZXJyZTogJHtmcy5ESVNDX0ZFQ0hBX0NJRX1gLFxuICAgICAgZnMuRElTQ19DQVJBVFVMQSAmJiBgQ2Fyw6F0dWxhOiAke2ZzLkRJU0NfQ0FSQVRVTEF9YCxcbiAgICAgIGZzLkRJU0NfVUxUX0RJTElHICYmIGDDmmx0aW1hIGRpbGlnZW5jaWE6ICR7ZnMuRElTQ19VTFRfRElMSUd9YCxcbiAgICApLFxuICAgIEVTVEFET19DSVZJTDogZnMuRVNUQURPX0NJVklMIHx8IG51bGwsXG4gICAgQ0FTQURPX0NPTl9QRVJTT05BTF9ERV9MQV9QUk9QSUFfRlVFUlpBOiBmcy5DWUdfUFJPUElBX0ZVRVJaQSB8fCBudWxsLFxuICAgIEdSQURPX0RFTF9DT05ZVUdFOiBmcy5DWUdfR1JBRE8gfHwgbnVsbCxcbiAgICBBUEVMTElET19ZX05PTUJSRV9ERUxfQ09OWVVHRTogZnMuQ1lHX0FQRUxMSURPIHx8IG51bGwsXG4gICAgRE5JX0RFTF9DT05ZVUdFOiBmcy5DWUdfRE5JIHx8IG51bGwsXG4gICAgVU5JREFEX0RFX1JFVklTVEFfREVMX0NPTllVR0U6IGZzLkNZR19VTklEQUQgfHwgbnVsbCxcbiAgICBFTF9DT05ZVUdFX1BPU0VFX0xBX0FQVElUVURfRVNQOiBmcy5DWUdfQVBUX0lDSUEgfHwgbnVsbCxcbiAgICBQT1NFRV9PVFJBX0FQVElUVURfRVNQRUNJQUw6IGZzLkNZR19PVFJBX0FQVCB8fCBudWxsLFxuICAgIENBU0FET19DT05fUEVSU09OQUxfREVfT1RSQV9fRlU6IGZzLkNZR19PVFJBX0ZVRVJaQSB8fCBudWxsLFxuICAgIEhJSk9TOiBmcy5ISUpPUyB8fCBudWxsLFxuICAgIEZBTUlMSUFSX0NPTl9TSVRVQUNJT05fRVNQRUNJQUw6IGZzLkZBTV9TSVRfRVNQIHx8IG51bGwsXG4gICAgRkFNSUxJQVJFU19BX0NBUkdPOiBmcy5GQU1fQ0FSR08gfHwgbnVsbCxcbiAgICBGQU1JTElBUkVTX1FVRV9DT05WSVZFTjogZnMuRkFNX0NPTlZJVkVOIHx8IG51bGwsXG4gICAgRkVDSEFfREVfSU5DT1JQT1JBQ0lPTl9BX0xBX0VTUDogdG9BcmNEYXRlKGZzLkZFQ0hBX0lOQ09SUF9FU1ApLFxuICAgIEZPVE86IGZzLkZPVE8gfHwgbnVsbCxcbiAgfVxuXG4gIGNvbnN0IGNsZWFuID0gT2JqZWN0LmZyb21FbnRyaWVzKE9iamVjdC5lbnRyaWVzKGF0dHJzKS5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSBudWxsICYmIHYgIT09ICcnKSlcbiAgY29uc3QgYm9keVBhcmFtczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICBhZGRzOiBKU09OLnN0cmluZ2lmeShbeyBhdHRyaWJ1dGVzOiBjbGVhbiB9XSksXG4gICAgZjogJ2pzb24nLFxuICB9XG4gIGlmICh0b2tlbikgYm9keVBhcmFtcy50b2tlbiA9IHRva2VuXG5cbiAgY29uc3QgYXBpVXJsID0gYCR7dXJsLnJlcGxhY2UoL1xcLyQvLCAnJyl9L2FwcGx5RWRpdHNgXG4gIGNvbnNvbGUubG9nKCfwn5SXIEVudmlhbmRvIGE6JywgYXBpVXJsKVxuICBjb25zb2xlLmxvZygn8J+TpCBQYXlsb2FkOicsIGNsZWFuKVxuXG4gIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGFwaVVybCwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoYm9keVBhcmFtcyksXG4gICAgaGVhZGVyczoge1xuICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQnLFxuICAgIH0sXG4gIH0pXG5cbiAgdHlwZSBBcHBseUVkaXRzUmVzcG9uc2UgPSB7XG4gICAgYWRkUmVzdWx0cz86IEFycmF5PHsgc3VjY2VzczogYm9vbGVhbjsgb2JqZWN0SWQ/OiBudW1iZXIgfCBzdHJpbmc7IGdsb2JhbElkPzogc3RyaW5nOyBlcnJvcj86IHsgZGVzY3JpcHRpb24/OiBzdHJpbmc7IG1lc3NhZ2U/OiBzdHJpbmcgfSB9PlxuICAgIGVycm9yPzogeyBtZXNzYWdlPzogc3RyaW5nIH1cbiAgfVxuXG4gIGNvbnN0IGpzb246IEFwcGx5RWRpdHNSZXNwb25zZSB8IG51bGwgPSBhd2FpdCByZXMuanNvbigpLmNhdGNoKChfOiB1bmtub3duKTogQXBwbHlFZGl0c1Jlc3BvbnNlIHwgbnVsbCA9PiBudWxsKVxuICBjb25zb2xlLmxvZygn8J+TpSBSZXNwdWVzdGE6JywganNvbilcblxuICBpZiAoanNvbj8uZXJyb3IpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoanNvbi5lcnJvci5tZXNzYWdlID8/IEpTT04uc3RyaW5naWZ5KGpzb24uZXJyb3IpKVxuICB9XG4gIGNvbnN0IHIgPSBqc29uPy5hZGRSZXN1bHRzPy5bMF1cbiAgaWYgKCFyKSB0aHJvdyBuZXcgRXJyb3IoJ0VsIHNlcnZpZG9yIG5vIGRldm9sdmnDsyBhZGRSZXN1bHRzLicpXG4gIGlmICghci5zdWNjZXNzKSB0aHJvdyBuZXcgRXJyb3Ioci5lcnJvcj8uZGVzY3JpcHRpb24gPz8gci5lcnJvcj8ubWVzc2FnZSA/PyAnRXJyb3IgYWwgaW5zZXJ0YXInKVxuXG4gIGlmIChmb3RvRmlsZSkge1xuICAgIGNvbnN0IG9iamVjdElkID0gdHlwZW9mIHIub2JqZWN0SWQgPT09ICdudW1iZXInID8gci5vYmplY3RJZCA6IE51bWJlcihyLm9iamVjdElkKVxuICAgIGlmICghTnVtYmVyLmlzRmluaXRlKG9iamVjdElkKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdFbCByZWdpc3RybyBzZSBjcmXDsywgcGVybyBlbCBzZXJ2aWRvciBubyBkZXZvbHZpw7Mgb2JqZWN0SWQgcGFyYSBhZGp1bnRhciBsYSBmb3RvLicpXG4gICAgfVxuICAgIGF3YWl0IHVwbG9hZEF0dGFjaG1lbnQodXJsLCBvYmplY3RJZCwgZm90b0ZpbGUsIHRva2VuKVxuICB9XG59XG5cbi8vIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gV0lER0VUIFBSSU5DSVBBTFxuLy8g4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5pbnRlcmZhY2UgQ29uZmlnIHtcbiAgZmVhdHVyZUxheWVyVXJsPzogc3RyaW5nXG59XG5cbmNvbnN0IFdpZGdldCA9IChwcm9wczogQWxsV2lkZ2V0UHJvcHM8Q29uZmlnPikgPT4ge1xuICBjb25zb2xlLmxvZygnQ29uZmlndXJhY2nDs24gcmVjaWJpZGE6JywgcHJvcHMuY29uZmlnKVxuICBjb25zdCBmbFVybCA9ICdodHRwczovL3BvcnRhbGdpcy5nbmEuZ29iLmFyL3NlcnZlci9yZXN0L3NlcnZpY2VzL2NhcmdhX2RhdG9zX2RwdG9fcHJveWVjdG8vRmVhdHVyZVNlcnZlci8wJ1xuXG4gIGNvbnN0IFt0YWIsIHNldFRhYl0gPSB1c2VTdGF0ZTxUYWI+KCdwZXJzb25hbCcpXG4gIGNvbnN0IFtmcywgc2V0RnNdID0gdXNlU3RhdGU8RlM+KEVNUFRZKVxuICBjb25zdCBbZXJyLCBzZXRFcnJdID0gdXNlU3RhdGU8RXJyb3JzPih7fSlcbiAgY29uc3QgW2J1c3ksIHNldEJ1c3ldID0gdXNlU3RhdGUoZmFsc2UpXG4gIGNvbnN0IFtmYiwgc2V0RmJdID0gdXNlU3RhdGU8eyB0eXBlOiAnc3VjY2VzcycgfCAnZXJyb3InOyBtc2c6IHN0cmluZyB9IHwgbnVsbD4obnVsbClcbiAgY29uc3QgW2ZvdG9QcmV2aWV3LCBzZXRGb3RvUHJldmlld10gPSB1c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKVxuICBjb25zdCBbZm90b0ZpbGUsIHNldEZvdG9GaWxlXSA9IHVzZVN0YXRlPEZpbGUgfCBudWxsPihudWxsKVxuXG4gIGNvbnN0IG9uID0gdXNlQ2FsbGJhY2soKGZpZWxkOiBrZXlvZiBGUywgdmFsdWU6IHN0cmluZykgPT4ge1xuICAgIHNldEZzKHAgPT4gKHsgLi4ucCwgW2ZpZWxkXTogdmFsdWUgfSkpXG4gICAgc2V0RXJyKHAgPT4ge1xuICAgICAgY29uc3QgbiA9IHsgLi4ucCB9XG4gICAgICBkZWxldGUgbltmaWVsZF1cbiAgICAgIHJldHVybiBuXG4gICAgfSlcbiAgfSwgW10pXG5cbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgc2V0Rm90b1ByZXZpZXcocHJldiA9PiB7XG4gICAgICAgIGlmIChwcmV2KSBVUkwucmV2b2tlT2JqZWN0VVJMKHByZXYpXG4gICAgICAgIHJldHVybiBudWxsXG4gICAgICB9KVxuICAgIH1cbiAgfSwgW10pXG5cbiAgY29uc3QgdmFsaWRhdGUgPSAoKTogRXJyb3JzID0+IHtcbiAgICBjb25zdCBlOiBFcnJvcnMgPSB7fVxuICAgIGlmICghZnMuR1JBRE8pIGUuR1JBRE8gPSAnR3JhZG8gZXMgb2JsaWdhdG9yaW8uJ1xuICAgIGlmICghZnMuQVBFTExJRE8pIGUuQVBFTExJRE8gPSAnQXBlbGxpZG8gZXMgb2JsaWdhdG9yaW8uJ1xuICAgIGlmICghZnMuTk9NQlJFUykgZS5OT01CUkVTID0gJ05vbWJyZXMgZXMgb2JsaWdhdG9yaW8uJ1xuICAgIGlmICghZnMuRE5JKSBlLkROSSA9ICdETkkgZXMgb2JsaWdhdG9yaW8uJ1xuICAgIGlmICghZnMuR0VORVJPKSBlLkdFTkVSTyA9ICdHw6luZXJvIGVzIG9ibGlnYXRvcmlvLidcbiAgICBpZiAoIWZzLkNBUkdPKSBlLkNBUkdPID0gJ0NhcmdvIGVzIG9ibGlnYXRvcmlvLidcbiAgICBpZiAoIWZzLlVOSURBRF9SRVZJU1RBKSBlLlVOSURBRF9SRVZJU1RBID0gJ1VuaWRhZCBkZSBSZXZpc3RhIGVzIG9ibGlnYXRvcmlhLidcbiAgICBpZiAoIWZzLkVTQ0FMQUZPTikgZS5FU0NBTEFGT04gPSAnRXNjYWxhZsOzbiBlcyBvYmxpZ2F0b3Jpby4nXG4gICAgaWYgKCFmcy5TSVRVQUNJT04pIGUuU0lUVUFDSU9OID0gJ1NpdHVhY2nDs24gZGUgUmV2aXN0YSBlcyBvYmxpZ2F0b3JpYS4nXG5cbiAgICBjb25zdCBudW1GbGRzOiAoa2V5b2YgRlMpW10gPSBbJ0ROSScsICdDRScsICdQT0MnLCAnQ0VMX1BBUlQnLCAnQ0VMX0FMVCcsICdDWUdfRE5JJ11cbiAgICBmb3IgKGNvbnN0IGYgb2YgbnVtRmxkcykge1xuICAgICAgaWYgKGZzW2ZdICYmICEvXlxcZCskLy50ZXN0KGZzW2ZdKSkgZVtmXSA9ICdTb2xvIG7Dum1lcm9zLidcbiAgICB9XG5cbiAgICBjb25zdCBlbWFpbFJlID0gL15bXlxcc0BdK0BbXlxcc0BdK1xcLlteXFxzQF0rJC9cbiAgICBpZiAoZnMuRU1BSUxfSU5TVCAmJiAhZW1haWxSZS50ZXN0KGZzLkVNQUlMX0lOU1QpKSBlLkVNQUlMX0lOU1QgPSAnRW1haWwgaW52w6FsaWRvLidcbiAgICBpZiAoZnMuRU1BSUxfUEFSVCAmJiAhZW1haWxSZS50ZXN0KGZzLkVNQUlMX1BBUlQpKSBlLkVNQUlMX1BBUlQgPSAnRW1haWwgaW52w6FsaWRvLidcbiAgICBzZXRFcnIoZSlcbiAgICByZXR1cm4gZVxuICB9XG5cbiAgY29uc3QgY2xlYXIgPSAoKSA9PiB7XG4gICAgc2V0RnMoRU1QVFkpXG4gICAgc2V0RXJyKHt9KVxuICAgIHNldEZiKG51bGwpXG4gICAgc2V0VGFiKCdwZXJzb25hbCcpXG4gICAgc2V0Rm90b1ByZXZpZXcocHJldiA9PiB7XG4gICAgICBpZiAocHJldikgVVJMLnJldm9rZU9iamVjdFVSTChwcmV2KVxuICAgICAgcmV0dXJuIG51bGxcbiAgICB9KVxuICAgIHNldEZvdG9GaWxlKG51bGwpXG4gIH1cblxuICBjb25zdCBzYXZlID0gYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHZhbGlkYXRpb24gPSB2YWxpZGF0ZSgpXG4gICAgaWYgKE9iamVjdC5rZXlzKHZhbGlkYXRpb24pLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHBlcnNGOiAoa2V5b2YgRlMpW10gPSBbJ0dSQURPJywgJ0FQRUxMSURPJywgJ05PTUJSRVMnLCAnRE5JJywgJ0NFJywgJ0dFTkVSTycsICdFTUFJTF9JTlNUJywgJ0VNQUlMX1BBUlQnLCAnUE9DJywgJ0NFTF9QQVJUJywgJ0NFTF9BTFQnXVxuICAgICAgY29uc3QgaW5zdEY6IChrZXlvZiBGUylbXSA9IFsnQ0FSR08nLCAnVU5JREFEX1JFVklTVEEnLCAnRVNDQUxBRk9OJ11cbiAgICAgIGlmIChPYmplY3Qua2V5cyh2YWxpZGF0aW9uKS5zb21lKGYgPT4gcGVyc0YuaW5jbHVkZXMoZiBhcyBrZXlvZiBGUykpKSBzZXRUYWIoJ3BlcnNvbmFsJylcbiAgICAgIGVsc2UgaWYgKE9iamVjdC5rZXlzKHZhbGlkYXRpb24pLnNvbWUoZiA9PiBpbnN0Ri5pbmNsdWRlcyhmIGFzIGtleW9mIEZTKSkpIHNldFRhYignaW5zdGl0dWNpb25hbCcpXG4gICAgICBlbHNlIHNldFRhYignYWRtaW5pc3RyYXRpdmUnKVxuICAgICAgc2V0RmIoeyB0eXBlOiAnZXJyb3InLCBtc2c6ICdIYXkgZXJyb3JlcyBlbiBlbCBmb3JtdWxhcmlvLiBSZXZpc2UgbG9zIGNhbXBvcyBtYXJjYWRvcy4nIH0pXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoIWZsVXJsKSB7XG4gICAgICBzZXRGYih7IHR5cGU6ICdlcnJvcicsIG1zZzogJ0Vycm9yOiBVUkwgZGVsIEZlYXR1cmUgTGF5ZXIgbm8gY29uZmlndXJhZGEuJyB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgc2V0QnVzeSh0cnVlKVxuICAgIHNldEZiKG51bGwpXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNlc3Npb24gPSBTZXNzaW9uTWFuYWdlci5nZXRJbnN0YW5jZSgpLmdldE1haW5TZXNzaW9uKClcbiAgICAgIGlmICghc2Vzc2lvbiB8fCAhc2Vzc2lvbi50b2tlbikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ05vIGhheSBzZXNpw7NuIGFjdGl2YSBkZSBBcmNHSVMuJylcbiAgICAgIH1cbiAgICAgIGF3YWl0IHN1Ym1pdEZMKGZsVXJsLCBmcywgc2Vzc2lvbi50b2tlbiwgZm90b0ZpbGUpXG4gICAgICBzZXRGYih7IHR5cGU6ICdzdWNjZXNzJywgbXNnOiAn4pyFIFJlZ2lzdHJvIGd1YXJkYWRvIGV4aXRvc2FtZW50ZS4nIH0pXG4gICAgICBzZXRUaW1lb3V0KGNsZWFyLCAyNTAwKVxuICAgIH0gY2F0Y2ggKGV4OiB1bmtub3duKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCfinYwgRXJyb3IgY29tcGxldG86JywgZXgpXG4gICAgICBjb25zdCBlcnJvck1zZyA9IGV4IGluc3RhbmNlb2YgRXJyb3IgPyBleC5tZXNzYWdlIDogU3RyaW5nKGV4KVxuICAgICAgc2V0RmIoeyB0eXBlOiAnZXJyb3InLCBtc2c6IGDinYwgRXJyb3IgYWwgZ3VhcmRhcjogJHtlcnJvck1zZ31gIH0pXG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldEJ1c3koZmFsc2UpXG4gICAgfVxuICB9XG5cbiAgY29uc3QgUEVSU19FUlIgPSBbJ0dSQURPJywgJ0FQRUxMSURPJywgJ05PTUJSRVMnLCAnRE5JJywgJ0NFJywgJ0dFTkVSTycsICdFTUFJTF9JTlNUJywgJ0VNQUlMX1BBUlQnLCAnUE9DJywgJ0NFTF9QQVJUJywgJ0NFTF9BTFQnXVxuICBjb25zdCBJTlNUX0VSUiA9IFsnQ0FSR08nLCAnVU5JREFEX1JFVklTVEEnLCAnRVNDQUxBRk9OJ11cbiAgY29uc3QgaGFzRSA9IChmaWVsZHM6IHN0cmluZ1tdKSA9PiBmaWVsZHMuc29tZShmID0+ICEhKGVyciBhcyBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+KVtmXSlcbiAgY29uc3QgdGFiQ2ZnID0gW1xuICAgIHsgaWQ6ICdwZXJzb25hbCcgYXMgVGFiLCBsYWJlbDogJ/CfkaQgRGF0b3MgUGVyc29uYWxlcycsIGhhc0VycjogaGFzRShQRVJTX0VSUikgfSxcbiAgICB7IGlkOiAnaW5zdGl0dWNpb25hbCcgYXMgVGFiLCBsYWJlbDogJ/Cfj5vvuI8gSW5zdGl0dWNpb25hbCcsIGhhc0VycjogaGFzRShJTlNUX0VSUikgfSxcbiAgICB7IGlkOiAnYWRtaW5pc3RyYXRpdmUnIGFzIFRhYiwgbGFiZWw6ICfwn5OLIEFkbWluaXN0cmF0aXZhJywgaGFzRXJyOiBoYXNFKE9iamVjdC5rZXlzKGVycikuZmlsdGVyKGYgPT4gIVBFUlNfRVJSLmluY2x1ZGVzKGYpICYmICFJTlNUX0VSUi5pbmNsdWRlcyhmKSkpIH0sXG4gIF1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgY3NzPXtzLndpZGdldH0+XG4gICAgICA8ZGl2IGNzcz17cy5oZWFkZXJ9PlxuICAgICAgICA8ZGl2IGNzcz17cy5oaWNvbn0+R05BPC9kaXY+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgxIGNzcz17cy5odGl0bGV9PlJlZ2lzdHJvIGRlIFBlcnNvbmFsPC9oMT5cbiAgICAgICAgICA8ZGl2IGNzcz17cy5oc3VifT5TaXN0ZW1hIGRlIEdlc3Rpw7NuIOKAkyBEcHRvLiBQcm95ZWN0bzwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8bmF2IGNzcz17cy50YWJzfSByb2xlPVwidGFibGlzdFwiPlxuICAgICAgICB7dGFiQ2ZnLm1hcCh0ID0+IChcbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICBrZXk9e3QuaWR9XG4gICAgICAgICAgICByb2xlPVwidGFiXCJcbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY3NzPXtbcy50YWIsIHRhYiA9PT0gdC5pZCAmJiBzLnRhYkFjdGl2ZSwgdC5oYXNFcnIgJiYgcy50YWJFcnJdfVxuICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2V0VGFiKHQuaWQpfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt0LmxhYmVsfSB7dC5oYXNFcnIgJiYgPHNwYW4gY3NzPXtzLnRhYkJhZGdlfT4hPC9zcGFuPn1cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgKSl9XG4gICAgICA8L25hdj5cblxuICAgICAgPGRpdiBjc3M9e3MuYm9keX0+XG4gICAgICAgIHt0YWIgPT09ICdwZXJzb25hbCcgJiYgKFxuICAgICAgICAgIDxUYWJQZXJzb25hbFxuICAgICAgICAgICAgZnM9e2ZzfVxuICAgICAgICAgICAgZXJyPXtlcnJ9XG4gICAgICAgICAgICBvbj17b259XG4gICAgICAgICAgICBmb3RvUHJldmlldz17Zm90b1ByZXZpZXd9XG4gICAgICAgICAgICBzZXRGb3RvUHJldmlldz17c2V0Rm90b1ByZXZpZXd9XG4gICAgICAgICAgICBzZXRGb3RvRmlsZT17c2V0Rm90b0ZpbGV9XG4gICAgICAgICAgLz5cbiAgICAgICAgKX1cbiAgICAgICAge3RhYiA9PT0gJ2luc3RpdHVjaW9uYWwnICYmIDxUYWJJbnN0aXR1Y2lvbmFsIGZzPXtmc30gZXJyPXtlcnJ9IG9uPXtvbn0gLz59XG4gICAgICAgIHt0YWIgPT09ICdhZG1pbmlzdHJhdGl2ZScgJiYgPFRhYkFkbWluaXN0cmF0aXZhIGZzPXtmc30gZXJyPXtlcnJ9IG9uPXtvbn0gLz59XG4gICAgICA8L2Rpdj5cblxuICAgICAge2ZiICYmIChcbiAgICAgICAgPGRpdiBjc3M9e1tzLmZlZWRiYWNrLCBmYi50eXBlID09PSAnc3VjY2VzcycgPyBzLmZiT2sgOiBzLmZiRXJyXX0+XG4gICAgICAgICAge2ZiLm1zZ31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuXG4gICAgICA8ZGl2IGNzcz17cy5mb290ZXJ9PlxuICAgICAgICA8YnV0dG9uIGNzcz17W3MuYnRuLCBzLmJ0blNlY29uZF19IG9uQ2xpY2s9e2NsZWFyfSBkaXNhYmxlZD17YnVzeX0gdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgIPCfl5HvuI8gTGltcGlhciBGb3JtdWxhcmlvXG4gICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgIDxkaXYgY3NzPXtzLmZyfT5cbiAgICAgICAgICB7dGFiICE9PSAncGVyc29uYWwnICYmIChcbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgY3NzPXtbcy5idG4sIHMuYnRuR2hvc3RdfVxuICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldFRhYih0YWIgPT09ICdhZG1pbmlzdHJhdGl2ZScgPyAnaW5zdGl0dWNpb25hbCcgOiAncGVyc29uYWwnKX1cbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAg4oaQIEFudGVyaW9yXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICApfVxuXG4gICAgICAgICAge3RhYiAhPT0gJ2FkbWluaXN0cmF0aXZlJyA/IChcbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgY3NzPXtbcy5idG4sIHMuYnRuUHJpbWFyeV19XG4gICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRUYWIodGFiID09PSAncGVyc29uYWwnID8gJ2luc3RpdHVjaW9uYWwnIDogJ2FkbWluaXN0cmF0aXZlJyl9XG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIFNpZ3VpZW50ZSDihpJcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICA8YnV0dG9uIGNzcz17W3MuYnRuLCBzLmJ0blNhdmVdfSBvbkNsaWNrPXtzYXZlfSBkaXNhYmxlZD17YnVzeX0gdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICB7YnVzeSA/ICfij7MgR3VhcmRhbmRv4oCmJyA6ICfwn5K+IEd1YXJkYXIgcmVnaXN0cm8nfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgKVxufVxuXG5leHBvcnQgZGVmYXVsdCBXaWRnZXRcbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9