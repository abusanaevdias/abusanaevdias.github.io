import { help } from "./a9cc6aabf.js";
import { prepare, account, test, scores, levels, sections, fmt, date, result, byId, icon, wordmark, report } from "./a8462f06f.js";
import { initLogin } from "./ac423fac4.js";
const page = document.body.dataset.page;
const login = page === "login";
const link = (text, href) => `<a class="navlink" href="${href}">${text} ${icon("forward")}</a>`;
const action = (text, mode) => `<button type="button" class="navlink" data-open="${mode}">${text} ${icon("forward")}</button>`;
const portal = "/portal/";
const scoreUrl = portal + "scores/";
const reportUrl = scoreUrl + "report/";
const brandLink = login ? "/" : portal;
function layout() {
prepare();
byId("header").innerHTML = `<nav class="nav" aria-label="Main navigation">
<button type="button" class="menu" aria-label="Menu" data-open="menu">${icon("menu")}<span>MENU</span></button>
<a href="${brandLink}" class="brand" aria-label="TOEFL home">${wordmark}</a>
<span class="grow"></span>
<button type="button" class="account" data-open="account" aria-label="My account">${icon("account")}<span>My account</span></button>
<button type="button" class="cart" data-open="cart" aria-label="Shopping cart">${icon("cart")}</button>
</nav>`;
const footer = login
? '<button data-open="help">FAQ</button><i class="separator"></i><button data-open="contact">Contact Us</button>'
: `<a href="${scoreUrl}">My Scores</a><i class="separator"></i>
<button data-open="scale">Understanding Your Scores</button><i class="separator"></i>
<button data-open="help">Help</button>`;
document.body.insertAdjacentHTML("beforeend", `<footer>${footer}</footer>${help}`);
if (page !== "scores") document.querySelector(".help").setAttribute("aria-label","Help");
if (page === "scores") {
byId("latest").innerHTML = result();
byId("personalBest").innerHTML = result({best:true});
byId("testTitle").textContent = "Test Date: " + date(test.date);
byId("asOf").textContent = date(scores.mybest.as_of) + ".";
byId("historyBody").innerHTML = `<tr><th scope="row">${date(test.date, "short")}</th>
<td>${test.name}</td><td>Scores Ready</td><td>${fmt(scores.overall)} out of 6</td>
<td><button class="link" data-open="details">View Scores</button></td></tr>`;
if (location.hash === "#history") historySection();
}
}
function historySection() {
if (page !== "scores") { location.assign(scoreUrl + "#history"); return; }
byId("history").open = true;
byId("history").scrollIntoView({block:"start"});
byId("history").querySelector("summary").focus({preventScroll:true});
}
function box(title, body) {
const dialog = byId("dialog");
byId("dialogTitle").textContent = title;
byId("dialogBody").innerHTML = body;
if (!dialog.open) dialog.showModal();
dialog.scrollTop = 0;
dialog.querySelector("[data-close]").focus({preventScroll:true});
}
function sectionDialog(key, best) {
const [, name] = sections.find(([id]) => id === key);
const value = (best ? scores.mybest : scores)[key];
box((best ? "MyBest® · " : "") + name,
`<p class="feature">${fmt(value)} out of 6</p><p>${date(test.date)} · CEFR ${levels[value]}</p>
<table><thead><tr><th>Test Date</th><th>${name}</th></tr></thead>
<tbody><tr><th scope="row">${date(test.date, "short")}</th><td>${fmt(value)} out of 6</td></tr></tbody></table>`);
}
function show(mode) {
const compare = action("Compare section scores", "details");
const historyLink = action("Score History", "history");
const scale = action("Understanding Your Scores", "scale");
const signIn = link("Sign In", "/u/login/");
switch (mode) {
case "menu":
case "account":
box(mode === "menu" ? "Menu" : "My account", login
? link("TOEFL Home", "/") + signIn + action("Help", "help")
: `<p class="identity">ETS ID: ${account.ets_id}</p>` + link("My TOEFL Home", portal) +
link("My Scores", scoreUrl) + link("My Tests", portal+"tests/") +
link("My Profile", portal+"profile/") + link("My Orders", portal+"orders/") +
link("Contact", portal+"contact/") + link("Sign Out", portal+"?out=1"));
break;
case "cart":
box("Shopping Cart", "<p>Your cart is empty.</p>" + (login ? signIn : link("My Orders", portal+"orders/") + link("My Scores",scoreUrl)));
break;
case "help":
if (login) {
box("Sign In Help", "<p>Enter your email address and password to sign in to your TOEFL account.</p>" +
action("Forgot Password?", "restore") + action("Forgot Username?", "restore") + action("Contact Us","contact"));
} else {
box("Score help", action("How is my overall score calculated?", "scale") + action("What are MyBest® scores?", "best") +
historyLink + link("View Score Report",reportUrl) + link("Contact", portal+"contact/"));
}
break;
case "contact":
box("Contact Us", "<p>For questions about the TOEFL iBT® test, your scores, or your account, visit the TOEFL Contact Us page on the ETS website.</p>" +
link("TOEFL Contact Us", "https://www.ets.org/contact/testing-programs/toefl/test-takers.html"));
break;
case "restore":
box("Forgot Password or Username?", "<p>Select <b>Forgot Password?</b> or <b>Forgot Username?</b> on the TOEFL Sign In page to recover your account.</p>" +
link("TOEFL Sign In", "https://oets.ets.org/u/login"));
break;
case "create":
box("Create account", "<p>Create an ETS account to register for the TOEFL iBT® test, view your scores, and manage your test appointments.</p>" +
link("Create Account", "https://www.ets.org/mytoefl/register/"));
break;
case "history":
byId("dialog").close();
historySection();
break;
case "scale": {
const values = sections.map(([key]) => scores[key]);
const average = values.reduce((sum,v) => sum + v, 0) / values.length;
box("Understanding Your Scores", `<p>Each section has a score from 1 to 6 in half-point steps. The overall score is the mean of the four sections, rounded to the nearest half point.</p>
<p>(${values.map(fmt).join(" + ")}) ÷ 4 = <b>${average}</b>. Rounded to the nearest half point, your overall score is <b>${fmt(scores.overall)}</b>.</p>
<p>A score of ${fmt(scores.overall)} out of 6 corresponds to <b>${scores.comparable} out of 120</b> on the previous 0–120 scale.</p>
<p>Your level on the Common European Framework of Reference for Languages (CEFR) is <b>${scores.cefr}</b>.</p>` + compare);
break;
}
case "best":
box("MyBest® Scores", `<p>MyBest uses the highest score in each section from your valid tests in the past two years.</p>
<p>As of ${date(scores.mybest.as_of)}, you have one valid test. All four MyBest section scores come from that test.</p>` + compare);
break;
case "details":
box("Score Details", `<p>${date(test.date)} · ${test.name}</p>
<table><thead><tr><th>Section</th><th>Test Date</th><th>MyBest<sup>®</sup></th></tr></thead>
<tbody>${sections.map(([key,name]) => `<tr><th scope="row">${name}</th><td>${fmt(scores[key])}</td><td>${fmt(scores.mybest[key])}</td></tr>`).join("")}
<tr><th scope="row"><b>Overall Score</b></th><td><b>${fmt(scores.overall)}</b></td><td><b>${fmt(scores.mybest.overall)}</b></td></tr></tbody></table>
<p>Comparable score: ${scores.comparable} out of 120 · CEFR: ${scores.cefr}</p>
<p>Scores available: ${date(test.available)}<br>Expiration date: ${date(test.expires)}</p>
<div class="actions"><a class="primary" href="${reportUrl}">View Score Report ${icon("forward")}</a>
${page === "scores" ? `<a class="secondary" href="${report.file}" download>Download PDF</a>` : ""}</div>` + scale + historyLink);
break;
}
}
function events() {
const dialog = byId("dialog");
document.addEventListener("click", e => {
const button = e.target.closest("button");
if (!button) return;
const data = button.dataset;
if ("close" in data) dialog.close();
else if (data.open) show(data.open);
else if (data.go === "history") historySection();
else if (data.section) sectionDialog(data.section, data.best === "true");
});
dialog.addEventListener("click", e => {
if (e.target !== dialog) return;
const r = dialog.getBoundingClientRect();
if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
}
if (login || window.ETSsession.isAuthed()) {
layout();
events();
if (login) initLogin();
if (page === "profile") {
const {initProfile} = await import("./ab641d4e7.js");
initProfile();
}
}
