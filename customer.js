function customerLogin(){

    let phone=document.getElementById("customerPhone").value.trim();

    let booking=document.getElementById("customerBooking").value.trim();

    if(phone==="" || booking===""){
        alert("Please enter Mobile Number and Booking ID / Receipt Number.");
        return;
    }
    let appointments=JSON.parse(localStorage.getItem("appointments")||"[]");
    let history=JSON.parse(localStorage.getItem("historyAppointments")||"[]");
    let customer=[...appointments,...history].find(x=>
        x.phone===phone &&
        (
            x.receiptNo===booking ||
            x.bookingId===booking
        )
    );
    if(!customer){
        alert("Invalid Mobile Number or Booking ID.");
        return;
    }
    alert(customer.photo);
console.log(customer);
    localStorage.setItem(
        "customerSession",
        JSON.stringify(customer)
    );
    window.location.href="customer-dashboard.html";
}


function loadCustomerDashboard(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer){
        location.href="customer.html";
        return;
    }

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    // केवल Active Booking खोजो
    let latest = appointments
        .filter(x => x.phone === customer.phone)
        .sort((a,b)=>
            new Date(b.date+" "+b.time) -
            new Date(a.date+" "+a.time)
        )[0];

    // अगर Active Booking नहीं है
    if(!latest){

        document.getElementById("customerName").textContent =
            "Welcome, " + customer.name;

        document.getElementById("customerPhoneText").textContent =
            customer.phone || "-";

        document.getElementById("customerPhoto").src =
            (customer.photo && customer.photo!=="")
            ? customer.photo
            : "default-user.png.png";

        document.getElementById("bookingDate").textContent =
            "No Active Booking";

        document.getElementById("bookingStatus").textContent =
            "Cancelled";

        document.getElementById("bookingIdText").textContent="-";
        document.getElementById("receiptNoText").textContent="-";
        document.getElementById("totalFees").textContent="₹0";
        document.getElementById("paidAmount").textContent="₹0";
        document.getElementById("balanceAmount").textContent="₹0";

        return;
    }

    customer = latest;

    localStorage.setItem(
        "customerSession",
        JSON.stringify(customer)
    );

    document.getElementById("customerName").textContent =
        "Welcome, " + customer.name;

    document.getElementById("customerPhoneText").textContent =
        customer.phone || "-";

    document.getElementById("customerPhoto").src =
        (customer.photo && customer.photo!=="")
        ? customer.photo
        : "default-user.png.png";

    document.getElementById("bookingDate").textContent =
        customer.date + " " + customer.time;

    document.getElementById("bookingStatus").textContent =
        customer.completed ? "Completed" : "Upcoming";

    document.getElementById("bookingIdText").textContent =
        customer.bookingId || "-";

    document.getElementById("receiptNoText").textContent =
        customer.receiptNo || "-";

    document.getElementById("totalFees").textContent =
        "₹" + (customer.fees || 0);

    document.getElementById("paidAmount").textContent =
        "₹" + (customer.received || 0);

    document.getElementById("balanceAmount").textContent =
        "₹" + (customer.balance || 0);

}

function logoutCustomer(){
    localStorage.removeItem("customerSession");
    if (window.firebase && firebase.auth) {
        firebase.auth().signOut().finally(() => location.href="customer.html");
    } else {
        location.href="customer.html";
    }
}

window.addEventListener("load",()=>{

    if(document.getElementById("customerName")){
        loadCustomerDashboard();
    }

});

setInterval(() => {
    if (document.getElementById("customerName")) {
        loadCustomerDashboard();
    }
}, 30000);

function loadCustomerBookings(){

    let customer = JSON.parse(localStorage.getItem("customerSession"));
    if(!customer) return;
    let appointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    let history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    let list = [...appointments, ...history].filter(x =>
        x.phone === customer.phone
    );
    let box = document.getElementById("bookingList");
    if(!box) return;
    if(list.length === 0){
        box.innerHTML = "<h3>No Bookings Found</h3>";
        return;
    }
    box.innerHTML = list.map(x => `
        <div class="booking-card">
            <h3>${x.name}</h3>
            <p>📅 ${x.date}</p>
            <p>🕒 ${x.time}</p>
            <p>💰 ₹${x.fees || 0}</p>
            <p>✅ Paid : ₹${x.received || 0}</p>
            <p>💳 Balance : ₹${x.balance || 0}</p>
            <p>${x.completed ? "Completed" : "Upcoming"}</p>
        </div>
    `).join("");
}

window.addEventListener("load", () => {
    if(document.getElementById("customerName")){
        loadCustomerDashboard();
    }
    if(document.getElementById("bookingList")){
        loadCustomerBookings();
    }

});


