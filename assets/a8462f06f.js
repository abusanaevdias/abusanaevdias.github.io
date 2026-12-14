import { sprite, wordmark } from './a9cc6aabf.js';
export { wordmark };
export const { person, account, test, scores, report, levels } = window.ETS;
export const byId = id => document.getElementById(id);
export const fmt = n => n.toFixed(1);
export const date = (iso, month = "long") => new Date(iso + "T00:00:00Z")
.toLocaleDateString("en-US", { month, day: "numeric", year: "numeric", timeZone: "UTC" });
export const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
export const sections = [
["reading", "Reading", "book"], ["listening", "Listening", "listen"],
["writing", "Writing", "write"], ["speaking", "Speaking", "speak"]
];
export function fill(fields) {
document.querySelectorAll("[data-field]").forEach(element => {
if (Object.hasOwn(fields, element.dataset.field)) element.textContent = fields[element.dataset.field];
});
}
async function downloadReport(event) {
const link = event.target.closest("a[download]");
if (!link || link.getAttribute("href") !== report.file || event.metaKey || event.ctrlKey) return;
event.preventDefault();
if (link.hasAttribute("aria-busy")) return;
link.setAttribute("aria-busy", "true");
try {
const response = await fetch(report.file, { credentials: "omit", mode: "same-origin" });
const data = await response.blob();
if (!response.ok || await data.slice(0, 5).text() !== "%PDF-") throw new Error();
const file = document.createElement("a");
file.href = URL.createObjectURL(data);
file.download = report.file.split("/").pop();
document.body.append(file);
file.click();
file.remove();
setTimeout(() => URL.revokeObjectURL(file.href), 30000);
} catch {
link.textContent = "PDF unavailable. Try again";
} finally {
link.removeAttribute("aria-busy");
}
}
export function prepare() {
document.addEventListener("click", downloadReport);
document.body.insertAdjacentHTML("afterbegin", sprite);
document.querySelectorAll("[data-icon]").forEach(e => e.innerHTML = icon(e.dataset.icon));
fill({
fullName: [person.first, person.middle, person.last].filter(Boolean).join(" "),
shortName: person.first + " " + person.last,
etsId: account.ets_id, email: person.email, test: test.name,
date: date(test.date), shortDate: date(test.date, "short"), time: test.time,
available: date(test.available), expires: date(test.expires),
center: test.center, centerCode: test.center_code, registration: test.registration_number,
score: fmt(scores.overall), comparable: scores.comparable, level: scores.cefr
});
}
export function result({ best = false, paper = false } = {}) {
const values = best ? scores.mybest : scores;
const scale = paper ? "of" : "out of";
const tag = paper ? "div" : "button";
const tiles = sections.map(([key, label, symbol]) => {
const subtitle = best ? date(test.date, "short") : "out of 6";
const action = paper ? "" : `type="button" data-section="${key}" data-best="${best}"
aria-label="${best ? "MyBest " : ""}${label} ${fmt(values[key])} out of 6${best ? ", " + subtitle : ""}"`;
return `<${tag} class="skill" ${action}>
<span class="skill-name">${icon(symbol)}${label}</span>
<span class="tile"><strong>${fmt(values[key])}${paper ? " of 6" : ""}</strong>
${best || !paper ? `<span class="${best ? "date" : "scale"}">${subtitle}</span>` : ""}
</span></${tag}>`;
}).join("");
const path = "M9 90a81 81 0 0 1 162 0";
return `<div class="result">
<div class="overall"><div class="overall-label">Overall Score</div>
<div class="dial"><svg viewBox="0 0 180 90" aria-hidden="true">
<path d="${path}"/><path class="arc" pathLength="6" stroke-dasharray="${values.overall} 6" d="${path}"/>
</svg><div class="dial-copy"><strong>${fmt(values.overall)} ${scale} 6</strong>
<span>${values.comparable} ${scale} 120</span></div></div>
<div class="level">CEFR: ${values.cefr}</div>
</div><div class="subjects">${tiles}</div></div>`;
}
