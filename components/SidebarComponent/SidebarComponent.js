import { parseTemplate } from "../utils.js";

export class SidebarComponent extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    this.setup(shadow);
  }

  async setup(shadow) {
    const fragment = await parseTemplate(import.meta.resolve("./template.html"));
    fragment.querySelector('#' + this.active).classList.add('active');
    shadow.appendChild(fragment.cloneNode(true));
  }

  get active() {
    return location.pathname.slice(1) || 'home';
  }
}
