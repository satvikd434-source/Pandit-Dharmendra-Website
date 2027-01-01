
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
loadPaymentRequests();
let today=new Date();
let yyyy=today.getFullYear();
let mm=String(today.getMonth()+1).padStart(2,"0");
let dd=String(today.getDate()).padStart(2,"0");
const bookDate = document.getElementById("bookDate");
if (bookDate) {
    bookDate.min = `${yyyy}-${mm}-${dd}`;
}
}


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

const remedy = document.getElementById("daily-remedy");
const mantra = document.getElementById("daily-mantra");

if (remedy) remedy.innerText = remedies[day][0];
if (mantra) mantra.innerText = remedies[day][1];

});

async function loginAdmin(){
    const pass = document.getElementById("adminPassword").value.trim();
    if (!pass) { alert("Admin password bhariye"); return; }
    if (!window.firebaseAdminLogin) { alert("Firebase load nahi hua. Internet connection check karein."); return; }
    try {
        await window.firebaseAdminLogin("dwivedi.dharmendra471@gmail.com", pass);
        localStorage.setItem("adminLogged", "true");
        document.body.classList.add("admin-open");
        document.getElementById("admin").style.display="block";
        document.getElementById("adminBox").style.display="block";
        document.getElementById("loginBtn").style.display="none";
        document.getElementById("logoutBtn").style.display="inline-flex";
        await window.firebaseLoadAdminData();
        if (window.loadDailyUpdatesAdmin) window.loadDailyUpdatesAdmin();
        renderServices(); renderBookings(); renderHistory(); updateDashboard();
        renderCalendar(); drawDashboardCharts(); renderTodayReminders();
        renderFollowupCustomers(); renderRescheduleRequests(); renderCancelRequests();
        renderCancelHistory(); autoMoveToHistory();
        setTimeout(()=>document.getElementById("admin").scrollIntoView({behavior:"smooth",block:"start"}),100);
        document.getElementById("adminPassword").value="";
        alert("Login Successful — Firebase Admin connected");
    } catch (error) {
        console.error(error);
        alert("Admin login nahi hua: " + (error.message || "Password ya Firebase settings check karein."));
    }
}

