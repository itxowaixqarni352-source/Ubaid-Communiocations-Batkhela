// --- CONSTANTS & CONFIGURATION ---
const CREDENTIALS = {
    username: "ubaid",
    password: "ubaid@1122"
};

// --- DOM ELEMENTS ---
const loginContainer = document.getElementById('login-container');
const dashboardContainer = document.getElementById('dashboard');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const customerForm = document.getElementById('customerForm');
const tableBody = document.getElementById('tableBody');// Check credentials and handle session locally via localStorage
function checkLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    if (user === "ubaid" && pass === "ubaid@1122") {
        localStorage.setItem('ubaid_logged_in', 'true');
        errorMsg.style.display = 'none';
        showDashboard();
    } else {
        errorMsg.style.display = 'block';
    }
}

function showDashboard() {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    loadRecords();
}

function logout() {
    localStorage.removeItem('ubaid_logged_in');
    document.getElementById('login-container').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
}

// Initialize view state on startup
window.onload = function() {
    if (localStorage.getItem('ubaid_logged_in') === 'true') {
        showDashboard();
    }
}

// Record management logic
function addRecord(e) {
    e.preventDefault();

    // Get input values and format them with PKR
    const billVal = document.getElementById('totalBill').value;
    const balanceVal = document.getElementById('Balance').value;
    const duesVal = document.getElementById('Dues').value;

    const record = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        category: document.getElementById('serviceType').value,
        desc: document.getElementById('itemDesc').value || '-',
        bill: billVal ? billVal + " PKR" : "0 PKR",
        balance: balanceVal ? balanceVal + " PKR" : "0 PKR",
        dues: duesVal ? duesVal + " PKR" : "0 PKR",
        status: document.getElementById('status').value,
        remarks: document.getElementById('remarks').value || '-'
    };

    let records = JSON.parse(localStorage.getItem('customer_records')) || [];
    records.push(record);
    localStorage.setItem('customer_records', JSON.stringify(records));
    
    document.getElementById('customerForm').reset();
    loadRecords();
}

function loadRecords() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    let records = JSON.parse(localStorage.getItem('customer_records')) || [];

    if(records.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;">No records found.</td></tr>`;
        return;
    }

    records.forEach(rec => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${rec.date}</td>
            <td><strong>${rec.name}</strong></td>
            <td><a href="tel:${rec.phone}" style="text-decoration:none; color:inherit;">${rec.phone} 📞</a></td>
            <td>${rec.category}</td>
            <td>${rec.desc}</td>
            <td>${rec.remarks}</td>
            <td>${rec.bill}</td>
            <td>${rec.balance}</td>
            <td style="color: #dc3545; font-weight: bold;">${rec.dues || '0 PKR'}</td>
            <td><span style="padding:4px 8px; border-radius:4px; font-weight:bold; font-size:12px; background:${rec.status === 'Completed' ? '#d4edda' : rec.status === 'Delivered' ? '#cce5ff' : '#fff3cd'}">${rec.status}</span></td>
            <td class="no-print delete-btn-cell"><button class="btn btn-danger" style="padding:4px 8px; font-size:12px;" onclick="deleteRecord(${rec.id})">Delete</button></td>
        `;
        tbody.appendChild(row);
    });
}

function deleteRecord(id) {
    if(confirm("Are you sure you want to delete this record?")) {
        let records = JSON.parse(localStorage.getItem('customer_records')) || [];
        records = records.filter(r => r.id !== id);
        localStorage.setItem('customer_records', JSON.stringify(records));
        loadRecords();
    }
}
const printFormBtn = document.getElementById('printFormBtn');
const printTableBtn = document.getElementById('printTableBtn');

// --- EVENT LISTENERS ---
window.addEventListener('DOMContentLoaded', initApp);
loginBtn.addEventListener('click', checkLogin);
logoutBtn.addEventListener('click', logout);
customerForm.addEventListener('submit', addRecord);
printFormBtn.addEventListener('click', () => window.print());
printTableBtn.addEventListener('click', () => window.print());

// --- FUNCTIONALITY LOGIC ---

// 1. App Initialization
function initApp() {
    if (localStorage.getItem('ubaid_logged_in') === 'true') {
        showDashboard();
    }
}

// 2. Authentication Logic
function checkLogin() {
    const userField = document.getElementById('username').value;
    const passField = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    if (userField === CREDENTIALS.username && passField === CREDENTIALS.password) {
        localStorage.setItem('ubaid_logged_in', 'true');
        errorMsg.style.display = 'none';
        showDashboard();
    } else {
        errorMsg.style.display = 'block';
    }
}

function showDashboard() {
    loginContainer.style.display = 'none';
    dashboardContainer.style.display = 'block';
    loadRecords();
}

function logout() {
    localStorage.removeItem('ubaid_logged_in');
    loginContainer.style.display = 'block';
    dashboardContainer.style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

// 3. Database & Record Operations
function addRecord(event) {
    event.preventDefault();

    const record = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        category: document.getElementById('serviceType').value,
        desc: document.getElementById('itemDesc').value || '-',
        bill: document.getElementById('totalBill').value ? document.getElementById('totalBill').value + " PKR" : "-",
        status: document.getElementById('status').value,
        remarks: document.getElementById('remarks').value || '-'
    };

    let records = JSON.parse(localStorage.getItem('customer_records')) || [];
    records.push(record);
    localStorage.setItem('customer_records', JSON.stringify(records));
    
    customerForm.reset();
    loadRecords();
}

function loadRecords() {
    tableBody.innerHTML = '';
    let records = JSON.parse(localStorage.getItem('customer_records')) || [];

    if (records.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="9" style="text-align:center;">No records found in database.</td></tr>`;
        return;
    }

    records.forEach(rec => {
       const row = document.createElement('tr');
        row.innerHTML = `
            <td>${rec.date}</td>
            <td><strong>${rec.name}</strong></td>
            <td><a href="tel:${rec.phone}" style="text-decoration:none; color:inherit; font-weight:bold;">${rec.phone} 📞</a></td>
            <td>${rec.category}</td>
            <td>${rec.desc} <br><small style="color:#666;">(${rec.remarks})</small></td>
            <td>${rec.totalBill} PKR</td>
            <td>${rec.amountPaid} PKR</td>
            <td style="${duesStyle}">${rec.dues} PKR</td>
            <td><span style="padding:4px 8px; border-radius:4px; font-weight:bold; font-size:12px; background:${rec.status==='Completed'?'#d4edda':rec.status==='Delivered'?'#cce5ff':'#fff3cd'}">${rec.status}</span></td>
            <td class="no-print delete-btn-cell"><button class="btn btn-danger" style="padding:4px 8px; font-size:12px;" onclick="deleteRecord(${rec.id})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Global reference for table button access
window.deleteRecord = function(id) {
    if (confirm("Are you sure you want to permanently delete this customer record?")) {
        let records = JSON.parse(localStorage.getItem('customer_records')) || [];
        records = records.filter(r => r.id !== id);
        localStorage.setItem('customer_records', JSON.stringify(records));
        loadRecords();
    }
};

// Helper style engine
function getStatusColor(status) {
    switch(status) {
        case 'Completed': return '#d4edda';
        case 'Delivered': return '#cce5ff';
        default: return '#fff3cd'; // Pending
    }
}