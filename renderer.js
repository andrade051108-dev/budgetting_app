const salaryInput = document.getElementById('salary');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const balanceDisplay = document.getElementById('balance');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');
const expenseContainer = document.getElementById('expense-container');

// Load data on startup
window.onload = () => {
    const savedSalary = localStorage.getItem('userSalary') || 0;
    salaryInput.value = savedSalary;
    renderExpenses();
};

salaryInput.addEventListener('input', () => {
    localStorage.setItem('userSalary', salaryInput.value);
    updateBalance();
});

function renderExpenses() {
    const expenses = JSON.parse(localStorage.getItem('budgetData')) || [];
    expenseContainer.innerHTML = '';
    expenses.forEach((exp, index) => {
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `<span>${exp.category}</span><span class="expense-amount" data-val="${exp.amount}">-$${parseFloat(exp.amount).toFixed(2)}</span>`;
        expenseContainer.prepend(div);
    });
    updateBalance();
}

function updateBalance() {
    const salary = parseFloat(salaryInput.value) || 0;
    const expenses = JSON.parse(localStorage.getItem('budgetData')) || [];
    const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

    const currentBalance = salary - totalExpenses;
    balanceDisplay.innerText = `$${currentBalance.toFixed(2)}`;
    balanceDisplay.style.color = currentBalance < 0 ? "#ff4d4d" : "white";
}

addBtn.addEventListener('click', () => {
    const amount = amountInput.value;
    const category = categoryInput.value;

    if (amount && category) {
        const expenses = JSON.parse(localStorage.getItem('budgetData')) || [];
        expenses.push({ category, amount, date: new Date() });
        localStorage.setItem('budgetData', JSON.stringify(expenses));
        
        renderExpenses();
        amountInput.value = '';
        categoryInput.value = '';
    }
});

clearBtn.addEventListener('click', () => {
    if(confirm("Are you sure you want to reset your budget?")) {
        localStorage.clear();
        location.reload();
    }
});