function logoutAdmin(){

if (window.firebaseAdminLogout) window.firebaseAdminLogout();
localStorage.removeItem("adminLogged");

document.body.classList.remove(
"admin-open"
);

document.getElementById("admin").style.display="none";

document.getElementById(
"adminBox"
).style.display="none";

document.getElementById(
"loginBtn"
).style.display="inline-block";

document.getElementById(
"logoutBtn"
).style.display="none";

document.getElementById(
"exportBtn"
).style.display="none";

document.getElementById(
"adminPassword"
).value="";

renderServices();

let box =
document.getElementById("bookingList");

if(box){

box.innerHTML="";
box.style.display="none";

}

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

    const box = document.getElementById("todayServices");

    if(!box) return;

    const services = JSON.parse(
        localStorage.getItem("todayServices") || "[]"
    );

    const isAdmin =
        localStorage.getItem("adminLogged") === "true";

    box.innerHTML = "";

    if(services.length === 0){

        box.style.display = "none";
        return;

    }

    box.style.display = "block";

    services.forEach((service,index)=>{

        const card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `

            <span>${service}</span>

            ${
                isAdmin
                ?
                `
                <div class="booking-buttons">

                    <div class="bottom-buttons">

                        <button
                            class="edit-btn"
                            onclick="editService(${index})">
                            ✏️ Edit
                        </button>
                        <button
                            class="remove-btn"
                            onclick="removeService(${index})">
                            ❌ Remove
                        </button>
                    </div>
                </div>
                `
                :
                ""
            }
        `;

        box.appendChild(card);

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

async function bookAppointment(){

let editingBooking = localStorage.getItem("editingBooking");
let btn = document.getElementById("bookBtn");
let name = document.getElementById("custName");
let phone = document.getElementById("custPhone");
let date = document.getElementById("bookDate");
let time = document.getElementById("bookTime");
let service = document.getElementById("serviceType");
let purpose = document.getElementById("bookingPurpose");
let locationField = document.getElementById("bookingLocation");

let preview = document.getElementById("photoPreview");
let customerPhoto = "";

if(
    preview &&
    preview.src &&
    preview.style.display !== "none"
){
    customerPhoto = preview.src;
}

if(
!name.value.trim() ||
!phone.value.trim() ||
!service.value ||
!locationField || !locationField.value.trim() ||
!date.value ||
!time.value
){
alert("कृपया नाम, मोबाइल, सेवा, पूजा का स्थान, तारीख और समय भरें।");
return;
}

btn.innerHTML="⏳ Sending...";
btn.disabled=true;

let msg =
`🙏 *New Appointment Booking*

👤 Name: ${name.value}
📱 Phone: ${phone.value}
🛕 Service: ${service.value}
📅 Date: ${date.value}
🕒 Time: ${time.value}
📝 Purpose: ${purpose.value || "-"}
📍 Location: ${locationField ? (locationField.value || "-") : "-"}
🌐 Booked From :
Pandit Dharmendra Dwivedi Website`;

// ===== UPDATE BOOKING =====

if(editingBooking !== null){

let list = JSON.parse(localStorage.getItem("appointments") || "[]");

list[editingBooking]={
    ...list[editingBooking],
    name:name.value,
    phone:phone.value,
    service:service.value,
purpose:purpose.value,
    location:locationField ? locationField.value : "",
    date:date.value,
    time:time.value,
    photo:customerPhoto || ""
};

localStorage.setItem("appointments",JSON.stringify(list));
localStorage.removeItem("editingBooking");

renderBookings();
renderHistory();
updateDashboard();
drawDashboardCharts();
renderCalendar();
renderTomorrowBookings();
renderTodayReminders();
renderFollowupCustomers();

name.value="";
phone.value="";
date.value="";
time.value="";

if(preview){
    preview.src="";
    preview.style.display="none";
}

btn.innerHTML="📞 Confirm Booking";
btn.disabled=false;

alert("✅ Booking Updated");
return;
}

// ===== NEW BOOKING =====

if(isBooked(date.value,time.value)){
alert("⚠️ This slot already booked");
btn.innerHTML="📞 Confirm Booking";
btn.disabled=false;
return;
}

let booking;
let localBookingSaved = false;
try {
    if (typeof window.firebaseWaitForPendingSaves !== "function") {
        throw new Error("Firebase integration did not initialize.");
    }
    const signedCustomer = JSON.parse(localStorage.getItem("customerSession") || "null");
    const firebaseUser = window.firebaseWaitForAuth
        ? await window.firebaseWaitForAuth()
        : (window.firebaseAuth && window.firebaseAuth.currentUser);
    const customerUid = signedCustomer && firebaseUser &&
        signedCustomer.authUid === firebaseUser.uid &&
        String(signedCustomer.phone).replace(/\D/g, "") === String(phone.value).replace(/\D/g, "")
        ? firebaseUser.uid : "";

    booking = saveBooking({
        ...(customerUid ? {
            customerUid,
            customerEmail: signedCustomer.email || ""
        } : {}),
        name:name.value,
        phone:phone.value,
        service:service.value,
        purpose:purpose.value,
        location:locationField ? locationField.value : "",
        date:date.value,
        time:time.value,
        photo:customerPhoto || "",
        amount:0,
        paid:false
    });
    localBookingSaved = true;

    // Do not show booking success until Firestore confirms the write.
    await window.firebaseWaitForPendingSaves();
} catch (cloudError) {
    console.error("Booking cloud save failed", cloudError);
    alert(localBookingSaved
        ? "बुकिंग इस डिवाइस पर सेव हुई, लेकिन Firebase में सेव नहीं हुई। इसे confirmed online booking न मानें। कृपया Admin से संपर्क करें।"
        : "बुकिंग की पुष्टि नहीं हो सकी। Firebase/Internet connection जाँचकर दोबारा प्रयास करें।");
    btn.innerHTML="📞 Confirm Booking";
    btn.disabled=false;
    return;
}

renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
renderTomorrowBookings();
renderTodayReminders();
renderFollowupCustomers();

alert(
`════════════════════════════

✅ Booking Successfully Created

👤 Name : ${booking.name}

🆔 Booking ID : ${booking.bookingId}
🧾 Receipt No : ${booking.receiptNo}

📅 Date : ${booking.date}
🕒 Time : ${booking.time}

कृपया Booking ID सुरक्षित रखें।

════════════════════════════`
);

window.open(
`https://wa.me/917385540787?text=${encodeURIComponent(msg)}`
);

setTimeout(()=>{

name.value="";
phone.value="";
service.value="";
purpose.value="";
if(locationField) locationField.value="";
date.value="";
time.value="";

if(preview){
    preview.src="";
    preview.style.display="none";
}

btn.innerHTML="📞 Confirm Booking";
btn.disabled=false;


},1500);

}

// ===== Upload Photo Preview =====

const customerPhotoInput = document.getElementById("customerPhoto");
const fileName = document.getElementById("fileName");
const preview = document.getElementById("photoPreview");

if (customerPhotoInput && fileName && preview) {

    customerPhotoInput.addEventListener("change", function () {

        if (this.files && this.files.length > 0) {

            fileName.style.display = "block";
fileName.textContent = this.files[0].name;

            preview.src = URL.createObjectURL(this.files[0]);
            preview.style.display = "block";

        } else {

            fileName.textContent = "";
fileName.style.display = "none";
            preview.src = "";
            preview.style.display = "none";

        }

    });

}

function saveBooking(data){

    let list = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let editing = localStorage.getItem("editingBooking");

    if(editing !== null){

        // ===== Edit Booking =====
        list[Number(editing)] = {
            ...list[Number(editing)],
            ...data
        };

        localStorage.removeItem("editingBooking");

    }else{

        // ===== Auto Booking Number =====
        let bookingCounter = Number(
            localStorage.getItem("bookingCounter") || "0"
        ) + 1;

        localStorage.setItem(
            "bookingCounter",
            bookingCounter
        );

        data.bookingId =
            "BK-" + String(bookingCounter).padStart(6,"0");

        data.receiptNo =
            "RCP-" + String(bookingCounter).padStart(6,"0");

        list.push(data);

    }

    localStorage.setItem(
        "appointments",
        JSON.stringify(list)
    );

    renderBookings();
    updateDashboard();
    drawDashboardCharts();
    renderTodayReminders();
    renderFollowupCustomers();
    return data;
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
    box.style.visibility = "visible";
box.style.opacity = "1";
box.style.minHeight = "500px";
    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    list.sort((a, b) => {
    const dateA = new Date(a.date + "T" + a.time);
    const dateB = new Date(b.date + "T" + b.time);
    return dateA - dateB;
});
    box.innerHTML = "";
    let today = new Date();
    today.setHours(0,0,0,0);
    list.forEach((x,index)=>{
        let parts = x.date.split("-");
        let d = new Date(
            Number(parts[0]),
            Number(parts[1])-1,
            Number(parts[2])
        );
        d.setHours(0,0,0,0);
        // Calendar Date Filter
        if(window.selectedDate){
            if(x.date !== window.selectedDate){
                return;
            }

        }else{

            // Show All Bookings
            // अगर Past भी दिखानी है तो नीचे वाली line delete कर देना
            if(d < today) return;

        }

        box.innerHTML += `

<div class="booking-card" data-date="${x.date}">

<div class="booking-header"
onclick="toggleBooking(${index})">

<div class="booking-summary">

${x.photo ? `
<img src="${x.photo}"
onclick="event.stopPropagation();openPhoto(this.src)"
style="width:45px;
height:45px;
border-radius:50%;
object-fit:cover;
margin-right:10px;
border:2px solid #d6a642;">
` : ""}

<div class="booking-title">

<div class="booking-name">
${x.name}
</div>

<div class="booking-mini">
📅 ${x.date} &nbsp; 🕒 ${x.time}
</div>

</div>

</div>

<div class="booking-status ${x.completed ? 'completed' : 'pending'}">
${x.completed ? "🟢" : "🟡"}
</div>

</div>

<div id="booking-${index}" class="booking-details">

${x.service ? `
<div class="booking-service">
🛕 <b>Service:</b> ${x.service}
</div>
` : ""}

${x.purpose ? `
<div class="booking-purpose">
📝 <b>Purpose:</b> ${x.purpose}
</div>
` : ""}

<div class="booking-buttons">

<div class="top-buttons">

<button type="button"
class="call-btn"
onclick="event.stopPropagation();window.location.href='tel:${x.phone}'">
📞 Call
</button>

<button type="button"
class="admin-whatsapp-btn"
onclick="event.stopPropagation();window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

</div>

<div class="bottom-buttons">

<button class="reminder-btn"
onclick="event.stopPropagation();sendReminder('${x.date}','${x.time}')">
🔔 Reminder
</button>

<button class="edit-btn"
onclick="event.stopPropagation();editBooking(${index})">
✏️ Edit
</button>

<button class="complete-btn"
onclick="event.stopPropagation();completeBooking('${x.date}','${x.time}')">
✅ Complete
</button>

<button class="remove-btn"
onclick="event.stopPropagation();deleteBooking('${x.date}','${x.time}')">
🗑 Delete
</button>

</div>

</div>

</div>

</div>
`;
    });
    if(box.innerHTML==""){
        box.innerHTML="<p style='text-align:center;color:#fff'>No Booking Found</p>";
    }
    updateDashboard();
    drawDashboardCharts();
    renderTodayReminders();
    renderFollowupCustomers();
}

function toggleBooking(index){
const box=document.getElementById("booking-"+index);
if(box){
box.classList.toggle("show");
}
}

function searchBooking(){
    let key = document.getElementById("bookingSearch")
        .value
        .toLowerCase()
        .trim();
    let cards = document.querySelectorAll("#bookingList .booking-card");
    let found = false;
    cards.forEach(card=>{
        let text = card.innerText.toLowerCase();
        if(key==="" || text.includes(key)){
            card.style.display = "block";
            found = true;
        }else{
            card.style.display = "none";
        }
    });
    let msg = document.getElementById("noBookingMsg");
    if(!found){
        if(!msg){
            const box = document.getElementById("bookingList");
            msg = document.createElement("p");
            msg.id = "noBookingMsg";
            msg.style.textAlign = "center";
            msg.style.color = "#fff";
            msg.style.fontSize = "18px";
            msg.style.marginTop = "20px";
            msg.innerHTML = "❌ No Booking Found";
            box.appendChild(msg);
        }
    }else{
        if(msg) msg.remove();
    }
}

function renderHistory(){

    let box = document.getElementById("historyList");
    if(!box) return;

    let list = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    box.replaceChildren();

    list.forEach((x,index)=>{

        let paymentText = "";

        if(x.paymentStatus === "Paid"){
            paymentText = "🟢 Paid";
        }else if(x.paymentStatus === "Partial"){
            paymentText = "🟡 Partial Paid";
        }else if(
            x.paymentStatus === "Pending" ||
            x.paymentStatus === "Unpaid"
        ){
            paymentText = "🔴 Unpaid";
        }

        box.innerHTML += `

<div class="service-card">

<div class="booking-header"
onclick="toggleHistory(${index})">

<div class="booking-summary">

${x.photo ? `
<img src="${x.photo}"
onclick="event.stopPropagation();openPhoto(this.src)"
style="width:45px;
height:45px;
border-radius:50%;
object-fit:cover;
margin-right:10px;
border:2px solid #d6a642;">
` : ""}

<div class="booking-title">

<div class="booking-name">
${x.name}
</div>

<div class="booking-mini">
${paymentText} &nbsp; 📅 ${x.date} &nbsp; 🕒 ${x.time}
</div>

</div>

</div>

<div class="booking-status completed">
✅
</div>

</div>

<div id="history-${index}" class="history-details">

<div class="service-info">

${x.completed ? `<div>✅ Completed</div>` : ""}

${paymentText ? `<div>${paymentText}</div>` : ""}

<div>📅 ${x.date}</div>

<div>🕒 ${x.time}</div>

${x.fees ? `<div>💰 Total Fees : ₹${x.fees}</div>` : ""}

${x.received !== undefined ? `<div>💵 Received : ₹${x.received}</div>` : ""}

${x.balance !== undefined ? `<div>⏳ Balance : ₹${x.balance}</div>` : ""}

${x.paymentMethod ? `<div>💳 Method : ${x.paymentMethod}</div>` : ""}

${x.receiptNo ? `<div>🧾 Receipt : ${x.receiptNo}</div>` : ""}

${x.paymentDate ? `<div>📅 Paid On : ${x.paymentDate}</div>` : ""}

</div>

<div class="history-actions">
  <button
class="receipt-btn"
onclick="printReceipt('${x.date}','${x.time}')">
🧾 Receipt
</button>

${x.paymentStatus === "Partial" && Number(x.balance) > 0 ? `
<button
class="balance-btn"
onclick="receiveRemainingPayment('${x.receiptNo}')">
<span class="balance-icon">💰</span>
<span>Balance</span>
</button>
` : ``}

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

</div>

`;

});

}

function toggleHistory(index){

    const box = document.getElementById("history-" + index);

    if(!box) return;

    document.querySelectorAll(".history-details").forEach(item=>{
        if(item !== box){
            item.classList.remove("show");
        }
    });

    box.classList.toggle("show");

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

function markPaid(date,time,paymentMode,transactionId,paymentNote){
let fee = document.getElementById("paymentAmount").value.trim();
if(fee === ""){
    alert("Enter Amount");
    return;
}
let list = JSON.parse(localStorage.getItem("appointments") || "[]");
let booking = list.find(x => x.date===date && x.time===time);
if(!booking){
    alert("Booking not found");
    return;
}
booking.paid = true;
booking.paymentStatus = "Paid";
booking.paymentMode = paymentMode;
booking.transactionId = transactionId;
booking.paymentNote = paymentNote;

booking.fees = Number(fee);
booking.paymentDate = new Date().toLocaleString();
booking.paymentMode = paymentMode;

const today = new Date();
const datePart =
today.getFullYear().toString() +
String(today.getMonth()+1).padStart(2,"0") +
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

// Payment History Save
let paymentHistory = JSON.parse(
    localStorage.getItem("paymentHistory") || "[]"
);

paymentHistory.unshift({
    receiptNo: booking.receiptNo,
    name: booking.name,
    phone: booking.phone,
    amount: booking.fees,
    paymentMode: booking.paymentMode || "Cash",
    paymentDate: booking.paymentDate,
    bookingDate: booking.date,
    bookingTime: booking.time
});

localStorage.setItem(
    "paymentHistory",
    JSON.stringify(paymentHistory)
);

localStorage.setItem(
    "appointments",
    JSON.stringify(list)
);

renderBookings();
renderHistory();
updateDashboard();
renderCalendar();
drawDashboardCharts();
renderTomorrowBookings();
renderTodayReminders();
renderFollowupCustomers();
showToast("💰 Payment Marked");

}

function deleteBooking(date,time){
console.log("Delete",date,time);
alert("Delete Clicked");
    if(!confirm("Delete this booking?")){
        return;
    }
    let list = JSON.parse(localStorage.getItem("appointments") || "[]");
    list = list.filter(x => !(x.date === date && x.time === time));
    localStorage.setItem("appointments", JSON.stringify(list));
    renderBookings();
    renderHistory();
    renderCalendar();
    updateDashboard();
    drawDashboardCharts();
    showToast("🗑️ Booking Deleted");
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

let completeBookingDate = "";
let completeBookingTime = "";
function openCompleteBookingPopup(date,time){
    completeBookingDate = date;
    completeBookingTime = time;
    document.getElementById("completeBookingPopup").style.display = "flex";
}

function closeCompleteBookingPopup(){
    document.getElementById("completeBookingPopup").style.display = "none";
}

function finishBooking(){
    let status =
    document.getElementById("paymentStatus").value;
    let method =
document.getElementById("paymentMethod").value;
    let fees = Number(
        document.getElementById("totalFees").value || 0
    );
    let received = Number(
        document.getElementById("receivedAmount").value || 0
    );
    let balance = fees - received;
    closeCompleteBookingPopup();
    completeBookingFinal({
    paymentStatus: status,
    paymentMethod: method,
    fees: fees,
    received: received,
    balance: balance
});
}

function calculateBalance(){

    const status = document.getElementById("paymentStatus").value;

    let fees = Number(
        document.getElementById("totalFees").value || 0
    );

    let receivedInput =
        document.getElementById("receivedAmount");

    let balanceInput =
        document.getElementById("balanceAmount");

    if(status === "Paid"){

        receivedInput.value = fees;
        receivedInput.readOnly = true;
        balanceInput.value = 0;
        return;

    }

    if(status === "Pending"){

        receivedInput.value = 0;
        receivedInput.readOnly = true;
        balanceInput.value = fees;
        return;

    }

    // Partial Payment
    receivedInput.readOnly = false;

    let received = Number(
        receivedInput.value || 0
    );

    let balance = fees - received;

    if(balance < 0){
        balance = 0;
    }

    balanceInput.value = balance;
}

function paymentStatusChanged(){

    const status = document.getElementById("paymentStatus").value;

    const feesInput = document.getElementById("totalFees");
    const receivedInput = document.getElementById("receivedAmount");
    const balanceInput = document.getElementById("balanceAmount");

    let fees = Number(feesInput.value || 0);

    if(status === "Paid"){

        receivedInput.value = fees;
        balanceInput.value = 0;
        receivedInput.readOnly = true;

    }else if(status === "Pending"){

        receivedInput.value = 0;
        balanceInput.value = fees;
        receivedInput.readOnly = true;

    }else{

        receivedInput.readOnly = false;
        calculateBalance();

    }
calculateBalance();
}

function completeBooking(date,time){

    let today = new Date();
    today.setHours(0,0,0,0);
    let bookingDate = new Date(date + "T00:00:00");
    bookingDate.setHours(0,0,0,0);
    if(bookingDate.getTime() > today.getTime()){
        alert("❌ Future booking complete nahi kar sakte.");
        return;
    }
    openCompleteBookingPopup(date,time);
}

function completeBookingFinal(payment){

    let date = completeBookingDate;
    let time = completeBookingTime;

    let list = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    let booking = list.find(x =>
        x.date === date &&
        x.time === time
    );

    if(!booking){
        alert("Booking not found");
        return;
    }

    // Complete Booking
    booking.completed = true;
    booking.completedAt = new Date().toLocaleString();

    // Payment Details
    booking.paymentStatus = payment.paymentStatus;
    booking.paymentMethod = payment.paymentMethod;
    booking.paymentDate = new Date().toLocaleDateString();
    booking.paid = payment.paymentStatus === "Paid";

    booking.fees = Number(payment.fees || 0);
    booking.received = Number(payment.received || 0);
    booking.balance = Number(payment.balance || 0);

    // Dashboard Fields
    booking.totalFees = booking.fees;
    booking.receivedAmount = booking.received;
    booking.pendingAmount = booking.balance;

    // Payment History
    booking.paymentHistory = booking.paymentHistory || [];

    booking.paymentHistory.push({
        amount: booking.received,
        method: booking.paymentMethod,
        status: booking.paymentStatus,
        date: new Date().toLocaleString()
    });

    // Receipt Number
    if(!booking.receiptNo){

        let year = new Date().getFullYear();
        let historyCount = history.length + 1;

        booking.receiptNo =
            "RCP-" +
            year +
            "-" +
            String(historyCount).padStart(4,"0");
    }

    // Save History
    history.unshift({...booking});

    // Remove Pending Booking
    list = list.filter(x =>
        !(x.date === date && x.time === time)
    );

    localStorage.setItem(
        "appointments",
        JSON.stringify(list)
    );

    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(history)
    );

    // Refresh
    renderBookings();
    renderHistory();
    renderTodayReminders();
    renderFollowupCustomers();
    updateDashboard();
    renderCalendar();
    drawDashboardCharts();
    renderTomorrowBookings();

    // Follow-up Popup
    openFollowupPopup(booking);

    alert("✅ Booking Completed Successfully");

}


function saveFollowupPopup(){

    let date =
    document.getElementById("popupFollowupDate").value;
    let note =
    document.getElementById("popupFollowupNote").value;
    if(!date){
        alert("Select Follow-up Date");
        return;
    }
    let history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );
    history.forEach(x=>{
        if(
            x.name==followupBooking.name &&
            x.date==followupBooking.date &&
            x.time==followupBooking.time
        ){
            x.tag="Follow-up";
            x.followupDate=date;
            x.note=note;
        }
    });
    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(history)
    );
    document.getElementById("followupPopup").style.display="none";
    renderHistory();
    renderFollowupCustomers();

    alert("✅ Follow-up Saved");
}

function skipFollowupPopup(){
    document.getElementById("followupPopup").style.display="none";
    alert("Booking Completed");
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

const allBookings = [...bookings, ...history];

const now = new Date();

const today =
now.getFullYear() + "-" +
String(now.getMonth()+1).padStart(2,"0") + "-" +
String(now.getDate()).padStart(2,"0");

const monthStr =
now.getFullYear() + "-" +
String(now.getMonth()+1).padStart(2,"0");

// Booking Counts
document.getElementById("todayCount").textContent =
bookings.filter(x=>x.date===today).length;

document.getElementById("totalBookings").textContent =
bookings.length;

document.getElementById("pendingCount").textContent =
bookings.filter(x=>!x.completed).length;

document.getElementById("historyCount").textContent =
history.length;

// Payment Counts
document.getElementById("paidCount").textContent =
allBookings.filter(x=>x.paymentStatus==="Paid").length;

document.getElementById("unpaidCount").textContent =
allBookings.filter(x=>x.paymentStatus==="Pending").length;

// Earnings (Received Amount)
const totalEarn = allBookings.reduce(
(sum,x)=>sum+Number(x.received || x.receivedAmount || 0),0);

const todayEarn = allBookings
.filter(x=>x.date===today)
.reduce((sum,x)=>sum+Number(x.received || x.receivedAmount || 0),0);

const monthEarn = allBookings
.filter(x=>x.date.startsWith(monthStr))
.reduce((sum,x)=>sum+Number(x.received || x.receivedAmount || 0),0);

document.getElementById("earningsCount").textContent="₹"+totalEarn;
document.getElementById("todayEarnings").textContent="₹"+todayEarn;
document.getElementById("monthEarnings").textContent="₹"+monthEarn;
document.getElementById("totalEarnings").textContent="₹"+totalEarn;

// Customer Stats
const uniqueCustomers =
[...new Set(allBookings.map(x=>x.phone || x.name))];

document.getElementById("totalCustomers").textContent =
uniqueCustomers.length;

document.getElementById("totalReceipts").textContent =
history.filter(x=>x.receiptNo).length;

// Refresh Widgets
renderTomorrowBookings();
renderFollowupCustomers();
updateNextBooking();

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

<div style="text-align:center;padding-bottom:15px;border-bottom:3px solid #d4af37;">
<img src="file_000000001dcc71f8a65b2157f5fe114b.png"
width="110"
style="margin-bottom:10px;">

<div style=" font-size:30px;font-weight:bold;
color:#8B0000; letter-spacing:.5px;">
Pandit Dharmendra Dwivedi
</div>

<div style=" font-size:18px; font-weight:bold;
color:#555; margin-top:6px;">
Vastu Shastra & Astrology Services
</div>
<div style=" margin-top:8px; font-size:15px;
color:#666;">
📍 Virar West, Mumbai
</div>
<div style=" margin-top:6px; font-size:14px;
color:#888;">
☎ 9004647791
&nbsp;&nbsp;|&nbsp;&nbsp;
📧 vastuastrologyservices@gmail.com
</div>
</div>
<div style="height:18px"></div>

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

<table style="width:100%;border-collapse:collapse;font-size:16px;">

<tr>
<td style="width:190px;padding:8px 10px;"><b>🧾 Receipt No.</b></td>
<td><b>${x.receiptNo || "-"}</b></td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>👤 Customer Name</b></td>
<td>${x.name}</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>📞 Mobile Number</b></td>
<td>${x.phone || "-"}</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>📅 Booking Date</b></td>
<td>${x.date}</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>🕒 Booking Time</b></td>
<td>${x.time}</td>
</tr>

<tr>
<td colspan="2" style="padding:4px;border:none;">
<hr>
</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>💰 Total Fees</b></td>
<td style="font-weight:bold;font-size:18px;">
₹${x.fees || 0}
</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>💵 Received Amount</b></td>
<td style="color:#1b8a2f;font-weight:bold;font-size:18px;">
₹${x.received || 0}
</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>⌛ Pending Balance</b></td>
<td style="color:#d32f2f;font-weight:bold;font-size:18px;">
₹${x.balance || 0}
</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>💳 Payment Method</b></td>
<td>${x.paymentMethod || "Cash"}</td>
</tr>

<tr>
<td style="padding:8px 10px;"><b>📌 Payment Status</b></td>
<td>

${
x.paymentStatus=="Paid"

?
`<span style="
display:inline-flex;
align-items:center;
justify-content:center;
width:180px;
height:42px;
text-align:center;
white-space:nowrap;
padding:8px 16px;
background:#2e7d32;
color:#fff;
border-radius:30px;
font-weight:bold;
font-size:17px;
box-sizing:border-box;">
🟢 PAID
</span>`
:
x.paymentStatus=="Partial"
?
`<span style="
display:inline-flex;
align-items:center;
justify-content:center;
width:180px;
height:42px;
text-align:center;
white-space:nowrap;
padding:8px 16px;
background:#f9a825;
color:#fff;
border-radius:30px;
font-weight:bold;
font-size:17px;
box-sizing:border-box;">
🟡 PARTIAL PAID
</span>`
:
`<span style="
display:inline-flex;
align-items:center;
justify-content:center;
width:180px;
height:42px;
text-align:center;
white-space:nowrap;
padding:8px 16px;
background:#c62828;
color:#fff;
border-radius:30px;
font-weight:bold;
font-size:17px;
box-sizing:border-box;">
🔴 UNPAID
</span>`
}
</td>
</tr>
<tr>
<td style="padding:8px 10px;"><b>📅 Payment Date</b></td>
<td>${x.paymentDate || "-"}</td>
</tr>
<tr>
<td style="padding:8px 10px;"><b>📝 Payment Note</b></td>
<td>${x.paymentNote || "-"}</td>
</tr>
<tr>
<td style="padding:8px 10px;"><b>🔐 Verification ID</b></td>
<td>VD-${x.receiptNo}</td>
</tr>
<tr>
<td style="padding:8px 10px;"><b>💼 Service</b></td>
<td>${x.service || "Vastu / Astrology Consultation"}</td>
</tr>
<tr>
<td style="padding:8px 10px;"><b>📍 Office</b></td>
<td>Virar West, Mumbai</td>
</tr>
</table>
<hr>

<div style="
margin:20px 0;
padding:18px;
background:#f8f8f8;
border:2px solid #d4af37;
border-radius:12px;">

<div style="
font-size:22px;
font-weight:bold;
text-align:center;
color:#8B0000;
margin-bottom:15px;">
💳 PAYMENT SUMMARY
</div>

<table style="width:100%;border:none;font-size:17px;">

<tr>
<td style="border:none;"><b>💰 Total Fees</b></td>
<td style="border:none;text-align:right;font-weight:bold;">
₹${x.fees || 0}
</td>
</tr>

<tr>
<td style="border:none;"><b>💵 Received</b></td>
<td style="
border:none;
text-align:right;
color:#2e7d32;
font-weight:bold;">
₹${x.received || 0}
</td>
</tr>

<tr>
<td style="border:none;"><b>⌛ Balance</b></td>
<td style="
border:none;
text-align:right;
color:#d32f2f;
font-weight:bold;">
₹${x.balance || 0}
</td>
</tr>

<tr>
<td style="border:none;"><b>💳 Method</b></td>
<td style="border:none;text-align:right;">
${x.paymentMethod || "Cash"}
</td>
</tr>

</table>

</div>

<table style="
width:100%;
table-layout:fixed;
border:none;
margin-top:20px;">
<tr>

<td style="
width:50%;
border:none;
text-align:center;
vertical-align:top;">

<div style="
font-size:17px;
font-weight:bold;
margin-bottom:12px;
color:#8B0000;">
📱 Scan & Pay
</div>

<img src="./qr.png"
style="
width:150px;
height:150px;
border:3px solid #d4af37;
padding:8px;
border-radius:12px;
background:#fff;">

<div style="
margin-top:12px;
font-size:15px;
color:#666;">
UPI / QR Payment
</div>

</td>

<td style="
width:55%;
border:none;
text-align:center;
vertical-align:top;
padding-left:5px;">

<div style="
font-size:17px;
font-weight:bold;
margin-bottom:12px;
color:#8B0000;
white-space:nowrap;">
✍ Authorized Signature
</div>

<img src="sign.png"
style="
width:170px;
max-width:100%;
display:block;
margin:10px auto;">

<div style="
font-size:17px;
font-weight:bold;
line-height:1.3;
word-break:break-word;
overflow-wrap:break-word;">
Pandit Dharmendra Dwivedi
</div>

<div style="
font-size:14px;
color:#777;">
Vastu Consultant
</div>

</td>

</tr>
</table>

<hr>
<center>
${x.paymentStatus=="Paid"
? `<h3 style="color:green">
Payment Received Successfully ✅
</h3>`
: x.paymentStatus=="Partial"
? `<h3 style="color:#d28a00">
Partial Payment Received 🟡
</h3>`
: `<h3 style="color:#d32f2f">
Payment Pending 🔴
</h3>`
}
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

function receiveRemainingPayment(receiptNo){

    let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");

    let x = history.find(a => a.receiptNo === receiptNo);

    if(!x){
        alert("Receipt not found");
        return;
    }

    let amount = prompt("Enter Remaining Amount", x.balance);

    if(amount === null) return;

    amount = Number(amount);

    if(isNaN(amount) || amount <= 0){
        alert("Invalid Amount");
        return;
    }

    if(amount > x.balance){
        alert("Amount is greater than pending balance.");
        return;
    }

    x.received += amount;
    x.balance -= amount;

    if(x.balance <= 0){
        x.balance = 0;
        x.paymentStatus = "Paid";
        x.paid = true;
    }else{
        x.paymentStatus = "Partial";
    }

    x.paymentDate = new Date().toLocaleDateString();
    x.paymentNote = "Remaining payment received";

    localStorage.setItem(
    "historyAppointments",
    JSON.stringify(history)
);

// Dashboard update
let totalIncome = history.reduce((sum, a) => sum + Number(a.received || 0), 0);
localStorage.setItem("totalIncome", totalIncome);

// Refresh
renderHistory();

try{
    renderDashboard();
}catch(e){}

try{
    renderIncome();
}catch(e){}

// Open updated receipt
printReceipt(x.date, x.time);

alert("Final payment updated successfully.");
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
    data.forEach((x)=>{
        html += `
        <div class="booking-card" style="margin-bottom:15px;">
        ${x.photo ? `
        <img src="${x.photo}"
        onclick="openPhoto(this.src)"
        style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid #d6a642;margin-bottom:10px;cursor:pointer;">
        ` : ""}
        <h3>${x.name}</h3>
        <p>📅 ${x.date}</p>
        <p>🕒 ${x.time}</p>
        <div class="booking-buttons">
            <div class="top-buttons">
                <button type="button"
                class="call-btn"
                onclick="window.location.href='tel:${x.phone}'">
                    📞 Call
                </button>
                <button type="button"
                class="admin-whatsapp-btn"
                onclick="window.open('https://wa.me/91${x.phone}','_blank')">
                    💬 WhatsApp
                </button>
                <button type="button"
                class="reminder-btn"
                onclick="sendReminder('${x.date}','${x.time}')">
                    🔔 Reminder
                </button>
            </div>
            <div class="bottom-buttons">
                <button type="button"
                class="edit-btn"
                onclick="editBooking(${list.indexOf(x)});closeBookingPopup();">
                    ✏️ Edit
                </button>
                <button type="button"
                class="complete-btn"
                onclick="completeBooking('${x.date}','${x.time}');closeBookingPopup();">
                    ✅ Complete
                </button>
<button type="button"
class="paid-btn"
onclick="openPaymentPopup('${x.date}','${x.time}');closeBookingPopup();">
<span style="color:#fff;font-size:18px;font-weight:bold;">
💰 Mark Paid
</span>
</button>
                <button type="button"
                class="remove-btn"
                onclick="deleteBooking('${x.date}','${x.time}');closeBookingPopup();">
                    🗑 Delete
                </button>
            </div>
        </div>
        <hr>
        </div>`;
    });
    document.getElementById("popupBookingList").innerHTML = html;
    const bookingList = document.getElementById("bookingList");
    if(bookingList){
        bookingList.style.display = "none";
    }
    document.body.classList.add("popup-open");
    const popup = document.getElementById("bookingPopup");
    popup.style.display = "flex";
    popup.scrollTop = 0;
}

function showAllBookings(){
  alert(window.selectedDate);
    window.selectedDate = null;
    renderBookings();

    const bookingList = document.getElementById("bookingList");
    if(bookingList){
        bookingList.scrollIntoView({
            behavior:"smooth"
        });
    }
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
        let medal="";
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
function toggleTopCustomers(){

    const section = document.getElementById("topCustomersSection");
    const arrow = document.getElementById("customerArrow");

    section.classList.toggle("show-customers");

    if(section.classList.contains("show-customers")){
        arrow.innerHTML = "▲";
    }else{
        arrow.innerHTML = "▼";
    }

}

function openCustomerProfile(name){
    const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    const customer = history.filter(x => x.name === name);
    const currentCustomer = customer[customer.length - 1] || {};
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

<h3>📝 Customer Notes</h3>
<textarea
id="customerNote"
style="width:100%;min-height:120px;border-radius:10px;padding:10px;"
placeholder="Write customer notes...">${currentCustomer.note || ""}</textarea>

<label><b>🏷 Customer Tag</b></label>

<select id="customerTag" style="width:100%;margin:10px 0;">
    <option value="Regular" currentCustomer.tag=="Regular"=="Regular"?"selected":""}>🟢 Regular</option>
    <option value="VIP" currentCustomer.tag=="VIP"?"selected":""}>⭐ VIP</option>
    <option value="Follow-up" currentCustomer.tag=="Follow-up"?"selected":""}>🟡 Follow-up</option>
    <option value="Pending" currentCustomer.tag=="Pending"?"selected":""}>🔴 Pending Payment</option>
</select>

<label><b>📅 Follow-up Date</b></label>
<input type="date" id="followupDate"
style="width:100%;margin:10px 0;padding:10px;border-radius:8px;"
value="${currentCustomer.followupDate || ""}">

<button class="book-btn" style="margin-top:10px;"
onclick='saveCustomerNote(${JSON.stringify(name)})'>
💾 Save Note
</button>

<hr>
<p>📅 Total Visits : ${customer.length}</p>
<p>💰 Total Paid : ₹${total}</p>
<p>📱 Mobile : ${currentCustomer.phone || "-"}</p>
<p>✅ Last Visit : ${lastVisit=="-" ? "No Previous Visit" : lastVisit}</p>
<p>📅 Next Booking : ${nextBooking}</p>
<h3>📜 Booking History</h3>
<div id="customerBookingHistory">
${customer.map(c=>`
<div class="history-card">
<b>📅 ${c.date}</b><br>
🕒 ${c.time}<br>
💰 ₹${c.fees || c.amount || 0}<br>

<div class="payment-status ${
String(c.paymentStatus).toLowerCase()=="paid" ? "paid" : "pending"
}">
${
String(c.paymentStatus).toLowerCase()=="paid"
? "🟢 Paid"
: "🟡 Pending"
}
</div>
<div class="action-buttons">
<button class="call-btn"
onclick="window.open('tel:${c.phone || ""}')">
<span>📞</span>
<span>Call</span>
</button>
<button class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${c.phone}','_blank')">
💬 WhatsApp
</button>
<button class="book-btn"
onclick="printReceipt('${c.date}','${c.time}')">
🧾 View Receipt
</button>
<button class="remove-btn"
onclick="deleteHistory('${c.date}','${c.time}')">
🗑️ Delete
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

    data.forEach((x,index)=>{

        box.innerHTML += `

<div class="tomorrow-card">

<div class="booking-header"
onclick="toggleTomorrow(${index})">

${x.photo ? `
<img src="${x.photo}"
onclick="event.stopPropagation();openPhoto(this.src)"
style="width:60px;height:60px;border-radius:50%;object-fit:cover;border:3px solid #d6a642;">
` : ""}

<div class="booking-info">
<div class="booking-name">${x.name}</div>
<div class="booking-date">📅 ${x.date}</div>
<div class="booking-time">🕒 ${x.time}</div>
</div>

<div class="expand-icon">▼</div>

</div>

<div class="tomorrow-details" id="tomorrow-${index}">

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
onclick="openPaymentPopup('${x.date}','${x.time}')">
💰 Mark Paid
</button>`}

<button class="remove-btn"
onclick="deleteBooking('${x.date}','${x.time}')">
🗑 Delete
</button>

</div>

</div>

</div>
`;

    });

}

