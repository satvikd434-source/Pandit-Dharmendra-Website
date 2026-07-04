
let bookingChart = null;
let incomeChart = null;
console.log("JS Loaded");
function sendMsg(){
let name =
document.getElementById("name").value;
let mobile =
document.getElementById("mobile").value;
let service =
document.getElementById("service").value;
let message =
document.getElementById("message").value;
if(!name || !mobile){
alert("Name aur Mobile Number bhariye");
return;
}
let text =
`Namaste Pandit Ji
Name: ${name}
Mobile: ${mobile}
Service: ${service}
Message: ${message}`;
window.open(
"https://wa.me/917385540787?text=" +
encodeURIComponent(text)
);

alert(
`✅ Thank You

आपकी Inquiry भेज दी गई है।
हम जल्दी संपर्क करेंगे 🙏`
);

document.getElementById("name").value="";

document.getElementById("mobile").value="";

document.getElementById("service").selectedIndex=0;

document.getElementById("message").value="";
}

function toggleMenu(){
let menu = document.getElementById("menu");
menu.classList.toggle("show");

document.body.style.overflow =
menu.classList.contains("show")
? "hidden"
: "auto";
}
const observer=new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{
threshold:0.02,
rootMargin:"0px 0px -60px 0px"
});
document
.querySelectorAll(
'.gallery,.about,.services,.booking'
)
.forEach(el=>{
observer.observe(el);
});

document.addEventListener("click", function(e){
let menu =
document.getElementById("menu");
if(
menu.classList.contains("show") &&
!e.target.closest(".side-menu") &&
!e.target.closest(".menu-btn")
){
menu.classList.remove("show");
document.body.style.overflow="auto";
}
});

const gallery = document.querySelector(".gallery-grid");

if (gallery) {

const first = gallery.children[0].cloneNode(true);
gallery.appendChild(first);

let current = 0;

setInterval(() => {

current++;

gallery.scrollTo({
left: current * gallery.clientWidth,
behavior: "smooth"
});

if (current === gallery.children.length - 1) {

setTimeout(() => {
gallery.style.scrollBehavior = "auto";
gallery.scrollLeft = 0;
current = 0;

setTimeout(() => {
gallery.style.scrollBehavior = "smooth";
}, 50);

}, 700);

}

}, 3000);

}

document.querySelectorAll(".side-menu a")
.forEach(link=>{

link.addEventListener("click",()=>{

document
.getElementById("menu")
.classList.remove("show");

document.body.style.overflow="auto";

});

});

function openImg(src){
document.getElementById("zoomBox").style.display="flex";
document.getElementById("zoomImg").src=src;
}

function closeImg(){
document.getElementById("zoomBox").style.display="none";
}
function openImg(src){

document.getElementById("popup-img").src=src;

document.querySelector(".img-popup").classList.add("show");

history.pushState(null,null,location.href);

}
function closeImg(){
document.querySelector(".img-popup").classList.remove("show");
}

window.addEventListener("popstate",()=>{

const popup=document.querySelector(".img-popup");

if(popup && popup.classList.contains("show")){
popup.classList.remove("show");
history.pushState(null,null,location.href);
}

});

window.onscroll=()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

function topFunction(){
window.scrollTo({
top:0,
behavior:"smooth"
});

}
//document.body.classList.add("loading");
window.onload=()=>{
document.body.classList.remove("loading");
document.body.classList.add("loaded");
renderServices();
let today=new Date();
let yyyy=today.getFullYear();
let mm=String(today.getMonth()+1).padStart(2,"0");
let dd=String(today.getDate()).padStart(2,"0");
const bookDate = document.getElementById("bookDate");
if (bookDate) {
    bookDate.min = `${yyyy}-${mm}-${dd}`;
}
}
/*
if(
"serviceWorker"
in navigator
){
navigator
.serviceWorker
.register(
"sw.js"
);
}*/
document.addEventListener("DOMContentLoaded", function () {
const remedies = [
["सूर्य देव को जल अर्पित करें।","ॐ घृणि सूर्याय नमः ॥"],
["शिवलिंग पर जल चढ़ाएं।","ॐ नमः शिवाय ॥"],
["हनुमान चालीसा पढ़ें।","ॐ हनुमते नमः ॥"],
["तुलसी को जल दें।","ॐ नमो भगवते वासुदेवाय ॥"],
["गरीबों को भोजन दें।","ॐ श्रीं महालक्ष्म्यै नमः ॥"],
["पीपल वृक्ष की पूजा करें।","ॐ शनैश्चराय नमः ॥"],
["गाय को रोटी खिलाएं।","ॐ गं गणपतये नमः ॥"]
];

const day = new Date().getDay();
document.getElementById("daily-remedy").innerText =
remedies[day][0];
document.getElementById("daily-mantra").innerText =
remedies[day][1];
});
function loginAdmin(){
let pass =
document.getElementById("adminPassword")
.value
.trim();
const savedPassword =
localStorage.getItem("adminPassword") || "1234";
if (pass === savedPassword) {
alert("LOGIN OK");
localStorage.setItem(
"adminLogged",
"true"
);
document.body.classList.add(
"admin-open"
);
document.getElementById(
"adminBox"
).style.display="block";
document.getElementById(
"loginBtn"
).style.display="none";
document.getElementById(
"logoutBtn"
).style.display="inline-flex";
autoMoveToHistory();
renderServices();
renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
//location.reload();
}else{
alert("Wrong Password");
}
}
function logoutAdmin(){
localStorage.removeItem("adminLogged");
document.body.classList.remove("admin-open");
document.getElementById("adminBox").style.display="none";
document.getElementById("loginBtn").style.display="inline-block";
document.getElementById("logoutBtn").style.display="none";
document.getElementById("exportBtn")
.style.display="none";
document.getElementById("adminPassword").value="";

renderServices();
let box = document.getElementById("bookingList");
if (box) {
    box.innerHTML = "";
    box.style.display = "none";
}
//location.reload();
}

