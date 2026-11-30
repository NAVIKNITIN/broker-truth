const key = "coding-broker-truth";
const logEl = document.getElementById("log");
const input = document.getElementById("note");
const items = JSON.parse(localStorage.getItem(key) || "[]");

function render() {
  logEl.innerHTML = items
    .map((row) => "<li>" + row.when + " — <strong>" + row.text + "</strong></li>")
    .join("") || "<li>Nothing yet. Use the form.</li>";
}

function add(text) {
  const t = String(text || "").trim();
  if (!t) return;
  items.unshift({ text: t, when: new Date().toLocaleString("en-IN") });
  localStorage.setItem(key, JSON.stringify(items.slice(0, 40)));
  input.value = "";
  render();
}

document.getElementById("go").addEventListener("submit", (e) => {
  e.preventDefault();
  add(input.value);
});
document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => add(btn.dataset.sample));
});
render();
