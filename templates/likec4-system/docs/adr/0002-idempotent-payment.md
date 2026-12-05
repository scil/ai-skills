# ADR-0002: Charge once per booking with an idempotency key

Status: accepted, 2026-11. Model element: `decChargeOnce`.

## Context

A guest can click Pay twice, and the browser can retry after a timeout.

## Decision

Every charge request carries the booking id as its idempotency key. The payment provider rejects a second charge with the same key.

## Rejected options

- Disable the button after the first click. A retry after a timeout still charges twice.

## Consequences

- The payment component must know the booking id before it charges.

## Verification

An e2e test double-clicks Pay and finds one charge in the provider's test dashboard.
