const balance = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Check for existing transactions in Local Storage or initialize with an empty array
const localStorageTransactions = JSON.parse(
    localStorage.getItem('transactions')
);

let transactions =
    localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Function to generate a unique ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Function to add a transaction to the DOM list
function addTransactionDOM(transaction) {
    // Get sign
    const sign = transaction.amount < 0 ? '-' : '+';

    const item = document.createElement('li');

    // Add class based on value
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    // Using separate elements for text, amount, and button for better grid control
    item.innerHTML = `
        <span>${transaction.text}</span>
        <span class="font-semibold amount-text">${sign}₹${Math.abs(
        transaction.amount
    ).toFixed(2)}</span>
        <button class="text-sm font-semibold text-red-500 hover:text-red-700 focus:outline-none transition duration-300 delete-btn" onclick="removeTransaction(${
        transaction.id
    })">x</button>
    `;

    list.appendChild(item);
}

// Function to update the balance, income, and expense
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
        -1
    ).toFixed(2);

    balance.innerText = `₹${total}`;
    moneyPlus.innerText = `₹${income}`;
    moneyMinus.innerText = `₹${expense}`;
}

// Function to add a new transaction from the form
function addTransaction(e) {
    e.preventDefault();

    // Additional check for a valid number since the input type is now text
    const transactionAmount = parseFloat(amount.value.trim());

    if (text.value.trim() === '' || isNaN(transactionAmount)) {
        alert('Please add a valid text and amount');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value.trim(),
            amount: transactionAmount,
        };

        transactions.push(transaction);

        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();

        text.value = '';
        amount.value = '';
    }
}

// Function to remove a transaction by its ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

// Function to update local storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Initializer function
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Event listener for form submission
form.addEventListener('submit', addTransaction);

// Call the initializer to load the app
init();
