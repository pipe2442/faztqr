export type WifiSecurity = "WPA" | "WEP" | "nopass";

export interface WifiData {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

/** Escapa los caracteres especiales del formato WIFI: (\ ; , : "). */
export function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/** Agrega https:// si el usuario no incluyó un esquema. Devuelve "" si está vacío. */
export function formatUrl(input: string): string {
  const value = input.trim();
  if (!value) return "";
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(value) || /^(mailto|tel|sms):/i.test(value)) {
    return value;
  }
  return `https://${value}`;
}

/** WIFI:T:<tipo>;S:<ssid>;P:<password>;H:<true|false>;; — "" si falta el SSID. */
export function formatWifi({ ssid, password, security, hidden }: WifiData): string {
  if (!ssid) return "";
  const pass = security === "nopass" ? "" : escapeWifi(password);
  return `WIFI:T:${security};S:${escapeWifi(ssid)};P:${pass};H:${hidden};;`;
}

/** https://wa.me/<numero>?text=<mensaje> — "" si no hay dígitos en el número. */
export function formatWhatsApp(countryCode: string, phone: string, message: string): string {
  const digits = `${countryCode}${phone}`.replace(/\D/g, "");
  if (!phone.replace(/\D/g, "")) return "";
  const text = message.trim();
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
