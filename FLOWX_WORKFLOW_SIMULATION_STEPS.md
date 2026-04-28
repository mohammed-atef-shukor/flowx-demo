# FlowX Workflow Simulation Steps (MVP Demo)

This runbook simulates the FlowX hackathon workflow using mock/sandbox payments for the priority corridor: Gaza ↔ Egypt.

## 1. Simulation Setup

1. Set corridor to `Gaza <-> Egypt`.
2. Set supported currencies to `USD`, `EGP`, `ILS`.
3. Set fee to a demo value (example: `2%`, min fixed fee if needed).
4. Set exchange rate manually from admin panel and enable rate lock window (`15-30 min`).
5. Set payment window timeout to `30 min` for demo.
6. Prepare demo users:
- User A (Gaza-side requester)
- User B (Egypt-side requester)
- Admin user
7. Ensure both users are at least `Verified` KYC level.

## 2. Happy Path Simulation (Primary Demo)

1. User A logs in and creates transfer request:
- Amount: for example `750 USD`
- Source: `Gaza`
- Destination: `Egypt`
- Receiver details + payment method
- Deadline + optional notes
2. System sets fee and calculated conversion, then shows final receivable amount.
3. User A confirms request. Status becomes `Pending Request`.
4. User B creates opposite request (Egypt -> Gaza) with compatible amount/method.
5. Matching engine auto-matches both requests. Status becomes `Match Found`.
6. Both users receive in-app payment instruction. Status becomes `Awaiting Deposits`.
7. Simulate payment gateway callback for User A deposit = `confirmed`.
8. Status becomes `Deposit Confirmed Partially`.
9. Simulate payment gateway callback for User B deposit = `confirmed`.
10. Status becomes `Both Deposits Confirmed`.
11. System processes local payouts on both sides. Status becomes `Processing Payouts`.
12. Simulate payout confirmations from gateway/admin.
13. Status becomes `Completed`.
14. Verify both users can see transaction history and summary.
15. Verify admin dashboard shows updated metrics (completed transaction, volume, fees).

## 3. Timeout/Failure Simulation

1. Create a new matched pair as above until `Awaiting Deposits`.
2. Confirm only one side deposit; do not confirm the other side before timeout.
3. Let payment window expire.
4. System marks transaction as `Under Review` or `Failed` (per configured logic).
5. Admin decides one of:
- `Refund` confirmed side
- `Hold for rematch` (policy-based)
6. Verify final status is one of `Refunded`, `Failed`, or rematched flow re-entered.
7. Verify action log contains admin decision.

## 4. Dispute Simulation

1. Complete deposits on both sides.
2. Before completion, User A opens dispute with reason/evidence.
3. System freezes transaction and sets status `Disputed`.
4. Admin reviews:
- Gateway references
- Deposit confirmations
- Transaction timeline
- Any in-app communication/evidence
5. Admin resolves as one of:
- `Completed`
- `Refunded`
- `Partial refund`
6. Verify dispute record and audit log are stored.

## 5. Risk Review Simulation

1. Create high-risk transaction scenario (example: new user, high amount, unusual behavior).
2. System flags transaction as risky.
3. Transaction moves to `Under Review` before payout.
4. Admin manually approves/rejects/requests more verification.
5. Verify no payout occurs until admin approval.

## 6. Acceptance Checklist for Demo

1. No transaction reaches `Completed` before both deposits are confirmed.
2. User contact details remain hidden.
3. Every status transition is visible in user and admin views.
4. Admin overrides and refunds are logged.
5. Fees and FX are shown before request confirmation.
6. Cancellation works only before match or before deposit confirmation.
7. Basic notifications appear for: request created, match found, payment required, deposit confirmed, completed/failed/disputed.

## 7. Suggested Live Demo Script (5-8 Minutes)

1. Show admin setup: rates, fees, corridor.
2. Show User A request creation.
3. Show User B opposite request.
4. Show auto-match and status tracking.
5. Trigger mock deposit callbacks to completion.
6. Open admin dashboard and highlight metrics/logs.
7. Briefly show one exception path (timeout or dispute) to demonstrate trust/safety controls.