function openMyBookings(){
    window.location.href = "customer-bookings.html";
}

function openReceipts(){
    window.location.href = "customer-receipts.html";
}

function paymentHistory(){
    window.location.href = "customer-payments.html";
}

function loadCustomerReceipts(){
    let customer = JSON.parse(localStorage.getItem("customerSession") || "null");
    const box = document.getElementById("receiptList");
    if(!box) return;
    if(!customer){ box.innerHTML = '<div class="receipt-empty"><div class="receipt-empty-icon">🔐</div><h3>कृपया पहले Customer Login करें</h3><a href="customer.html">Login</a></div>'; return; }
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    const history = JSON.parse(localStorage.getItem("historyAppointments") || "[]");
    const list = [...appointments, ...history].filter(x => x.phone === customer.phone);
    if(!list.length){ box.innerHTML = '<div class="receipt-empty"><div class="receipt-empty-icon">🧾</div><h3>अभी कोई रसीद उपलब्ध नहीं है</h3><p>बुकिंग और भुगतान दर्ज होने के बाद रसीद यहाँ दिखाई देगी।</p></div>'; return; }
    const safe = v => String(v ?? "-").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    box.innerHTML = list.map((x,i) => {
        const total = Number(x.fees || 0), paid = Number(x.received || 0), balance = Number(x.balance ?? Math.max(0,total-paid));
        const status = balance <= 0 && total > 0 ? 'Paid' : paid > 0 ? 'Partial' : 'Pending';
        return `<article class="customer-receipt-card" id="receipt-${i}">
          <div class="receipt-card-top"><div><div class="receipt-kicker">VASTU SHASTRA & ASTROLOGY SERVICES</div><h3>🧾 PAYMENT RECEIPT</h3></div><span class="receipt-status ${status==='Paid'?'is-paid':status==='Partial'?'is-partial':'is-unpaid'}">${status}</span></div>
          <div class="receipt-card-grid">
            <div><small>Receipt No.</small><strong>${safe(x.receiptNo)}</strong></div>
            <div><small>Booking ID</small><strong>${safe(x.bookingId)}</strong></div>
            <div><small>Customer Name</small><strong>${safe(x.name)}</strong></div>
            <div><small>Mobile</small><strong>${safe(x.phone)}</strong></div>
            <div><small>Puja / Service</small><strong>${safe(x.service)}</strong></div>
            <div><small>Date & Time</small><strong>${safe(x.date)} ${safe(x.time)}</strong></div>
            <div><small>Total Amount</small><strong>₹${total.toFixed(2)}</strong></div>
            <div><small>Paid Amount</small><strong class="receipt-paid">₹${paid.toFixed(2)}</strong></div>
            <div><small>Balance</small><strong class="receipt-balance">₹${balance.toFixed(2)}</strong></div>
          </div><button type="button" class="customer-receipt-view" onclick="printCustomerReceipt('receipt-${i}')">🖨️ Print / Save PDF</button>
        </article>`;
    }).join("");
}

function printCustomerReceipt(id){
    const card = document.getElementById(id);
    if(!card) return;
    const win = window.open('', '_blank', 'width=800,height=700');
    if(!win){ alert('कृपया इस साइट के लिए popup की अनुमति दें।'); return; }
    win.document.write('<!doctype html><html><head><title>Payment Receipt</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Arial,sans-serif;padding:20px;color:#34251e}.customer-receipt-card{max-width:700px;margin:auto;border:1px solid #c99b42;border-radius:12px;padding:18px}.receipt-card-top{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding-bottom:12px}.receipt-card-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:16px 0}.receipt-card-grid small{display:block;color:#666}.receipt-card-grid strong{overflow-wrap:anywhere}.customer-receipt-view{display:none}@media print{body{padding:0}}</style></head><body>'+card.outerHTML+'</body></html>');
    win.document.close(); win.focus(); setTimeout(()=>win.print(),250);
}

