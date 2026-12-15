import { useEffect } from "react";

/** Chat de Auryia (LeadConnector / GoHighLevel).
 *
 * Se inyecta desde el navegador, nunca en el renderizado del servidor, para
 * no bloquear la carga de la página. El script se añade al final del <body>
 * una única vez: si ya existe (navegación entre páginas, HMR en local o
 * recargas) no se vuelve a insertar.
 */

const WIDGET_ID = "6b210039997a66bd18a4d50c";
const LOADER_SRC = "https://widgets.leadconnectorhq.com/loader.js";
const RESOURCES_URL = "https://widgets.leadconnectorhq.com/chat-widget/loader.js";

export function AuryiaChat() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.querySelector(`script[data-widget-id="${WIDGET_ID}"]`)) return;

    const script = document.createElement("script");
    script.src = LOADER_SRC;
    script.async = true;
    script.dataset.resourcesUrl = RESOURCES_URL;
    script.dataset.widgetId = WIDGET_ID;

    document.body.appendChild(script);

    // Sin limpieza: el widget debe sobrevivir a la navegación entre páginas.
  }, []);

  return null;
}
