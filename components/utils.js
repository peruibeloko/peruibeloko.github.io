export async function parseTemplate(path) {
  const src = await fetch(path).then((r) => r.text())
  const doc = new DOMParser().parseFromString(src, "text/html");
  return doc.querySelector('template').content;
}