function loadCustomerPayments(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer) return;

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let history = JSON.parse(
        localStorage.getItem("historyAppointments") || "[]"
    );

    let list = [...appointments, ...history].filter(x =>
        x.phone === customer.phone
    );

    let box = document.getElementById("paymentList");

    if(!box) return;

    if(list.length===0){
        box.innerHTML="<h3>No Payment History Found</h3>";
        return;
    }

    // Latest Booking
    let latest = list[list.length-1];

    // Payment Summary
    let totalFees = document.getElementById("totalFees");
    let partialPaid = document.getElementById("partialPaid");
    let balanceAmount = document.getElementById("balanceAmount");

    if(totalFees){
        totalFees.innerText = "₹" + Number(latest.fees || 0);
    }

    if(partialPaid){
        partialPaid.innerText = "₹" + Number(latest.received || 0);
    }

    if(balanceAmount){
        balanceAmount.innerText = "₹" + Number(latest.balance || 0);
    }

    // Show / Hide Payment Form
    const form = document.getElementById("paymentForm");

    if(form){

        if(
            latest.paymentStatus==="Paid" ||
            Number(latest.balance||0)===0
        ){

            form.style.display="none";

        }else{

            form.style.display="block";

            let amountBox=document.getElementById("paymentAmount");

            if(amountBox){
                amountBox.value = latest.balance || 0;
            }

        }

    }

    box.innerHTML = list.map(x => `

<div class="booking-card payment-history-card">

    <div class="payment-title">
        <h3>👤 ${x.name}</h3>

        <span class="${
            Number(x.balance || 0) === 0
            ? "paid-badge"
            : "pending-badge"
        }">

            ${
                Number(x.balance || 0) === 0
                ? "🟢 Paid"
                : "🟠 Pending"
            }

        </span>
    </div>

    <div class="payment-info">

        <p>
            <span>🆔 Booking ID</span>
            <strong>${x.bookingId || "-"}</strong>
        </p>

        <p>
            <span>🧾 Receipt No</span>
            <strong>${x.receiptNo || "-"}</strong>
        </p>

        <p>
            <span>📅 Date</span>
            <strong>${x.date || "-"}</strong>
        </p>

        <p>
            <span>💰 Total Fees</span>
            <strong>₹${x.fees || 0}</strong>
        </p>

        <p>
            <span>✅ Paid Amount</span>
            <strong style="color:#2ecc71;">
                ₹${x.received || 0}
            </strong>
        </p>

        <p>
            <span>💳 Balance</span>
            <strong style="color:#ffb74d;">
                ₹${x.balance || 0}
            </strong>
        </p>

    </div>

</div>

`).join("");

}

function loadCustomerProfile(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer) return;

    document.getElementById("profilePhoto").src =
        customer.photo && customer.photo!=""
        ? customer.photo
        : "default-user.png.png";

    document.getElementById("profileName").textContent =
        customer.name || "-";

    document.getElementById("profilePhone").textContent =
        customer.phone || "-";

    document.getElementById("profileBookingId").textContent =
        customer.bookingId || "-";

    document.getElementById("profileReceiptNo").textContent =
        customer.receiptNo || "-";

    document.getElementById("profileDate").textContent =
        customer.date || "-";

    document.getElementById("profileTime").textContent =
        customer.time || "-";

    document.getElementById("profileFees").textContent =
        "₹" + (customer.fees || 0);

    document.getElementById("profilePaid").textContent =
        "₹" + (customer.received || 0);

    document.getElementById("profileBalance").textContent =
        "₹" + (customer.balance || 0);

}

function openProfile(){

    window.location.href="customer-profile.html";

}

function sendRescheduleRequest(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer){
        alert("Please Login Again");
        return;
    }

    let newDate = document.getElementById("newBookingDate").value;
    let newTime = document.getElementById("newBookingTime").value;

    if(!newDate || !newTime){
        alert("Please Select Date & Time");
        return;
    }

    let requests = JSON.parse(
        localStorage.getItem("rescheduleRequests") || "[]"
    );

    // Duplicate Pending Request Check
    let alreadyPending = requests.find(x =>
        x.bookingId === customer.bookingId &&
        x.status === "Pending"
    );

    if(alreadyPending){
        alert("⚠️ Your previous Reschedule Request is still pending.\nPlease wait for Admin Approval.");
        return;
    }

    requests.push({
        bookingId: customer.bookingId,
        receiptNo: customer.receiptNo,
        name: customer.name,
        phone: customer.phone,
        oldDate: customer.date,
        oldTime: customer.time,
        newDate: newDate,
        newTime: newTime,
        status: "Pending",
        requestDate: new Date().toLocaleString()
    });

    localStorage.setItem(
        "rescheduleRequests",
        JSON.stringify(requests)
    );

    alert(
`✅ Reschedule Request Sent Successfully

Old Date : ${customer.date}
Old Time : ${customer.time}

Requested Date : ${newDate}
Requested Time : ${newTime}

Your request is waiting for Admin Approval.`
    );

    location.href = "customer-dashboard.html";

}

function copyUPI(){

    let upi = document.getElementById("upiId").value;

    if(navigator.clipboard && window.isSecureContext){
        navigator.clipboard.writeText(upi).then(()=>alert("✅ UPI ID Copied")).catch(()=>prompt("Copy UPI ID:",upi));
    } else {
        prompt("Copy UPI ID:",upi);
    }
}