function toggleTomorrow(index){

    document.querySelectorAll(".tomorrow-details").forEach((x,i)=>{
        if(i!==index) x.classList.remove("show");
    });

    const box=document.getElementById("tomorrow-"+index);
    if(box) box.classList.toggle("show");
}

function scrollToBooking(){
    document.getElementById("bookingList").scrollIntoView({
        behavior:"smooth"
    });
}

function searchReceipt(){

    let key = document.getElementById("receiptSearch")
        .value.trim().toLowerCase();
    if(key===""){
        alert("Please Enter Name / Mobile / Receipt No.");
        return;
    }
    const history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );
    const result = history.filter(item=>
        (item.name && item.name.toLowerCase().includes(key)) ||
        (item.phone && String(item.phone).includes(key)) ||
        (item.receiptNo && item.receiptNo.toLowerCase().includes(key))
    );
    if(result.length===0){
        alert("Receipt Not Found");
        return;
    }
    if(result.length===1){
        printReceipt(result[0].date,result[0].time);
        return;
    }
    let html="";
    result.forEach(x=>{
        html+=`
<div class="booking-card"
onclick="closeReceiptSearchPopup();
printReceipt('${x.date}','${x.time}')">
<div class="booking-name">${x.name}</div>
<div class="booking-date">📅 ${x.date}</div>
<div class="booking-time">🕒 ${x.time}</div>
<div style="margin-top:8px;font-weight:bold;">
🧾 ${x.receiptNo}
</div>
<div>
📱 ${x.phone}
</div>
</div>
`;
    });
    document.getElementById("receiptSearchList").innerHTML = html;
    document.getElementById("receiptSearchPopup").style.display = "flex";
}

