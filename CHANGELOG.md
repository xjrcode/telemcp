# Changelog

## 0.1.6 (2026-12-02)

* `list_messages` with a `chat_id` stopped paging (`next_cursor: null`) as soon as a batch from Telegram held a service message, such as a call or a pinned message: telemcp does not store those, the batch looked short and was taken for the end of the history. The history now ends only when Telegram returns an empty batch, and paging moves past batches made only of service messages.

## 0.1.5 (2026-12-02)

* New limit `request_delay_seconds` (default 0.5 to 1.5): a pause between any two requests to Telegram, reads and sends alike. Concurrent tool calls are spaced too.
* FLOOD_WAIT is respected on every request, not only on sends: while one is running nothing is sent to Telegram. A read waits out a FLOOD_WAIT of up to `flood_wait_max_sleep_seconds` (default 30) and retries once; a longer one is returned as `rate_limited` with `retry_after_s`. Sends keep refusing until the wait ends and are never retried.
* `telemcp limits` prints the two new settings.

## 0.1.4 (2026-12-02)

* `list_messages` with a `chat_id` now pages through the whole Telegram history. It used to read one page worth of messages from Telegram and to stop handing back `next_cursor` as soon as the local store ran short, so with `direction` set it returned only the few matching messages among the latest ones. It now reads up to 5 batches of 100 messages per call to fill the page, and while older history remains it always returns a `next_cursor`, even when a page comes back short or empty.

## 0.1.3 (2026-12-01)

* `TELEMCP_ALLOWED_HOSTS`: extra `Host` headers the HTTP server accepts, comma separated, so it can run behind a reverse proxy on a public name. Without it a proxied request is refused with `403 Invalid Host header`. The server warns at start when it is set without a bearer token.
* `--help` documents `TELEMCP_HTTP_HOST`.
* The Docker image is published to Docker Hub as `xjrcode/telemcp` for linux/amd64 and linux/arm64.
* Security updates: `hono` 4.13.23, `@hono/node-server` 2.1.11 and `cross-spawn` 7.1.2 (pulled in by the MCP SDK), and vitest 4.1.12 for development. `npm audit` reports no vulnerabilities.

## 0.1.2 (2026-10-23)

Tool schemas now match the hosted API field for field. Breaking changes are marked.

* Breaking: `send_message` needs `text` (up to 4096 characters; it is the caption when media is attached). A media only send is no longer possible.
* Breaking: `to.telegram_user_id` is a string.
* Breaking: `connect_telegram` takes `phone_number` (was `phone`), plus `mode` (`code`; QR login is refused) and `force_new` (log out the saved session and start a fresh login).
* Breaking: `submit_telegram_code`, `submit_telegram_password`, `get_telegram_status` and `disconnect_telegram` need `phoneNumber`. A number that is not this server's number is refused.
* Breaking: the connection tools answer `{success: true, phone_number, status, ...}` and refuse with `{success: false, error_code: <HTTP status>, error}`. `get_telegram_status` reports `connected`, `code_required`, `password_required`, `initializing`, `disconnected`, `not_initialized` or `error`, with `telegram_user_id`, `live` and `limits`. `disconnect_telegram` reports `removed`.
* Breaking: an unknown `account_id` is `account_not_found` (was `no_connected_account`).
* Breaking: new, more specific error codes: `invalid_text`, `invalid_media_url` (a malformed or non https `media_url`; `media_unavailable` stays for media that cannot be fetched or read), `invalid_reply_to`, `invalid_chat_id`, `invalid_cursor`, `invalid_query`.
* An unknown `chat_id` used as a filter on `list_messages`, `wait_for_messages` and `search_messages` returns an empty list instead of an error.
* `send_message` accepts `opt_in` and reports `reply_to_applied`.
* `list_accounts` lists the channel, `list_chats` items carry `channel`, `mark_read` reports `receipt_sent`.
* `get_usage` reports `status`, `accounts_total`, `accounts_connected`, `accounts_cap` and `ramp_day`.
* `search_messages` needs a `query` of 2 to 200 characters; `list_chats` limits `query` to 200 characters.

## 0.1.1

* Docker image builds on arm64 and amd64 (build tools in the build stage).
* Install straight from GitHub with npx (the package builds on install).

## 0.1.0

* First release: Telegram MCP server for user accounts (MTProto with your own api_id and api_hash) and bots.
* Door contract 1.0 tools: list_accounts, send_message, get_message, list_messages, wait_for_messages, get_usage, list_chats, list_groups, list_channels, search_messages, mark_read, connect_telegram, submit_telegram_code, submit_telegram_password, get_telegram_status, disconnect_telegram.
* Local SQLite store with full text search and a send ledger.
* Daily message and new contact caps, pacing, typing indicator, FLOOD_WAIT and PEER_FLOOD handling.
* stdio and local Streamable HTTP transports, Docker image, MCP registry metadata.
