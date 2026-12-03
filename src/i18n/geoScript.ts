import { ES_COUNTRIES } from "./config";

// Zona horaria -> país. Sirve cuando el servidor no recibe el país por IP
// (desarrollo local, hosting sin esa cabecera) y funciona sin enviar datos a nadie.
const TZ: Record<string, string> = {
  "America/Bogota": "CO", "America/Lima": "PE", "America/Santiago": "CL", "America/Punta_Arenas": "CL",
  "America/Caracas": "VE", "America/La_Paz": "BO", "America/Guayaquil": "EC", "America/Montevideo": "UY",
  "America/Asuncion": "PY", "America/Buenos_Aires": "AR", "America/Guatemala": "GT", "America/Tegucigalpa": "HN",
  "America/El_Salvador": "SV", "America/Managua": "NI", "America/Costa_Rica": "CR", "America/Panama": "PA",
  "America/Havana": "CU", "America/Santo_Domingo": "DO", "America/Puerto_Rico": "PR", "America/Sao_Paulo": "BR",
  "America/Manaus": "BR", "America/Bahia": "BR", "America/Fortaleza": "BR", "America/Recife": "BR",
  "Europe/Madrid": "ES", "Atlantic/Canary": "ES", "Africa/Ceuta": "ES",
  "America/Mexico_City": "MX", "America/Cancun": "MX", "America/Merida": "MX", "America/Monterrey": "MX",
  "America/Matamoros": "MX", "America/Chihuahua": "MX", "America/Ciudad_Juarez": "MX", "America/Ojinaga": "MX",
  "America/Mazatlan": "MX", "America/Bahia_Banderas": "MX", "America/Hermosillo": "MX", "America/Tijuana": "MX",
};

// Se ejecuta antes del primer pintado. Solo actúa si la persona no eligió idioma a mano
// (cookie "lang") y el servidor no supo su país (cookie "ctry").
const body = `
try{
  var c=document.cookie;
  if(/(?:^|;\\s*)lang=/.test(c)) return;
  var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
  var cc=TZ[tz]; if(!cc) return;
  if(/(?:^|;\\s*)ctry=/.test(c)) return;
  document.cookie="ctry="+cc+"; path=/; max-age=2592000; samesite=lax";
  if(location.pathname==="/" && ES.indexOf(cc)>-1) location.replace("/es");
}catch(e){}
`;

export const geoScript = `(function(TZ,ES){${body}})(${JSON.stringify(TZ)},${JSON.stringify([...ES_COUNTRIES])});`;
