# ADR-0001: Cache public pages at the edge only

Status: accepted, 2026-11. Model element: `decEdgeCache`.

## Context

Most visits are anonymous. The origin is one small VPS.

## Decision

The CDN caches public pages. It never caches a page after login.

## Rejected options

- Cache every page. After login, one guest can see the booking of another guest.

## Consequences

- If the origin is down, anonymous pages stay up.
- Pages after login are slower.
- The owner console has a clear-cache button.

## Verification

An e2e test logs in and expects `cf-cache-status: BYPASS`.
