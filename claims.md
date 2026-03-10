# POAP Claims API Reference

Base URL: `https://api.poap.tech`

## Authentication

All endpoints require an API key via header:

```
x-api-key: <your-api-key>
```

**Protected endpoints** (both endpoints in this file) also require an access token:

```
Authorization: Bearer <access-token>
```

Access tokens are valid for 24 hours. See [setup-and-authentication.md](setup-and-authentication.md) for how to generate them.

---

## Endpoints

### POST /actions/claim-qr

Claim a POAP using a previously created mint-link. Retrieve the mint-link's `secret` code first via `GET /actions/claim-qr`.

**Auth:** API key + access token (protected)

**Request Body** (JSON):

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `address` | string | yes | Collector's Ethereum address, ENS, or email |
| `qr_hash` | string | yes | Six-character alphanumeric mint-link code (e.g. `"2abwt1"` from `https://app.poap.xyz/claim/2abwt1`) |
| `secret` | string | yes | Authentication code unique to each mint-link (retrieve via `GET /actions/claim-qr`) |
| `sendEmail` | boolean | no | Whether to send a notification email (default: `true`) |

**Response** (200): [Claim object](#claim-object)

Note: The POST response does not include `tx_hash`, `secret`, `event_template`, `tx_status`, or `result` fields. It includes `transaction_request_id` instead — use `GET /transaction-requests/{id}` to check transaction status.

---

### GET /actions/claim-qr

Look up information on an individual mint-link including claim status, `secret` code, collector (if claimed), and event information.

**Auth:** API key + access token (protected)

**Query Parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `qr_hash` | string | Six-character alphanumeric mint-link code (e.g. `"2abwt1"`) |

**Response** (200): [Claim object](#claim-object) (full version with all fields)

---

## Shared Models

### Claim Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Numeric claim ID (e.g. `13894783`) |
| `qr_hash` | string | Six-character alphanumeric mint-link code (e.g. `"2abwt1"`) |
| `event_id` | number | Numeric event ID |
| `beneficiary` | string | Ethereum address or email the collector claimed with. If ENS was used, shows the resolved address |
| `user_input` | string | Raw input the collector used to claim (address, ENS, or email, e.g. `"poap.eth"`) |
| `signer` | string | POAP-owned address that sent the minting transaction |
| `claimed` | boolean | Whether the claim code has been used |
| `claimed_date` | string (datetime) | When the POAP was claimed (e.g. `"2022-07-12T14:22:45.278Z"`) |
| `created_date` | string (datetime) | When the claim codes were created |
| `is_active` | boolean | Whether the claim is active |
| `event` | [Event](#event-object) | The associated event |
| `delegated_mint` | boolean | **Deprecated** |
| `delegated_signed_message` | string\|null | **Deprecated** |

**Additional fields on GET response only:**

| Field | Type | Description |
|-------|------|-------------|
| `tx_hash` | string | Gnosis Chain transaction hash (e.g. `"0x238b1f..."`) |
| `secret` | string | Authentication code unique to this mint-link (needed for POST claim) |
| `tx_status` | string | Minting transaction status: `waiting_tx`, `pending`, `passed`, `failed`, or `bumped` |
| `event_template` | [Event Template](#event-template-object)\|null | Claim page template, if any |
| `result` | object\|null | Contains `token` (number) — the token ID, when minting is complete |

**Additional field on POST response only:**

| Field | Type | Description |
|-------|------|-------------|
| `transaction_request_id` | number | Use with `GET /transaction-requests/{id}` to check transaction status |

### Event Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Numeric event ID (e.g. `16947`) |
| `fancy_id` | string | Unique event identifier generated from event name (max 256 chars, e.g. `"example-event-2022"`) |
| `name` | string | Event name (max 256 chars) |
| `description` | string | Event description (max 1500 chars) |
| `city` | string | City (optional for virtual events, max 256 chars) |
| `country` | string | Country (optional for virtual events, max 256 chars) |
| `event_url` | string | URL attendees should visit |
| `image_url` | string | POAP image URL (append `?size=small` for lower resolution) |
| `animation_url` | string | POAP animation URL |
| `year` | number | Year the event took place |
| `start_date` | string | Start date (`YYYY-MM-DD` or `MM-DD-YYYY`) |
| `end_date` | string | End date (`YYYY-MM-DD` or `MM-DD-YYYY`) |
| `expiry_date` | string | Last date POAPs are claimable (`YYYY-MM-DD` or `MM-DD-YYYY`) |
| `timezone` | string | Timezone (e.g. `"America/New_York"`) |
| `from_admin` | boolean | Whether created by a POAP admin |
| `virtual_event` | boolean | Whether the event is virtual (default: `false`) |
| `event_template_id` | number | Template ID for POAP's claim page (default: `1`) |
| `private_event` | boolean | If true, filtered from POAP frontend; use for test events (default: `false`) |

### Event Template Object

Nullable. Defines the visual theme for the POAP claim page.

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Template ID |
| `name` | string | Template name |
| `title_image` | string | Title image URL |
| `title_link` | string | Title link URL |
| `header_link_text` | string | Header link display text |
| `header_link_url` | string | Header link URL |
| `header_color` | string | Header background color |
| `header_link_color` | string | Header link color |
| `main_color` | string | Main area color |
| `footer_color` | string | Footer color |
| `left_image_url` | string | Left image URL |
| `left_image_link` | string | Left image link URL |
| `right_image_url` | string | Right image URL |
| `right_image_link` | string | Right image link URL |
| `mobile_image_url` | string | Mobile image URL |
| `mobile_image_link` | string | Mobile image link URL |
| `footer_icon` | string | Footer icon URL |
| `created_date` | string | Creation date |
| `is_active` | boolean | Whether the template is active |
