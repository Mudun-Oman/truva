function openModal() {
  document.getElementById("loanModal").style.display = "block";
}

function closeModal() {
  document.getElementById("loanModal").style.display = "none";
}

function calculateLoan() {
  const amount = parseFloat(document.getElementById("amount").value);
  const interest = parseFloat(document.getElementById("interest").value) / 100 / 12;
  const years = parseFloat(document.getElementById("years").value);
  const payments = years * 12;

  if (isNaN(amount) || isNaN(interest) || isNaN(years)) {
    alert("Please enter valid values.");
    return;
  }

  const x = Math.pow(1 + interest, payments);
  const monthly = (amount * interest * x) / (x - 1);

  if (isFinite(monthly)) {
    document.getElementById("monthly").textContent = monthly.toFixed(2);
    document.getElementById("total").textContent = (monthly * payments).toFixed(2);
    document.getElementById("interestPaid").textContent = ((monthly * payments) - amount).toFixed(2);
    document.getElementById("result").style.display = "block";
  }
}

// Close modal if clicked outside content
window.onclick = function(event) {
  const modal = document.getElementById("loanModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