function saveAdmin(){
localStorage.setItem(
"todayRashifal",
document.getElementById("adminRashifal").value.trim()
);
localStorage.setItem(
"todayPanchang",
document.getElementById("adminPanchang").value.trim()
);
localStorage.setItem(
"reviewName",
document.getElementById("reviewName").value.trim()
);
localStorage.setItem(
"reviewText",
document.getElementById("reviewText").value.trim()
);
let input=document.getElementById("serviceData");
if(input){
let text=input.value.trim();
if(text!==""){
let list=JSON.parse(
localStorage.getItem("todayServices")||"[]"
);
list.push(text);
localStorage.setItem(
"todayServices",
JSON.stringify(list)
);
}
}
document.getElementById("serviceData").value="";
document.getElementById("adminRashifal").value="";
document.getElementById("adminPanchang").value="";
document.getElementById("reviewName").value="";
document.getElementById("reviewText").value="";
renderServices();
let h=document.getElementById("todayHoroscope");
if(h){
h.innerHTML=localStorage.getItem("todayRashifal")||"";
}
let p=document.getElementById("todayPanchang");
if(p){
p.innerHTML=localStorage.getItem("todayPanchang")||"";
}
let review=document.getElementById("testimonialBox");
if(review){
review.innerHTML=`
<div class="review-box">
${localStorage.getItem("reviewName")?`<h3>${localStorage.getItem("reviewName")}</h3>`:""}
${localStorage.getItem("reviewText")?`<p>${localStorage.getItem("reviewText")}</p>`:""}
</div>
`;
}
showToast("Updated ✅");
}

function editService(index){
let list =
JSON.parse(
localStorage.getItem("todayServices")
|| "[]"
);
let newText =
prompt(
"Edit Service",
list[index]
);
if(
newText!==null &&
newText.trim()!==""
){
list[index]=
newText.trim();
localStorage.setItem(
"todayServices",
JSON.stringify(list)
);
showToast("Saved ✅");
renderServices();
}
}
function removeService(index){

let list =
JSON.parse(
localStorage.getItem(
"todayServices"
)||"[]"
);

list.splice(index,1);

localStorage.setItem(
"todayServices",
JSON.stringify(list)
);

showToast("Removed ✅");
renderServices();
}

window.addEventListener("load", function(){
autoMoveToHistory();
updateDashboard();
loadTopCustomers();
drawDashboardCharts();
let isAdmin =
localStorage.getItem("adminLogged")==="true";
let adminBox =
document.getElementById("adminBox");
let loginBtn =
document.getElementById("loginBtn");
let logoutBtn =
document.getElementById("logoutBtn");
if(adminBox){
adminBox.style.display=
isAdmin ? "block" : "none";
}
if(loginBtn){
loginBtn.style.display=
isAdmin ? "none" : "inline-block";
}
if(logoutBtn){
logoutBtn.style.display=
isAdmin ? "inline-flex" : "none";
}

renderServices();
if (isAdmin) {
    renderBookings();
} else {
    let box = document.getElementById("bookingList");
    if (box) {
        box.innerHTML = "";
        box.style.display = "none";
    }
}

let h = document.getElementById("todayHoroscope");
if (h) {
    h.innerHTML = localStorage.getItem("todayRashifal") || "";
}
let p = document.getElementById("todayPanchang");
if (p) {
    p.innerHTML = localStorage.getItem("todayPanchang") || "";
}
let review = document.getElementById("testimonialBox");
if (review) {
    let name = localStorage.getItem("reviewName") || "";
    let text = localStorage.getItem("reviewText") || "";
    review.innerHTML = `
    <div class="review-box">
        ${name ? `<h3>${name}</h3>` : ""}
        ${text ? `<p>${text}</p>` : ""}
    </div>`;
}
renderHistory();
renderCalendar();
renderTomorrowBookings();
});

/* Services */
function renderServices(){
let box = document.getElementById("todayServices");
if(!box) return;
let saved = JSON.parse(
localStorage.getItem("todayServices") || "[]"
);
box.innerHTML = "";
if(saved.length===0){
box.style.display="none";
return;
}
box.style.display="block";
let isAdmin =
localStorage.getItem("adminLogged")==="true";
console.log("isAdmin =", isAdmin);
saved.forEach((service,index)=>{
let html=`
<div class="service-card">
<span>${service}</span>
${isAdmin ? `
<div style="display:flex;gap:6px;">
<button class="edit-btn"
onclick="editService(${index})">
✏️ Edit
</button>
<button class="remove-btn"
onclick="removeService(${index})">
❌ Remove
</button>
</div>
` : ""}

</div>
`;

box.insertAdjacentHTML("beforeend",html);
});
}

function showToast(text){
let t=document.createElement("div");
t.className="toast";
t.innerText=text;
document.body.appendChild(t);
setTimeout(()=>{
t.classList.add("show");
},100);
setTimeout(()=>{
t.remove();
},1800);
}
/*
function exportBackup(){
let data={
todayServices:
localStorage.getItem("todayServices"),
todayRashifal:
localStorage.getItem("todayRashifal"),
todayMantra:
localStorage.getItem("todayMantra"),
todayRemedy:
localStorage.getItem("todayRemedy")
};
let blob=
new Blob(
[JSON.stringify(data,null,2)],
{type:"application/json"}
);
let a=
document.createElement("a");
a.href=
URL.createObjectURL(blob);
a.download=
"backup.json";
a.click();
showToast("Backup Exported ✅");
}
*/
function exportBookings(){

let bookings = JSON.parse(localStorage.getItem("appointments") || "[]");
let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");

let csv = "Status,Name,Phone,Date,Time\n";

bookings.forEach(x=>{
csv += `Pending,${x.name},${x.phone},${x.date},${x.time}\n`;
});

history.forEach(x=>{
csv += `Completed,${x.name},${x.phone},${x.date},${x.time}\n`;
});

let blob = new Blob([csv], {
type:"text/csv;charset=utf-8;"
});

let url = URL.createObjectURL(blob);

let a = document.createElement("a");
a.href = url;
a.download = "Pandit_Dharmendra_Bookings.csv";
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
setTimeout(()=>{
URL.revokeObjectURL(url);
},1000);
showToast("✅ CSV Exported");

}

function togglePayment(index){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
if(!list[index]) return;
list[index].paid = !list[index].paid;
localStorage.setItem("appointments", JSON.stringify(list));
renderBookings();
updateDashboard();
drawDashboardCharts();
showToast(
list[index].paid ?
"💰 Payment Received" :
"💸 Payment Marked Unpaid"
);
}

