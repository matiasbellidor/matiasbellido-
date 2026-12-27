/* Deja inerte la cara oculta de la tarjeta. El React 18 de Next no conoce `inert`: con true no lo escribe en el HTML
   y con "" sí. Los tipos de Next (react/experimental) lo piden booleano, de ahí el cast. */
export function inertWhen(hidden: boolean) {
  return hidden ? { inert: "" as unknown as boolean, "aria-hidden": true } : {};
}
