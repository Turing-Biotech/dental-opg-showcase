import { render } from "@solidjs/web";
import App from "./App";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root container #root is missing");
}

render(() => <App />, root);
root.removeAttribute("aria-busy");
