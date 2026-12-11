export function createTitle(txt: string, type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"): HTMLHeadingElement {
  const element = document.createElement(type);
  element.textContent = txt;
  return element;
}
