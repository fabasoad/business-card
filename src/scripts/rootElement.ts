// The entry points render into the element with id "app", which both
// index.html and 404.html provide. Fail loudly at startup if it is
// missing instead of crashing on a null dereference later.
export default function getRootElement(): HTMLElement {
  const element: HTMLElement | null = document.getElementById('app')
  if (element == null) {
    throw new Error('Root element with id "app" was not found in the document')
  }
  return element
}
