let totalExpense = 0;

function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (name === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    let li = document.createElement("li");
    li.textContent = `${name} - ₹${amount}`;

    document.getElementById("expenseList").appendChild(li);

    totalExpense += amount;

    document.getElementById("total").textContent = totalExpense;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function clearExpenses() {
    document.getElementById("expenseList").innerHTML = "";
    totalExpense = 0;
    document.getElementById("total").textContent = totalExpense;
}