
console.log("Welcome to VOWORA!");
console.log("Your wedding, your way.");

// ---------- STORAGE HELPERS ----------

function getBookings() {
    try {
        return JSON.parse(localStorage.getItem("voworaBookings")) || [];
    } catch {
        return [];
    }
}

function saveBookings(bookings) {
    localStorage.setItem("voworaBookings", JSON.stringify(bookings));
}

// ---------- BUDGET PLANNER ----------

function calculateBudget() {
    const name = document.getElementById("name")?.value.trim();
    const guests = Number(document.getElementById("guests")?.value);
    const budget = Number(document.getElementById("budget")?.value);
    const eventType = document.getElementById("event")?.value;
    const foodInput = document.getElementById("foodMenu");
    const decorationInput = document.getElementById("decoration");
    const extraInput = document.getElementById("extraServices");
    const result = document.getElementById("result");

    if (!result) return;

    if (!name || guests <= 0 || budget <= 0 ||
        !foodInput || !decorationInput || !extraInput) {
        result.textContent = "Please complete all details correctly.";
        return;
    }

    const hallCost = 100000;
    const foodPrice = Number(foodInput.value);
    const decorationCost = Number(decorationInput.value);
    const extraCost = Number(extraInput.value);

    const foodCost = guests * foodPrice;
    const totalCost = hallCost + foodCost + decorationCost + extraCost;
    const remaining = budget - totalCost;

    result.innerHTML = "";

    const summary = document.createElement("div");
    summary.className = "budget-summary";

    const lines = [
        ["Budget Summary", ""],
        ["Name", name],
        ["Event", eventType],
        ["Guests", guests],
        ["Hall Cost", `Rs. ${hallCost.toLocaleString()}`],
        ["Food per person", `Rs. ${foodPrice.toLocaleString()}`],
        ["Food Cost", `Rs. ${foodCost.toLocaleString()}`],
        ["Decoration", `Rs. ${decorationCost.toLocaleString()}`],
        ["Extra Services", `Rs. ${extraCost.toLocaleString()}`],
        ["Total Estimated Cost", `Rs. ${totalCost.toLocaleString()}`],
        [
            remaining >= 0 ? "Remaining Budget" : "Over Budget",
            `Rs. ${Math.abs(remaining).toLocaleString()}`
        ]
    ];

    lines.forEach(([label, value], index) => {
        const paragraph = document.createElement(index === 0 ? "h3" : "p");
        paragraph.textContent = index === 0 ? label : `${label}: ${value}`;
        summary.appendChild(paragraph);
    });

    const note = document.createElement("small");
    note.textContent = "Demo estimate only. Actual venue and service prices may vary.";
    summary.appendChild(note);

    result.appendChild(summary);
}

// ---------- BOOKING INQUIRIES ----------

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const hall = document.getElementById("hall").value;
        const date = document.getElementById("date").value;
        const eventType = document.getElementById("bookingEvent").value;
        const guests = document.getElementById("guestCount").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !hall || !date || !guests) {
            alert("Please complete all required fields.");
            return;
        }

        const booking = {
            id: Date.now(),
            name,
            email,
            phone,
            hall,
            date,
            event: eventType,
            guests,
            message,
            status: "Pending"
        };

        const bookings = getBookings();
        bookings.push(booking);
        saveBookings(bookings);

        const result = document.getElementById("bookingResult");

        if (result) {
            result.textContent =
                `Thank you, ${name}! Your demo inquiry for ${hall} has been saved. Status: Pending. No actual booking has been made.`;
        }

        bookingForm.reset();
        loadBookingHistory();
    });
}

// ---------- CUSTOMER BOOKING HISTORY ----------

function loadBookingHistory() {
    const container = document.getElementById("myBookings");
    if (!container) return;

    const bookings = getBookings();
    container.innerHTML = "";

    if (bookings.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No booking inquiries yet.";
        container.appendChild(message);
        return;
    }

    bookings.forEach(function(booking) {
        const card = document.createElement("div");
        card.className = "stat-card";

        const heading = document.createElement("h3");
        heading.textContent = booking.hall || "Wedding Hall";
        card.appendChild(heading);

        [
            `Event: ${booking.event || "-"}`,
            `Date: ${booking.date || "-"}`,
            `Guests: ${booking.guests || "-"}`,
            `Status: ${booking.status || "Pending"}`
        ].forEach(function(value) {
            const paragraph = document.createElement("p");
            paragraph.textContent = value;
            card.appendChild(paragraph);
        });

        container.appendChild(card);
    });
}

loadBookingHistory();

// ---------- ADMIN DASHBOARD ----------

function loadAdminDashboard() {
    const list = document.getElementById("bookingList");
    if (!list) return;

    const bookings = getBookings();
    const totalElement = document.getElementById("totalBookings");
    const pendingElement = document.getElementById("pendingBookings");
    const emptyMessage = document.getElementById("emptyMessage");

    list.innerHTML = "";

    let pending = 0;

    bookings.forEach(function(booking, index) {
        if (booking.status !== "Approved") pending++;

        const row = document.createElement("tr");

        const values = [
            booking.name,
            booking.hall,
            booking.event,
            booking.date,
            booking.guests,
            booking.status
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.textContent =
            booking.status === "Approved" ? "Approved" : "Approve";

        button.disabled = booking.status === "Approved";

        button.addEventListener("click", function() {
            const updatedBookings = getBookings();

            if (!updatedBookings[index]) return;

            updatedBookings[index].status = "Approved";
            saveBookings(updatedBookings);
            loadAdminDashboard();
        });

        actionCell.appendChild(button);
        row.appendChild(actionCell);
        list.appendChild(row);
    });

    if (totalElement) totalElement.textContent = bookings.length;
    if (pendingElement) pendingElement.textContent = pending;

    if (emptyMessage) {
        emptyMessage.style.display =
            bookings.length === 0 ? "block" : "none";
    }
}

// ---------- ADMIN PAGE PROTECTION ----------

const isAdminPage = window.location.pathname.endsWith("/admin.html");

if (isAdminPage && sessionStorage.getItem("voworaAdmin") !== "true") {
    window.location.replace("admin-login.html");
} else {
    loadAdminDashboard();
}

// ---------- ADMIN LOGIN ----------

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("adminEmail").value.trim();
        const password = document.getElementById("adminPassword").value;
        const message = document.getElementById("loginMessage");

        if (email === "admin@vowora.com" && password === "demo123") {
            sessionStorage.setItem("voworaAdmin", "true");
            window.location.href = "admin.html";
        } else if (message) {
            message.textContent = "Invalid email or password.";
        }
    });
}

// ---------- ADMIN LOGOUT ----------

const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function() {
        sessionStorage.removeItem("voworaAdmin");
        window.location.href = "admin-login.html";
    });
}