function bookAppointment(){
let editingBooking = localStorage.getItem("editingBooking");
let btn = document.getElementById("bookBtn");
let name = document.getElementById("custName");
let phone = document.getElementById("custPhone");
let date = document.getElementById("bookDate");
let time = document.getElementById("bookTime");
let customerPhoto = "";const preview = document.getElementById("photoPreview");
if (preview && preview.src) {
customerPhoto = preview.src;
}
if(
!name.value ||
!phone.value ||
!date.value ||
!time.value
){
alert("Sab details bharo");
return;
}
btn.innerHTML = "⏳ Sending...";
btn.disabled = true;
let msg =
`🙏 Appointment Booking
Name: ${name.value}
Phone: ${phone.value}
Date: ${date.value}
Time: ${time.value}`;
// ===== UPDATE BOOKING =====
if(editingBooking !== null){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
list[editingBooking] = {
name:name.value,
phone:phone.value,
date:date.value,
time:time.value,
photo:customerPhoto
};
localStorage.setItem("appointments", JSON.stringify(list));
localStorage.removeItem("editingBooking");
renderBookings();
renderHistory();
updateDashboard();
drawDashboardCharts();
renderCalendar();
renderTomorrowBookings();
name.value="";
phone.value="";
date.value="";
time.value="";
btn.innerHTML="📞 Confirm Booking";
btn.disabled=false;
alert("✅ Booking Updated");
return;
}
// ===== NEW BOOKING =====
if (isBooked(date.value, time.value)) {
alert("⚠️ This slot already booked");
btn.innerHTML = "📞 Confirm Booking";
btn.disabled = false;
return;
}
saveBooking({
name:name.value,
phone:phone.value,
date:date.value,
time:time.value,
photo:customerPhoto,
amount:0,
paid:false
});
renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
renderTomorrowBookings();
window.open(
`https://wa.me/917385540787?text=${encodeURIComponent(msg)}`
);
setTimeout(()=>{
name.value="";
phone.value="";
date.value="";
time.value="";
btn.innerHTML="📞 Confirm Booking";
btn.disabled=false;
alert("Appointment Sent ✅");
},1500);
}

function saveBooking(data){
let list = JSON.parse(
localStorage.getItem("appointments") || "[]"
);
let editing = localStorage.getItem("editingBooking");
if(editing !== null){
list[Number(editing)] = data;
localStorage.removeItem("editingBooking");
}else{
list.push(data);
}
localStorage.setItem(
"appointments",
JSON.stringify(list)
);
renderBookings();
updateDashboard();
drawDashboardCharts();
}

function renderBookings(){
    let box = document.getElementById("bookingList");
    if(!box) return;
    const isAdmin = localStorage.getItem("adminLogged") === "true";
    if(!isAdmin){
        box.innerHTML = "";
        box.style.display = "none";
        return;
    }
    const popup = document.getElementById("bookingPopup");
    if(popup && popup.style.display === "flex"){
        box.style.display = "none";
        return;
    }
    box.style.display = "block";
    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    box.innerHTML = "";
    let today = new Date();
    today.setHours(0,0,0,0);
list.forEach((x,index)=>{
let parts = x.date.split("-");
let d = new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2])
);
d.setHours(0,0,0,0);
if(d<today) return;
box.innerHTML += `
<div class="booking-card" data-date="${x.date}">
${x.photo ? `
<img src="${x.photo}"onclick="openPhoto(this.src)"
style="width:80px;height:80px;border-radius:50%;
object-fit:cover;border:3px solid #d6a642;
margin-bottom:10px;cursor:pointer;">
` : ""}
<div class="booking-name">${x.name}</div>
<div class="booking-date">📅 ${x.date}</div>
<div class="booking-time">🕒 ${x.time}</div>
<div class="booking-buttons">
<button type="button"
class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>
<button type="button"
class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
<span>💬</span><span>WhatsApp</span>
</button>
<button class="reminder-btn"
onclick="sendReminder('${x.date}','${x.time}')">
🔔 Reminder
</button>
<button
class="edit-btn"
onclick="editBooking(${index})">
✏️ Edit
</button>
<button
type="button"
class="complete-btn"
onclick="completeBooking('${x.date}','${x.time}')">
✅ Complete
</button>
${x.paid
? `<button class="paid-btn" disabled>✅ Paid</button>`
: `<button class="paid-btn"
onclick="markPaid('${x.date}','${x.time}')">
💰 Mark Paid
</button>`
}
<button type="button"
class="remove-btn"
onclick="deleteBooking('${x.date}','${x.time}')">
🗑 Delete
</button>
</div>
</div>
`;
});

if(box.innerHTML==""){
box.innerHTML="<p style='text-align:center;color:#fff'>No Booking Found</p>";
}
updateDashboard();
drawDashboardCharts();
}

function searchBooking(){
let key = document.getElementById("bookingSearch").value.toLowerCase().trim();
let cards = document.querySelectorAll("#bookingList .booking-card");
let found = false;
cards.forEach(card=>{
    let text = card.innerText.toLowerCase();
    if(text.includes(key)){
        card.style.display = "block";
        found = true;
    }else{
        card.style.display = "none";
    }
});
let msg = document.getElementById("noBookingMsg");
if(!found){
    if(!msg){
        box = document.getElementById("bookingList");
        box.innerHTML += "<p id='noBookingMsg' style='text-align:center;color:#fff'>No Booking Found</p>";
    }
}else{
    if(msg) msg.remove();
}
}

function renderHistory(){
    let box = document.getElementById("historyList");
    if(!box) return;
    let list = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    box.innerHTML = "";
    list.forEach(x=>{
        box.innerHTML += `
        <div class="service-card">
<div class="service-left" style="flex:1;">
${x.photo ? `
<img src="${x.photo}"onclick="openPhoto(this.src)"
style="width:80px;height:80px;border-radius:50%;
object-fit:cover;border:3px solid #d6a642;
margin-bottom:10px;cursor:pointer;">
` : ""}
                <div class="service-title">
                    ${x.name}
                </div>
                <div class="service-info">
                ${x.completed ? `<div>✅ Completed</div>` : ""}
${x.paid ? `<div>💰 Paid</div>` : ""}
                    <div>📅 ${x.date}</div>
                    <div>🕒 ${x.time}</div>
                    ${x.fees ? `<div>💰 Fees: ₹${x.fees}</div>` : ""}
                    ${x.receiptNo ? `<div>🧾 Receipt: ${x.receiptNo}</div>` : ""}
                    ${x.paymentDate ? `<div>📅 Paid: ${x.paymentDate}</div>` : ""}
                </div>
            </div>
<div class="service-actions" style="margin-top:auto;">
                <button
                    class="receipt-btn"
                    onclick="printReceipt('${x.date}','${x.time}')">
                    🧾 Receipt
                </button>
                <button
<button
class="history-whatsapp-btn"
onclick="shareReceipt('${x.date}','${x.time}')">
💬 WhatsApp
</button>
                <button
                    class="remove-btn"
                    onclick="deleteHistory('${x.date}','${x.time}')">
                    🗑 Delete
                </button>
            </div>
        </div>
        `;
    });
}

