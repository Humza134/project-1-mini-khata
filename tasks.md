# tasks.md: small steps in order

- [X] Task 1 (R1, R6). Implement customer registration, positive whole-rupee limits, and normalized phone uniqueness. Check by running T3 and trying equivalent phone formats, a missing name or phone, and an invalid limit against the customer registration function.
- [X] Task 2 (R2, R3, R4, R6). Implement udhaar and per-customer balance calculation. Check T1, T4, T5, T6, and T8.
- [X] Task 3 (R2, R3, R5, R6). Implement payments and reject amounts above the balance. Check T2 and T7. Also check that an exact payment clears the balance and an invalid amount leaves it as it was.
- [X] Task 4 (R1–R6). Build and connect the customer form, transaction controls, balance list, and feedback. Use today's local date automatically. Check that two made-up customers show separate balances, equivalent phone formats are refused as duplicates, and refused entries show clear messages.
- [X] Task 5 (R6, R7). Save accepted changes with localStorage and restore them on load. Check by recording udhaar and a payment, trying a refused entry, then refreshing and confirming the same customer details and balances.
- [X] Task 6 (R1–R7). Run T1–T8 together in tests.html and walk through customer registration, udhaar, payment, refusal, and refresh in the app. Check that all eight tests pass and the manual checks in plan.md succeed.
- [ ] Task 7 (R8). Implement the Rs 2,000 daily udhaar limit per customer. Check T9 and T10. Verify that payments do not reset the daily limit, each customer has a separate allowance, and the existing overall credit limit remains enforced.