function submitPayment(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer){
        alert("Please Login Again");
        return;
    }

    let payments = JSON.parse(
        localStorage.getItem("paymentRequests") || "[]"
    );

    let file = document.getElementById("paymentScreenshot").files[0];

    if(!file){
        alert("Please select payment screenshot.");
        return;
    }

    let amount = document.getElementById("paymentAmount").value.trim();
    let transactionId = document.getElementById("transactionId").value.trim();

    if(amount==="" || transactionId===""){
        alert("Please enter Amount and UTR.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(){

        // Save Payment Request
        payments.push({

            bookingId: customer.bookingId,
            receiptNo: customer.receiptNo,
            name: customer.name,
            phone: customer.phone,

            amount: Number(amount),

            transactionId: transactionId,

            screenshot: reader.result,

            status: "Pending Approval",

            date: new Date().toLocaleString()

        });

        localStorage.setItem(
            "paymentRequests",
            JSON.stringify(payments)
        );

        // Update History
        let history = JSON.parse(
            localStorage.getItem("historyAppointments") || "[]"
        );

        let booking = history.find(x =>
            x.receiptNo === customer.receiptNo
        );

        if(booking){

            booking.paymentStatus = "Pending Approval";

            booking.paymentRequest = true;

            booking.requestAmount = Number(amount);

            booking.requestUTR = transactionId;

            booking.requestScreenshot = reader.result;

            booking.requestDate = new Date().toLocaleString();

        }

        localStorage.setItem(
            "historyAppointments",
            JSON.stringify(history)
        );

        alert("✅ Payment Request Submitted Successfully.\n\nWaiting for Admin Approval.");

        location.reload();

    };

    reader.readAsDataURL(file);

}

function rescheduleBooking(){

    window.location.href = "customer-reschedule.html";

}

function cancelRequest(){

    let customer = JSON.parse(
        localStorage.getItem("customerSession")
    );

    if(!customer){
        alert("Please Login Again");
        return;
    }

    let reason = prompt(
        "Please enter Cancellation Reason:"
    );

    if(reason===null){
        return;
    }

    reason = reason.trim();

    if(reason===""){
        alert("Cancellation Reason Required");
        return;
    }

    let requests = JSON.parse(
        localStorage.getItem("cancelRequests") || "[]"
    );

    let alreadyPending = requests.find(x =>
        x.bookingId===customer.bookingId &&
        x.status==="Pending"
    );

    if(alreadyPending){
        alert("Your Cancel Request is already pending.");
        return;
    }

    requests.push({

        bookingId: customer.bookingId,
        receiptNo: customer.receiptNo,
        name: customer.name,
        phone: customer.phone,

        date: customer.date,
        time: customer.time,

        reason: reason,

        status: "Pending",

        requestDate: new Date().toLocaleString()

    });

    localStorage.setItem(
        "cancelRequests",
        JSON.stringify(requests)
    );

    alert(
`✅ Cancel Request Sent Successfully

Reason:
${reason}

Your request is waiting for Admin Approval.`
    );

    location.href = "customer-dashboard.html";

}