function shareReceipt(date,time){
    const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");

    const x = history.find(a => a.date === date && a.time === time);

    if(!x){
        alert("Receipt Not Found");
        return;
    }

    const msg = `🧾 *Payment Receipt*
👤 Name: ${x.name}
📞 Mobile: ${x.phone}
📅 Date: ${x.date}
🕒 Time: ${x.time}
💰 Fees: ₹${x.fees}
🧾 Receipt No: ${x.receiptNo}
✅ Payment: Paid

🙏 Pandit Dharmendra Dwivedi
Vastu Shastra & Astrology Services
🌐 www.vastushastraastrologyservices.in`;

    window.open(
        `https://wa.me/?text=${encodeURIComponent(msg)}`,
        "_blank"
    );
}


function isBooked(date,time){
let list=
JSON.parse(
localStorage.getItem(
"appointments"
)||"[]"
);
return list.some(
x=>x.date===date &&
x.time===time
);
}

function changePassword(){
let p = document.getElementById("newPass").value.trim();
if(!p){
showToast("Enter Password");
return;
}
localStorage.setItem("adminPassword", p);
showToast("Password Updated ✅");
document.getElementById("newPass").value="";
}

function markPaid(date,time){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
let booking = list.find(x => x.date===date && x.time===time);
if(!booking) return;
booking.paid = true;
localStorage.setItem("appointments", JSON.stringify(list));
renderBookings();
updateDashboard();
drawDashboardCharts();
renderTomorrowBookings();
showToast("💰 Payment Marked");
}

function deleteHistory(date,time){
let list = JSON.parse(
localStorage.getItem("historyAppointments") || "[]"
);
list = list.filter(x =>
!(x.date === date && x.time === time)
);
localStorage.setItem(
"historyAppointments",
JSON.stringify(list)
);
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
showToast("🗑 History Deleted");
}

function deleteBooking(date,time){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
list = list.filter(x => !(x.date===date && x.time===time));
localStorage.setItem("appointments",JSON.stringify(list));
renderBookings();
updateDashboard();
renderHistory();
renderCalendar();
drawDashboardCharts();
}


function editBooking(index){
let list = JSON.parse(
localStorage.getItem("appointments") || "[]"
);
let x = list[index];
if(!x) return;
document.getElementById("custName").value = x.name;
document.getElementById("custPhone").value = x.phone;
document.getElementById("bookDate").value = x.date;
document.getElementById("bookTime").value = x.time;
const preview = document.getElementById("photoPreview");
if (preview) {
    preview.src = x.photo || "";
    preview.style.display = x.photo ? "block" : "none";
}
localStorage.setItem("editingBooking", index);
document.getElementById("bookBtn").innerHTML = "💾 Update Booking";
let form = document.getElementById("bookAppointment");
if(form){
form.scrollIntoView({behavior:"smooth"});
}
}

function completeBooking(date,time){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
let booking = list.find(x => x.date===date && x.time===time);
if(!booking) return;
booking.completed = true;
history.push(booking);
list = list.filter(x => !(x.date===date && x.time===time));
localStorage.setItem("appointments", JSON.stringify(list));
localStorage.setItem("historyAppointments", JSON.stringify(history));
renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
renderTomorrowBookings();
alert("✅ Booking Completed");
}

function autoMoveToHistory(){
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
let now = new Date();
let today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
);
let upcoming = [];
list.forEach(x=>{
    let p = x.date.split("-");
let d = new Date(
    Number(p[0]),
    Number(p[1]) - 1,
    Number(p[2])
);
    if(d < today){
        history.push(x);
    }else{
        upcoming.push(x);
    }
});
localStorage.setItem("appointments", JSON.stringify(upcoming));
localStorage.setItem("historyAppointments", JSON.stringify(history));
renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
}

function updateDashboard(){
const bookings = JSON.parse(localStorage.getItem("appointments") || "[]");
const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
const now = new Date();
const today =
now.getFullYear() + "-" +
String(now.getMonth() + 1).padStart(2, "0") + "-" +
String(now.getDate()).padStart(2, "0");
const todayBookings = bookings.filter(x => x.date === today).length;
document.getElementById("todayCount").textContent = todayBookings;
document.getElementById("totalBookings").textContent = bookings.length;
document.getElementById("pendingCount").textContent = bookings.length;
document.getElementById("historyCount").textContent = history.length;
document.getElementById("paidCount").textContent =
bookings.filter(x => x.paid).length;
document.getElementById("unpaidCount").textContent =
bookings.filter(x => !x.paid).length;
const earnings = bookings
.filter(x => x.paid)
.reduce((sum,x)=>sum + (Number(x.fees)||0),0);
document.getElementById("earningsCount").textContent =
"₹" + earnings;
const todayStr = today;
const monthStr =
now.getFullYear() + "-" +
String(now.getMonth()+1).padStart(2,"0");
const todayEarn = bookings
.filter(x => x.paid && x.date === todayStr)
.reduce((sum,x)=>sum + (Number(x.fees)||0),0);
const monthEarn = bookings
.filter(x => x.paid && x.date.startsWith(monthStr))
.reduce((sum,x)=>sum + (Number(x.fees)||0),0);
const totalEarn = bookings
.filter(x => x.paid)
.reduce((sum,x)=>sum + (Number(x.fees)||0),0);
document.getElementById("todayEarnings").textContent = "₹" + todayEarn;
document.getElementById("monthEarnings").textContent = "₹" + monthEarn;
document.getElementById("totalEarnings").textContent = "₹" + totalEarn;
document.getElementById("totalCustomers").textContent = history.length;
document.getElementById("totalReceipts").textContent = history.filter(x => x.receiptNo).length;

renderTomorrowBookings();
updateNextBooking();
}

function markPaid(date,time){
let fee = prompt("Enter Fees", "");
if(fee === null) return;
fee = fee.trim();
if(fee === "" || isNaN(fee)){
alert("Please enter valid amount");
return;
}
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
let booking = list.find(x => x.date===date && x.time===time);
if(!booking){
alert("Booking not found");
return;
}
booking.paid = true;
booking.fees = Number(fee);
booking.paymentDate = new Date().toLocaleString();

const today = new Date();
const datePart =
today.getFullYear().toString() +
String(today.getMonth() + 1).padStart(2,"0") +
String(today.getDate()).padStart(2,"0");
const lastDate = localStorage.getItem("receiptDate");
let receiptCounter = 1;
if(lastDate === datePart){
    receiptCounter =
    parseInt(localStorage.getItem("receiptCounter") || "0") + 1;
}
localStorage.setItem("receiptDate", datePart);
localStorage.setItem("receiptCounter", receiptCounter);

booking.receiptNo =
`PD-${datePart}-${String(receiptCounter).padStart(4,"0")}`;
localStorage.setItem("appointments", JSON.stringify(list));
renderBookings();
updateDashboard();
drawDashboardCharts();
alert("✅ Payment Marked");
}


