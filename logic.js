function normalizePhone(phone) {
  return phone.replace(/[\s-]/g, "").replace(/^(?:\+92|0092)(\d{10})$/, "0$1");
}

function createKhata() {
  const customers = Object.create(null);

  function addCustomer({ name, phone, limit }) {
    const customerName = typeof name === "string" ? name.trim() : "";
    if (!customerName) {
      return { ok: false, error: "Enter a customer name." };
    }

    const phoneKey = typeof phone === "string" ? normalizePhone(phone) : "";
    if (!phoneKey) {
      return { ok: false, error: "Enter a phone number." };
    }

    const wholeRupees = typeof limit === "string" ? Number(limit) : limit;
    if (!Number.isSafeInteger(wholeRupees) || wholeRupees <= 0) {
      return { ok: false, error: "Enter a positive whole-rupee udhaar limit." };
    }

    if (customers[phoneKey]) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    customers[phoneKey] = { name: customerName, limit: wholeRupees };
    return { ok: true };
  }

  return { addCustomer };
}
