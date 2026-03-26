let budget = 50000; // Example monthly budget
let daysLeft = 30; // Days left in the month

let balance = budget;
let savings = 0;
let spent = 0;

// Function to calculate Safe-to-Spend
function calculateSafeToSpend() {
  return balance / daysLeft;
}

function addTransaction() {
  let amount = Number(document.getElementById("amount").value);
  let description = document.getElementById("description").value;
  
  if (!amount || amount <= 0 || description.trim() === "") {
    alert("Please enter a valid amount and description.");
    return;
  }
  
  // Round-up savings (7.5%)
  let saveAmount = amount * 0.075;
  savings += saveAmount;
  spent += amount;
  balance -= amount;
  
  // Recalculate Safe-to-Spend
  let safe = calculateSafeToSpend();
  let percentUsed = (spent / budget) * 100;
  
  // Alerts at 75% and 90%
  if (percentUsed >= 90) {
    alert("⚠️ You have used 90% of your budget!");
  } else if (percentUsed >= 75) {
    alert("⚠️ You have used 75% of your budget!");
  }
  
  // Update UI
  document.getElementById("safe").textContent = "₦" + Math.floor(safe);
  document.getElementById("balance").textContent = "₦" + balance;
  document.getElementById("savings").textContent = "₦" + Math.floor(savings);
  document.getElementById("percent").textContent = Math.floor(percentUsed) + "%";
  
  // Add transaction to list
  let list = document.getElementById("list");
  let li = document.createElement("li");
  li.textContent = description + " : ₦" + amount;
  list.appendChild(li);
  
  // Clear inputs
  document.getElementById("amount").value = "";
  document.getElementById("description").value = "";
}
