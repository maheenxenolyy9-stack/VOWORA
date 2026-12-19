
console.log("Welcome to VOWORA!");
console.log("Your wedding, your way.");

// ================================
// WEDDING BUDGET PLANNER
// ================================

function calculateBudget() {
    let name = document.getElementById("name").value;
    let guests = Number(document.getElementById("guests").value);
    let budget = Number(document.getElementById("budget").value);
    let event = document.getElementById("event").value;

    let foodPrice = Number(document.getElementById("foodMenu").value);
    let decorationCost = Number(document.getElementById("decoration").value);
    let extraCost = Number(document.getElementById("extraServices").value);

    let result = document.getElementById("result");

    if (name.trim() === "" || guests <= 0 || budget <= 0) {
        result.innerHTML = "Please fill all details correctly.";
        return;
    }

    let hallCost = 100000;
    let foodCost = guests * foodPrice;

    let totalCost = hallCost + foodCost + decorationCost + extraCost;
    let remaining = budget - totalCost;

    result.innerHTML = `
        <h3>Budget Summary</h3>
        <p>Name: ${name}</p>
        <p>Event: ${event}</p>
        <p>Guests: ${guests}</p>
        <hr>
        <p>Hall Cost: Rs. ${hallCost.toLocaleString()}</p>
        <p>Food Menu: Rs. ${foodPrice.toLocaleString()} per person</p>
        <p>Food Cost: Rs. ${foodCost.toLocaleString()}</p>
        <p>Decoration Cost: Rs. ${decorationCost.toLocaleString()}</p>
        <p>Extra Services: Rs. ${extraCost.toLocaleString()}</p>
        <h3>Total Estimated Cost: Rs. ${totalCost.toLocaleString()}</h3>
        <h3>
            ${remaining >= 0
                ? "Remaining Budget: Rs. " + remaining.toLocaleString()
                : "Over Budget: Rs. " + Math.abs(remaining).toLocaleString()
            }
        </h3>
    `;
}


// ================================
// BOOKING INQUIRY
// ================================

let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("customerName").value;
        let hall = document.getElementById("hall").value;
        let eventType = document.getElementById("bookingEvent").value;
        let date = document.getElementById("date").value;
        let guests = document.getElementById("guestCount").value;

        let booking = {
            name: name,
            hall: hall,
            event: eventType,
            date: date,
            guests: guests,
            status: "Pending"
        };

        let bookings = JSON.parse(
            localStorage.getItem("voworaBookings")
        ) || [];

        bookings.push(booking);

        localStorage.setItem(
            "voworaBookings",
            JSON.stringify(bookings)
        );

        document.getElementById("bookingResult").innerHTML = `
            <h3>Inquiry Submitted!</h3>
            <p>Thank you, ${name}.</p>
            <p>Selected Hall: ${hall}</p>
            <p>Event: ${eventType}</p>
            <p>Date: ${date}</p>
            <p>Guests: ${guests}</p>
            <p>Status: Pending</p>
            <p>This is a demo inquiry. No actual booking has been made.</p>
        `;

        bookingForm.reset();
    });
}


// ================================
// ADMIN DASHBOARD
// ================================

function loadAdminDashboard() {
    let bookings = JSON.parse(
        localStorage.getItem("voworaBookings")
    ) || [];

    let list = document.getElementById("bookingList");

    if (!list) return;

    list.innerHTML = "";

    let pending = 0;

    bookings.forEach(function(booking, index) {
        if (booking.status !== "Approved") {
            pending++;
        }

        let row = document.createElement("tr");

        [
            booking.name,
            booking.hall,
            booking.date,
            booking.guests,
            booking.status
        ].forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");
        let button = document.createElement("button");

        button.textContent = "Approve";

        button.addEventListener("click", function() {
            bookings[index].status = "Approved";

            localStorage.setItem(
                "voworaBookings",
                JSON.stringify(bookings)
            );

            loadAdminDashboard();
        });

        actionCell.appendChild(button);
        row.appendChild(actionCell);
        list.appendChild(row);
    });

    document.getElementById("totalBookings").textContent = bookings.length;
    document.getElementById("pendingBookings").textContent = pending;

    document.getElementById("emptyMessage").style.display =
        bookings.length === 0 ? "block" : "none";
}


// Protect Admin Dashboard
let isAdminPage = window.location.pathname.endsWith("admin.html");

if (isAdminPage && sessionStorage.getItem("voworaAdmin") !== "true") {
    window.location.replace("admin-login.html");
} else {
    loadAdminDashboard();
}


// ================================
// ADMIN LOGIN
// ================================

let adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("adminEmail").value;
        let password = document.getElementById("adminPassword").value;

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

let adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function() {
        sessionStorage.removeItem("voworaAdmin");
        window.location.href = "admin-login.html";
    });
}
// CUSTOMER BOOKING HISTORY

let myBookings = document.getElementById("myBookings");

if (myBookings) {
    let bookings = JSON.parse(
        localStorage.getItem("voworaBookings")
    ) || [];

    if (bookings.length === 0) {
        myBookings.innerHTML = "<p>No booking inquiries yet.</p>";
    } else {
        myBookings.innerHTML = bookings.map(function(booking) {
            return `
                <div class="stat-card">
                    <h3>${booking.hall}</h3>
                    <p>Event: ${booking.event || "Not specified"}</p>
                    <p>Date: ${booking.date}</p>
                    <p>Guests: ${booking.guests}</p>
                    <p>Status: ${booking.status}</p>
                </div>
            `;
        }).join("");
    }
}
