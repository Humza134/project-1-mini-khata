# spec.md: WHAT we are building

## Goal

Help a small shopkeeper in Karachi replace a paper khata and see how much each customer owes.

## Features

- Add a customer with a name, phone number, and udhaar limit.
- Record udhaar and payments for a selected customer. Use today's local date automatically.
- List all customers and their current balances.

## Rules

- R1: Require a name, a phone number, and a positive whole-rupee udhaar limit. Normalize equivalent Pakistani phone formats before checking uniqueness. For example, `0300-1234567` and `+92 300 1234567` identify the same customer.
- R2: Accept only positive whole-rupee amounts for udhaar and payments.
- R3: Calculate each customer's balance as their total udhaar minus their total payments. A new customer starts at zero.
- R4: Accept udhaar that brings the balance exactly to the limit. Refuse any amount that would take it above the limit.
- R5: Accept a payment up to the full balance. Refuse any payment greater than the balance.
- R6: Show a clear reason when an entry is refused. Leave customer records, transactions, and balances as they were.
- R7: Restore customers and transactions after a page refresh so the same balances are shown.
- R8: A customer cannot receive more than Rs 2,000 in total udhaar per day. Exactly Rs 2,000 is allowed. Payments do not reset the daily udhaar limit. All existing rules remain applicable.

## Edge cases

- Refuse blank names or phone numbers, duplicate normalized phone numbers, and blank, zero, negative, or fractional limits (R1, R6).
- Refuse blank, zero, negative, or fractional transaction amounts and transactions for an unknown customer (R2, R3, R6).
- When Rs 100 of credit remains, accept Rs 100 and refuse Rs 101. When Rs 100 is owed, accept a payment of Rs 100 and refuse Rs 101 (R4–R6).

## Not included

- Login, online payment, SMS, or manual transaction date selection.

## Change log
- Version 1: first version
- Version 2: Added R8 to enforce a daily udhaar limit of Rs 2,000 per customer.
