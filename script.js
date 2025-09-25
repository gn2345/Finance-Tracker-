let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");

// Chart.js
const ctx = document.getElementById("chart").getContext("2d");
let chart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: ["Income", "Expense"],
    datasets: [{
      data: [0, 0],
      backgroundColor: ["#2ecc71", "#e74c3c"],
    }],
  },
});

function updateUI() {
  listEl.innerHTML = "";
  let income = 0, expense = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.classList.add(t.type);
    li.innerHTML = `
      ${t.desc} <span>₹${t.amount}</span>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    listEl.appendChild(li);

    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  const balance = income - expense;
  balanceEl.innerText = `Balance: ₹${balance}`;
  incomeEl.innerText = `₹${income}`;
  expenseEl.innerText = `₹${expense}`;

  // Update chart
  chart.data.datasets[0].data = [income, expense];
  chart.update();

  // Save to localStorage
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = +document.getElementById("amount").value;
  const type = document.getElementById("type").value;

  if (desc && amount > 0) {
    transactions.push({ desc, amount, type });
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    updateUI();
  }
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

updateUI();
