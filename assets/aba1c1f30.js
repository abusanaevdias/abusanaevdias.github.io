import {prepare, fill, byId, wordmark, date, result, person, test, scores, levels, report} from "./a8462f06f.js";
if (window.ETSsession.isAuthed()) {
prepare();
const name = person.last + ", " + [person.first, person.middle].filter(Boolean).join(" ");
const extra = {
...person, reportName: name.toUpperCase(), dob: date(person.dob),
centerCountry: test.center_country, security: test.security, number: test.security_no,
issuing: test.security_issuing, asOf: date(scores.mybest.as_of, "short")
};
fill(extra);
for (const logo of document.querySelectorAll(".brand")) {
logo.innerHTML = wordmark.replace("toefl", "toefl ibt.");
}
byId("photo").src = person.photo;
byId("download").href = report.file;
byId("latest").innerHTML = result({paper:true});
byId("personalBest").innerHTML = result({paper:true,best:true});
byId("bandsTable").innerHTML = Object.keys(levels).sort((a,b) => b-a)
.map(band => `<tr><th scope="row">${levels[band]}</th><td>${band}</td></tr>`).join("");
}
