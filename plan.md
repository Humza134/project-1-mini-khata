# plan.md: HOW we will build it

## Files

- `index.html` provides the customer form, transaction controls, customer list, and feedback area. Load `logic.js` before `ui.js` using regular script tags.
- `logic.js` implements the ledger rules independently of the page and browser storage.
- `ui.js` handles form input, uses today's local date for transactions, displays results, and saves and restores the ledger with `localStorage`.
- `tests.html`, `test-tool.js`, and tests T1–T8 in `tests.js` provide the existing checks. Use HTML, CSS, and JavaScript with no installation or build step.

## Data

- Save customers by normalized phone number with their name and limit in whole rupees. Save transactions with the customer's phone key, type (udhaar or payment), amount in whole rupees, and date in `YYYY-MM-DD` format.
- Derive balances from transactions. Save the ledger as JSON after each accepted change and restore it when the page loads (R3, R6, R7).

## Functions

- `createKhata(savedData)` starts an empty ledger or restores supplied data. `getData()` returns the ledger data to save (R7).
- `addCustomer({ name, phone, limit })` checks required values and normalizes the phone before checking for duplicates (R1, R6). Remove spaces and hyphens and convert full Pakistani numbers with a `+92` or `0092` prefix to the equivalent leading-zero form. Preserve short fixture numbers such as `0300-1` as usable identifiers.
- `addUdhaar(phone, amount, date)` and `addPayment(phone, amount, date)` use the same phone normalization to locate the customer. They validate the amount and enforce the limit or balance before recording the transaction (R2–R6).
- `getBalance(phone)` uses the same phone lookup and totals the customer's udhaar minus payments (R3).
- All three add functions return `{ ok: true }` on success or `{ ok: false, error: "clear message" }` on refusal. The UI shows the reason and saves only accepted changes (R6, R7).
- R8: Before recording new udhaar, calculate the customer's total accepted udhaar for the same date. Reject the transaction if the daily total exceeds Rs 2,000. Payments do not reduce the daily udhaar total. Continue enforcing the customer's overall outstanding balance limit.

## How we will test

- Open `tests.html` and run the existing tests. T3 covers duplicates (R1), T4 covers invalid amounts (R2), T1, T2, and T8 cover balances (R3), T5 and T6 cover the limit (R4), T7 covers overpayment (R5), and T6 checks that refusal preserves the balance (R6).
- In the app, use made-up customer details to check equivalent phone formats, missing customer details, invalid limits, and blank, zero, negative, and fractional transaction amounts (R1, R2).
- Use two customers to check separate balances. Pay one balance in full, try a refused entry, and check the message and balances. Refresh and confirm that accepted entries are still reflected and refused entries are absent (R3, R5–R7).
- T9: Accept total daily udhaar of exactly Rs 2,000.
- T10: Refuse daily udhaar above Rs 2,000 and keep the balance unchanged.
- Manually verify that payments do not reset the daily limit and that each customer and each new day has a separate daily allowance.