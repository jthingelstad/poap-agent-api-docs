# POAP API Docs

> [!IMPORTANT]
> **Historical reference — the POAP platform was sunset on July 31, 2026.**
> POAP's creators wound down the platform, and the live API (`api.poap.tech`,
> `auth.accounts.poap.xyz`) is no longer available. These docs are preserved as a
> historical record of how the POAP API worked; **they can no longer be verified
> against a live endpoint, and the endpoints described here should not be called.**
> Historical POAP data is being preserved at <https://poaparchive.com>.

This repo is a working Markdown reference for the POAP API.

It is not an SDK, app, or test harness. The primary contents are endpoint references, workflow guides, and notes about quirks discovered through live verification. (As of the July 31, 2026 sunset, live verification is no longer possible — see the note above.)

## What Is Here

- `index.md` is the best starting point.
- `setup-and-authentication.md` explains API keys and bearer tokens.
- `events.md`, `tokens.md`, `claims.md`, `delivery.md`, `secret-requests.md`, `redeem-requests.md`, `queues.md`, `utils.md`, and `qr-code-generate.md` document endpoint groups.
- `guide-common-flows.md` and `guide-create-poap.md` describe higher-level usage patterns.
- `errors.md` and `smart-contract-reference.md` cover supporting reference material.

## What This Repo Is For

Use this repo when you need to:

- understand POAP API request and response shapes
- find auth requirements for a specific endpoint
- follow common POAP integration flows
- verify whether the docs match current live API behavior

## Guidance For Agents

Agents working in this repo should treat it as a **historical** documentation source. The live POAP API was sunset on July 31, 2026, so the verification steps below no longer apply — the endpoints cannot be reached and must not be called. The guidance is retained for context on how the API behaved.

Rules:

- Start with `index.md`, then read only the files relevant to the task.
- Prefer read-only verification against the live API when checking factual accuracy.
- Do not call endpoints that create, update, claim, mint, or otherwise write data unless the user explicitly asks for that and understands the risk.
- If event IDs, edit codes, QR hashes, or claim names are provided, treat them as sensitive operational data and avoid echoing secrets unnecessarily.
- When live behavior differs from the docs, update the Markdown to describe observed behavior precisely and conservatively.
- Do not assume response fields are always present just because one sample included them.
- Keep examples and notes practical for future agents and integrators.

## Safe Verification Approach

Preferred order for doc validation:

1. Read the relevant Markdown file.
2. Classify endpoints as read-only or write-capable.
3. Test only read-safe endpoints by default.
4. Record mismatches between documented and observed behavior.
5. Patch the docs, keeping claims narrow and evidence-based.

Examples of read-safe checks:

- `GET /events/id/{id}`
- `GET /events/{fancyId}`
- `GET /paginated-events`
- `GET /actions/scan/{address}`
- `GET /actions/scan/{address}/{eventId}`
- `GET /event/{id}/poaps`
- `GET /token/{tokenId}`
- `GET /token/{tokenId}/image`
- `GET /metadata/{eventId}/{tokenId}`
- `GET /transaction-requests/{id}`
- `GET /redeem-requests/active/count`
- protected read endpoints such as `GET /actions/claim-qr` or `GET /secret/{secret_word}` when used only for inspection

Examples of endpoints to avoid unless explicitly requested:

- `POST /actions/claim-qr`
- `POST /events`
- `PUT /events/{fancyId}`
- `POST /deliveries`
- `POST /secret-requests`
- `PUT /secret-requests`
- `POST /website/claim`
- `POST /redeem-requests`
- `PATCH /drops/{dropId}/minting-config`

## Editing Expectations

- Keep the docs in plain Markdown.
- Favor accuracy over completeness-by-assumption.
- Document quirks and optional fields when they are observed live.
- Avoid leaking tokens, secrets, edit codes, or claim secrets into committed files.

