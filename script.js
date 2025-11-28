// Save expense to localStorage
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("expenseForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("title").value;
      const amount = parseFloat(document.getElementById("amount").value);
      const category = document.getElementById("category").value;
      const date = new Date().toLocaleDateString();

      const expense = { title, amount, category, date };

      let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
      expenses.push(expense);
      localStorage.setItem("expenses", JSON.stringify(expenses));

      alert("Expense added successfully!");
      form.reset();
    });
  }

  // Load expenses in report.html
  const tableBody = document.querySelector("#expenseTable tbody");
  if (tableBody) {
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    let total = 0;

    expenses.forEach(exp => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${exp.title}</td>
        <td>$${exp.amount.toFixed(2)}</td>
        <td>${exp.category}</td>
        <td>${exp.date}</td>
      `;
      tableBody.appendChild(row);
      total += exp.amount;
    });

    document.getElementById("totalExpense").textContent = `Total: $${total.toFixed(2)}`;
  }
});