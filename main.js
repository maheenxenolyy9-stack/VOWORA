
console.log("Welcome to VOWORA!");
console.log("Your wedding, your way.");

// ================================
// WEDDING BUDGET PLANNER
// ================================

function calculateBudget() {
    const name = document.getElementById("name")?.value.trim();
    const guests = Number(document.getElementById("guests")?.value);
    const budget = Number(document.getElementById("budget")?.value);
    const event = document.getElementById("event")?.value;

    const foodPrice = Number(document.getElementById("foodMenu")?.value);
    const decorationCost = Number(document.getElementById("decoration")?.value);
    const extraCost = Number(document.getElementById("extraServices")?.value);

    const result = document.getElementById("result");

    if (!result) return;

    if (!name || guests <= 0 || budget <= 0) {
        result.textContent = "Please fill all details correctly.";
        return;
    }

    const hallCost = 100000;
    const foodCost = guests * foodPrice;
    const totalCost = hallCost + foodCost + decorationCost + extraCost;
    const remaining = budget - totalCost;

    result.innerHTML = `
        <h3>Budget Summary</h3>
        <p>Name: ${escapeHTML(name)}</p>
        <p>Event: ${escapeHTML(event)}</p>
        <p>Guests: ${guests}</p>
        <hr>
        <p>Hall Cost: Rs. ${hallCost.toLocaleString()}</p>
        <p>Food Cost: Rs. ${foodCost.toLocaleString()}</p>
        <p>Decoration: Rs. ${decorationCost.toLocaleString()}</p>
        <p>Extra Services: Rs. ${extraCost.toLocaleString()}</p>
        <h3>Total Estimated Cost: Rs. ${totalCost.toLocaleString()}</h3>
        <h3>
            ${remaining >= 0
                ? "Remaining Budget: Rs. " + remaining.toLocaleString()
                : "Over Budget: Rs. " + Math.abs(remaining).toLocaleString()}
        </h3>
        <p>These are demo estimates, not confirmed prices.</p>
    `;
}


// ================================
// HELPER FUNCTIONS
// ================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

function getBookings() {
    return JSON.parse(localStorage.getItem("voworaBookings")) || [];
}

function saveBookings(bookings) {
    localStorage.setItem("voworaBookings", JSON.stringify(bookings));
}


// ================================
// BOOKING INQUIRY
// ================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const booking = {
            name: document.getElementById("customerName").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            hall: document.getElementById("hall").value,
            event: document.getElementById("bookingEvent").value,
            date: document.getElementById("date").value,
            guests: document.getElementById("guestCount").value,
            status: "Pending"
        };

        const bookings = getBookings();
        bookings.push(booking);
        saveBookings(bookings);

        document.getElementById("bookingResult").innerHTML = `
            <h3>Inquiry Submitted!</h3>
            <p>Thank you, ${escapeHTML(booking.name)}.</p>
            <p>Hall: ${escapeHTML(booking.hall)}</p>
            <p>Event: ${escapeHTML(booking.event)}</p>
            <p>Date: ${escapeHTML(booking.date)}</p>
            <p>Guests: ${escapeHTML(booking.guests)}</p>
            <p>Status: Pending</p>
            <p>This is a demo inquiry. No actual booking has been made.</p>
        `;

        bookingForm.reset();
        loadBookingHistory();
    });
}


// ================================
// CUSTOMER BOOKING HISTORY
// ================================

function loadBookingHistory() {
    const myBookings = document.getElementById("myBookings");
    if (!myBookings) return;

    const bookings = getBookings();

    if (bookings.length === 0) {
        myBookings.innerHTML = "<p>No booking inquiries yet.</p>";
        return;
    }

    myBookings.innerHTML = bookings.map(function(booking) {
        return `
            <div class="stat-card">
                <h3>${escapeHTML(booking.hall)}</h3>
                <p>Event: ${escapeHTML(booking.event)}</p>
                <p>Date: ${escapeHTML(booking.date)}</p>
                <p>Guests: ${escapeHTML(booking.guests)}</p>
                <p>Status: ${escapeHTML(booking.status)}</p>
            </div>
        `;
    }).join("");
}

loadBookingHistory();


// ================================
// ADMIN DASHBOARD
// ================================

function loadAdminDashboard() {
    const list = document.getElementById("bookingList");
    if (!list) return;

    const bookings = getBookings();
    list.innerHTML = "";

    let pending = 0;

    bookings.forEach(function(booking, index) {
        if (booking.status === "Pending") pending++;

        const row = document.createElement("tr");

        [
            booking.name,
            booking.hall,
            booking.event,
            booking.date,
            booking.guests,
            booking.status
        ].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        if (booking.status === "Pending") {
            const approveButton = document.createElement("button");
            approveButton.textContent = "Approve";
            approveButton.className = "gold-btn";

            approveButton.addEventListener("click", function() {
                updateBookingStatus(index, "Approved");
            });

            const rejectButton = document.createElement("button");
            rejectButton.textContent = "Reject";

            rejectButton.addEventListener("click", function() {
                updateBookingStatus(index, "Rejected");
            });

            actionCell.appendChild(approveButton);
            actionCell.appendChild(rejectButton);
        } else {
            actionCell.textContent = "No Action";
        }

        row.appendChild(actionCell);
        list.appendChild(row);
    });

    document.getElementById("totalBookings").textContent = bookings.length;
    document.getElementById("pendingBookings").textContent = pending;

    document.getElementById("emptyMessage").style.display =
        bookings.length === 0 ? "block" : "none";
}

function updateBookingStatus(index, status) {
    const bookings = getBookings();

    if (!bookings[index]) return;

    bookings[index].status = status;
    saveBookings(bookings);

    loadAdminDashboard();
}


// ================================
// ADMIN PAGE PROTECTION
// ================================

const isAdminPage = window.location.pathname.endsWith("admin.html");

if (isAdminPage && sessionStorage.getItem("voworaAdmin") !== "true") {
    window.location.replace("admin-login.html");
} else {
    loadAdminDashboard();
}


// ================================
// ADMIN LOGIN
// ================================

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("adminEmail").value;
        const password = document.getElementById("adminPassword").value;

        if (email === "admin@vowora.com" && password === "demo123") {
            sessionStorage.setItem("voworaAdmin", "true");
            window.location.href = "admin.html";
        } else {
            document.getElementById("loginMessage").textContent =
                "Invalid email or password!";
        }
    });
}


// ================================
// ADMIN LOGOUT
// ================================

const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function() {
        sessionStorage.removeItem("voworaAdmin");
        window.location.href = "admin-login.html";
    });
}

