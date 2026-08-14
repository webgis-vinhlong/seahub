const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

function classList() {
  return { add() {}, remove() {}, toggle() {} };
}

const nodes = new Map();
function element(id = "") {
  if (!nodes.has(id)) {
    nodes.set(id, {
      id,
      innerHTML: "",
      textContent: "",
      hidden: false,
      style: {},
      dataset: {},
      classList: classList(),
      querySelector() { return null; },
      querySelectorAll() { return []; }
    });
  }
  return nodes.get(id);
}

["page-root", "eyebrow", "page-title", "sidebar", "modal", "modal-content", "toast", "clock"].forEach(element);
const modalCard = element("modal-card");
const documentMock = {
  body: { classList: classList(), style: {} },
  getElementById: element,
  querySelector(selector) { return selector === ".modal-card" ? modalCard : null; },
  querySelectorAll() { return []; },
  addEventListener() {},
  createElement() { return { style: {}, click() {}, remove() {} }; }
};
const storage = {};
const context = {
  console,
  document: documentMock,
  window: { addEventListener() {}, scrollTo() {}, open() { return null; }, QRCode: null },
  location: { hash: "", search: "" },
  history: { replaceState() {} },
  navigator: {},
  localStorage: { getItem: key => storage[key] || null, setItem: (key, value) => { storage[key] = value; } },
  Intl, Date, Math, JSON, URLSearchParams, structuredClone,
  URL: { createObjectURL() { return "blob:test"; }, revokeObjectURL() {} },
  Blob: function Blob() {},
  setInterval() {},
  setTimeout(callback) { callback(); },
  clearTimeout() {}
};

vm.createContext(context);
vm.runInContext(fs.readFileSync("app.js", "utf8"), context);

assert.equal((element("page-root").innerHTML.match(/class="mission-node"/g) || []).length, 6, "Dashboard must show six mission nodes");

for (let id = 1; id <= 6; id += 1) {
  context.navigate(`mission${id}`, false);
  const page = element("page-root").innerHTML;
  assert.equal((page.match(/class="stage-card"/g) || []).length, 5, `NV${id} must show five pipeline stages`);
  assert.equal((page.match(/class="command-tile"/g) || []).length, 6, `NV${id} must show six data domains`);
  assert.ok(!page.includes("undefined"), `NV${id} must not render undefined values`);
  context.openMission(id);
  assert.equal((element("modal-content").innerHTML.match(/data-modal-tab/g) || []).length, 4, `NV${id} popup must show four tabs`);
}

for (const key of ["climate", "water", "oyster", "micro", "raft", "economy"]) {
  context.openEntity(key);
  const popup = element("modal-content").innerHTML;
  assert.ok((popup.match(/class="popup-metric"/g) || []).length >= 8, `${key} popup must expose at least eight metrics`);
  assert.ok(!popup.includes("undefined"), `${key} popup must not render undefined values`);
}

context.navigate("sensors", false);
assert.match(element("page-root").innerHTML, /Streaming telemetry/);
assert.match(element("page-root").innerHTML, /Research graph/);

context.navigate("reports", false);
assert.ok((element("page-root").innerHTML.match(/data-mission-open=/g) || []).length >= 12, "Report page must link all six missions");

console.log("SeaHub smoke tests passed: 6 missions, 6 entity popups, IoT center and reports.");
