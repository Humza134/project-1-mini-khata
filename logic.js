function normalizePhone(phone) {
  return typeof phone === "string"
    ? phone.replace(/[\s-]/g, "").replace(/^(?:\+92|0092)(\d{10})$/, "0$1")
    : "";
}

function createKhata(savedData) {
  const customers = Object.create(null);

  for (const [phone, customer] of Object.entries(savedData?.customers ?? {})) {
    customers[phone] = { ...customer };
  }

  const transactions = (savedData?.transactions ?? []).map((transaction) => ({ ...transaction }));

  function addCustomer({ name, phone, limit }) {
    const customerName = typeof name === "string" ? name.trim() : "";

    if (!customerName) {
      return { ok: false, error: "Enter a customer name." };
    }

    const phoneKey = normalizePhone(phone);

    if (!phoneKey) {
      return { ok: false, error: "Enter a phone number." };
    }

    const wholeRupees = typeof limit === "string" ? Number(limit) : limit;

    if (!Number.isSafeInteger(wholeRupees) || wholeRupees <= 0) {
      return { ok: false, error: "Enter a positive whole-rupee udhaar limit." };
    }

    // R8: Maximum customer credit limit
    if (wholeRupees > 50000) {
      return { ok: false, error: "Udhaar limit cannot exceed Rs 50,000." };
    }

    if (customers[phoneKey]) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    customers[phoneKey] = { name: customerName, limit: wholeRupees };
    return { ok: true };
  }

  function getBalance(phone) {
    const phoneKey = normalizePhone(phone);
    let balance = 0;

    for (const transaction of transactions) {
      if (transaction.phone === phoneKey) {
        balance += transaction.type === "payment" ? -transaction.amount : transaction.amount;
      }
    }

    return balance;
  }

  function addUdhaar(phone, amount, date) {
    const phoneKey = normalizePhone(phone);
    const customer = customers[phoneKey];

    if (!customer) {
      return { ok: false, error: "No customer found for this phone number." };
    }

    const wholeRupees = typeof amount === "string" ? Number(amount) : amount;

    if (!Number.isSafeInteger(wholeRupees) || wholeRupees <= 0) {
      return { ok: false, error: "Enter a positive whole-rupee udhaar amount." };
    }

    if (wholeRupees > customer.limit - getBalance(phoneKey)) {
      return { ok: false, error: "This amount would exceed the customer's udhaar limit." };
    }

    transactions.push({ phone: phoneKey, type: "udhaar", amount: wholeRupees, date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    const phoneKey = normalizePhone(phone);

    if (!customers[phoneKey]) {
      return { ok: false, error: "No customer found for this phone number." };
    }

    const wholeRupees = typeof amount === "string" ? Number(amount) : amount;

    if (!Number.isSafeInteger(wholeRupees) || wholeRupees <= 0) {
      return { ok: false, error: "Enter a positive whole-rupee payment amount." };
    }

    if (wholeRupees > getBalance(phoneKey)) {
      return { ok: false, error: "This payment exceeds the customer's balance." };
    }

    transactions.push({ phone: phoneKey, type: "payment", amount: wholeRupees, date });
    return { ok: true };
  }

  function getCustomers() {
    return Object.entries(customers).map(([phone, { name }]) => ({ name, phone }));
  }

  function getData() {
    return {
      customers: Object.fromEntries(
        Object.entries(customers).map(([phone, customer]) => [phone, { ...customer }]),
      ),
      transactions: transactions.map((transaction) => ({ ...transaction })),
    };
  }

  return { addCustomer, addUdhaar, addPayment, getBalance, getCustomers, getData };
}