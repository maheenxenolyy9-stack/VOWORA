
console.log("Welcome to VOWORA!");

console.log("Your wedding, your way.");

function calculateBudget() {

    let name = document.getElementById("name").value;
    let guests = Number(document.getElementById("guests").value);
    let budget = Number(document.getElementById("budget").value);
    let event = document.getElementById("event").value;

    let result = document.getElementById("result");

    if (name === "" || guests <= 0 || budget <= 0) {
        result.innerHTML = "Please fill all details correctly.";
    }
    else {
        result.innerHTML = `
            <h3>Wedding Plan Summary</h3>
            Name: ${name}<br>
            Guests: ${guests}<br>
            Budget: Rs. ${budget.toLocaleString()}<br>
            Event: ${event}<br>
            <strong>Your details have been calculated!</strong>
        `;
    }
}