// ===== Verified Firebase customer portal overrides =====
async function getMyCustomerBookings(){
  const customer=JSON.parse(localStorage.getItem("customerSession")||"null");
  if(!customer || !customer.authUid) return null;
  if(!window.firebaseGetCustomerBookings) throw new Error("Firebase customer service is unavailable");
  // Firebase restores a persisted session asynchronously on a fresh device/page load.
  // Wait for that restoration before deciding whether to use cloud data.
  let current = window.firebaseAuth && window.firebaseAuth.currentUser;
  if (!current && window.firebaseWaitForAuth) {
    current = await window.firebaseWaitForAuth();
  }
  if(!current || current.uid!==customer.authUid) throw new Error("Customer authentication could not be verified. Please login again.");
  return await window.firebaseGetCustomerBookings();
}
function customerSafe(v){return String(v??"-").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function loadCustomerDashboard(){
 const customer=JSON.parse(localStorage.getItem("customerSession")||"null");if(!customer){location.href="customer.html";return;}
 let list=await getMyCustomerBookings();if(list===null){const a=JSON.parse(localStorage.getItem("appointments")||"[]"),h=JSON.parse(localStorage.getItem("historyAppointments")||"[]");list=[...a,...h].filter(x=>x.phone===customer.phone);}
 list.sort((a,b)=>new Date((b.date||"")+" "+(b.time||""))-new Date((a.date||"")+" "+(a.time||"")));const x=list.find(v=>!v.completed)||list[0]||{};
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};set("customerName","Welcome, "+(customer.name||"Customer"));set("customerPhoneText",customer.phone||"-");const img=document.getElementById("customerPhoto");if(img)img.src=customer.photo||"default-user.png.png";
 set("bookingDate",x.date?(x.date+" "+(x.time||"")):"No Booking Found");set("bookingStatus",x.date?(x.completed?"Completed":"Upcoming"):"-");set("bookingIdText",x.bookingId||"-");set("receiptNoText",x.receiptNo||"-");set("totalFees","₹"+Number(x.fees||0));set("paidAmount","₹"+Number(x.received||0));set("balanceAmount","₹"+Number(x.balance||0));
}
async function loadCustomerBookings(){const customer=JSON.parse(localStorage.getItem("customerSession")||"null"),box=document.getElementById("bookingList");if(!box)return;if(!customer){box.innerHTML='<p>कृपया <a href="customer.html">Login</a> करें।</p>';return;}let list=await getMyCustomerBookings();if(list===null){const a=JSON.parse(localStorage.getItem("appointments")||"[]"),h=JSON.parse(localStorage.getItem("historyAppointments")||"[]");list=[...a,...h].filter(x=>x.phone===customer.phone);}box.innerHTML=list.length?list.map(x=>`<div class="booking-card"><h3>${customerSafe(x.name)}</h3><p>📅 ${customerSafe(x.date)} | 🕒 ${customerSafe(x.time)}</p><p>🛕 ${customerSafe(x.service)}</p><p>🆔 ${customerSafe(x.bookingId||"-")}</p><p>💰 ₹${Number(x.fees||0)} | Paid ₹${Number(x.received||0)} | Balance ₹${Number(x.balance||0)}</p><p>${x.completed?"Completed":"Upcoming"}</p></div>`).join(""):"<h3>No Bookings Found</h3>";}
async function loadCustomerReceipts(){const box=document.getElementById("receiptList");if(!box)return;const customer=JSON.parse(localStorage.getItem("customerSession")||"null");if(!customer){box.innerHTML='<p>कृपया <a href="customer.html">Login</a> करें।</p>';return;}let list=await getMyCustomerBookings();if(list===null){const a=JSON.parse(localStorage.getItem("appointments")||"[]"),h=JSON.parse(localStorage.getItem("historyAppointments")||"[]");list=[...a,...h].filter(x=>x.phone===customer.phone);}if(!list.length){box.innerHTML="अभी कोई रसीद उपलब्ध नहीं है।";return;}box.innerHTML=list.map((x,i)=>`<article class="customer-receipt-card" id="receipt-${i}"><h3>🧾 PAYMENT RECEIPT</h3><p>Receipt: ${customerSafe(x.receiptNo)} | Booking: ${customerSafe(x.bookingId)}</p><p>${customerSafe(x.name)} — ${customerSafe(x.service)}</p><p>${customerSafe(x.date)} ${customerSafe(x.time)}</p><p>Total ₹${Number(x.fees||0)} | Paid ₹${Number(x.received||0)} | Balance ₹${Number(x.balance||0)}</p><button type="button" onclick="printCustomerReceipt('receipt-${i}')">Print / Save PDF</button></article>`).join("");}
async function loadCustomerPayments(){const box=document.getElementById("paymentList");if(!box)return;const customer=JSON.parse(localStorage.getItem("customerSession")||"null");if(!customer){box.innerHTML="Please login.";return;}let list=await getMyCustomerBookings();if(list===null){const a=JSON.parse(localStorage.getItem("appointments")||"[]"),h=JSON.parse(localStorage.getItem("historyAppointments")||"[]");list=[...a,...h].filter(x=>x.phone===customer.phone);}box.innerHTML=list.length?list.map(x=>`<div class="booking-card"><h3>${customerSafe(x.bookingId||"Booking")}</h3><p>Total ₹${Number(x.fees||0)} · Paid ₹${Number(x.received||0)} · Balance ₹${Number(x.balance||0)}</p></div>`).join(""):"No Payment History Found";}
async function loadCustomerProfile(){const c=JSON.parse(localStorage.getItem("customerSession")||"null");if(!c)return;const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};set("profileName",c.name||"-");set("profilePhone",c.phone||"-");set("profileBookingId","-");set("profileReceiptNo","-");set("profileDate","-");set("profileTime","-");set("profileFees","₹0");set("profilePaid","₹0");set("profileBalance","₹0");const img=document.getElementById("profilePhoto");if(img)img.src=c.photo||"default-user.png.png";}
