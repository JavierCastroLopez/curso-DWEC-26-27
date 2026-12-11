export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4"): HTMLHeadingElement {
  const element = document.createElement(type);
  element.textContent = text;
  return element;
}