function closeReceiptSearchPopup(){
    document.getElementById("receiptSearchPopup").style.display="none";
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
<div class="top-buttons">
<button class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call</button>
<button class="admin-whatsapp-btn"onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp</button>
<button class="reminder-btn"
onclick="sendReminder('${x.date}','${x.time}')">
🔔 Reminder</button>
</div>
<div class="bottom-buttons">
<button class="edit-btn"onclick="editBooking(${realIndex});closeBookingPopup();">
✏️ Edit</button>
<button class="complete-btn"onclick="completeBooking('${x.date}','${x.time}');closeBookingPopup();">
✅ Complete</button>
${
x.paid
?
`<button class="paid-btn" disabled>✅ Paid</button>`
:
`<button class="paid-btn"onclick="openPaymentPopup('${x.date}','${x.time}');closeBookingPopup();">
💰 Mark Paid</button>`
}
<button class="remove-btn"
onclick="deleteBooking('${x.date}','${x.time}');closeBookingPopup();">
🗑 Delete</button>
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
    document.body.classList.remove("popup-open");

    window.selectedDate = null;

    renderBookings();
}

function openPaymentHistory(){

    const list = JSON.parse(
        localStorage.getItem("paymentHistory") || "[]"
    );
    let html = "";
    if(list.length===0){
        html="<center>No Payment History</center>";
    }else{
        list.forEach(x=>{
            html += `
<div class="history-card">
    <b>👤 ${x.name}</b><br>
   💰 ₹${x.amount}<br>
    💳 ${x.paymentMode}<br>
    🧾 ${x.receiptNo}<br>
    📅 ${x.paymentDate}
    <div class="action-buttons">

        <button class="book-btn"
        onclick="searchReceiptByNo('${x.receiptNo}')">
        🧾 Receipt
        </button>

        <button class="call-btn"
        onclick="window.open('tel:${x.phone}')">
        📞 Call
        </button>

        <button class="admin-whatsapp-btn"
        onclick="window.open('https://wa.me/91${x.phone}','_blank')">
        💬 WhatsApp
        </button>

        <button class="remove-btn"
        onclick="deletePaymentHistory('${x.receiptNo}')">
        🗑 Delete
        </button>
    </div>
</div>
`;
        });
    }
    document.getElementById("paymentHistoryList").innerHTML = html;
    document.getElementById("paymentHistoryModal").style.display="flex";
}

