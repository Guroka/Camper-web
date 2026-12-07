<!-- VIBE:BEGIN -->
> [!IMPORTANT]
> This project is connected to AI Studio. Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on AI Studio's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to AI Studio and show up in
> the editor, so keep the branch in a working state.
<!-- VIBE:END -->

<## Reglas del proyecto (web real de Camper Experience Menorca)
- Texto visible en español de España, segunda persona, frases cortas.
- Un único CTA: "Solicitar reserva", con el mismo texto en toda la web.
- Mobile first. El chat va abajo a la derecha y no puede tapar el CTA ni la barra móvil.
- Nunca inventes datos: precios, cifras, nombres, NIF, direcciones o textos legales.
  Si falta un dato, deja un TODO visible en el código y avísame.
- No uses imágenes generadas con IA. Solo fotos reales del negocio.
- Haz un commit por fase. No reescribas el historial de git.
- Al terminar cada tarea, ejecuta `npm run build` y `npm run lint` y dime qué falla.
