(() => {
const key = "ets_session";
const guarded = location.pathname.startsWith("/portal/");
const session = {
isAuthed() {
try { return sessionStorage.getItem(key) === "1"; }
catch { return false; }
},
signIn() {
try { sessionStorage.setItem(key, "1"); return true; }
catch { return false; }
},
signOut() {
try { sessionStorage.removeItem(key); } catch { /* storage unavailable */ }
}
};
window.ETSsession = session;
function guard() {
if (!guarded) return;
const exit = new URLSearchParams(location.search).get("out") === "1";
if (exit) session.signOut();
if (exit || !session.isAuthed()) {
document.documentElement.hidden = true;
location.replace("/u/login/");
}
}
guard();
window.addEventListener("pageshow", e => { if (e.persisted) guard(); });
})();