function closePaymentHistory(){

    document.getElementById("paymentHistoryModal").style.display="none";

}

function searchReceiptByNo(receiptNo){

    document.getElementById("receiptSearch").value = receiptNo;

    searchReceipt();

}

function deleteHistory(date,time){

    console.log("Clicked:", date, time);
    console.log(
        JSON.parse(localStorage.getItem("historyAppointments"))
    );
    if(!confirm("Delete History?")) return;
    let list = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );
    // Debug
    list.forEach(x=>{
        console.log(
            "Item:",
            x.date,
            x.time,
            x.date===date,
            x.time===time
        );
    });
    console.log("Before:", list.length);
    list = list.filter(x=>{
        return !(
            String(x.date).trim() === String(date).trim() &&
            String(x.time).trim() === String(time).trim()
        );
    });
    console.log("After:", list.length);
    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(list)
    );
    renderHistory();
    if (document.getElementById("customerProfileModal").style.display === "flex") {
    closeCustomerProfile();
}
    alert("Deleted");
    showToast("🗑 History Deleted");
}

function saveCustomerNote(name){
    let note = document.getElementById("customerNote").value.trim();
    let tag = document.getElementById("customerTag").value;
    let followupDate =
document.getElementById("followupDate").value;
alert("Follow-up Date = " + followupDate);
    let list = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );
    console.log(
JSON.parse(localStorage.getItem("historyAppointments"))
.filter(x => x.name === name)
);
    let updated = false;
    // उसी customer की सभी history entries में note/tag update करें
    list.forEach(x=>{
        if(String(x.name).trim() === String(name).trim()){
            x.note = note;
            x.tag = tag;
            x.followupDate = followupDate;
            updated = true;
        }
    });
    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(list)
    );
    if(updated){
      console.log(JSON.parse(localStorage.getItem("historyAppointments")));

alert(
JSON.parse(localStorage.getItem("historyAppointments"))
.find(x => x.name === name)?.note
);
        showToast("✅ Customer Note Saved");
        openCustomerProfile(name);
    }else{
        showToast("❌ Customer Not Found");
    }
}

