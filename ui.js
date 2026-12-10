const storageKey = "mini-khata";
const storageFeedback = document.getElementById("storage-feedback");
let canSave = true;
const khata = loadKhata();
const customerForm = document.getElementById("customer-form");
const transactionForm = document.getElementById("transaction-form");
const customerSelect = document.getElementById("transaction-customer");
const balanceList = document.getElementById("customer-balances");
const amountInput = document.getElementById("transaction-amount");

function showStorageError(message) {
  storageFeedback.textContent = message;
  storageFeedback.hidden = false;
}

function loadKhata() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === null ? createKhata() : createKhata(JSON.parse(saved));
  } catch {
    canSave = false;
    showStorageError("The saved ledger could not be loaded. Changes will only last until you leave or refresh this page.");
    return createKhata();
  }
}

function saveKhata() {
  if (!canSave) return;

  try {
    localStorage.setItem(storageKey, JSON.stringify(khata.getData()));
    storageFeedback.hidden = true;
  } catch {
    showStorageError("Changes could not be saved. Refreshing now may lose recent entries.");
  }
}

function showFeedback(id, result, successMessage) {
  const feedback = document.getElementById(id);
  feedback.textContent = result.ok ? successMessage : result.error;
  feedback.dataset.error = String(!result.ok);
}

function renderCustomers() {
  const selectedPhone = customerSelect.value;
  const customers = khata.getCustomers();
  customerSelect.length = 1;
  balanceList.replaceChildren();
  document.getElementById("empty-balances").hidden = customers.length > 0;

  for (const { name, phone } of customers) {
    const label = `${name} (${phone})`;
    customerSelect.add(new Option(label, phone));

    const item = document.createElement("li");
    item.textContent = `${label} — Rs ${khata.getBalance(phone)}`;
    balanceList.append(item);
  }
  customerSelect.value = selectedPhone;
}

function todayLocal() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

customerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = khata.addCustomer({
    name: document.getElementById("customer-name").value,
    phone: document.getElementById("customer-phone").value,
    limit: document.getElementById("customer-limit").value,
  });
  showFeedback("customer-feedback", result, "Customer added.");
  if (result.ok) {
    saveKhata();
    customerForm.reset();
    renderCustomers();
  }
});

transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = customerSelect.value;
  if (!phone) {
    showFeedback("transaction-feedback", { ok: false, error: "Select a customer." });
    return;
  }

  const type = document.getElementById("transaction-type").value;
  const date = todayLocal();
  const result = type === "payment"
    ? khata.addPayment(phone, amountInput.value, date)
    : khata.addUdhaar(phone, amountInput.value, date);
  showFeedback("transaction-feedback", result, "Transaction recorded.");
  if (result.ok) {
    saveKhata();
    amountInput.value = "";
    renderCustomers();
  }
});

renderCustomers();
