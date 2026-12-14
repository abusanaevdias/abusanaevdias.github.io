import {account, byId} from './a8462f06f.js';
export function initLogin() {
const form = byId("signin-form");
const username = byId("username");
const password = byId("password");
const toggle = byId("toggle");
const submit = byId("signin");
const error = byId("ulp-prompt-error");
function reset() {
username.value = account.username;
password.value = account.password;
password.type = "password";
toggle.setAttribute("aria-pressed", "false");
toggle.textContent = "Show password";
error.hidden = true;
password.removeAttribute("aria-invalid");
}
reset();
toggle.addEventListener("click", () => {
const reveal = password.type === "password";
password.type = reveal ? "text" : "password";
toggle.setAttribute("aria-pressed", String(reveal));
toggle.textContent = reveal ? "Hide password" : "Show password";
});
form.addEventListener("submit", event => {
event.preventDefault();
if (submit.disabled) return;
if (username.value !== account.username || password.value !== account.password) {
password.value = "";
password.setAttribute("aria-invalid", "true");
error.textContent = "Wrong email or password";
error.hidden = false;
password.focus();
return;
}
error.hidden = true;
submit.disabled = true;
submit.textContent = "Signing in…";
submit.setAttribute("aria-busy", "true");
window.setTimeout(() => {
if (window.ETSsession.signIn()) location.replace("/portal/");
else {
error.textContent = "Unable to sign in. Please try again.";
error.hidden = false;
submit.disabled = false;
submit.textContent = "Sign In";
submit.removeAttribute("aria-busy");
}
}, 1000);
});
}