function deletePaymentHistory(receiptNo){

    if(!confirm("Delete Payment History?")) return;
    let list = JSON.parse(
        localStorage.getItem("paymentHistory") || "[]"
    );
    list = list.filter(x=>x.receiptNo!==receiptNo);
    localStorage.setItem(
        "paymentHistory",
        JSON.stringify(list)
    );
    openPaymentHistory();
    showToast("🗑 Payment Deleted");
}

let currentPaymentDate = "";
let currentPaymentTime = "";

function openPaymentPopup(date,time){

    currentPaymentDate = date;
    currentPaymentTime = time;
    document.getElementById("paymentAmount").value = "";
    document.getElementById("paymentMode").value = "Cash";
    document.getElementById("paymentNote").value = "";
    document.getElementById("transactionId").value = "";
    toggleTxnId();
    document.getElementById("paymentPopup").style.display = "flex";
}

function closePaymentPopup(){
    document.getElementById("paymentPopup").style.display = "none";
}
function savePaymentPopup(){
    const paymentMode = document.getElementById("paymentMode").value;
    const transactionId = document.getElementById("transactionId").value.trim();
    const paymentNote = document.getElementById("paymentNote").value.trim();
    markPaid(
        currentPaymentDate,
        currentPaymentTime,
        paymentMode,
        transactionId,
        paymentNote
    );
    closePaymentPopup();
}

function toggleTxnId(){
    const mode = document.getElementById("paymentMode").value;
    document.getElementById("txnBox").style.display =
        mode === "Cash" ? "none" : "block";
}

function testCustomer(name){
    console.log(name);
    openCustomerProfile(name);
}

function renderTodayReminders(){

    let box = document.getElementById("todayReminderList");
    if(!box) return;
    let list = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );
    let today = new Date();
    let todayStr =
        today.getFullYear() + "-" +
        String(today.getMonth()+1).padStart(2,"0") + "-" +
        String(today.getDate()).padStart(2,"0");
    let data = list.filter(x => x.date === todayStr);
    if(data.length === 0){
        box.innerHTML =
        "<center>✅ No Appointment Today</center>";
        return;
    }
    box.innerHTML = "";
    data.forEach(x=>{
        box.innerHTML += `
<div class="history-card">
<b>👤 ${x.name}</b><br>
🕒 ${x.time}
<div class="action-buttons">
<button class="admin-whatsapp-btn"
onclick="sendReminder('${x.date}','${x.time}')">
💬 WhatsApp
</button>
</div>
</div>
`;
    });
}

function sendAllReminders(){

    let list = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );
    let today = new Date();
    let todayStr =
        today.getFullYear() + "-" +
        String(today.getMonth()+1).padStart(2,"0") + "-" +
        String(today.getDate()).padStart(2,"0");

    let data = list.filter(x => x.date === todayStr);
    if(data.length === 0){
        alert("✅ No Appointment Today");
        return;
    }
    let i = 0;
    function sendNext(){
        if(i >= data.length){
            showToast("✅ All Reminders Opened");
            return;
        }
        let x = data[i];
        let msg =
`🙏 Namaste ${x.name}
यह आपकी Appointment Reminder है।
📅 Date : ${x.date}
🕒 Time : ${x.time}
कृपया समय पर पधारें।
Pandit Dharmendra Dwivedi
Vastu Shastra & Astrology Services`;
        window.open(
            "https://wa.me/91" +
            x.phone +
            "?text=" +
            encodeURIComponent(msg),
            "_blank"
        );
        i++;
        setTimeout(sendNext,1500);
    }
    sendNext();
}

function renderFollowupCustomers(){

    let box = document.getElementById("followupList");
    if(!box) return;

    let history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    let list = history.filter(x =>
        x.tag === "Follow-up"
    );

    if(list.length === 0){
        box.innerHTML =
        "<center>✅ No Follow-up Customer</center>";
        return;
    }

    box.innerHTML = "";

    list.slice(0,5).forEach(x=>{

        box.innerHTML += `
<div class="history-card">

<b>👤 ${x.name}</b><br>

📱 ${x.phone}<br>

📅 Follow-up : ${x.followupDate || "Not Set"}<br>

📝 ${x.note || "-"}

<div class="action-buttons">

<button
class="admin-whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

<button
class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>

</div>

</div>
`;
    });
}

function renderRescheduleRequests(){

    let box = document.getElementById("rescheduleRequestList");

    if(!box) return;

    let list = JSON.parse(
        localStorage.getItem("rescheduleRequests") || "[]"
    );

    if(list.length===0){

        box.innerHTML=`
        <div class="history-card" style="text-align:center;">
            <h3>🎉 No Pending Reschedule Requests</h3>
            <p>All requests have been processed.</p>
        </div>`;
        return;
    }

    box.innerHTML="";

    list.forEach((x,index)=>{

        box.innerHTML +=`

<div class="request-card">

<div class="booking-header"
onclick="toggleReschedule(${index})">

<div>

<div class="booking-name">
👤 ${x.name}
</div>

<div class="booking-date">
📅 ${x.oldDate} ${x.oldTime}
</div>

</div>

<div class="expand-icon">▼</div>

</div>

<div class="reschedule-details"
id="reschedule-${index}"
style="display:none;">

<div class="service-info">

<div><strong>🆔 Booking ID :</strong> ${x.bookingId}</div>

<div><strong>📄 Receipt :</strong> ${x.receiptNo}</div>

<div><strong>📞 Mobile :</strong> ${x.phone}</div>

<div style="
margin-top:12px;
padding:12px;
background:#eef6ff;
border-left:4px solid #1976d2;
border-radius:10px;
color:#222;
">

<b>📅 Reschedule Request</b>

<hr style="margin:8px 0;">

<div>
<b>Old :</b> ${x.oldDate} ${x.oldTime}
</div>

<div style="margin-top:8px;">
<b>New :</b> ${x.newDate} ${x.newTime}
</div>

</div>

<div style="margin-top:12px;">

<span style="
background:#2196f3;
color:#fff;
padding:6px 14px;
border-radius:20px;
font-weight:bold;
">

⏳ ${x.status}

</span>

</div>

</div>

<div class="action-buttons">

<button
class="approve-btn"
onclick="approveReschedule(${index})">
✅ Approve
</button>

<button
class="reject-btn"
onclick="rejectReschedule(${index})">
❌ Reject
</button>

</div>

</div>

</div>

`;

    });

}

function renderCancelRequests(){

    let box = document.getElementById("cancelRequestList");

    if(!box) return;

    let list = JSON.parse(
        localStorage.getItem("cancelRequests") || "[]"
    );

    if(list.length===0){

        box.innerHTML=`
        <div class="history-card" style="text-align:center;padding:25px;">
            <h3>🎉 No Pending Cancel Requests</h3>
            <p style="margin-top:8px;color:#bbb;">
                All cancellation requests have been processed.
            </p>
        </div>`;
        return;
    }

    box.innerHTML="";

    list.forEach((x,index)=>{

        box.innerHTML +=`

<div class="request-card">

<div class="booking-header"
onclick="toggleCancel(${index})">

<div class="booking-info">

<div class="booking-name">
👤 ${x.name}
</div>

<div class="booking-date">
📅 ${x.date}
&nbsp;&nbsp;
🕒 ${x.time}
</div>

</div>

<div class="expand-icon">▼</div>

</div>

<div class="reschedule-details"
id="cancel-${index}"
style="display:none;">

<div class="service-info">

<div><b>🆔 Booking ID :</b> ${x.bookingId}</div>

<div><b>📄 Receipt :</b> ${x.receiptNo}</div>

<div><b>📞 Mobile :</b> ${x.phone}</div>

<div style="
margin-top:15px;
padding:14px;
background:#fff6f6;
border-left:5px solid #d32f2f;
border-radius:10px;
color:#222;
">

<b>📝 Cancellation Reason</b>

<hr style="margin:8px 0;">

${x.reason}

</div>

<div style="margin-top:15px;">

<span style="
background:#ff9800;
color:#fff;
padding:6px 16px;
border-radius:20px;
font-weight:bold;
display:inline-block;
">

⏳ ${x.status}

</span>

</div>

</div>

<div class="action-buttons">

<button
class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>

<button
class="whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

</div>

<div class="action-buttons">

<button
class="approve-btn"
onclick="approveCancel(${index})">
✅ Approve
</button>

<button
class="reject-btn"
onclick="rejectCancel(${index})">
❌ Reject
</button>

</div>

</div>

</div>

`;

    });

}

