import { parseTemplate } from "../utils.js";

export class ProjectItem extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    this.setup(shadow);
  }

  async setup(shadow) {
    const fragment = await parseTemplate(import.meta.resolve("./template.html"));
    fragment.querySelector('#name').innerHTML = this.name;
    fragment.querySelector('#description').innerHTML = this.description;
    fragment.querySelector('#repo').setAttribute('href', this.repo);

    if (!this.demo) {
      fragment.querySelector('#demo').parentElement.remove();
    } else {
      fragment.querySelector('#demo').setAttribute('href', this.demo);
    }

    shadow.appendChild(fragment.cloneNode(true));
  }

  get name() {
    return this.getAttribute("name") ?? "[name goes here]";
  }

  get repo() {
    return this.getAttribute("repo") ?? "[repo url goes here]";
  }

  get demo() {
    return this.getAttribute("demo") ?? "";
  }

  get description() {
    return this.getAttribute("description") ?? "[description goes here]";
  }
}
