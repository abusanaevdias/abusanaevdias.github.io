import {person, account, byId} from "./a8462f06f.js";
import {options} from "./a5a76a4d1.js";
export function initProfile() {
const form = byId("profileForm");
const [year, month, day] = person.dob.split("-").map(Number);
const [prefix, ...phone] = person.phone.split(" ");
const values = {
firstname: person.first, middleName: person.middle, lastname: person.last,
email: person.email, etsId: account.ets_id, address1: person.street,
address2: person.street2, city: person.city, state: person.state,
zipCode: person.postal, phone: phone.join(" ")
};
for (const [key, value] of Object.entries(values)) byId(key).defaultValue = value;
function select(id, items, chosen) {
const field = byId(id);
for (const [code, label] of items) {
const active = label === chosen;
field.add(new Option(label, code, active, active));
}
}
select("country", options.country, person.country);
select("countryOfBirth", options.country, person.birth_country);
select("countryOfCitizenship", options.country, person.citizenship);
select("gender", options.gender, person.gender);
select("language", options.language, person.native_language);
select("countryCode", options.countryCode, person.country + " - " + prefix.slice(1));
const range = (size, start, step = 1) => Array.from({length:size}, (_, i) => {
const n = start + i * step;
return [n, String(n)];
});
select("birthDate", range(31, 1), String(day));
const months = range(12, 1).map(([n]) => [n, new Date(2000, n-1, 1).toLocaleString("en-US", {month:"long"})]);
select("birthMonth", months, months[month-1][1]);
select("birthYear", range(126, new Date().getFullYear(), -1), String(year));
const notice = byId("profileNotice");
function validateDate() {
const selected = new Date(+byId("birthYear").value, +byId("birthMonth").value-1, +byId("birthDate").value);
byId("birthDate").setCustomValidity(selected.getDate() === +byId("birthDate").value ? "" : "Choose a valid date.");
}
form.addEventListener("change", validateDate);
form.addEventListener("input", () => notice.textContent = "");
form.addEventListener("reset", () => {
byId("birthDate").setCustomValidity("");
notice.textContent = "";
});
form.addEventListener("submit", e => {
e.preventDefault();
notice.textContent = "Your changes have been saved.";
});
}