function renderCancelHistory(){

    let box = document.getElementById("cancelHistoryList");

    if(!box) return;

    let list = JSON.parse(
        localStorage.getItem("cancelHistory") || "[]"
    );

    if(list.length===0){

        box.innerHTML=`
        <div class="history-card" style="text-align:center;padding:25px;">
            <h3>📋 No Cancel History</h3>
            <p style="color:#bbb;margin-top:8px;">
                No cancelled bookings found.
            </p>
        </div>`;

        return;
    }

    box.innerHTML="";

    list.forEach((x,index)=>{

        let badge =
        x.status==="Approved"
        ? `<span class="status-approved">🟢 Approved</span>`
        : `<span class="status-rejected">🔴 Rejected</span>`;

        box.innerHTML +=`

<div class="history-card">

<div class="booking-header"
onclick="toggleCancelHistory(${index})">

<div class="booking-info">

<div class="booking-name">
👤 ${x.name}
</div>

<div class="booking-date">
📅 ${x.date}
&nbsp;&nbsp;
🕒 ${x.time}
</div>

</div>

<div class="expand-icon">▼</div>

</div>

<div class="reschedule-details"
id="cancelHistory-${index}"
style="display:none;">

<div class="service-info">

<div><b>🆔 Booking ID :</b> ${x.bookingId}</div>

<div><b>📄 Receipt :</b> ${x.receiptNo}</div>

<div><b>📞 Mobile :</b> ${x.phone}</div>

<div style="
margin-top:15px;
padding:14px;
background:rgba(255,255,255,.08);
border-left:5px solid #4CAF50;
border:1px solid rgba(255,255,255,.10);
border-radius:14px;
color:#fff;
box-shadow:0 4px 10px rgba(0,0,0,.25);
">

<b>📝 Cancellation Reason</b>

<div style="
height:1px;
background:rgba(255,255,255,.15);
margin:10px 0;
"></div>

${x.reason || "-"}

</div>

<div class="action-buttons">

<button
class="call-btn"
onclick="window.location.href='tel:${x.phone}'">
📞 Call
</button>

<button
class="whatsapp-btn"
onclick="window.open('https://wa.me/91${x.phone}','_blank')">
💬 WhatsApp
</button>

</div>

<div class="action-buttons">

<button
class="delete-btn"
onclick="deleteCancelHistory(${index})">
🗑 Delete History
</button>

</div>

</div>

</div>

</div>

`;

    });

}

function toggleCancelHistory(index){

    let box =
    document.getElementById(
        "cancelHistory-"+index
    );

    if(!box) return;

    box.style.display =
    box.style.display==="block"
    ? "none"
    : "block";

}

function deleteCancelHistory(index){

    if(!confirm("Delete this history permanently?")){
        return;
    }

    let history = JSON.parse(
        localStorage.getItem("cancelHistory") || "[]"
    );

    history.splice(index,1);

    localStorage.setItem(
        "cancelHistory",
        JSON.stringify(history)
    );

    renderCancelHistory();

    alert("✅ History Deleted Successfully");

}

function approveCancel(index){

    let requests = JSON.parse(
        localStorage.getItem("cancelRequests") || "[]"
    );

    let req = requests[index];

    if(!req) return;

    // Save Cancel History
    let cancelHistory = JSON.parse(
        localStorage.getItem("cancelHistory") || "[]"
    );

    req.status = "Approved";
    req.approvedDate = new Date().toLocaleString();

    cancelHistory.unshift(req);

    localStorage.setItem(
        "cancelHistory",
        JSON.stringify(cancelHistory)
    );

    // Remove Active Appointment
    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    appointments = appointments.filter(x =>
        x.bookingId !== req.bookingId
    );

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    // Update Booking History
    let historyAppointments = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    historyAppointments = historyAppointments.map(x => {

        if(x.bookingId === req.bookingId){

            x.status = "Cancelled";
            x.cancelReason = req.reason;
            x.cancelDate = req.approvedDate;

        }

        return x;

    });

    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(historyAppointments)
    );

    // Remove Customer Session
    let customer = JSON.parse(
        localStorage.getItem("customerSession") || "null"
    );

    if(customer && customer.bookingId === req.bookingId){

        localStorage.removeItem("customerSession");

    }

    // Remove Pending Request
    requests.splice(index,1);

    localStorage.setItem(
        "cancelRequests",
        JSON.stringify(requests)
    );

    renderBookings();
    renderHistory();
    renderCancelRequests();
    renderCancelHistory();

    alert("✅ Booking Cancelled Successfully");

}



function rejectCancel(index){

    let requests = JSON.parse(
        localStorage.getItem("cancelRequests") || "[]"
    );

    let req = requests[index];

    if(!req) return;

    // Save Reject History
    let cancelHistory = JSON.parse(
        localStorage.getItem("cancelHistory") || "[]"
    );

    req.status = "Rejected";
    req.rejectedDate = new Date().toLocaleString();

    cancelHistory.unshift(req);

    localStorage.setItem(
        "cancelHistory",
        JSON.stringify(cancelHistory)
    );

    // Remove Pending Request
    requests.splice(index,1);

    localStorage.setItem(
        "cancelRequests",
        JSON.stringify(requests)
    );

    renderCancelRequests();
    renderCancelHistory();

    alert("❌ Cancel Request Rejected");

}

function toggleCancel(index){

    let box=document.getElementById(
        "cancel-"+index
    );

    if(!box) return;

    box.style.display=
    box.style.display==="block"
    ?"none":"block";

}

function toggleReschedule(index){

    document.querySelectorAll(".reschedule-details").forEach((x,i)=>{
        if(i!==index) x.classList.remove("show");
    });

    const box=document.getElementById("reschedule-"+index);

    if(box) box.classList.toggle("show");
}

function approveReschedule(index){

    let requests = JSON.parse(
        localStorage.getItem("rescheduleRequests") || "[]"
    );

    let req = requests[index];

    if(!req){
        alert("Request Not Found");
        return;
    }

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let historyAppointments = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    // Active Booking Update
    appointments.forEach(x=>{
        if(x.bookingId===req.bookingId){
            x.date = req.newDate;
            x.time = req.newTime;
        }
    });

    // History Update
    historyAppointments.forEach(x=>{
        if(x.bookingId===req.bookingId){
            x.date = req.newDate;
            x.time = req.newTime;
        }
    });

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(historyAppointments)
    );

    // Customer Session Update
    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(customer && customer.bookingId===req.bookingId){
        customer.date = req.newDate;
        customer.time = req.newTime;

        localStorage.setItem(
            "customerSession",
            JSON.stringify(customer)
        );
    }

    // Save Reschedule History
    let rescheduleHistory = JSON.parse(
        localStorage.getItem("rescheduleHistory") || "[]"
    );

    req.status = "Approved";
    req.approvedDate = new Date().toLocaleString();

    rescheduleHistory.unshift(req);

    localStorage.setItem(
        "rescheduleHistory",
        JSON.stringify(rescheduleHistory)
    );

    // Remove Pending Request
    requests.splice(index,1);

    localStorage.setItem(
        "rescheduleRequests",
        JSON.stringify(requests)
    );

    renderBookings();
    renderHistory();
    renderRescheduleRequests();
    renderCancelRequests();

    alert("✅ Reschedule Approved Successfully");
}

function rejectReschedule(index){

    let requests = JSON.parse(
        localStorage.getItem("rescheduleRequests") || "[]"
    );

    let req = requests[index];

    if(!req){
        alert("Request Not Found");
        return;
    }

    // Save Reschedule History
    let rescheduleHistory = JSON.parse(
        localStorage.getItem("rescheduleHistory") || "[]"
    );

    req.status = "Rejected";
    req.rejectedDate = new Date().toLocaleString();

    rescheduleHistory.unshift(req);

    localStorage.setItem(
        "rescheduleHistory",
        JSON.stringify(rescheduleHistory)
    );

    // Remove Pending Request
    requests.splice(index,1);

    localStorage.setItem(
        "rescheduleRequests",
        JSON.stringify(requests)
    );

    renderRescheduleRequests();
    renderCancelRequests();

    alert("❌ Reschedule Request Rejected");

}

function loadPaymentRequests(){

    let requests = JSON.parse(
        localStorage.getItem("paymentRequests") || "[]"
    );

    let box = document.getElementById("paymentRequestList");

    if(!box) return;

    // Duplicate Booking ID हटाओ
    requests = requests.filter((item,index,self)=>
        index === self.findIndex(x =>
            x.bookingId === item.bookingId &&
            x.transactionId === item.transactionId
        )
    );

    // दुबारा Save करो
    localStorage.setItem(
        "paymentRequests",
        JSON.stringify(requests)
    );

    if(requests.length === 0){
        box.innerHTML = `
            <h3 style="text-align:center">
                ✅ No Payment Requests
            </h3>
        `;
        return;
    }

    box.innerHTML = "";

    requests.forEach((x,i)=>{

        box.innerHTML += `

        <div class="booking-card">

            <h3>${x.name}</h3>

            <p>🆔 ${x.bookingId}</p>

            <p>🧾 ${x.receiptNo}</p>

            <p>💰 ₹${x.amount}</p>

            <p>🏦 UTR : ${x.transactionId}</p>

            <img src="${x.screenshot}"
                 onclick="window.open('${x.screenshot}','_blank')"
                 style="width:220px;border-radius:10px;cursor:pointer;">

            <br><br>

            <button class="approve-btn"
                onclick="approvePayment(${i})">
                ✅ Approve
            </button>

            <button class="reject-btn"
                onclick="rejectPayment(${i})">
                ❌ Reject
            </button>

        </div>

        `;

    });

    console.log("Payment Requests :", requests.length);

}

