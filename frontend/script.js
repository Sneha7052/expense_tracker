const transactionForm = document.querySelector('#transaction-form');
const descriptionInput = document.querySelector('#description');
const amountInput = document.querySelector('#amount');
const typeInput = document.querySelector('#type');
const categoryInput = document.querySelector('#category');
const dateInput = document.querySelector('#date');
const balanceElement = document.querySelector('#balance');
const totalIncomeElement = document.querySelector('#total-income');
const totalExpenseElement = document.querySelector('#total-expense');
const transactionList = document.querySelector('#transaction-list');
const filterType = document.querySelector('#filter-type');
const emptyMessage = document.querySelector('#empty-message');
const formMessage = document.querySelector('#form-message');

let transactions = [];   //empty array to store transactions
let currentfilter = 'all';  //store my selected filter type

//local storageu
function saveTransactions() {
    localStorage.setItem('expenseTransactions', JSON.stringify(transactions));
}

//currency formatter
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', { //helper function
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
    }).format(amount);
}

//calculate balance, income and expense
function calculateTotal() {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
        if (t.type === 'income') {
            income += Number(t.amount);

        }
        else if (t.type === 'expense') {
            expense += Number(t.amount);
        }
    });
    const balance = income - expense;
    balanceElement.textContent = formatCurrency(balance);
    totalIncomeElement.textContent = formatCurrency(income);
    totalExpenseElement.textContent = formatCurrency(expense);
}

//show filter transactions
function getFilteredTransactions() {
    if (currentfilter === 'all') {
        return transactions;
    }
    else {
        return transactions.filter(
            transaction => transaction.type === currentfilter
        );
    }
}
// show render transaction
function renderTransactions() {
    transactionList.innerHTML = '';
    const filtered = getFilteredTransactions();
    emptyMessage.style.display = filtered.length === 0 ? 'block' : 'none';

    filtered.forEach(t => {
        transactionList.innerHTML += `
            <p>${t.description} - ${formatCurrency(t.amount)}</p>
        `;
    });
}

// form submit
transactionForm.addEventListener(
    "submit", function (event) {
        event.preventDefault();
        const description = descriptionInput.value.trim();
        const amount = parseFloat(amountInput.value);
        const type = typeInput.value;
        const category = categoryInput.value;
        const date = dateInput.value;

        const transaction = {
            id: Date.now(),
            description,
            amount,
            type,
            category,
            date
        };

        transactions.push(transaction);

        saveTransactions();
        calculateTotal();
        renderTransactions();

        transactionForm.reset();
    }
)

filterType.addEventListener('change', function () {
    currentfilter = filterType.value;
    renderTransactions();
});

calculateTotal();
renderTransactions();

async function loadTransactions() {
    try {
        const response = await fetch('/transactions');
        if (!response.ok) {
            throw new Error('Failed to fetch transactions');
        }
        const data = await response.json(); //raw format to jason format
        transactions = data.map(t => ({ ...t, description: t.description || t.title }));
        calculateTotal();
        renderTransactions();

    }
    catch (error) {
        console.error('Error fetching transactions:', error);
    }
}
loadTransactions();
