// AU SURAKSHA ENTERPRISES
// Website JavaScript

// Welcome message
console.log("Welcome to AU Suraksha Enterprises!");

// Home Loan EMI Calculator
function calculateEMI() {
    let principal = Number(document.getElementById("loanAmount").value);
    let annualRate = Number(document.getElementById("interestRate").value);
    let months = Number(document.getElementById("loanMonths").value);

    if (principal <= 0 || annualRate < 0 || months <= 0) {
        alert("Please enter valid loan details.");
        return;
    }

    let monthlyRate = annualRate / 12 / 100;
    let emi;

    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        emi = principal * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    document.getElementById("emiResult").innerText =
        "Monthly EMI: ₹" + emi.toFixed(2);
}