function approvePayment(index){

    let requests = JSON.parse(
        localStorage.getItem("paymentRequests") || "[]"
    );

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    if(!requests[index]){
        alert("Payment Request Not Found");
        return;
    }

    let p = requests[index];

    function updateBooking(x){

        if(x.bookingId !== p.bookingId){
            return x;
        }

        const fees = Number(x.fees || x.totalFees || 0);

        // पहले से Paid Amount
        const oldReceived = Number(
            x.received || x.receivedAmount || 0
        );

        // नया Payment
        const amount = Number(p.amount || 0);

        x.fees = fees;
        x.totalFees = fees;

        // पुराने Paid में नया Payment जोड़ो
        x.received = Math.min(oldReceived + amount, fees);
        x.receivedAmount = x.received;

        // Balance निकालो
        x.balance = Math.max(0, fees - x.received);
        x.pendingAmount = x.balance;

        x.paymentMethod = "Online";

        if(x.balance === 0){
            x.paymentStatus = "Paid";
            x.paid = true;
            x.status = "Completed";
        }else{
            x.paymentStatus = "Partial";
            x.paid = false;
        }

        x.transactionId = p.transactionId;
        x.paymentScreenshot = p.screenshot;
        x.paymentDate = new Date().toLocaleDateString();

        x.paymentHistory = x.paymentHistory || [];

        x.paymentHistory.push({
            amount: amount,
            method: "Online",
            status: x.paymentStatus,
            transactionId: p.transactionId,
            date: new Date().toLocaleString()
        });

        return x;
    }

    appointments = appointments.map(updateBooking);
    history = history.map(updateBooking);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    localStorage.setItem(
        "historyAppointments",
        JSON.stringify(history)
    );

    requests.splice(index,1);

    localStorage.setItem(
        "paymentRequests",
        JSON.stringify(requests)
    );

    loadPaymentRequests();

    if(typeof renderBookings==="function"){
        renderBookings();
    }

    if(typeof renderHistory==="function"){
        renderHistory();
    }

    if(typeof loadCustomerPayments==="function"){
        loadCustomerPayments();
    }

    alert("✅ Payment Approved Successfully");

}



function rejectPayment(index){

    let requests = JSON.parse(
        localStorage.getItem("paymentRequests") || "[]"
    );

    requests.splice(index,1);

    localStorage.setItem(
        "paymentRequests",
        JSON.stringify(requests)
    );

    loadPaymentRequests();

    alert("❌ Payment Rejected");

}

/* ========= UNIVERSAL PREMIUM CAROUSEL ========= */

window.addEventListener("load", () => {

    initPremiumCarousel(".rashi-track");
    initPremiumCarousel(".panchang-track");
    

});

function initPremiumCarousel(selector){

    const track = document.querySelector(selector);

    if(!track) return;

    track.innerHTML += track.innerHTML;

    const cards = () => [...track.querySelectorAll("a")];

    let pos = 0;
    let pause = false;
    const speed = 0.55;

    function activeCard(){

        const center = window.innerWidth/2;

        cards().forEach(card=>{

            const r = card.getBoundingClientRect();

            const c = r.left + r.width/2;

            if(Math.abs(center-c)<r.width/2){

                card.classList.add("active");

            }else{

                card.classList.remove("active");

            }

        });

    }

    function loop(){

        if(!pause){

            pos += speed;

            if(pos >= track.scrollWidth/2){

                pos = 0;

            }

            track.style.transform =
            `translateX(-${pos}px)`;

            activeCard();

        }

        requestAnimationFrame(loop);

    }

    loop();

    track.addEventListener("touchstart",()=>pause=true);

    track.addEventListener("touchend",()=>{

        setTimeout(()=>{

            pause=false;

        },1200);

    });

    track.addEventListener("mouseenter",()=>pause=true);

    track.addEventListener("mouseleave",()=>pause=false);

}

/*=========================
   PREMIUM GALLERY SLIDER
=========================*/

document.addEventListener("DOMContentLoaded",()=>{

const gallery=document.querySelector(".gallery-grid");
const images=document.querySelectorAll(".gallery-grid img");
const dots=document.querySelectorAll(".gallery-dots .dot");

if(!gallery || images.length===0) return;

let current=0;
let autoSlide;
let isPaused=false;

/*=========================
UPDATE
=========================*/

function updateGallery(){

const width=gallery.clientWidth;

gallery.scrollTo({
left:current*width,
behavior:"smooth"
});

dots.forEach((dot,index)=>{

dot.classList.toggle("active",index===current);

});

}

/*=========================
AUTO SLIDE
=========================*/

function restartAuto(){

clearInterval(autoSlide);

isPaused=false;

autoSlide=setInterval(()=>{

if(isPaused) return;

current++;

if(current>=images.length)
current=0;

updateGallery();

},5000);

}

/*=========================
ARROWS
=========================*/

window.slideGallery=function(direction){

current+=direction;

if(current<0)
current=images.length-1;

if(current>=images.length)
current=0;

updateGallery();

isPaused=true;

clearInterval(autoSlide);

setTimeout(()=>{

restartAuto();

},5000);

};

/*=========================
SWIPE PAUSE
=========================*/

gallery.addEventListener("touchstart",()=>{

isPaused=true;

clearInterval(autoSlide);

});

gallery.addEventListener("touchend",()=>{

setTimeout(()=>{

restartAuto();

},5000);

});

/*=========================
SCROLL SYNC
=========================*/

gallery.addEventListener("scroll",()=>{

const width=gallery.clientWidth;

const index=Math.round(gallery.scrollLeft/width);

if(index!==current){

current=index;

dots.forEach((dot,i)=>{

dot.classList.toggle("active",i===current);

});

}

});

/*=========================
DOT CLICK
=========================*/

dots.forEach((dot,index)=>{

dot.addEventListener("click",()=>{

current=index;

updateGallery();

isPaused=true;

clearInterval(autoSlide);

setTimeout(()=>{

restartAuto();

},5000);

});

});

/*=========================
RESIZE
=========================*/

window.addEventListener("resize",updateGallery);

/*=========================
START
=========================*/

restartAuto();

});

function copyUPI(){

navigator.clipboard.writeText("dwivedi.dharmendra471@axl");

alert("UPI ID Copied Successfully!");

}

// =======================
// FAQ Accordion
// =======================

document.querySelectorAll(".faq-question").forEach(function(question){

    question.addEventListener("click", function(){

        const item = this.parentElement;

        if(item.classList.contains("active")){

            item.classList.remove("active");

            return;

        }

        document.querySelectorAll(".faq-item").forEach(function(faq){

            faq.classList.remove("active");

        });

        item.classList.add("active");

    });

});

/* ========= SECRET ADMIN ACCESS ========= */

let adminTapCount = 0;
let adminTapTimer = null;

document.addEventListener("DOMContentLoaded", () => {

    const logo =
        document.querySelector(".hero-logo") ||
        document.querySelector(".nav-logo");

    if (!logo) return;

    logo.addEventListener("click", () => {

        adminTapCount++;

        clearTimeout(adminTapTimer);

        adminTapTimer = setTimeout(() => {
            adminTapCount = 0;
        }, 2000);

        if (adminTapCount >= 7) {

            adminTapCount = 0;

            openAdminPopup();

        }

    });

});

function openAdminPopup(){

document.getElementById("adminPopup").style.display="flex";

}

function openAdminPopup(){

const popup=document.getElementById("adminPopup");

popup.style.display="flex";

setTimeout(function(){

document.getElementById("popupPassword").focus();

},150);

}

function closeAdminPopup(){

document.getElementById("adminPopup").style.display="none";

}

function popupLogin(){

document.getElementById("admin").style.display="block";

document.getElementById("adminPassword").value=
document.getElementById("popupPassword").value;

closeAdminPopup();

loginAdmin();

}

function togglePopupPassword(){

const x=document.getElementById("popupPassword");

x.type=(x.type==="password")?"text":"password";

}

const popupPassword=document.getElementById("popupPassword");

if(popupPassword){

popupPassword.addEventListener("keypress",function(e){

if(e.key==="Enter"){

popupLogin();

}

});

}

const adminPopup=document.getElementById("adminPopup");

if(adminPopup){

adminPopup.addEventListener("click",function(e){

if(e.target===adminPopup){

closeAdminPopup();

}

});

}

/* ===============================
   Premium Panchang Infinite Slider
================================ */

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".panchang-slider");
    const track = document.querySelector(".panchang-track");

    if (!slider || !track) return;

    // Duplicate only once
    if (!track.dataset.cloned) {
        track.innerHTML += track.innerHTML;
        track.dataset.cloned = "true";
    }

    let x = 0;
    const speed = 1.2;   // Slow Speed

    function animate() {

        x += speed;

        const reset = track.scrollWidth / 2;

        if (x >= reset) {
            x = 0;
        }

        track.style.transform = `translateX(-${x}px)`;

        requestAnimationFrame(animate);
    }

    animate();

});

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".panchang-slider");
    const track = document.querySelector(".panchang-track");

    if (!slider || !track) return;

    if (track.children.length === 0) {
        slider.style.display = "none";
    }

});