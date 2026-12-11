export type Review = {
  name: string;
  text: string;
  /** Fecha de la reseña, si la tenemos confirmada. Si falta, no se muestra nada. */
  date?: string;
  /** Aclaración bajo la reseña (por ejemplo, si es una traducción). */
  note?: string;
};

// Reseñas reales de Google. Los nombres son los que aparecen en Google.
export const REVIEWS: Review[] = [
  {
    name: "Kutty_Rose",
    text: "Mi pareja y yo reservamos la furgoneta durante 9 días en agosto. ¡Era una furgoneta fantástica, muy bien equipada, acogedora y cómoda! Rubén es un anfitrión estupendo que da muchos consejos útiles sobre la isla y es muy atento. ¡Lo recomendamos encarecidamente! El precio del alquiler también es inmejorable. Gracias de nuevo por su hospitalidad y amabilidad; sin duda volveremos a utilizar sus servicios cuando regresemos.",
    // TODO: sustituir por el texto original en francés cuando lo tengamos.
    note: "Traducida por Google",
  },
  {
    name: "Idoya Rey",
    text: "Siempre existe cierto temor con las empresas de alquiler de vehículos. Que si tratan de quedarse con la fianza, que si te acusan de ciertos rayones que ya tenía vehículo... hasta que llegas a Camper Expierence [sic] Menorca. Es todo lo contrario. Intentan que disfrutes todo lo posible y que confíes en que no habrá trampas ante cualquier eventualidad. Además te cuidan durante todo el viaje con información detallada de recorridos, lugares para ducharse e incluso advertencias si la meteorología de complica. Sus furgos son tremendamente acogedoras, como un hogar sobre ruedas, que cuidamos como si fuera nuestro. Estoy segura de que repetiremos.",
  },
  {
    name: "Maria Zamora",
    text: "Nos encantó recorrer la isla en furgo de Camper Experience Menorca. Los dueños majísimos y super atentos y a la furgo no le faltaba detalle. Tuvimos un problema con el agua y vinieron para arreglarla. Muy pendientes de que estuviéramos bien y nos dijeron un montón de recomendaciones. Si volvemos por la zona, ¡repetiremos seguro!",
  },
];