function printReceipt(date,time){
let list = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
let x = list.find(a => a.date===date && a.time===time);
if(!x){
alert("Receipt not found");
return;
}
const receiptHTML = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Payment Receipt</title>

<style>

body{
font-family:Arial,sans-serif;
background:#f5f5f5;
padding:20px;
}

.receipt{
position:relative;
max-width:750px;
margin:auto;
background:#fff;
border:2px solid #8B4513;
border-radius:12px;
padding:25px;
}

h2{
text-align:center;
margin:0;
color:#8B0000;
}

.sub{
text-align:center;
color:#666;
margin-bottom:15px;
}

table{
width:100%;
border-collapse:collapse;
margin-top:15px;
}

td{
padding:10px;
border-bottom:1px solid #ddd;
}

.printBtn{
display:block;
width:220px;
margin:20px auto;
padding:12px;
font-size:18px;
background:#28a745;
color:#fff;
border:none;
border-radius:8px;
cursor:pointer;
}
@page{
size:A4;
margin:10mm;
}

@media print{
@page{
size:A4;
margin:10mm;
}
html,body{
width:210mm;
margin:0;
padding:0;
background:#fff;
}

.printBtn{
display:none;
}

.receipt{
width:190mm;
max-width:190mm;
margin:0 auto;
border:none;
box-shadow:none;
page-break-inside:avoid;
}

}

.paidStamp{
position:absolute;
top:420px;
right:35px;

border:4px solid #d32f2f;
color:#d32f2f;

padding:10px 22px;
font-size:38px;
font-weight:bold;
font-family:Arial,sans-serif;

transform:rotate(-20deg);
opacity:.18;
z-index:999;
pointer-events:none;
}

</style>
</head>

<body>

<div class="receipt">
${x.paid ? `<div class="paidStamp">PAID</div>` : ""}
<center>

<img src="file_000000001dcc71f8a65b2157f5fe114b.png" width="120" style="margin-bottom:10px;">
</center>
<h2 style="font-size:18px;font-weight:bold;text-align:center;white-space:nowrap;margin:0;">
Pandit Dharmendra Dwivedi
</h2>
<div class="sub"style="font-size:18px;font-weight:bold;
color:#555;">
Vastu Shastra & Astrology Services
<br>
📍 Virar West, Mumbai
</div>
<hr>
${x.photo ? `
<center style="margin-bottom:15px;">
<img src="${x.photo}"
onclick="window.open('${x.photo}','_blank')"
style="width:120px;height:120px;border-radius:50%;
border:4px solid #d4af37;object-fit:cover;
cursor:pointer;
">
</center>
` : ""}
<table style="width:100%;border-collapse:collapse;">
<tr>
<td style="width:180px;padding:8px 10px;"><b>Receipt No.</b></td>
<td><b>${x.receiptNo || "-"}</b></td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Name</b></td>
<td>${x.name}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Mobile</b></td>
<td>${x.phone || "-"}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Date</b></td>
<td>${x.date}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Time</b></td>
<td>${x.time}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Fees</b></td>
<td>₹${x.fees || 0}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Payment Status</b></td>
<td>${x.paid ? "✅ Paid" : "❌ Pending"}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Payment Date</b></td>
<td>${x.paymentDate || "-"}</td>
</tr>
<tr>
<td style="width:180px;padding:8px 10px;"><b>Verification ID</b></td>
<td>VD-${x.receiptNo}</td>
</tr>
</table>
<hr>
<table style="border:none">
<tr>
<td style="border:none;text-align:left">
<b>Scan & Pay</b><br><br>
<img src="./qr.png" width="130">
</td>
<td style="text-align:center;border:none;">
<div style="font-size:20px;font-weight:bold;">
Authorized Signature
</div>

<div style="margin:15px 0;">
<img src="sign.png" style="width:220px;margin-top:8px;margin-bottom:8px;">
</div>

<div style="font-size:18px;font-weight:bold;text-align:center;">
Pandit Dharmendra Dwivedi
</div>
</td>
</tr>
</table>
<hr>
<center>
<h3 style="color:green">
Payment Received Successfully ✅
</h3>
<p>
🙏 Thank You 🙏
<br>
Pandit Dharmendra Dwivedi
<br>
Vastu Shastra & Astrology Services
</p>
</center>
<hr>
<center style="font-size:14px;color:#555;">
Customer Copy
<br><br>
Generated on:
${new Date().toLocaleString()}
<br><br>
☎ 9004647791
<br>
📧 vastuastrologyservices@gmail.com
</center>
<div style="margin-top:10px;font-size:12px;color:#777;">
This is a computer-generated receipt. No signature is required.
</div>

<button class="printBtn"
onclick="downloadPDF('${x.name}','${x.receiptNo}')">
📥 Download PDF
</button>

<button class="printBtn"
onclick="window.print()">
🖨️ Print Receipt
</button>
</div>


</body>
</html>
`;
document.open();
document.write(receiptHTML);
document.close();
}

function backupData(){

    const data = {
        appointments: JSON.parse(localStorage.getItem("appointments") || "[]"),
        historyAppointments: JSON.parse(localStorage.getItem("historyAppointments") || "[]"),
        income: JSON.parse(localStorage.getItem("income") || "[]"),
        settings: JSON.parse(localStorage.getItem("settings") || "{}")
    };

    const blob = new Blob(
        [JSON.stringify(data,null,2)],
        {type:"application/json"}
    );

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "PanditDharmendra_Backup.json";
    a.click();

    URL.revokeObjectURL(a.href);

    alert("✅ Backup Downloaded");
}

function restoreData(){
    document.getElementById("restoreFile").click();
}

function importBackup(e){

    const file = e.target.files[0];
    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(){

        try{

            const data = JSON.parse(reader.result);

            if(data.appointments)
                localStorage.setItem("appointments",JSON.stringify(data.appointments));

            if(data.historyAppointments)
                localStorage.setItem("historyAppointments",JSON.stringify(data.historyAppointments));

            if(data.income)
                localStorage.setItem("income",JSON.stringify(data.income));

            if(data.settings)
                localStorage.setItem("settings",JSON.stringify(data.settings));

            alert("✅ Backup Restored Successfully");

            location.reload();

        }catch(err){

            alert("❌ Invalid Backup File");

        }

    };

    reader.readAsText(file);

}

let currentCalendarDate = new Date();
function renderCalendar(){
    const box = document.getElementById("bookingCalendar");
    if(!box) return;
    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    const now = currentCalendarDate;
const year = now.getFullYear();
const month = now.getMonth();
const months = [
"January","February","March","April","May","June",
"July","August","September","October","November","December"
];
document.getElementById("calendarTitle").innerHTML =
"📅 " + months[month] + " " + year;
    const lastDay = new Date(year, month + 1, 0).getDate();
    const realToday = new Date();
const today =
    realToday.getFullYear() + "-" +
    String(realToday.getMonth() + 1).padStart(2,"0") + "-" +
    String(realToday.getDate()).padStart(2,"0");
    let html = "";
    const firstDay = new Date(year, month, 1).getDay();
// Monday को पहला दिन बनाने के लिए
const offset = firstDay === 0 ? 6 : firstDay - 1;

for (let i = 0; i < offset; i++) {
    html += `<div class="calendar-empty"></div>`;
}
for (let d = 1; d <= lastDay; d++) {
    let date =
        year + "-" +
        String(month + 1).padStart(2, "0") + "-" +
        String(d).padStart(2, "0");

  let hasBooking = list.some(x => x.date === date);
  let hasPaid = list.some(x => x.date === date && x.paid);
let hasCompleted = list.some(x => x.date === date && x.completed);
  let bookingCount = list.filter(x => x.date === date).length;
 html += `
<div class="calendar-day
${hasCompleted ? "completed-day" : ""}
${hasPaid ? "paid-day" : ""}
${hasBooking ? "has-booking" : ""}
${date === today ? "today" : ""}"
onclick="openBookingPopup('${date}')">
${d}

${bookingCount > 0
? `<span class="booking-count">${bookingCount}</span>`
: ""}
        </div>`;
}
console.log(firstDay, offset);
box.innerHTML = html;
document.getElementById("calendarWeek").innerHTML = `
<div>Mon</div>
<div>Tue</div>
<div>Wed</div>
<div>Thu</div>
<div>Fri</div>
<div>Sat</div>
<div>Sun</div>
`;
}
function prevMonth(){
    currentCalendarDate = new Date(
        currentCalendarDate.getFullYear(),
        currentCalendarDate.getMonth() - 1,
        1
    );
    renderCalendar();
}
function nextMonth(){
    currentCalendarDate = new Date(
        currentCalendarDate.getFullYear(),
        currentCalendarDate.getMonth() + 1,
        1
    );
    renderCalendar();
}

function filterByDate(date){
    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    let data = list.filter(x => x.date === date);

    if(data.length === 0){
        alert("No booking on " + date);
        return;
    }
    let html = "";
    data.forEach((x,index)=>{
        html += `
        <div class="booking-card" style="margin-bottom:15px;">
        ${x.photo ? `
        <img src="${x.photo}"
        onclick="openPhoto(this.src)"
        style="width:70px;height:70px;border-radius:50%;object-fit:cover;">
        ` : ""}
        <h3>${x.name}</h3>
        <p>📅 ${x.date}</p>
        <p>🕒 ${x.time}</p>
        <button onclick="window.location.href='tel:${x.phone}'">📞 Call</button>
        <button onclick="window.open('https://wa.me/91${x.phone}','_blank')">
        💬 WhatsApp
        </button>
        <button onclick="editBooking(${list.indexOf(x)});closeBookingPopup();">
        ✏️ Edit
        </button>
        <button onclick="markPaid('${x.date}','${x.time}');closeBookingPopup();">
        💰 Mark Paid
        </button>
        <button onclick="completeBooking('${x.date}','${x.time}');closeBookingPopup();">
        ✅ Complete
        </button>
        <button onclick="deleteBooking('${x.date}','${x.time}');closeBookingPopup();">
        🗑 Delete
        </button>
        <hr>
        </div>`;
    });
    document.getElementById("popupBookingList").innerHTML = html;

// नीचे वाली booking list छुपाओ
const bookingList = document.getElementById("bookingList");
if (bookingList) {
    bookingList.style.display = "none";
}

// Body scroll बंद


// Popup खोलो
const popup = document.getElementById("bookingPopup");
popup.style.display = "flex";
popup.scrollTop = 0;
}


function showAllBookings(){
    window.selectedDate = null;
    renderBookings();
}

function drawDashboardCharts(){

const list = JSON.parse(localStorage.getItem("appointments") || "[]");

const bookingCtx = document.getElementById("bookingChart");
const incomeCtx = document.getElementById("incomeChart");

if(!bookingCtx || !incomeCtx) return;

const monthNames=[
"Jan","Feb","Mar","Apr","May","Jun",
"Jul","Aug","Sep","Oct","Nov","Dec"
];

let bookingData=new Array(12).fill(0);
let incomeData=new Array(12).fill(0);

list.forEach(x=>{
let m = Number(x.date.split("-")[1])-1;
bookingData[m]++;

if(x.paid){
incomeData[m]+=Number(x.fees||0);
}
});

if(bookingChart){
    bookingChart.destroy();
}
bookingChart = new Chart(bookingCtx,{
type:"bar",
options:{
responsive:true,
plugins:{
legend:{display:false},
title:{
display:true,
text:"Monthly Bookings"
}
}
},
data:{
labels:monthNames,
datasets:[{
label:"Bookings",
data:bookingData
}]
}
});

if(incomeChart){
    incomeChart.destroy();
}
incomeChart = new Chart(incomeCtx,{
type:"line",
options:{
responsive:true,
plugins:{
title:{
display:true,
text:"Monthly Income"
}
}
},
data:{
labels:monthNames,
datasets:[{
label:"Income",
data:incomeData,
tension:0.4,
fill:true
}]
}
});

}

function loadTopCustomers(){
    const list = document.getElementById("topCustomersList");
    if(!list) return;
    let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    let customerData = {};
    history.forEach(x=>{
        let amount = Number(x.fees || x.amount || 0);
        if(!customerData[x.name]){
            customerData[x.name]=0;
        }
        customerData[x.name]+=amount;
    });
    let sorted = Object.entries(customerData)
        .sort((a,b)=>b[1]-a[1])
        .slice(0,10);
    if(sorted.length===0){
        list.innerHTML="<center>No customer data available.</center>";
        return;
    }
 list.innerHTML = sorted.map((x,i)=>{
let medal = "";
if(i===0) medal="🥇";
else if(i===1) medal="🥈";
else if(i===2) medal="🥉";
else medal="🏅";
let badge = x[1] >= 10000 ? "VIP" : "Regular";
return `
<div class="top-customer" onclick="openCustomerProfile('${x[0]}')">
<div class="customer-left">
<div class="customer-name">
${medal} ${x[0]}
</div>
<div class="customer-mobile">
💰 Total Paid : ₹${x[1]}
</div>
<span class="customer-badge ${badge==="VIP"?"vip":"regular"}">
${badge}
</span>
</div>
<div class="customer-amount">
₹${x[1]}
</div>
</div>
`;
}).join("");
}


function openCustomerProfile(name){

    const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    const customer = history.filter(x => x.name === name);

    let total = 0;
    customer.forEach(x => total += Number(x.fees || x.amount || 0));

    const today = new Date();
    today.setHours(0,0,0,0);

    let lastVisit = "-";
    let nextBooking = "-";

    customer.forEach(c=>{
        const p = c.date.split("-");
        const d = new Date(
            Number(p[0]),
            Number(p[1])-1,
            Number(p[2])
        );

        if(d <= today){
            lastVisit = c.date;
        }else if(nextBooking=="-"){
            nextBooking = c.date;
        }
    });

    document.getElementById("customerProfileContent").innerHTML = `
<h2>👤 ${name}</h2>
<hr>

<p>📅 Total Visits : ${customer.length}</p>
<p>💰 Total Paid : ₹${total}</p>
<p>📱 Mobile : ${customer[0]?.phone || "-"}</p>
<p>✅ Last Visit : ${lastVisit=="-" ? "No Previous Visit" : lastVisit}</p>
<p>📅 Next Booking : ${nextBooking}</p>

<h3>📜 Booking History</h3>

<div id="customerBookingHistory">

${customer.map(c=>`

<div class="history-card">

<b>📅 ${c.date}</b><br>
🕒 ${c.time}<br>
💰 ₹${c.fees || c.amount || 0}<br>
${c.paymentStatus=="Paid" ? "🟢 Paid" : "🟡 Pending"}

<div class="action-buttons">

<button class="call-btn"
onclick="window.open('tel:${c.phone || ""}')">
📞 Call
</button>

<button class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${c.phone}','_blank')">
💬 WhatsApp
</button>

<button class="delete-btn"
onclick="deleteCustomerBooking('${c.receiptNo || ""}')">
🗑 Delete
</button>

</div>

</div>

`).join("")}

</div>
`;

    document.getElementById("customerProfileModal").style.display = "flex";
}

function closeCustomerProfile(){
    document.getElementById("customerProfileModal").style.display = "none";
}
function updateNextBooking(){
const list = JSON.parse(localStorage.getItem("appointments") || "[]");
if(list.length===0){
document.getElementById("nextBookingName").textContent="No Upcoming Booking";
document.getElementById("nextBookingDate").textContent="";
document.getElementById("nextBookingTime").textContent="";
return;
}
list.sort((a,b)=>{
return new Date(a.date+" "+a.time) - new Date(b.date+" "+b.time);
});
const now = new Date();
const upcoming = list
.filter(x => new Date(x.date + " " + x.time) >= now)
.sort((a,b)=>
new Date(a.date + " " + a.time) -
new Date(b.date + " " + b.time)
);
if(upcoming.length===0){
document.getElementById("nextBookingName").textContent="No Upcoming Booking";
document.getElementById("nextBookingDate").textContent="";
document.getElementById("nextBookingTime").textContent="";
return;
}
let x = upcoming[0];
document.getElementById("nextBookingName").textContent="👤 "+x.name;
document.getElementById("nextBookingDate").textContent="📅 "+x.date;
document.getElementById("nextBookingTime").textContent="🕒 "+x.time;
let call=document.getElementById("nextCallBtn");
call.style.display="inline-block";
call.onclick=()=>window.location.href="tel:"+x.phone;
let wa=document.getElementById("nextWhatsappBtn");
wa.style.display="inline-block";
wa.onclick=()=>window.open("https://wa.me/91"+x.phone,"_blank");
}

function sendReminder(date,time){
const list = JSON.parse(localStorage.getItem("appointments") || "[]");
const x = list.find(a =>
a.date === date && a.time === time
);
if(!x){
alert("Booking Not Found");
return;
}
const msg =
`🙏 Namaste ${x.name}
यह आपकी Appointment Reminder है।
📅 Date : ${x.date}
🕒 Time : ${x.time}
कृपया समय पर पधारें।
Pandit Dharmendra Dwivedi
Vastu Shastra & Astrology Services`;
window.open(
"https://wa.me/91"+x.phone+
"?text="+encodeURIComponent(msg),
"_blank"
);
}

function renderTomorrowBookings(){
    const box = document.getElementById("tomorrowBookingList");
    if(!box) return;

    const list = JSON.parse(localStorage.getItem("appointments") || "[]");

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate()+1);

    const dateStr =
        tomorrow.getFullYear()+"-"+
        String(tomorrow.getMonth()+1).padStart(2,"0")+"-"+
        String(tomorrow.getDate()).padStart(2,"0");

    const data = list.filter(x => x.date === dateStr);

    if(data.length===0){
        box.innerHTML =
        "<p style='text-align:center;color:#fff'>No Appointment Tomorrow</p>";
        return;
    }

    box.innerHTML = "";

    data.forEach((x)=>{

        box.innerHTML += `

<div class="tomorrow-card">

${x.photo ? `
<img src="${x.photo}"
onclick="openPhoto(this.src)"
style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid #d6a642;margin-bottom:12px;cursor:pointer;">
` : ""}

<div class="booking-name">${x.name}</div>

<div class="booking-date">📅 ${x.date}</div>

<div class="booking-time">🕒 ${x.time}</div>
<div class="booking-buttons">

<button class="history-whatsapp-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>

<button class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

<button class="reminder-btn"
onclick="sendReminder('${x.date}','${x.time}')">
🔔 Reminder
</button>

<button class="edit-btn"
onclick="editBooking(${list.findIndex(a=>a.date===x.date && a.time===x.time)})">
✏️ Edit
</button>

<button class="complete-btn"
onclick="completeBooking('${x.date}','${x.time}')">
✅ Complete
</button>

${x.paid
? `<button class="paid-btn" disabled>✅ Paid</button>`
: `<button class="paid-btn"
onclick="markPaid('${x.date}','${x.time}')">
💰 Mark Paid
</button>`}

<button class="remove-btn"
onclick="deleteBooking('${x.date}','${x.time}')">
🗑 Delete
</button>

</div>

`;

    });

}

function scrollToBooking(){
    document.getElementById("bookingList").scrollIntoView({
        behavior:"smooth"
    });
}

function searchReceipt(){
let receiptNo =
document.getElementById("receiptSearch").value.trim().toUpperCase();
const history =
JSON.parse(localStorage.getItem("historyAppointments") || "[]");
const x = history.find(item =>
item.receiptNo === receiptNo ||
item.receiptNo.endsWith(receiptNo)
);
if(!x){
alert("Receipt Not Found");
return;
}
printReceipt(x.date, x.time);
}

function downloadPDF(customerName, receiptNo){
    const element = document.querySelector(".receipt");
    if(!element){
        alert("Receipt not found");
        return;
    }
    const safeName = (customerName || "Customer")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "_");
    const safeReceipt = receiptNo || "Receipt";
    const opt = {
        margin: 5,
        filename: `${safeName}_${safeReceipt}.pdf`,
        image: {
            type: "jpeg",
            quality: 1
        },
        html2canvas: {
            scale: 2,
            useCORS: true
        },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }
    };
    html2pdf()
        .set(opt)
        .from(element)
        .save();
}

function openCustomerModal(){
try{
const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
let html = "";
history.forEach(x=>{
html += `
<div style="border:1px solid #ccc;padding:10px;margin:10px 0;border-radius:8px;background:#fff;color:#000;">
<b>👤 ${x.name || "-"}</b><br>
📱 ${x.phone || "-"}<br>
📅 ${x.date || "-"} ${x.time || ""}<br>
💰 ₹${x.fees || 0}<br>
🧾 ${x.receiptNo || "-"}
</div>
`;
});
document.getElementById("customerList").innerHTML = html;
const modal = document.getElementById("customerModal");
modal.style.display = "block";
modal.style.position = "fixed";
modal.style.left = "0";
modal.style.top = "0";
modal.style.width = "100%";
modal.style.height = "100%";
modal.style.background = "rgba(0,0,0,0.6)";
modal.style.zIndex = "999999";
const content = modal.querySelector(".modal-content");
if(content){
content.style.background = "#fff";
content.style.color = "#000";
content.style.width = "90%";
content.style.maxWidth = "500px";
content.style.margin = "40px auto";
content.style.padding = "20px";
content.style.borderRadius = "12px";
}
}catch(e){
alert(e);
}
}

function closeCustomerModal(){
document.getElementById("customerModal").style.display = "none";
}
function openReceiptModal(){
const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
let html = "";
history.forEach(x=>{
html += `
<div style="border:1px solid #ccc;padding:10px;margin:10px 0;border-radius:8px;background:#fff;color:#000;">
<b>${x.receiptNo}</b><br>
👤 ${x.name}<br>
📅 ${x.date}<br>
💰 ₹${x.fees}<br><br>
<button onclick="viewReceipt('${x.receiptNo}')">👁 View</button>
</div>
`;
});
document.getElementById("receiptList").innerHTML = html;
const modal = document.getElementById("receiptModal");
modal.style.display = "block";
modal.style.position = "fixed";
modal.style.left = "0";
modal.style.top = "0";
modal.style.width = "100%";
modal.style.height = "100%";
modal.style.background = "rgba(0,0,0,0.6)";
modal.style.zIndex = "999999";
const content = modal.querySelector(".modal-content");
if(content){
content.style.background="#fff";
content.style.color="#000";
content.style.width="90%";
content.style.maxWidth="500px";
content.style.margin="40px auto";
content.style.padding="20px";
content.style.borderRadius="12px";
}
}
function closeReceiptModal(){
document.getElementById("receiptModal").style.display="none";
}

document.getElementById("customerPhoto").addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = function () {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let w = img.width;
        let h = img.height;
        const max = 600;
        if (w > h) {
            if (w > max) {
                h = h * max / w;
                w = max;
            }
        } else {
            if (h > max) {
                w = w * max / h;
                h = max;
            }
        }
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);
        document.getElementById("photoPreview").src =
            canvas.toDataURL("image/jpeg", 0.6);
        document.getElementById("photoPreview").style.display = "block";
    };
    img.src = URL.createObjectURL(file);
});

function openPhoto(src){
document.getElementById("modalPhoto").src = src;
document.getElementById("photoModal").style.display = "flex";
}
function closePhoto(){
document.getElementById("photoModal").style.display = "none";
}

function openBookingPopup(date){

    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    let data = list.filter(x => x.date === date);

    if(data.length===0){
        alert("No Booking");
        return;
    }

    let html="";

    data.forEach((x,index)=>{

        let realIndex=list.findIndex(a=>
            a.date===x.date &&
            a.time===x.time
        );

        html+=`
<div class="booking-card">

${x.photo ? `
<img src="${x.photo}"
onclick="openPhoto(this.src)"
style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid #d6a642;">
`:""}

<div class="booking-name">${x.name}</div>

<div class="booking-date">📅 ${x.date}</div>

<div class="booking-time">🕒 ${x.time}</div>

<div class="booking-buttons">

<button class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>

<button class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

<button class="edit-btn"
onclick="editBooking(${realIndex});closeBookingPopup();">
✏️ Edit
</button>

<button class="complete-btn"
onclick="completeBooking('${x.date}','${x.time}');closeBookingPopup();">
✅ Complete
</button>

${
x.paid
?
`<button class="paid-btn" disabled>✅ Paid</button>`
:
`<button class="paid-btn"
onclick="markPaid('${x.date}','${x.time}');closeBookingPopup();">
💰 Mark Paid
</button>`
}

<button class="remove-btn"
onclick="deleteBooking('${x.date}','${x.time}');closeBookingPopup();">
🗑 Delete
</button>

</div>

</div>
`;

    });

    document.getElementById("popupBookingList").innerHTML = html;
const bookingList = document.getElementById("bookingList");
if (bookingList) {
    bookingList.style.display = "none";
}
document.body.classList.add("popup-open");
document.getElementById("bookingPopup").style.display = "flex";
}

function closeBookingPopup(){
    document.getElementById("bookingPopup").style.display = "none";
    const bookingList = document.getElementById("bookingList");
    if (bookingList) {
        bookingList.style.display = "block";
    }
}