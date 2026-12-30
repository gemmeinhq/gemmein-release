# Gemmein SDK — API Reference

THIS FILE IS THE WHOLE SDK REFERENCE IN ONE PIECE. DON'T READ IT END TO END.
Ask for the part you need: `guide {topic: "reference", name: "<part>"}` on the connector, or `npx gemmein guide reference --name <part>` in a terminal.
Never fetch or page through the whole reference: `guide {topic: "reference"}` lists every part.

Complete surface of `@gemmein/sdk`, generated from the type definitions —
with, beside each JavaScript method, the `GemmeinSwift` signature and return
type for the same method, and everything `@gemmein/sdk/expo` adds.
This is the **reference** (every method, signature, return shape, error);
`llms.txt` is the **guide** (how the model works and the safe patterns). Both
are needed. Draft — feeds docs.gemmein.com.

```ts
import { gemmein, GemmeinError } from "@gemmein/sdk";
const g = gemmein("pk_...");        // browser: your public app key (domain-locked, safe to ship)
```

---

## Setup

### `gemmein(appKey, options?) → Gemmein`
The browser client. `appKey` is your public `pk_...` key. `options` (optional):
`{ apiUrl?: string, tokenStore?: TokenStore, fetch?: typeof fetch, visibility?: VisibilityHook, platform?: string }`.
Throws `GemmeinError`
(`missing_app_key` / `invalid_app_key`) if the key is absent or an `sk_`.

The last three are what a non-browser runtime needs and a browser never passes.
`fetch` is used for **every** request this client makes, in place of
`globalThis.fetch`. `visibility`
(`{ isHidden(): boolean; onChange(cb: () => void): () => void }`) is where
`watch()` learns the app went to the background, in place of
`document.visibilityState`; `onChange` returns its own unsubscribe. `platform`
is appended to the `x-client-info` header — `gemmein-sdk/<version> expo-ios` —
cleaned and capped to the 64 characters the usage ledger stores.

On Expo, `createExpoGemmein` from `@gemmein/sdk/expo` fills those three in for
a phone, and turns `upload()`'s picker shape into bytes Expo's fetch will
send. Every export that entry adds is in **Expo** below.

### `Gemmein(appKey:) → GemmeinSwift.Gemmein`
The Swift package, for iOS 17+ and macOS 14+, with no dependencies:
`.package(url: "https://github.com/gemmeinhq/gemmein-swift.git", from: "0.10.0")`.
The same HTTP contract and the same method names as `@gemmein/sdk`, in Swift
idiom — `g.auth`, `g.collection(_:)`, `g.files`, `g.subscriptions`,
`g.payments`, `g.purchases`, `g.account`, `g.credits`, `g.ai`, and
`GemmeinServer` for Swift that runs on a server.

```swift
let g = try Gemmein(appKey: "pk_live_…")   // KeychainTokenStore by default

try await g.auth.sendEmailCode(email)
_ = try await g.auth.verifyEmailCode(email: email, code: code)
let page = try await g.collection("notes").list(ListOptions(limit: 20))
let me = try await g.auth.currentUser()    // .storeAccountToken for RevenueCat
```

An `sk_` key is refused here, as in the browser. Every Swift signature sits
beside its JavaScript twin in the sections below, under **Swift**; the client's
own initialiser, the shapes that differ, and the session store are in **Swift —
the package**.

### `gemmeinServer(secretKey, options?) → GemmeinServer`
Server-only client for a `sk_...` secret key — **never ship this to the
browser.** `options` (optional): `{ apiUrl?: string }` — **the option is
`apiUrl`**, not `baseUrl`. An unknown option is ignored silently, so a script
that passes `baseUrl` to reach a local or staging server quietly talks to
production instead. Exposes read/update on collections without a signed-in user,
`notify()` to email one of your app's own verified people (see **Notify**),
the gate — `verifySession()` / `holdings()` / `grantAccess()` /
`revokeAccess()` / `invitePerson()` / `spendCredits()`, for code of yours running on your own
host (see **Server gate**), the support Inbox — `listInboxThreads()` /
`getInboxThread()` / `replyInboxThread()` (see **The support Inbox**) — plus `testSession()` for CI self-tests (dev
environments only — see **Reaffirm**).

The client has two layers. **Your app's collections** — `g.collection(name)`
(the canonical spelling; `g.storage.collection(name)` is the same client). And
the **business primitives Gemmein runs for you** — `g.auth`,
`g.subscriptions`, `g.payments`, `g.account`: self-service surfaces for the
signed-in user. Managing *other* people's users, subscriptions, and records
happens in the owner's dashboard, deliberately not in this SDK.

---

## Authentication — `g.auth`

| Method | Signature | Returns |
|--------|-----------|---------|
| `sendEmailCode` | `(email: string)` | `Promise<void>` — emails a sign-in code |
| `verifyEmailCode` | `({ email, code }: { email: string; code: string })` | `Promise<AuthSession>` |
| `signInWithGoogle` | `(options?: { returnUrl?: string })` | `Promise<void>` — **web only**: redirects the browser to Google; `returnUrl` defaults to `location.href` and must be one of this app's verified domains. On return, call `completeGoogleRedirect()` once — `location.hash` never carries a session, only a short-lived login code. Throws `no_browser` with no `window`; a native app calls `exchangeIdToken` instead |
| `completeGoogleRedirect` | `()` | `Promise<AuthSession \| null>` — call once on the page `signInWithGoogle`'s `returnUrl` lands on. Reads the login code off `location.hash` (clearing it at once), redeems it with the PKCE verifier `signInWithGoogle` kept in `sessionStorage`, and stores the session exactly like `verifyEmailCode`. Returns `null` (does nothing else) when the hash carries no code — safe to call unconditionally on every page load. A code with no matching verifier, used twice, or expired throws a typed `GemmeinError`, never a silent session |
| `getGoogleNonce` | `()` | `Promise<string>` — **native/Expo only**: call this FIRST, before asking Google's own sign-in widget for an ID token, and pass the nonce it returns as the `nonce` Google signs into the token. Single-use, 10-minute TTL — mint one per attempt |
| `exchangeIdToken` | `(provider: "google", idToken: string)` | `Promise<AuthSession>` — a client that already holds a Google ID token (native/Expo's own Google sign-in widget, or GemmeinSwift) exchanges it directly. The token's nonce must be one `getGoogleNonce()` minted for THIS app — anything else (missing, unrecognized, already used) is refused `google_nonce_required`. The first exchange spends that same nonce, so exchanging the SAME token again is also `google_nonce_required`, not `invalid_id_token` — the single-use-token replay check behind it exists as defence in depth but can no longer be reached by a nonce-bound token. **Native apps need their OWN Google Cloud Web client** as the token's audience (`serverClientId` on Android, `GIDConfiguration.serverClientID` on iOS, pasted into Settings → Customer sign-in as the app's own client) — Gemmein's shared client only ever works for `signInWithGoogle`'s browser redirect; a native SDK's token on the shared client is refused `invalid_id_token` (bad audience), with a message naming this fix |
| `currentUser` | `()` | `Promise<CurrentUser>` — **never throws** for session state; safe on load |
| `logout` | `()` | `Promise<void>` — ends THIS device's session; their other devices stay signed in **(the method is `logout`, not `signOut`)** |
| `onSignedOut` | `(listener: (event: { reason: "signed_out" \| "revoked" \| "expired" }) => void)` | `() => void` (stop listening) — fires when the session ends, however it ended; the token is already cleared. Route to sign-in from here |
| `devices` | `()` | `Promise<Device[]>` — the person's signed-in devices, newest first; `401 session_required` signed out |
| `signOutDevice` | `(id: string, options?: { code?: string })` | `Promise<void>` — signs one device out; the current one signs the app out (fires `onSignedOut`); another device needs a sign-in within 10 minutes, else `403 confirm_required` (a confirm code is emailed — call again with `{ code }`; wrong: `400 invalid_code`); `404 device_not_found` · `400 invalid_device` |
| `signOutEverywhere` | `()` | `Promise<void>` — every device, this one included; fires `onSignedOut` |


**Swift.** `GemmeinSwift` names the same four methods, with Swift's argument
labels. Everything that leaves the device is `async throws` and throws
`GemmeinError`.

| Swift | Signature | Returns |
|---|---|---|
| `sendEmailCode(_:)` | `func sendEmailCode(_ email: String) async throws` | `Void` |
| `verifyEmailCode(email:code:)` | `func verifyEmailCode(email: String, code: String) async throws -> AuthSession` | `AuthSession { token: String, expiresAt: String, user: AuthUser }` |
| `getGoogleNonce()` | `func getGoogleNonce() async throws -> String` | `String` — call FIRST, before asking Google's own sign-in SDK for an ID token; pass it as the `nonce` Google signs into the token. Single-use, 10-minute TTL |
| `exchangeIdToken(provider:idToken:)` | `func exchangeIdToken(provider: String, idToken: String) async throws -> AuthSession` | `AuthSession` — a token this app already holds (your own Google sign-in SDK) for a Gemmein session, its nonce one `getGoogleNonce()` minted for THIS app; no `signInWithGoogle` here on purpose — iOS has no browser redirect to mirror, this is the sign-in it uses instead |
| `currentUser()` | `func currentUser() async throws -> CurrentUser` | `CurrentUser { authenticated: Bool, userId: String?, email: String?, storeAccountToken: String? }` — one struct with optionals where JS has a union: read `authenticated` first, then the rest |
| `logout()` | `func logout() async throws` | `Void` — idempotent |
| `onSignedOut(_:)` | `@discardableResult func onSignedOut(_ listener: @escaping @Sendable (SignedOutEvent) -> Void) -> @Sendable () -> Void` | a closure that stops listening — `SignedOutEvent { reason: .signedOut \| .revoked \| .expired }` |
| `devices()` | `func devices() async throws -> [Device]` | `[Device]` — the same fields as JS |
| `signOutDevice(_:code:)` | `func signOutDevice(_ id: String, code: String? = nil) async throws` | `Void` |
| `signOutEverywhere()` | `func signOutEverywhere() async throws` | `Void` |

```ts
type AuthSession = { token: string; expiresAt: string; user: { id: string; email: string } };
type Device = { id: string; device: string | null; place: string | null; signedInAt: string; lastActiveAt: string; expiresAt: string; test: boolean; current: boolean };
// device: a browser/OS label ("Chrome on macOS", "iPhone app"); place: an approximate
// country (null = show "Unknown place") — never the IP address or a city; current: the device asking; test: a server test session.
type CurrentUser =
  | { authenticated: true;  userId: string; email: string; storeAccountToken?: string | null }   // note: userId, NOT id
  | { authenticated: false; userId?: undefined; email?: undefined; storeAccountToken?: undefined; ended?: "expired" | "revoked" };
```
`storeAccountToken` is the opaque per-person name to hand a store — RevenueCat's
app user id, Apple's `appAccountToken`, Google's `obfuscatedExternalAccountId`.
It is minted on the first `currentUser()` call, stable for the life of the
person, correlated to nothing, and gone when they are erased. Hand a store
that, never `userId` and never the address: a value inside a third party's
ledger is outside the erasure cascade. An engine that does not carry one leaves
the field absent — read that as "not carried", never as "no account". See
**Mobile** below.
`verifyEmailCode` resolves the **session** (`user.id`, nested). `currentUser`
resolves the **identity** (`userId`, flat). Use `currentUser()` for who's
signed in. A sign-in ADDS a session: the person stays signed in on their other
devices (up to 10 — the oldest is signed out when an 11th signs in).
`g.auth.devices()` lists them, `g.auth.signOutDevice(id)` signs one out,
`g.auth.signOutEverywhere()` ends them all.

`currentUser()` answering `{ authenticated: false }` says why only through
`ended`, and only for a session that ran out (`"expired"`) or was ended
(`"revoked"` — signed out from this device or another of theirs, or by the
owner; which is not said).
Suspended by the owner and erased read like no session at all (no `ended`),
so a moderated user's state never leaks to the client. One signed-out screen
covers every case; `ended` only picks its sentence.

---

## Account — `g.account`

| Method | Signature | Returns |
|--------|-----------|---------|
| `delete` | `()` | `Promise<unknown>` — erases the signed-in user, clears the stored token |
| `export` | `()` | `Promise<AccountExport>` — the signed-in person's data, one JSON document |


| Swift | Signature | Returns |
|---|---|---|
| `delete()` | `@discardableResult func delete() async throws -> JSONValue?` | `JSONValue?` — the server's body as a `JSONValue?` where JS has `unknown`; `@discardableResult`, so ignoring it is legal |
| `export()` | `func export() async throws -> AccountExport` | `AccountExport { exportVersion, exportedAt, app, person, records, recordCount, marks, files, purchases, subscription, credits, access, aiCalls, runs, emails, support, sessions, signIns, limits { caps, textBudgetBytes, truncated }, document }` — every section typed as the JS `AccountExport`; a public file has no `urlExpiresAt`; `limits.truncated` names each section something was left out of (empty when whole); `document` is the whole export as `[String: JSONValue]`; `jsonData()` gives its bytes to save |

The "delete my account" screen. Every app it **applies** to needs one (GDPR
right to erasure; Apple 5.1.1(v) for any app with account creation).
Server-side it's the full cascade — sessions revoked, records and files
deleted, subscription row removed. Irreversible: put a real confirm in front.

**Data export — `g.account.export()`.** The "download my data" button (GDPR
right of access and portability). One JSON document. It opens with `about`:
what it is, the app's name, when it was generated, who asked for it
(`about.door`: `self` or `owner`), the sections it holds (caps in `limits`), what it leaves
out and why (tool prompts, who acted for the app, other people's data, and on the
person's own copy the notes kept about them — ask the app's owner), the app's
Terms of Service link when it gave one (`termsUrl`), the owner's address
(`ownerContact`) and the person's rights in one line. Then `person`; `records` by
collection name — the ones they wrote (`relation: "author"`) or that name them
(`"recipient"`, with `from`, `to` or `recipients` as ids); `marks` (their own
likes and flags); `files` — a private file's `url` is a download link that
expires at `urlExpiresAt` (5 minutes), a file in a collection anyone can read
has its permanent public `url` and no `urlExpiresAt`; `purchases` (as
`g.purchases.mine()` returns them), `subscription`, `credits` (`balance`,
`grants`, `reservations`, `ledger`), `access`, `aiCalls` (as `g.ai.calls()`
returns them), `runs` (as `g.ai` returns a run), `emails`, `support` (their
conversations with the app's support inbox, matched on their sign-in address:
their messages and the app's replies, with no sender address), `sessions` and
`signIns`. It holds what the person may read under the app's rules — a
collection locked to a plan they lack, or a file the read rule refuses, is left
out — and never who acted on them, a tool's own prompt, or the owner's notes.

Each section has a cap — records 5,000; files, marks, purchases and AI calls
1,000; runs and the credit ledger 199; emails 99; sessions and sign-ins 500;
support conversations 200 — and records, AI calls, runs (their text and data)
and support messages together stop at 25 MB of UTF-8 (`limits.textBudgetBytes`).
A section is named in `limits.truncated` only when something in it was left
out (sign-ins are read from the newest 10,000 entries of the person's account
history, and named when the history runs longer); an empty list means the
export is whole. The
owner exports the same document from the customer's page, plus `ownerNotes`: the notes the owner's side wrote about the
person (a comp's note, an access grant's note, the reason the app's server or
an automation gave on a credit change), flagged for review before sending, and never who wrote
them. The notes stop at 199 (`limits.caps.ownerNotes`, on
the owner's export only), and `ownerNotes` is named in `limits.truncated`
when one was left out. Every export, and every refused one, is recorded in Logs as
who, when, whom.

What happens if…
- Exported again by the person within 30 days of their last export → `429
  export_rate_limited` with `resetAt`, a sentence giving the date and saying
  they can still ask the app's owner for their data, and `ownerContact` (the
  app's support address, or `null` when it has none); the refusal is in Logs. The owner's dashboard export counts separately, once
  a day per person, so a formal access request can always be answered.
- The Logs row cannot be written → `503 audit_unavailable`; nothing is handed
  out. Try again.
- A section passes its cap, or the 25 MB budget is reached → the export stops
  there and names the section in `limits.truncated`. A section exactly at its
  cap is whole and is not named.
- Called signed out → `401 authentication_required`.
- A file link has expired → it no longer opens; export again.

---

## Data — `g.collection<T>(name, options?)`

`name` must be **lowercase letters, numbers, and underscores** (`saved_games`,
never `savedGames` — a bad name throws synchronously). Collections are created
by app.gemmein.json's `collections` section (`npx gemmein apply`) or in the
owner's dashboard, never by the client SDK.
Names JavaScript owns (`constructor`, `toString`, `__proto__`…) are refused as
collection and field names — a plain object inherits them.

**What a collection never holds.** Don't store health or medical data,
biometric data, government ID numbers (such as social security or passport
numbers) or payment card details in a collection; payments go through
Stripe, which holds card details. A declared field whose name plainly says
it holds one of those (`ssn`, `passport_number`, `card_number`, `cvc`,
`diagnosis`, a medical record…) is refused on every surface with
`sensitive_field`.

`options.intent` — one sentence: what the collection is for and who should
access it. It rides every call as a hint; the cloud ignores it.

| Method | Signature | Returns |
|--------|-----------|---------|
| `create` | `(data: T, options?: { key?: string; for?: string; published?: boolean })` | `Promise<GemmeinRecord<T>>` |
| `list` | `(options?: ListOptions)` | `Promise<ListResult<T>>` |
| `watch` | `(onChange: (delta: { records; deleted; initial }) => void, options?: { every?: number; where?; search?; limit? })` | `{ stop(): void }` — see **Live data** |
| `count` | `(options?: { where?: Where; search?: string })` | `Promise<number>` — how many records this person could list, under the same rule, scope and filters — see **Filters** |
| `stats` | `(field: string, options?: { where?: Where; search?: string })` | `Promise<RecordStats>` — `{ count, sum, avg, min, max }` of one numeric field — see **Filters** |
| `get` | `(id: string, options?: { expand?: string[] })` | `Promise<GemmeinRecord<T>>` |
| `update` | `(id: string, data: Partial<T> \| { field: { increment\|decrement, floor?, ceiling? } }, options?: { ifVersion?: number; published?: boolean; showFrom?; showUntil?; visibility?: "followers" \| "everyone" \| null })` | `Promise<GemmeinRecord<T>>` |
| `delete` | `(id: string)` | `Promise<void>` |
| `upload` | `(file: Blob \| File, options?: { name?: string; contentType?: string; for?: string \| string[]; visibility?: "followers" })` | `Promise<{ id: string; ref: FileRef; contentType: string; sizeBytes: number }>` |


**Swift.** The same nine methods. Three shapes differ on purpose: a record
body is `[String: JSONValue]` (a literal needs no ceremony —
`["title": "Ran", "done": false]` — a variable needs its case,
`["title": .string(typed)]`); `upload` takes `Data`, not a `Blob`; and `watch`
is not `async` — it hands back a `Watcher` you end with `stop()`.

| Swift | Signature | Returns |
|---|---|---|
| `create(_:key:for:published:showFrom:showUntil:visibility:)` | `@discardableResult func create(_ data: [String: JSONValue], key: String? = nil, for recipient: String? = nil, published: Bool? = nil, showFrom: Date? = nil, showUntil: Date? = nil, visibility: RecordVisibility? = nil) async throws -> GemmeinRecord` | `GemmeinRecord` — `visibility: .followers` makes it followers-only, `.circle(id)` a circle post (community, shared) |
| `list(_:)` | `func list(_ options: ListOptions = ListOptions()) async throws -> ListResult` | `ListResult { records: [GemmeinRecord], cursor: String?, hasMore: Bool, deleted: [String], watermark: String?, total: Int?, totalAtLeast: Int?, resync: Bool }` |
| `watch(every:where:search:limit:onChange:)` | `func watch(every: TimeInterval? = nil, where filter: [String: JSONValue]? = nil, search: String? = nil, limit: Int? = nil, onChange: @escaping @Sendable (WatchDelta) -> Void) -> Watcher` | `Watcher` — **not `async`**; `watcher.stop()` ends it. `WatchDelta { records: [GemmeinRecord], deleted: [String], initial: Bool }` |
| `count(where:search:)` | `func count(where filter: [String: JSONValue]? = nil, search: String? = nil) async throws -> Int` | `Int` — the number itself |
| `stats(_:where:search:)` | `func stats(_ field: String, where filter: [String: JSONValue]? = nil, search: String? = nil) async throws -> RecordStats` | `RecordStats` — `count`, `sum`, `avg`, `min`, `max`; `sum` is a string past 2^53 |
| `get(_:expand:)` | `func get(_ id: String, expand: [String] = []) async throws -> GemmeinRecord` | `GemmeinRecord` |
| `update(_:_:ifVersion:published:showFrom:showUntil:visibility:)` | `@discardableResult func update(_ id: String, _ data: [String: JSONValue], ifVersion: Int? = nil, published: Bool? = nil, showFrom: ShowBound? = nil, showUntil: ShowBound? = nil, visibility: RecordVisibility? = nil) async throws -> GemmeinRecord` | `GemmeinRecord` — `.everyone` opens a followers-only record back to the rule |
| `delete(_:)` | `func delete(_ id: String) async throws` | `Void` |
| `create(_:key:for:published:showFrom:showUntil:visibility:) — many` | `@discardableResult func create(_ data: [String: JSONValue], key: String? = nil, for recipients: [String], published: Bool? = nil, showFrom: Date? = nil, showUntil: Date? = nil, visibility: RecordVisibility? = nil) async throws -> GemmeinRecord` | `GemmeinRecord` — one direct record every named person (up to 20) reads; `recipients` lists them |
| `open(_:)` | `func open(_ id: String) -> OpenFieldsClient` | OpenFieldsClient — the open fields of one record |
| `OpenFieldsClient.count(_:_:)` | `@discardableResult func count(_ field: String, _ step: Int) async throws -> GemmeinRecord` | `GemmeinRecord` — `1` adds your one, `-1` takes it back |
| `OpenFieldsClient.set(_:_:)` | `@discardableResult func set(_ field: String, _ value: String) async throws -> GemmeinRecord` | `GemmeinRecord` — a choice from the field's list |
| `OpenFieldsClient.flag(_:_:)` | `@discardableResult func flag(_ field: String, _ on: Bool) async throws -> GemmeinRecord` | `GemmeinRecord` — your own yes/no; `mine` says it |
| `OpenFieldsClient.choose(_:_:)` | `@discardableResult func choose(_ field: String, _ choice: String?) async throws -> GemmeinRecord` | `GemmeinRecord` — your one choice from a "one per person of" list (`nil` withdraws it); the counts are in `data[field]`, yours in `chosen[field]` |
| `upload(_:name:contentType:for:visibility:)` | `func upload(_ data: Data, name: String = "upload", contentType: String = "", for recipient: String? = nil, visibility: RecordVisibility? = nil) async throws -> UploadedFile` | `UploadedFile { id: String, ref: String, contentType: String, sizeBytes: Int }` — `ref` is `file:<uuid>`; `visibility: .followers` = a followers file (signed links for you, your current followers, the dashboard and the server key only) |
| `upload(_:name:contentType:for:) — many` | `func upload(_ data: Data, name: String = "upload", contentType: String = "", for recipients: [String]) async throws -> UploadedFile` | `UploadedFile` — a group attachment on a direct collection; every person named (up to 20) and you can link it |

`ListOptions(limit:sort:where:cursor:search:expand:since:count:author:)` — every argument
optional, `sort` is `ListSort` (`.newest`, `.oldest`, `.updated`, or `.by("score", order: .asc)` for a rankable number field — each record then carries `rank`; `create` takes `showFrom:` / `showUntil:` as `Date`s, `update` as `ShowBound` — `.at(date)` or `.clear`), and `where`
keeps the label `where`, binding a `[String: JSONValue]`. `GemmeinRecord`
carries `id`, `data: [String: JSONValue]`, `createdAt`, `updatedAt`,
`ownerUserId: String?`, `collectionId`, `appId`, `environmentId`,
`version: Int`, `key: String?`, `audienceUserId: String?`, `published: Bool`,
`expand: [String: GemmeinRecord?]` and `existing: Bool?` — your fields live
under `data`, read as `note.data["title"]?.string`.

### Files

`upload()` returns a **reference** (`file:<uuid>`), not a URL. Store the reference
in your record — it never expires and grants nothing on its own.

| Method | Signature | Returns |
|--------|-----------|---------|
| `g.files.link` | `(ref: FileRef \| string, options?: { intent?: "inline" \| "download" })` | `Promise<{ ref, url, expiresAt?, contentType, sizeBytes?, name? }>` |


| Swift | Signature | Returns |
|---|---|---|
| `g.files.link(_:intent:)` | `func link(_ ref: String, intent: LinkIntent? = nil) async throws -> FileLink` | `FileLink { ref: String, url: String, expiresAt: String?, contentType: String, sizeBytes: Int?, name: String? }` — **`url` is a `String`**, not a `URL`: pass it through `URL(string:)` before handing it to `AsyncImage`. `intent` is `.inline` or `.download` |

```ts
const { ref } = await g.collection("films").upload(file)
await g.collection("films").create({ title, poster: ref })

// later, to render or download:
const { url } = await g.files.link(record.poster)
```

One call for every file. A collection anyone can read gives a permanent,
cacheable URL; anything else gives one that expires in a couple of minutes and
is re-checked against who you are, what the collection's rule says, whether the
file is yours, and any entitlement the collection requires. That is why the
same code keeps working when a collection changes from public to private.

**Don't store what `link()` returns.** Store the reference and call it again.

`403 entitlement_required` from `link()` names the key the customer is
missing. `404` means the file isn't theirs, or isn't there.

**The bound:** revoking access stops Gemmein issuing *new* links
immediately; a link already issued works until it expires, and a download that
started before expiry may finish after it. Controlled delivery, not DRM —
nothing takes back a file someone already downloaded.

**What uploads take.** This is CUSTOMER uploads through `upload()`: images —
JPEG, PNG, WebP, GIF, HEIC — and documents — PDF, ZIP, EPUB — at **25 MB per
file**; audio — mp3, m4a, wav, webm, ogg, flac, aac — at **100 MB** and
video — mp4, webm, mov — at **500 MB** (Development: 25 MB and 50 MB), in
every collection; nothing else here (no SVG, HTML or office files — zip an
office file). The server checks the actual bytes, not the filename, and
never converts them. Audio and video **play** in `<audio>`/`<video>` from
`g.files.link(ref)`; per person: 20 audio/video uploads an hour, 5 uploads (1 GB) in progress at
once, a share of the larger of 10% of the app's storage or 2 GB. A
document always **downloads** (served as an attachment; it never opens
inside the page) — link it with `{ intent: "download" }` — and pass
`contentType` to `upload()` when a Blob doesn't carry its own type.

**AI run outputs and transcription input keep their own types.** A job
tool's result lands as a sealed file on the person — image, audio or video,
up to 200 MB each (see **Runs**) — a wider set than customer uploads take,
because the platform writes those files, not a browser. A transcribe
tool's `file` input takes audio the person uploads TO THAT TOOL with
`g.ai.upload(tool, file)` (mp3, m4a, wav, webm, ogg, flac; 25 MB, 14 MB on
Google; sealed to the person; refused for any other kind of tool), a sealed
file ref they already own, or an https URL. `upload()` on a collection
still refuses audio.
Selling an audio file yourself (a beat, a voice note) is a product delivery
file the OWNER attaches on the product card, a separate, wider allowlist
that does admit audio — see **Payments**.

**Handing a file to one person.** On `addressed`/`direct` collections,
`upload(file, { for: userId })` stamps that person as the file's audience at
birth — immutable, and only they (and you, the owner) can ever `link()` it.
That's how a direct message carries an attachment. In a group chat, on a
`direct` collection, `upload(file, { for: [id, id, …] })` names up to 20
people — the same list `create(data, { for: [ids] })` takes: each person named
and the uploader can `link()` it and put its ref in a record; everyone else is
refused as if it did not exist. 21 people is `too_many_recipients`; a list
anywhere but `direct` is `invalid_recipients`; a person who is not in the app
is `invalid_audience`. On a reply-only collection, naming anyone who has not
written to you first is `403 reply_only`, as the message would be; with
messages turned off, `403 sends_disabled`. A member who deletes their account leaves the list; the
uploader's erasure deletes the file for everyone. A field holding file
references is learned as a **file field** — image or document, from the real
uploads. The file law is UNIVERSAL: on every rule, locked or not, any
top-level field value matching the ref grammar must name a real file you
could read — a made-up ref is refused (`unknown_file`). Once the shape is
sealed, the field's class is law too: the wrong kind teaches on the wire
(`invalid_shape`, the message names which kind the field takes); before the
seal, learning owns class (seen-both widens to "any"). A stored ref whose
file was later deleted refuses the same way on re-write — clear the field
(`null`) or upload a fresh file. Refs inside `list`/`json` values aren't
judged at write; they still grant nothing at read.

```ts
type GemmeinRecord<T> = {
  id: string;
  data: T;                     // YOUR fields live here (record.data.title, never record.title)
  createdAt: string;
  updatedAt: string;
  ownerUserId: string | null;  // server-set; null for app-owned (receipts, dashboard-created)
  collectionId: string;
  appId: string;
  environmentId: string;
  version: number;             // +1 per update; pass as { ifVersion } to guard concurrent edits
  key?: string;                // the create-if-absent key, when one was used
  audienceUserId?: string;     // recipient on addressed/direct collections (server-stamped)
  published: boolean;          // top-level, not under .data; on EVERY record — a private record reads true
  expand?: Record<string, GemmeinRecord | null>;  // filled by list/get { expand: [...] }
  existing?: true;             // present only when a keyed create returned YOUR existing record
};

type ListResult<T> = {
  records: GemmeinRecord<T>[]; cursor?: string; hasMore: boolean;
  deleted?: string[];   // on a `since` read: ids deleted after that instant — your rule scope only
  watermark?: string;   // pass as the next `since`; paging a plain list in full, adopt the FIRST page's
  total?: number;       // with { count: true }: how many the filters admit, exact up to 10,000
  totalAtLeast?: number; // with { count: true }, past 10,000: 10000 — show "10,000+"
};

type ListOptions = {
  limit?: number;                    // 25 by default, 100 at most — a larger ask is refused (400 invalid_limit); page with cursor
  sort?: "newest" | "oldest" | "updated" | { by: string; order?: "desc" | "asc" }; // { by } = a rankable number field; each record carries rank
  where?: Where;                     // per field: a literal (exact match) or an object of operators — see Filters
  cursor?: string;                   // from a previous ListResult
  search?: string;                   // free-text across data
  expand?: string[];                 // link fields to embed (≤3), only on community/shared/direct
  since?: string;                    // everything changed OR deleted after this instant, oldest first
                                     // — the previous answer's watermark; incompatible with sort
  count?: boolean;                   // add `total` (or `totalAtLeast`) — see Settings on a rule; not with since
  author?: string;                   // "me" or a user id — one person's records; see Settings on a rule
};
```

**Options notes.** `key` = create-if-absent (a second writer gets 409
`conflict`; your own retry returns the record with `existing: true`). The
retry doubles as the lookup: there is no separate get-by-key call — re-issue
the same `create()` with the same key to fetch your own record (it counts
as a write; a re-fetch idiom, not a read path). `for` =
recipient id on `addressed`/`direct`. `published: false` = draft on a public
rule; the OPTION is refused anywhere else (400 `invalid_publish`), while the
FIELD comes back on every record — a private record reads `published: true`,
and it is not writable there. `ifVersion` = optimistic concurrency. Atomic counters go in *value*
position: `update(id, { stock: { decrement: 1, floor: 0 } })`. `expand` throws
on `private`/`public_read`/`admin_write` (no link shape) — join in memory there.
`since` fixes the order (oldest change first) — pairing it with `sort` is a 400
`invalid_since`. Deltas are at-least-once: apply by id. A field added to a
sealed shape may carry a **default**: records that never wrote
it read that value, `expand` targets and `where` see it too, and a written value
wins (writing `null` clears it back to the default) — `search` still matches
stored text only.

### Filters

`where` takes up to 5 of your data fields (link fields too), and every field
must match. A field's value is a **literal** — an exact match, as before — or
an **object of operators**, 1 to 3 per field, every one of which must hold:

| operator | matches when | value |
|---|---|---|
| `eq` / `ne` | the stored value equals / does not equal it, compared as text — `{ eq: "10" }` matches the number 10, as a literal always has. Null-safe: `{ eq: null }` matches a field that is absent or null, `{ ne: null }` one that holds a value (a bare `null` literal is refused — write `{ eq: null }`) | string · number · boolean · null |
| `gt` · `gte` · `lt` · `lte` | the stored value is greater / at least / less / at most. A number compares as a number — a text value in that field never matches; a string compares as text in code-unit order (uppercase before lowercase), so an ISO date orders correctly | number · string of at most 200 characters |
| `in` · `nin` | the stored value is one of / none of the set | 1 to 50 strings, numbers or booleans |
| `contains` · `startsWith` | the stored text holds / begins with it, case-insensitive (ASCII letters fold; other scripts compare as stored) | text of 1 to 200 characters |
| `exists` | `true`: the field is present and not null · `false`: absent or null | boolean |

```ts
orders.list({ where: { amount: { gte: 10 } } })
orders.list({ where: { status: { in: ["paid", "sent"] } } })
orders.list({ where: { title: { contains: "invoice" } } })
orders.list({ where: { dueAt: { lt: "2026-10-01" } } })
orders.list({ where: { amount: { gte: 10, lt: 100 }, archived: false } })   // operators beside a literal, all AND
```

A sealed shape's **default** is read by `eq`, `ne`, `in` and `nin` — a record
that never wrote the field holds its default there. The ordered operators,
`contains`, `startsWith` and `exists` read the stored value only, so a record
showing a default is not found by them. Server-managed fields (`id`,
`createdAt`, `ownerUserId`…) are refused in `where` as before. The same
grammar serves `list`, `watch`, `count` and `stats`, and an automation's `when` and
`where` (an automation keeps its own cap of 20 fields, 3 operators each). A `where`
outside the grammar — a sixth field, a fourth operator on
one field, an operator the engine does not have, an empty set, text over 200
characters — is 400 `invalid_filter`, and the message names the field and
the operator. Types: `Where`, `WhereLiteral`, `WhereOperators`.

**Counting and totals.** `count()` answers how many records this person could
list — the same rule, scope and filters — without paging them. `stats()`
reduces one numeric field over the same records:

```ts
const open = await g.collection("orders").count({ where: { status: "open" } })         // → number
const paid = await g.collection("orders").stats("amount", { where: { status: "paid" } })
// paid → { count, sum, avg, min, max }   (type RecordStats)
```

`stats(field, { where?, search? })`: `count` is how many records held a
number in that field (a record whose field is missing or not a number is
skipped), and `sum`, `avg`, `min` and `max` are `null` when none did. A `sum`
past 2^53 is answered as a string. On the wire they are
`GET /storage/<collection>/count` and `GET /storage/<collection>/stats?field=`;
neither pages, so `since`, `sort`, `cursor`, `limit` and `expand` are refused
on both (400 `invalid_count` / `invalid_stats`), and a field name outside the
shape's own field grammar (a letter, then letters, digits or underscores)
is 400 `invalid_stats` — a server-managed field is refused too. Both calls sit
under the list's read limiter and count as a read in a secret key's ledger.
Each call is one API request, like a list. The grammar has no `or` group and
no sort by a data field; `search` is a case-insensitive substring match over
stored text; `stats` reduces one field per call.

### Settings on a rule — count, author, who publishes

A setting never adds a rule. Three settings sit on the rules, each off until asked
for, so an existing collection behaves exactly as before.

**What it is.** `list({ count: true })` adds a total to a page;
`list({ author })` narrows a list to one person's records; and
`"publishing": "owner approves"` — set under `collections.<name>` in
app.gemmein.json, applied with `npx gemmein apply`, or **Publishing** on
the dashboard's Data page — holds every customer's post on a community
collection until the owner approves it.

**What it does.** `count` answers `total` — exact up to 10,000 — or, past
that, `totalAtLeast: 10000` (show "10,000+"), counted over the same rule,
filters and search as the page; it never counts a record this person could
not list, and it reads at most 10,001 rows, never the whole collection.
`author: "me"` or `author: "<userId>"` (a record's `ownerUserId`) narrows the
reader's own scope — it can only return fewer records, never more. With
`"owner approves"`, a customer's create is born a draft
(`published: false`, seen only by its author), an author's edit of an
approved post sends it back to waiting, and only the back office publishes:
the dashboard's Data page, the owner's server with a secret key, or a
automation. The Data page shows how many posts wait.

```ts
const page = await posts.list({ count: true, where: { topic: "news" } })
page.total ?? `${page.totalAtLeast}+`                          // "42" or "10000+"
const mine = await posts.list({ author: "me" })                // my posts, drafts included
const hers = await posts.list({ author: profile.ownerUserId }) // someone's published posts
```

```json
{ "rule": "community", "means": "reviews, approved before they show", "publishing": "owner approves" }
```

**What it does NOT do.** `author` is not a `where` field —
`where: { ownerUserId }` stays refused, so a client never claims an identity.
`count` is not a counter on a record; for "42 likes" on every card, keep the
likes in their own collection and count per card, or keep a tally your server
updates. `"owner approves"` does not review content for you, and it does not
hide a post from its own author.

**Needs something else when…** a team or per-group scope is wanted (no rule
has one); the count must be exact past 10,000 (`count()` answers the exact
number, at the cost of reading every row); a post should be held on a rule
other than community (public_read is written by the owner only, so it has
nothing to hold and refuses the setting, and every other rule has no public
posts).

**Where each works.** `author` for an app session: shared, community,
public_read, direct (within your own conversations). Refused with 403
`author_not_visible` on private (you only ever see your own — drop it),
addressed (the inbox's sender is the app) and admin_write (the app's own
records). A secret key and the dashboard may filter any rule — they read
everything already. `"publishing"`: community only — refused on public_read
(only you write it, so there is nothing to approve).

| What happens if… | Answer |
|---|---|
| a list asks `count: true` | `total` beside `records` on the first page — the same filters, the same scope; a page fetched with `cursor` carries no total (keep the first page's) |
| more than 10,000 match | `totalAtLeast: 10000`, no `total` — show "10,000+" |
| `count: true` rides a `since` delta | 400 `invalid_count` — a delta is a change feed; count the plain list |
| `author` is used on a private collection | 403 `author_not_visible` — a private list is already only your own |
| `author: "me"` is sent with no one signed in | 400 `invalid_author` — "me" needs a signed-in person |
| `author` names a person with no posts | an empty page (and `total: 0`) — never an error, never a hint either way |
| a customer creates in a moderated collection | 201 with `published: false` — a draft only they see |
| a customer sends `{ published: true }` there (create or update) | 403 `moderation_required` — the sentence says the owner publishes from the dashboard |
| the author unpublishes their own approved post | allowed — `update(id, {}, { published: false })` |
| the author saves an approved post with every value unchanged | it stays approved — only a real change re-queues |
| the author edits an approved post | saved, and back to `published: false` until approved again — the Data page counts it as waiting ("new or edited after approval") |
| the owner approves | Records flips it to published (or a secret key's `update(id, {}, { published: true })`, or an automation) |
| any `"publishing"` sits on a public_read or app_only collection | refused (400 `invalid_publishing`): neither has posts for anyone to approve; leave publishing out — a setting that would do nothing is never silently accepted |
| `"owner approves"` sits on a private/direct/addressed/admin_write collection | refused before anything changes: `npx gemmein check` refuses it offline and `npx gemmein apply`'s plan refuses it before anything is saved, the dashboard answers 400 `invalid_publishing` |
| `"publishing"` holds anything but `"authors publish"` or `"owner approves"` (a typo) | refused the same way — a typo never leaves posts public by accident |
| app.gemmein.json says `"owner approves"` but the cloud collection already exists without it | `npx gemmein apply`'s plan reports it and changes nothing until you apply — set **Publishing** on the dashboard, or apply the file |
| the owner changes the rule of a community collection whose posts wait | refused 409 `posts_waiting` — approve or delete the waiting posts, or set Publishing to "authors publish", first; once nothing waits the change goes through and the setting is removed |
| moderation is on and nobody approves | posts wait, visibly: the Data page shows the number waiting; an automation with `trigger.published: false` can email the owner on each new one |
| the setting is removed again | new posts publish as their authors say; posts still waiting stay drafts until published |

**Example.** A recipe board where anyone can post but only approved recipes
show: `"rule": "community"`, `"publishing": "owner approves"`; the app lists
`posts.list({ count: true })` for the public feed, shows each author
`posts.list({ author: "me" })` with a "waiting for approval" tag where
`published` is false, and the owner approves from Records.

### Open fields — likes, votes, RSVPs, "accept", "mark as read"

Every write is its author's own, so on their own the rules cannot let a
reader like a post or accept an invite. **Open fields** is a setting on the
existing rules — never a new rule — that names fields ANY signed-in person
who can read the record may change, each by exactly one operation:

```json
{ "rule": "shared", "means": "event invites",
  "openFields": {
    "likes":  "count once per person",
    "status": { "one of": ["accepted", "declined"] },
    "read":   "per person flag"
  } }
```

**What it does.** `"count once per person"` keeps a number on the record
(`record.data.likes`): each person adds 1 once and can take it back.
`{ "one of": [...] }` is a choice from a fixed list any reader sets — last
write wins, and the Logs row names who. `"per person flag"` is each person's
own yes/no on the record — read, going — that only they see
(`record.mine.read`); the dashboard and a secret key see who set it
(`record.flaggedBy.read`). Every other field stays author-only.

```js
const posts = g.collection("posts")
await posts.open(post.id).count("likes", 1)          // like — a second 1 is a no-op
await posts.open(post.id).count("likes", -1)         // undo
await g.collection("invites").open(id).set("status", "accepted")
await g.collection("notices").open(id).flag("read", true)
await g.collection("events").open(id).choose("rsvp", "maybe") // one per person of yes, maybe, no
await g.collection("events").open(id).choose("rsvp", null)    // withdraw it
// record.mine → { likes: true, read: false, rsvp: "maybe" } — this person's own marks
// record.data.rsvp → { yes: 3, maybe: 1, no: 0 } — the count per choice
```

`"one per person of yes, maybe, no"` (a poll, an RSVP; its field declared
`{ "type": "json" }`) gives each person ONE choice from the list — choosing
again changes it, `null` withdraws it — and the record counts each choice,
exact when many people choose at once.

Swift: `try await g.collection("posts").open(post.id).count("likes", 1)`,
`.set("status", "accepted")`, `.flag("read", true)`, `.choose("rsvp", "maybe")`
(`record.chosen["rsvp"]` is yours); Expo is the JS SDK.

**What it does NOT do.** It never lets a reader change any other field, edit
content or publish; it never runs on private or admin_write (there is no
second reader); a counter is never written through `create`/`update`, and an
open-field change never sends a moderated post back to waiting.

**Where it works.** shared, community, public_read (signed-in readers),
addressed (the recipient — an invoice acknowledgement) and direct (the
recipient). Declared under `collections.<name>` in app.gemmein.json,
applied with `npx gemmein apply`, or set as **Open fields** on the
dashboard's Data page.

**Many recipients on direct.** `create(data, { for: [a, b, c] })` — up to
20 — makes ONE record every named person reads (and can set open fields on);
only its author edits it. `record.recipients` lists them. `{ for: id }` is
unchanged.

| What happens if… | Answer |
|---|---|
| a person likes twice | the count moves once — `count(field, 1)` again is a no-op |
| 16 people like at the same moment | the count is exactly 16 — each person's mark and the counter move in one statement |
| a person undoes a like they never made | nothing moves; the count never goes below 0 |
| a reader changes a field the config doesn't name | 400 `not_open_field` — the sentence lists the open fields and says to add it under "openFields" |
| a reader uses the wrong operation (`set` on a counter, `count: 5`) | 400 `wrong_open_operation` — names the right call |
| a reader sets a choice not in the list | 400 `open_value_not_in_list` — lists the choices |
| an app writes an open field through create/update | 400 `open_field_write` — open fields change through `open(id)`; the dashboard and a secret key may set a "one of" to a listed choice |
| the setting sits on private or admin_write | refused offline by `npx gemmein check`, before `npx gemmein apply`'s plan reaches the cloud, and by the dashboard (400 `invalid_open_fields`); at runtime 403 `open_field_not_allowed` |
| the operation is misspelled ("count once"), the list is empty, or the field is a link/file/reserved field | refused the same way with the sentence that names the fix — never read as "no setting" |
| a secret key calls `open()` | 403 `open_field_needs_person` — counts and flags are each person's own |
| someone who cannot read the record calls `open()` | 404 — nothing moves |
| the author edits an approved post that has likes | the edit re-queues it as before; a like on it never does |
| an automation should hear an acknowledgement | `trigger: { kind: "data_change", collection: "notices", on: ["updated"], openField: "read", direction: "added" }` — it fires on each change to that field (each add, each take-back, each choice; `direction` narrows it to one of "added", "taken back", "set"); the payload's `open` names the field, the operation and the direction, never the person |
| an `openField` trigger is put on an automation that grants, charges or credits (access, plans, products, credits, runs) | refused at `npx gemmein check`/`apply`, the dashboard and the API: a grant says "<action> can't run on a change to <collection>'s <field>: any reader of <collection> could set it off for themselves…", a take says "a like or a choice can't move money" — give paid access from a payment automation or a lockedFields change |
| an automation listens for `on: ["updated"]` without `openField` | it never fires on a like, a choice or a flag — only on content edits |
| a reader likes or sets a choice | `record.version` does not move — an author's `ifVersion` stays good; a sealed numeric default is the counter's starting value |
| one person changes the same record's open fields more than 10 times a minute | 429 `open_field_too_fast` — show the last state and let them try again |
| the dashboard's record editor changes a counter | refused (400 `open_field_write`); saving the record keeps the stored counter |
| a shape change would make an open field a link, a file, or text under a counter | refused (400 `invalid_shape`) — change Open fields first |
| a direct record names 21 people | 400 `too_many_recipients` |
| a list of recipients is sent to addressed | 400 `invalid_recipients` — one addressed record per person |
| a named recipient isn't a person of this app | 400 `invalid_audience` — nothing is sent |
| a recipient is erased | they leave every audience; their likes' marks go (the counts stay — a number names nobody) |
| app.gemmein.json and an existing cloud collection disagree on "openFields" | `npx gemmein apply`'s plan reports it and changes nothing until you apply — set **Open fields** on the dashboard, or apply the file |
| the rule changes to private or admin_write | the open fields are removed with it |

**Example.** An events board: `"rule": "shared"`,
`"openFields": { "going": "count once per person", "read": "per person flag" }`.
The feed shows `record.data.going` and a filled button where
`record.mine.going`; tapping calls `open(id).count("going", record.mine.going ? -1 : 1)`.

### What the rules leave out on purpose

**No anonymous writes.** Every write is a signed-in person — the person *is*
the sign-in, and that is what makes "edit your own", per-person rate limits
(60 writes a minute) and erasure true. A guest book takes a sign-in (an email
code), or your server writes it with a secret key and its own abuse checks.

**`expand` refuses private, public_read and admin_write.** A link is expanded
with the reader's own rights; on those rules either there is nothing another
person may read (private) or the records are the app's own with no learned
link shape (public_read, admin_write). Join in memory there.

**Plain text and `allowsMarkup`.** community, addressed and direct store plain
text: HTML in a string field is 400 `html_not_allowed`, and the message names
the collection's `allowsMarkup` setting (Content: *allows markup* on the
dashboard) for a collection whose app renders HTML safely.

### Live data — `watch()`

`watch(onChange, { every? })` keeps a list fresh by polling `list({ since })`
— every 10 s by default, clamped to 5 s–300 s. `onChange` receives
`{ records, deleted, initial }`: the first call is the full list
(`initial: true`); every later call only what changed or was deleted. It
sleeps while the tab is hidden and resyncs in full on return, backs off on
rate limits (honouring `resetAt`), never overlaps its own requests, and stops
itself on 401/403. Returns `{ stop() }` — call it when the view unmounts.
Never hand-roll a polling loop; this is the sanctioned one.

---

## People — `g.people` (follows and blocks)

**What it is.** People in a social app follow each other and block each
other; Gemmein keeps both on the server, for every collection at once.
**Follows are one-way** — anyone follows anyone; **friends** are people who
follow each other, worked out when asked and never stored. **A block works
both ways**: neither person reads the other's records in any collection
(posts, profiles, messages — every read: list, get, count, stats, search,
expand, open fields, watch) while signed in, any follow between them ends,
and neither can follow or message the other (`403 person_unavailable`, the
same sentence whoever blocked). Blocking beats following, always.

**What it does.** follow · unfollow · block · unblock · the relationship
with one person (`following`, `followsYou`, `friends`, `blocking`) · the
signed-in person's own following, followers, friends and blocked lists
(newest first, 1..100 a page with `cursor`) · their own counts · the feed:
`list({ author: "following" })` · followers-only posts:
`create(data, { visibility: "followers" })` on community and shared — read
by the author, the author's followers right now, the dashboard and your
server; never anyone signed out.

**What it does NOT do.** It never tells anyone who blocked them (a block
someone else made reads as no relationship). It never lists anyone blocked
with you, on anyone's list. It can't hide a public post from someone
signed out — a community post is public; posts that must stay away from
someone belong on shared, followers-only or a circle.

**Profiles, private accounts and requests.** `relationship(id)` answers the
person's profile numbers, `counts: { followers, following }`, to any
signed-in person (null between two people blocked either way).
`followersOf(id)` / `followingOf(id)` list another person's — never anyone
blocked with you; a PRIVATE account's lists show only to the people it
accepted (`403 person_private`). `setPrivate(true)` makes the person's
account private: a follow becomes a request (`requested: true` on the
relationship) — never access — listed by `requests()` (theirs waiting:
`requested()`), answered by `accept(id)` / `decline(id)`;
`setPrivate(false)` accepts every request waiting. A block cancels requests
both ways. **A private person's posts are hidden from non-followers**: on
community, shared, public_read and admin_write, what they wrote (and the
files they uploaded) reaches only them, the people they accepted, your
dashboard and your server — never anyone signed out; a circle post still
reaches its circle and a direct message its people. Turning private takes
effect at once for posts and new file links (a link already opened stops
working within 5 minutes). Their public file links stop once the switch has
held for a minute: the files move to the private side and the old addresses
are refused; a copy the CDN already holds clears within minutes, or within
the hour when the app's people switch very often. A person switches at most
10 times an hour.

**When you need something else.** A group with members is a direct message
to up to 20 people; reporting someone is a direct message to `"app"`.

**Photos on a followers-only post.** Upload them with
`upload(file, { visibility: "followers" })` (Swift `visibility: .followers`):
a followers file is stored on the signed path from the start, whatever the
collection, and `g.files.link(ref)` answers only you, your current
followers, your dashboard and your app's server key — never anyone signed
out. A followers-only post carries only its author's followers files, at any
depth (a list, a json field) — anything else is `400 file_is_public`; nothing is copied or hidden after the
fact, and a public post with a public file stays public.

| Surface | Signature | Returns |
|---------|-----------|---------|
| `g.people.follow` / `unfollow` | `(userId: string)` | `Promise<PersonRelationship>` — `{ userId, following, followsYou, friends, blocking }`; a second follow changes nothing; `403 person_unavailable` across a block; your own id `400 invalid_person`; nobody `404 person_not_found` |
| `g.people.block` / `unblock` | `(userId: string)` | `Promise<PersonRelationship>` — a block ends both follows in the same step; an unblock never brings them back |
| `g.people.relationship` | `(userId: string)` | `Promise<PersonRelationship>` — `blocking` is your own block only |
| `g.people.following` / `followers` / `friends` / `blocked` | `(options?: { limit?: number; cursor?: string })` | `Promise<{ people: Array<{ userId: string; since: string }>; cursor?: string; hasMore: boolean }>` — newest first; `since` is when the follow (block) began, for friends when they became mutual |
| `g.people.counts` | `()` | `Promise<{ following: number; followers: number; blocked: number; requests: number; private: boolean }>` |
| `g.people.followersOf` / `followingOf` | `(userId: string, options?: { limit?: number; cursor?: string })` | `Promise<PeoplePage>` — another person's list; `403 person_private` on a private account you don't follow; `403 person_unavailable` across a block |
| `g.people.requests` / `requested` | `(options?: { limit?: number; cursor?: string })` | `Promise<PeoplePage>` — follow requests waiting for you / yours still waiting |
| `g.people.accept` / `decline` | `(userId: string)` | `Promise<PersonRelationship>` — `404 request_not_found` when none waits |
| `g.people.setPrivate` | `(on: boolean)` | `Promise<{ private: boolean; accepted: number }>` — off accepts every request waiting |
| `create` / `update` option | `{ visibility: "followers" \| "everyone" }` (`null` on update = everyone) | the record carries `visibility: "followers"`; `400 invalid_visibility` off community and shared |
| `list` option | `{ author: "following" }` | the records of the people this person follows now; `400 invalid_author` without a person's session |
| delta answer | `resync: true` | this person's follows or blocks changed since `since` — re-list and replace (`watch()` does it: `initial: true`) |

| Swift | Signature | Returns |
|---|---|---|
| `g.people.follow(_:)` | `@discardableResult func follow(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship { userId, following, followsYou, friends, blocking }` |
| `g.people.unfollow(_:)` | `@discardableResult func unfollow(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship` |
| `g.people.block(_:)` | `@discardableResult func block(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship` |
| `g.people.unblock(_:)` | `@discardableResult func unblock(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship` |
| `g.people.relationship(_:)` | `func relationship(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship` |
| `g.people.following(limit:cursor:)` | `func following(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage { people: [PersonEdge], cursor: String?, hasMore: Bool }` |
| `g.people.followers(limit:cursor:)` | `func followers(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.friends(limit:cursor:)` | `func friends(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.blocked(limit:cursor:)` | `func blocked(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.counts()` | `func counts() async throws -> PeopleCounts` | `PeopleCounts { following: Int, followers: Int, blocked: Int, requests: Int, private: Bool }` |
| `g.people.followersOf(_:limit:cursor:)` | `func followersOf(_ userId: String, limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.followingOf(_:limit:cursor:)` | `func followingOf(_ userId: String, limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.requests(limit:cursor:)` | `func requests(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.requested(limit:cursor:)` | `func requested(limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.people.accept(_:)` | `@discardableResult func accept(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship { …, requested, requestedYou, private, counts }` |
| `g.people.decline(_:)` | `@discardableResult func decline(_ userId: String) async throws -> PersonRelationship` | `PersonRelationship` |
| `g.people.setPrivate(_:)` | `@discardableResult func setPrivate(_ on: Bool) async throws -> PrivacySetting` | `PrivacySetting { private: Bool, accepted: Int }` |

**Bounds.** A person follows at most 5,000 and blocks 1,000
(`429 follow_limit` / `block_limit`); 200 follow changes and 60 block
changes an hour (`429 too_many_changes`, `resetAt`). Cloud Development: 200
/ 50 per person, 30 / 20 changes an hour, 2,000 follows and 500 blocks per
app (`429 development_capped`).

**What happens if…** someone unfollows → their followers-only posts leave
that person's reads at once (a watcher resyncs) · two people block → both
follows end and their records leave each other's app · they unblock → they
see each other again; nobody follows until they follow again · a person
deletes their account → every follow and block naming them goes; their
export lists who they follow and blocked and counts their followers (never
who blocked them) · you go live → Live starts with no follows or blocks
(going live carries collections, never people).

## Circles — `g.circles`

**What it is.** A person's own small groups — close friends, a team, a
family. **No roles**: the person who creates a circle adds and removes its
members; every member reads the circle's posts and its member list, and may
leave. A post is a circle post with `create(data, { visibility:
"circle:" + circle.id })` on community and shared (Swift `visibility:
.circle(circle.id)`); its files are uploaded with the same visibility.

**What it does.** Only the circle's CURRENT members read a circle post —
list, get, count, search, expand, watch — and only they get a link to its
files (plus its author, your dashboard and your server key); removing
someone, or their leaving, ends it at once. A circle post carries only its
author's files uploaded for that circle, at any depth (else `400
file_is_public`); posting to a circle you aren't in is `403 not_in_circle`.

**What it does NOT do.** A member never adds or removes anyone (`403
circle_creator_only`); a circle you aren't in reads as not found (`404
circle_not_found`); a circle is never orphaned — its creator leaving names a
member to take over (`leave(id, { transferTo })`, else `400
circle_creator_leaving`) or disbands it; it is not a team workspace.

| Surface | Signature | Returns |
|---------|-----------|---------|
| `g.circles.create` | `(name: string)` | `Promise<Circle>` — `{ id, name, createdBy, members, you: "creator" \| "member", createdAt }`; a name is 1–80 characters (`400 invalid_circle_name`) |
| `g.circles.list` | `(options?: { limit?: number; cursor?: string })` | `Promise<{ circles: Circle[]; cursor?: string; hasMore: boolean }>` — the circles you are in |
| `g.circles.get` | `(circleId: string)` | `Promise<Circle>` |
| `g.circles.members` | `(circleId: string, options?: { limit?: number; cursor?: string })` | `Promise<PeoplePage>` — never anyone blocked with you |
| `g.circles.add` / `remove` | `(circleId: string, userId: string)` | `Promise<Circle>` — the creator only; `429 circle_full` past the plan's size; `403 person_unavailable` across a block |
| `g.circles.leave` | `(circleId: string, options?: { transferTo?: string })` | `Promise<{ left: true; circleId: string; transferredTo?: string }>` |
| `g.circles.disband` | `(circleId: string)` | `Promise<{ disbanded: true; circleId: string }>` — the creator only; its posts are then read by their authors alone |

| Swift | Signature | Returns |
|---|---|---|
| `g.circles.create(_:)` | `func create(_ name: String) async throws -> CircleInfo` | `CircleInfo { id, name, createdBy, members, you, createdAt }` |
| `g.circles.list(limit:cursor:)` | `func list(limit: Int? = nil, cursor: String? = nil) async throws -> CirclesPage` | `CirclesPage { circles: [CircleInfo], cursor: String?, hasMore: Bool }` |
| `g.circles.get(_:)` | `func get(_ circleId: String) async throws -> CircleInfo` | `CircleInfo` |
| `g.circles.members(_:limit:cursor:)` | `func members(_ circleId: String, limit: Int? = nil, cursor: String? = nil) async throws -> PeoplePage` | `PeoplePage` |
| `g.circles.add(_:_:)` | `@discardableResult func add(_ circleId: String, _ userId: String) async throws -> CircleInfo` | `CircleInfo` |
| `g.circles.remove(_:_:)` | `@discardableResult func remove(_ circleId: String, _ userId: String) async throws -> CircleInfo` | `CircleInfo` |
| `g.circles.leave(_:transferTo:)` | `@discardableResult func leave(_ circleId: String, transferTo: String? = nil) async throws -> CircleLeft` | `CircleLeft { circleId, transferredTo }` |
| `g.circles.disband(_:)` | `func disband(_ circleId: String) async throws` | — |

**Bounds.** Members per circle by the account's plan: 50, 250 on Run a business, 1,000
on Grow (`429 circle_full`); 100 circles per person (`429
circle_limit`); 300 circle changes an hour (`429 too_many_changes`); 500
follow requests waiting per person (`429 request_limit`). Cloud
Development: 50 members, 10 circles, 60 changes, 50 requests, and 200
circles / 2,000 memberships per app (`429 development_capped`).

**What happens if…** someone is removed or leaves → the circle's posts and
files leave their reads at once — New links stop at once; a link already opened stops working within 5 minutes. (a watcher resyncs) · two people block →
each leaves the circles the other created; in a third person's circle each
stops seeing the other · the creator deletes their account → the circle
passes to its earliest other member, or goes when they were alone · the
founder removes someone (the dashboard's person page, `npx gemmein change remove_member circle --circle <circle> --person <person>`, the AI's `change {do: "remove_member", what: "circle"}`; Live asks the founder's approval)
→ one Logs row on that person's page · the founder closes a circle ("Close
circle") or ends a follow or a waiting request (`npx gemmein change close circle --circle <circle>`, the AI's `change {do: "close", what: "circle"}` / `change {do: "end", what: "follow"}`) →
at once, nobody is told, one Logs row · you go live → Live starts with no
circles, requests or private settings (going live carries collections, never
people).

## Payments — `g.subscriptions` / `g.payments`

| Method | Signature | Returns |
|--------|-----------|---------|
| `subscriptions.mine` | `()` | `Promise<{ plan: string; status: "trialing" \| "active" \| "cancelled"; trialEndsAt: string \| null; endsAt: string \| null } \| null>` |
| `subscriptions.checkout` | `(plan?: string)` | `Promise<{ url: string; plan: string }>` — **navigates the browser to Stripe** and resolves the url; 409 `already_subscribed` (with `url`, a customer portal session for that member) for a subscriber |
| `subscriptions.manage` | `()` | `Promise<{ url: string }>` — **navigates to a Stripe customer portal session** Gemmein opens for this member (switch plan, cancel at period end, card); 409 `no_subscription` (never paid for a plan) or `portal_unavailable` (Stripe not connected / key lacks Customer portal: Write) |
| `payments.buy` | `(product: string, options?: { item?: string })` | `Promise<{ url: string; product: string; item?: string }>` — **navigates the browser to Stripe** and resolves the url |
| `payments.products` | `()` | `Promise<CatalogProduct[]>` — what the app sells, in the dashboard's order: `{ name, price: { amountMinor, currency }, delivers: "file" \| "link" \| "none", credits: number \| null, unlocks: string[] }`. No sign-in needed |
| `subscriptions.plans` | `()` | `Promise<CatalogPlan[]>` — the plans, in the dashboard's order: `{ name, free, price: { amountMinor, currency, period }, credits: { perPeriod, once } \| null, unlocks: string[] }`; the free plan is `free: true`, price 0, period `null`. No sign-in needed |
| `purchases.mine` | `()` | `Promise<Purchase[]>` — the array itself (not wrapped): `{ item, kind, amountMinor, currency, refundedMinor, status, grants, paidAt, delivery? }` — gate one-off fulfilment on this, never the redirect |


**Inside a frame** (a browser builder's preview runs the app in one),
`checkout`, `buy` and `manage` open Stripe in a **new tab** instead of
navigating — Stripe's pages refuse to be framed. Detected by
`window.top !== window.self`. If the browser blocks the tab, show the
resolved `url` as a link. The buyer's landing page after paying, with the
environment's return path, is the first of: for a Live Payment Link, your own
verified domain (while Gemmein hosts a published, online Live site, once that
domain shows it), then `<slug>.gemmein.dev` once the Live site has published
and is online; for a Development Payment Link, Development's own preview
(`<slug>-dev.gemmein.dev`) once the site has published there — Development
never lands on your own domain or `<slug>.gemmein.dev`; otherwise Stripe's
confirmation page — never the page that started it.

**Swift.** Nothing navigates: `checkout` and `buy` answer a url and the app
opens it (`openURL`, `SFSafariViewController`). No frame, so no new-tab rule.

| Swift | Signature | Returns |
|---|---|---|
| `g.subscriptions.mine()` | `func mine() async throws -> Subscription?` | `Subscription? { plan: String, status: String, trialEndsAt: String?, endsAt: String? }` — `nil` when they never paid |
| `g.subscriptions.checkout(plan:)` | `func checkout(plan: String? = nil) async throws -> CheckoutSession` | `CheckoutSession { url: String, plan: String }` |
| `g.subscriptions.manage()` | `func manage() async throws -> ManageLink` | `ManageLink { url: String }` — a Stripe customer portal session for this member; open it yourself |
| `g.payments.buy(_:item:)` | `func buy(_ product: String, item: String? = nil) async throws -> PaymentSession` | `PaymentSession { url: String, product: String, item: String? }` |
| `g.payments.products()` | `func products() async throws -> [CatalogProduct]` | `[CatalogProduct]` — `name`, `price: CatalogPrice`, `delivers: String`, `credits: Int?`, `unlocks: [String]` |
| `g.subscriptions.plans()` | `func plans() async throws -> [CatalogPlan]` | `[CatalogPlan]` — `name`, `free: Bool`, `price: CatalogPrice { amountMinor: Int, currency: String?, period: String? }`, `creditsPerPeriod: Int?`, `creditsOnce: Int?`, `unlocks: [String]` |
| `g.purchases.mine()` | `func mine() async throws -> [Purchase]` | `[Purchase]` — `item`, `kind`, `amountMinor: Int?`, `currency: String?`, `refundedMinor: Int`, `status`, `grants: [String]`, `paidAt`, `delivery: Purchase.Delivery?` (`.gemmeinFile(String)` or `.externalURL(String)` — an enum where JS has a tagged object) |

### Showing and setting what is sold

**Show what you sell from the catalog.** Payments → Products and Plans in
the dashboard IS the catalog: a storefront lists `await g.payments.products()`,
a pricing page lists `await g.subscriptions.plans()`, and each item's `name` is
what `buy(name)` / `checkout(name)` take. Never make a collection to list what
you sell — a second list drifts from the real one, and the founder ends up
keeping two in sync by hand. Only what can be bought right now is listed (plus
the free plan); an item not sold yet never appears. The catalog answers what
selling needs and nothing else (no links, no ids): your own descriptions and
images live in your code, keyed by `name`.

Plans are `g.subscriptions`; one-off things are `g.payments`. `checkout` and
`buy` self-navigate via `window.location` — just `await` them on the click;
don't also redirect to the returned `url`, and never build a Stripe URL
yourself. Gate features on `(await g.subscriptions.mine())?.plan === "pro"`;
gate one-off fulfilment on the receipt record, never the redirect.

A refused `checkout` or `buy` throws a `GemmeinError` whose `message` is
written for the buyer — "Subscriptions aren't open yet.", "That plan isn't
available." — and is safe to show as-is; branch on `code`
(`payments_not_configured`, `unknown_plan`, `plan_has_no_link`,
`plan_not_sellable`, …). The owner's side of the same refusal — who tried,
what, and what to fix in which environment — is a row in the dashboard's
Logs, grouped on Errors. In Development the response body also carries
that sentence in its own field, `ownerDetail`, beside the buyer's
`message`; Live never carries the field.

A plan is sold one of three ways, set by `payments.plans.<name>.sold` in
app.gemmein.json (or asked of your AI): **via Stripe** —
a price, with Stripe connected by a restricted key, and the Payment Link
Gemmein makes (`checkout` navigates there; Stripe's webhooks write the
subscription, its cancellations and lapses end it); **via an automation** — any
provider whose webhook the founder maps (GoCardless, Lemon Squeezy, Paddle,
bank transfer) grants it with the `grant_plan` automation action and ends it
with `revoke_plan`; or **not yet**. Subscription state is written by Stripe
webhooks OR by an automation you configured, never by the app. `mine()` answers
the same `{ plan, status }` whichever road wrote it. `checkout` on a plan
sold via an automation or not yet answers 409 `plan_not_sellable`. A relay-sold
plan is active until `revoke_plan` — there is no lapse timer; the
provider's end-of-access webhook is the revoke (expiry, end of period or a
refund), never a "will not renew" cancellation.

A product is sold one of three ways, set by `payments.products.<name>.sold`
in app.gemmein.json (or asked of your AI): **via
Stripe** — a price, with Stripe connected, and the Payment Link Gemmein
makes (`buy` navigates there); **via an automation** — any
provider whose webhook the founder maps (GoCardless, Lemon Squeezy,
Paddle, bank transfer) fulfils it with the `fulfil_product` automation
action, and refunds it with `refund_product`; or **not yet** — the
product is defined, its grants and credits are known, no road wired.
The RevenueCat templates take this road: a purchase runs `fulfil_product`
and a refund (`CANCELLATION` with `cancel_reason` `CUSTOMER_SUPPORT`) runs
`refund_product`, both with `ref` = RevenueCat's `transaction_id`, so a
refund takes back that one purchase's access and credits and marks its
receipt refunded. An `EXPIRATION` runs `revoke_access`; a plain
cancellation keeps the access until the period ends.
`buy` on a product sold via an automation or not yet answers 409
`product_not_sellable`. The price always comes from the provider — the
Payment Link or the automation — never the app.
By-hand grants (trial, promotion, a support comp) are not listed to the
app — a gated read still succeeds — so never rebuild the paywall from
`mine()`; let the server refuse with `entitlement_required`. The three grant
families (purchase-tied, by hand, by automation) and what ends each are in
llms.txt, "Three FAMILIES of grant".

**Setting what is sold — app.gemmein.json's `payments` section and
`npx gemmein apply`.** The plans and products the catalog lists are
declared under `payments.plans.<name>` / `payments.products.<name>` in
app.gemmein.json (fields in llms.txt, "Payments") and set in the cloud
app's **Development** by `npx gemmein apply`, which calls the CLI key's
management plane:

| Route | Does |
|---|---|
| `POST /manage/payments/plan` `{ declaration }` | The plan: per item `add` · `change` · `same` · `conflict` (edited or made in the dashboard) · `remove` · `keep` (in the cloud, not in the file), with each field's before → after, and `version` |
| `PUT /manage/payments` `{ version, declaration, overwrite?: string[] }` | Applies the plan through the dashboard's own save: Gemmein makes the test-mode Price and Payment Link when Stripe is connected (otherwise the item waits, not sold yet, and is made when the key connects). No `version` → 428 `version_required`; payments moved since the plan → 409 `payments_changed`. Conflicts are written only when named in `overwrite`. One Logs row, before → after, naming the CLI key |
| `GET /manage/payments` | What Development sells: price, how it is sold, Payment Link (made, and its public URL), file (name and size), tax category, "set by your AI", Stripe connected and its problem. Never a key, a Stripe id or a delivery link |
| `POST /manage/payments/files/presign`, `POST /manage/payments/files/:id/confirm` | The product card's file upload (pdf, zip, epub, mp3, wav, m4a, images; up to 100 MB) — the `file:` ref goes into `deliveryFile.ref` |

Live never gets payments set directly: trying to set them there answers 409
`payments_live_refused` — going live copies Development's plans and products
(`npx gemmein promote`), and after that Live's own file changes Live's
(`npx gemmein apply --live`), where Live's own Stripe key
makes the Stripe objects — a Live price is never set directly.
`npx gemmein read file --section payments` prints the `GET`.

### The site switch, the preview link, site errors and the key handoff

**Your domain's site switch — `POST /manage/domains/site`.** "Show my Gemmein
site here" / "Stop showing my site here" at one of the app's own domains —
the same switch, engine path, refusals, Logs row (`site_domain_choice`) and
words as the dashboard's Domains page (`npx gemmein change show_site domain --domain <domain>`, the
connector's `change {do: "show_site", what: "domain"}`).

| Call | What it does |
|---|---|
| `POST /manage/domains/site` `{ domain, show }` | `show: true` keeps the choice and, once the domain is proved and a version is live, shows the Live site there (`site.record` is the one record to add when `site.recordNeeded`); `show: false` takes the site off the address — it stops answering there; the domain stays verified, and sign-in and email keep working. In Development it acts at once; on a Live app it spends the founder's browser approval of `site_domain` (plan `{ show }`; code tier), else 403 `live_approval_required`. Answers `{ domain, show, changed, message, site }`; asking for what is already so answers `changed: false` |
| refusals | 404 `not_found` (not this app's domain) · 409 `not_verified` (not proved yours yet; on only) · 409 `email_only` (the domain only sends the app's email; on only) · 403 `protected_account` (a protected account's site is never taken off; off only) · 409 `publish_in_progress` (the site is being changed right now — try again in a few seconds). Already so — on every surface, Live included — is answered 200 `changed: false` with the "already" sentence and no approval asked; asking `site_domain` for it answers 409 `no_approval_needed`, as in Development |

**The preview's link — `POST /manage/site/share-link`.** Open your preview
with its link. Anyone with the link can open it; change the link to cut
everyone off. The app's one link to its private Development preview — the
same each time, with no end date — on the preview's own address:
`https://<slug>-dev.gemmein.dev/p/<code>` (ten letters, any case). Every
publish (`open`), `GET /manage/site` (`development.open`) and the
dashboard's Open preview hand out this link; the address on its own, with no
link, answers a plain "This preview is private" page. On a Development
address `/p/` is Gemmein's, like `/__gemmein/`; the Live site and the app's
own domain keep `/p/` for the app. `{ change: true }` makes a new link and
cuts off everyone who had the old one (20 a day, 429
`share_link_changes_capped`). Answers `{ url, on, changed, made }`.

The preview link is a setting. `POST /manage/site/revoke-previews` turns it
off: no link opens the preview, old or new, every opened device is cut off,
and it stays off — only the founder can open it, signed in to Gemmein (the
dashboard's sign-in at app.gemmein.com; that device opens it for 12 hours).
While it is off, `share-link` answers `{ url: null, on: false, open }` and
`{ change: true }` is 409 `preview_link_off`; `{ on: true }` turns it back on
with a new link (`turnedOn: true`) — anything shared before stays dead. The
same link, setting and words as the connector's `site_share_link` /
`site_revoke_previews`, `npx gemmein change share_link site` and
`npx gemmein change revoke_previews site`, and the dashboard's Site room (Preview link: Show link, Change link, Turn
off, Turn on). A link shared before 21 Oct 2026
(`https://api.gemmein.com/p/<code>`) still opens.

**What your site's pages hit — `GET /manage/site/errors`.** After publishing,
read `read {what: "site_errors"}`: a blank page or an empty list shows here. Each page of a
site Gemmein hosts runs a small reporter first in its `<head>`
(`/__gemmein/errors.js`, same-origin) that sends what the page itself sees,
through the site's own host, signed: uncaught errors and unhandled
rejections (message, file, line, column, a short stack), each Gemmein call
that failed or was refused (method, path, status, the refusal's code and
message — never a body, a header or a token), and files that didn't load (a
script, a stylesheet or an image; 404 when the version has no such file).
The same error counts up in one group. The same read and words as the
connector's `read {what: "site_errors"}`, `npx gemmein read site_errors` and the dashboard's
Logs → Your site.

| Call | What it does |
|---|---|
| `GET /manage/site/errors?env=development&limit=20` | `{ env, reporting, retentionDays, groups, dropped }` — most recently seen first, the last 7 days; each group: `kind` (`error` · `rejection` · `api` · `asset`), `count`, `firstSeen`, `lastSeen`, `firstVersion`, `lastVersion`, `page`, and its fields (`message`, `file`, `line`, `column`, `stack` · `method`, `path`, `status`, `code` · `tag`, `url`). E-mail addresses, tokens, keys, long numbers and every URL's query string and fragment are replaced before anything is kept (a message is otherwise the page's own words). `dropped: { reports, evicted }` is this hour's reports refused by a cap and errors that made room for newer ones — when either is above 0, the list may be incomplete and every surface says so. `env=live` reads the Live site's (its real visitors' pages) only on the key's live:read grant — the connector's live:read line, or a CLI sign-in made with `npx gemmein login --live-read` — else 403 `live_read_required`; each such read is a `connector_live_read` row on Live's Logs. Through a key, while "Customer details for AI assistants" is off (the default), `customerDetails: "off"` and only what is known to be safe comes back — each error's kind (its constructor name), where it happened in the site's own published files (any other is `a script`), page-path parts the app itself declares (every other part `:x`), Gemmein's own codes, and the counts |
| limits | a page view sends at most 20 errors in 5 batches; per side: one visitor at most 10 batches in 10 minutes in Development, 4 in Live; then each app's Development site 120 batches an hour, its Live site 600 (past either, 429 `site_errors_capped` to the host, nothing to the page, counted in `dropped.reports`); 200 groups per site — full, a new error takes the least-seen group's place (`dropped.evicted`); kept 7 days after last seen, then deleted by a sweep. 400 `invalid_input` for an `env` or `limit` (1–50) out of range |

**The key handoff — `POST /manage/steps`, `GET /manage/steps/:id/wait`.**
Stripe's restricted key and an AI provider's key never travel through a
command line or a chat: `npx gemmein change connect stripe` and
`npx gemmein change connect ai_provider_key --provider <provider>` (an OpenAI-compatible endpoint's address and name are typed by your human on the page — never passed in; `--live` needs the key's Live-read grant, `npx gemmein login --live-read`)
open Gemmein's one-purpose page (`/step/<id>` on the dashboard) where the
app's owner makes the key and pastes it, and wait. The same engine check,
page, refusals, words and Logs rows as the connector's `change {do: "connect", what: "stripe"}` /
`change {do: "connect", what: "ai_provider_key"}`; the paste runs the dashboard's own Stripe connect and
AI key checks (an AI key is tested before it is saved).

| Call | What it does |
|---|---|
| `POST /manage/steps?env=development\|live` `{ kind: "stripe" \| "ai_key", provider?, plans?, wait? }` (never an address or a name) | Opens the page (or reuses the one open for this app, environment, kind and provider) and answers one `state`: `connected` (`connection`: mode, last 4, `account` tail and name; `ai`: provider, `test`, `model`), `connected_with_problem` (`problem`: `no_credit` · `model_unavailable` · `provider_busy`), `waiting` (`useDevelopmentKey` `{ label, title, line }` on Live's AI page when Development has a key Live lacks — your human's press, never yours; `link`, `step` — `id`, `opened`, `expiresAt`, `attemptsLeft`, `lastAttempt` `{ code, sentence, next, missing, missingWords }` — and `stripeLink` `{ link, fallback, rows }` or `keyPage`), `broken` (`reason`, and a fresh page), `expired` · `cancelled` · `revoked`; `message` is the sentence. `wait` (0–40 s) answers the moment it changes. Refused: 409 `not_live` (Live before go-live), 403 `owner_required`, 403 `live_read_required` (`?env=live` without the Live-read grant), 400 `invalid_provider`, 429 `too_many_pending` (20 open pages per account), 429 `step_open_capped` (30 new pages an hour per account; reusing the open one is free) |
| `GET /manage/steps/:id/wait?timeout=40` | The same answer for that page, the moment it leaves `waiting` (at most 40 s) — this key's own app's pages only; a page for Live needs the Live-read grant (`live_read_required`) and the read is on Live's Logs |
| on the page | the paste's refusals are the checks' own: `key_mode_mismatch`, `secret_key_refused`, `publishable_key_refused`, `invalid_key`, `stripe_key_permissions` (`missing`), `stripe_key_too_broad` (`readable`), `stripe_key_rejected`, `stripe_account_changed`, `stripe_account_in_use`, `ai_key_rejected`, `ai_key_unreachable`; and the page's: `step_not_found` (another account's link names nothing), `step_expired` (an hour idle, a day at most), `step_attempts` (10 per page), `step_rate_limited` (30 an hour per account), `step_env_changed`, `step_used` (names the key that went in), `step_busy`, `missing_key`, `reserved_name` (an OpenAI-compatible endpoint named like a provider Gemmein connects directly) |

---

## Notify — `gemmeinServer(sk).notify(personId, input)`

Your app's **server** emails one of its **own verified people** — by person
id, never an address. A missing, cross-environment, or suspended id is one
`404 not_a_customer` on purpose: existence is never leaked.

`input`: `{ subject: string; text: string; kind?: "event" | "account"; key?: string }`
→ `Promise<{ sent: boolean; deduped?: boolean; recorded?: boolean; id: string | null; threadId: string | null; replyRail?: boolean }>`
(`recorded: false` means the email went but Inbox recording failed — reported
honestly, not hidden.)

- `kind: "event"` (the default) — order shipped, booking confirmed. Capped at
  **5 per person per day** so a bug can never flood an inbox, and 200 per app
  per hour (`resetAt` rides the 429). `kind: "account"` — sign-in, access,
  billing trouble — is exempt from the per-person cap (a security notice never
  loses to order emails), same hourly app cap.
- **Development is strictly capped:** in the cloud's Development
  environment every send — `notify` of either kind, an automation's
  `email_person`, the purchase email — shares **20 a day per app** and **50
  a day per account** (429 `development_capped`).
- `key` makes the send at-most-once through retries: a delivered send answers
  idempotently (`deduped: true`); a concurrent twin gets `409 in_flight` —
  retry in a moment.
- Plain text only — this is a notification, not a campaign. Every email
  carries a footer naming why it arrived; replies land in the owner's Inbox
  as a thread (`threadId`), and `replyRail` states honestly whether
  reply-by-email is on. Every send is on the record.
- **Your domain, or nothing.** `notify()` sends only from your verified
  sender domain. Until one is verified on the Domains page the send is
  refused `409 sender_domain_required` — nothing leaves, nothing is
  recorded, no cap is spent, and the same `key` sends once you verify. If
  the provider refuses that address at send time you get `502 send_failed`
  and can retry; the email is never re-sent from a Gemmein address. Before a
  domain is verified, Gemmein sends sign-in codes and sign-in alerts for you
  and nothing else, as `<App name> (via Gemmein)`.
- **Three sender words.** A verified domain carries three, set on its page
  in the console: `account`, `support` and `news`. Sign-in codes and
  every email to one person leave from the account word — `notify` of
  either kind, an automation's `email_person` and Gemmein's own purchase email
  (the kind sets only the cap); the news word is for broadcasts; the owner's own Inbox
  replies from the support word. Each is a real address: a reply to any of
  them lands in the Inbox, labelled by the word it arrived at.

---

## Credits — `g.credits` / `gemmeinServer(sk).spendCredits`

A balance your customers hold and your product spends: a pack they buy, a
plan's allowance each paid period, a comp the owner gives, an AI tool call
priced in credits. Credits are a **quantity beside access**, never access
itself — a locked collection still asks for the entitlement, whatever the
balance. The ledger adds at every purchase, grant and refund, subtracts at
every spend. A spend never takes it below zero: one past the balance is refused
whole (`402 credits_exhausted`, the balance in the message), never partly. A
downgrade that returns money for credits already used can.
No per-token pricing.

**Grants (engine 0.12.0).** Every credit a person holds sits on a grant — a
pack, a plan period, a comp, a promo, a refund — and the balance is what is
left on the live ones. A grant can carry an expiry: an allowance with no
rollover ends with its period (on the Stripe road, at the period end the
invoice names; otherwise when the next period's allowance lands); a
promotional automation grant ends after the days the automation names; a comp ends on
the date the owner set; a pack never does. Spends burn comps and promos
first, then allowances, then packs — within each, the soonest to end first
— so bought credits are the last to go. Each ledger line names the grants
it moved.

| Surface | Signature | Returns |
|---------|-----------|---------|
| `g.credits.balance` | `()` | `Promise<{ balance: number; reserved: number; expiring: { credits: number; at: string } \| null }>` — the meter: `balance` is spendable now; `reserved` is held by runs and per-token AI calls in flight and comes back when they settle; `expiring` is the soonest grant that will end, its credits and when, or `null` (`401 session_required` without a session) |
| `gemmeinServer(sk).spendCredits` | `(personId, { amount?: number; reason: string; key?: string })` | `Promise<{ ok: true; spent: number; deduped: boolean; balance: { before: number; after: number }; event: { id, reason, actor } }>` — `amount` defaults to 1 (1..10,000); `reason` ≤ 200 chars is what the owner reads on the person's ledger; `key` makes the spend at-most-once per person (a repeat answers `deduped: true`, `spent: 0`, the same `event`, and moves nothing; one key reused for a second person charges that person). Needs **"Spend a person's credits"** ticked on the key (`403 capability_required` otherwise) |
| `Holdings.credits` | — | the same meter — `{ balance, reserved, expiring }` on `verifySession()` and `holdings()` from engine 0.12.0 (`{ balance }` alone from 0.8.0, `null` older) — one verify answers who, what they hold and how many |


| Swift | Signature | Returns |
|---|---|---|
| `g.credits.balance()` | `func balance() async throws -> Int` | **`Int`** — the spendable balance itself, where JS answers `{ balance, reserved, expiring }`. Read it directly |
| `gemmeinServer(sk).spendCredits` | `@discardableResult func spendCredits(_ personId: String, amount: Int? = nil, reason: String, key: String? = nil) async throws -> SpendCreditsResult` | `SpendCreditsResult { spent: Int, deduped: Bool, balanceBefore: Int, balanceAfter: Int, event: Event }` — two flat `Int`s where JS nests `balance: { before, after }` |

Where credits come from, and where they go:

- **A product with `grantsCredits`** (the "Credits it adds" field on the
  Payments page, 1..1,000,000). Each confirmed purchase **adds** that many to
  the buyer's balance — two packs make double, never a reset — idempotent on
  the payment. A purchase by an email that has never signed in creates the
  person and credits them. A **full** refund claws back what that purchase's
  own ledger row granted — at most what is still unspent, floor 0 — whatever
  the product says today; a partial refund moves nothing. The purchase, the
  grant and the clawback are each one ledger line.
- **A plan with `credits: { perPeriod, rollover? }`** (the "Credits each period"
  field on the plan): each billing cycle's paid invoice (subscription_create or
  subscription_cycle — never a proration, a one-off or a zero-amount invoice),
  or on an automation road each payment reference the action's `ref` names, grants
  that many to the subscriber as a `plan-period` grant, keyed to the period,
  so a resent event grants nothing twice and a renewal grants again. `rollover`
  is the owner's rule for what is left of an earlier period when the next
  lands: `"carry"` (the default — it stays), `"none"` (it dies; on the Stripe
  road it also expires at the period's end, which the invoice names), or
  `{ "carryUpTo": 500 }` (at most that many survive, the oldest dying first).
  A full refund of the period's invoice claws back what is left, that
  period's own grant first. The free (default) plan's allowance lands once per
  person per calendar month (UTC), at their first spend. In app.gemmein.json
  the file is the whole plan: an absent `credits.rollover` means `"carry"`,
  and an absent `paid` means `false` — the plan names the change in words
  (for example "rollover: none → carry") before apply lands it. Saving plans
  through the payments save itself (not the file) merges instead: without the
  `credits` key it keeps a stored allowance; `credits: null` removes it;
  inside it, a missing `rollover` keeps the stored rule and `rollover: null`
  says carry on purpose.
- **The owner's dashboard** comps by hand from the person's page (≤100,000 per
  action, a note required, an optional expiry date), and shows the meter, the
  live grants with their expiries, the newest 50 non-spend ledger lines and
  the credits the person spent in the last 30 days.
- **An automation** adds with `grant_credits { amount (1..10,000), reason?,
  expiresInDays? }` — a promotional grant that burns first and, when
  `expiresInDays` is set, dies that many days after it lands — see **Automations**.
- **An automation fires when someone runs low:** an automation whose trigger is
  `{ "kind": "credits_low", "below": 20 }` runs once each time a person's
  spendable credits fall from 20 or more to under 20 — a spend, a refund's
  clawback, an expiry, or (once runs arrive) a reservation — with that person
  as the event's person and `{{event.balance}}`, `{{event.before}}`,
  `{{event.below}}` in templates. A grant on it is refused (see
  **Automations → Actions**): the person sets it off by spending.
- **Your server** spends with `spendCredits`; **the AI route** spends the
  credits the owner set for the named tool, one by default (see **AI**).
  Nothing spends from the browser.
- **Expiry** is one ledger line (`expire`) per grant for what was left,
  written when the person next moves or by the sweep soon after. What a run
  holds is safe past an expiry: the credits reserved for it settle; only what
  comes back unused ends with its grant. A refund of a spend goes back onto
  the grants that spend burned.
- Spend lines are kept 90 days on the cloud rail; purchases, grants, expiries
  and clawbacks are kept. A person holds at most 1,000,000,000 (spendable and
  reserved together). Account erasure removes the person's grants, balance
  and ledger.

```ts
// browser — show the meter
const { balance, reserved, expiring } = await g.credits.balance()
// { balance: 87, reserved: 0, expiring: { credits: 40, at: "2026-10-01T00:00:00.000Z" } }

// server — one export costs one credit; the key makes a retry safe
const r = await gemmeinServer(process.env.GEMMEIN_SECRET_KEY).spendCredits(person.id, {
  amount: 1, reason: "export", key: `export:${jobId}`
})
// r = { ok: true, spent: 1, deduped: false, balance: { before: 12, after: 11 },
//       event: { id: "cev_…", reason: "export", actor: "<the key's name>" } }
// a retry with the same key: { …, spent: 0, deduped: true, event: the same one }
// GemmeinError 402 credits_exhausted — "this person has 0 credits — the spend needs 1"
```

| code | status | meaning · do |
|------|--------|--------------|
| `credits_exhausted` | 402 | The balance is below the spend — the message carries the balance ("this person has {balance} credits — the spend needs {amount}"). Show the pack; never retry the same spend |
| `session_required` | 401 | `g.credits.balance()` without a signed-in person — sign in first |
| `capability_required` | 403 | `spendCredits` on a key without "Spend a person's credits" — mint one with it ticked |
| `person_not_found` | 404 | No person with this id in this app and environment — ids come from `verifySession` or the dashboard |
| `invalid_amount` | 400 | `amount` outside 1..10,000 (or not a whole number) |
| `invalid_reason` | 400 | `reason` missing, not text, or over 200 chars |
| `invalid_key` | 400 | `key` not text, empty, or over 200 chars |
| `dedupe_conflict` | 409 | The `key` already names a different movement (another kind, or another person) — a key is one movement; reuse it only to retry that same one |
| `credits_ceiling` | 409 | A credit that would carry what the person holds (spendable and reserved) past 1,000,000,000 — nothing was added |


---

## The support Inbox — `gemmeinServer(sk).listInboxThreads` / `getInboxThread` / `replyInboxThread`

An agent on your own server runs support: it reads your app's support
conversations and answers inside them — exactly as your reply from the
dashboard's Inbox (same subject, threading, sender and template), to that
conversation's customer only. The key needs **"Read your customers' support
messages"** (`--access inbox:read`) to read and **"Reply to your customers'
support messages"** (`--access inbox:reply`) to reply. A Live key sees Live's
people's and strangers' conversations; a Development key only Development's
people's.

| Method | Signature | Returns |
|--------|-----------|---------|
| `listInboxThreads` | `(options?: { unanswered?: boolean; limit?: number })` | `Promise<{ threads: InboxThreadSummary[]; total: number; unanswered: number; capped: boolean }>` — unanswered first, then newest; 20 conversations unless you ask for more, and 50 the most one answer holds. Each: `{ id, customer, subject, state, unanswered, unread, lastMessageAt, label }` |
| `getInboxThread` | `(threadId: string)` | `Promise<{ thread; messages: InboxMessage[]; earlierMessages: number; aiMayReply: { ok, code?, message? } }>` — plain text, oldest first, the last 50 messages (8,000 characters each); `from` is `customer` · `you` · `your AI`; `automatic` says why a customer message reads as automatic. Reading never marks it read. `404 thread_not_found` |
| `replyInboxThread` | `(threadId: string, text: string)` | `Promise<{ message }>` — `201`; the message carries `sentBy: { via: "key", name, id }`. Refused with nothing sent: `409 inbox_unauthenticated` (their last message didn't pass DMARC — an AI replies only to senders whose email passes DMARC) · `409 inbox_auto_reply` (their last message was automatic) · `409 inbox_reply_cap` (3 AI replies in a row) · `409 inbox_unreadable` · `429 inbox_thread_limited` (10 a day per conversation) · `429 inbox_recipient_limited` (5 an hour per address) · `429 inbox_reply_limited` (60 an hour per key, 300 per app; `resetAt`) · `429 development_capped` · `404 thread_not_found` · `409 person_erased` / `address_suppressed` / `sender_domain_required` · `403 capability_required` · `400 invalid_input` (1–10,000 characters) |

| Swift | Signature | Returns |
|---|---|---|
| `listInboxThreads(unanswered:limit:)` | `func listInboxThreads(unanswered: Bool = false, limit: Int? = nil) async throws -> InboxThreadList` | `InboxThreadList { threads: [InboxThreadSummary], total: Int, unanswered: Int, capped: Bool }` |
| `getInboxThread(_:)` | `func getInboxThread(_ threadId: String) async throws -> InboxThread` | `InboxThread { thread, messages: [InboxMessage], earlierMessages: Int, aiMayReply: Bool, aiRefusalCode: String?, aiRefusalMessage: String? }` — flat fields where JS nests `aiMayReply: { ok, code, message }` |
| `replyInboxThread(_:text:)` | `@discardableResult func replyInboxThread(_ threadId: String, text: String) async throws -> InboxReplyResult` | `InboxReplyResult { messageId: String?, recorded: Bool }` |

---

## AI — `g.ai.run` / `g.ai.runText` / `g.ai.calls` (and the raw `g.ai.chat` / `g.ai.text`)

Your app talks to **OpenAI, Anthropic, Google or any OpenAI-compatible endpoint**
(OpenRouter, Mistral, Groq, DeepSeek, xAI and others — provider
`openai-compatible`, its answers in OpenAI's shape) through Gemmein, on the
**owner's own provider key**, which never reaches the browser, through a
**named AI tool whose definition lives on the server**: the
instructions (system prompt), the prompt template, the inputs it accepts,
the pinned model, the caps — beside the price in credits and the
entitlement gate. The app sends a **name and inputs**; the server composes
the provider request in the provider's own grammar, gates it, spends the
tool's credits, runs it and streams the answer back. A tool's price, gate
and implementation live under `ai.tools.<name>` in app.gemmein.json (or
are set by asking your AI), carried
to Development by `npx gemmein apply` — Live gets it when the app
goes live, and after that only with Live's own file (`npx gemmein apply --live`), on its own
browser approval. A tool declaration carries at least `label`, `provider`
and `credits` (its name is the key under `ai.tools`). **Unit prices (engine 0.12.0):** `credits` is the price per
`per` units of `unit` — `"unit": "call"` (per 1, every tool that existed) or
`"unit": "tokens"` (`per` 1,000 by default; 1..1,000,000). A per-token tool
RESERVES a ceiling before the call — the price of the request's bytes ÷ 3
(the instructions, the rendered prompt and the envelope) plus the output cap
(`bounds.maxOutputTokens`, 4,096 when unset) — and SETTLES at the provider's
usage, up to the ceiling, when the answer ends cleanly; what was not used
returns. An answer with no usage reported, a call the person abandons
mid-answer, and a stream that does not end cleanly all cost the ceiling; a
call abandoned before the provider answered costs the input estimate.
`x-gemmein-credits-remaining` on a per-token tool is the balance after the
reservation — a floor the settle raises. `credits_exhausted` on it says the
ceiling: "Deep Research needs up to 12 credits. You have 7." **Aliases:** `"alias":
"fast-text"` in place of `model` runs the tool on one of the app's model
aliases (`ai.aliases` in app.gemmein.json, one object of name → `{ provider,
model }`, applied beside the tools); the founder repoints the alias, every
tool on it follows. A tool names a model or an alias, never both. On every
`apply`, app.gemmein.json's implementation fields (`provider`, `model`, `alias`,
`kind`, `instructions`, `promptTemplate`, `inputs`, `bounds`) and its price/access
fields (`credits`, `unit`, `per`, `requires`), `label`, `recordCalls` and
`deleteInputAfterRun` apply (each key left out is its default, as the published
schema states it; keeping more of
a person's data is confirmed by name with `--loosen ai.tools.<name>.<key>`).
A tool's on/off switch is set on the dashboard, not in app.gemmein.json. In
Development, `npx gemmein pull` writes a tool that exists only in the cloud back
into app.gemmein.json; Live is never touched by a plain pull or apply — going
live carries it there, then `npx gemmein apply --live`. A tool's name is fixed once created.
Removing a tool is a step-up action, like removing a key.


**Swift.** `AiResponse` stands where JS returns the fetch `Response`, and
`run` / `runText` take the label **`inputs:`** —
`runText("summary", inputs: ["text": .string(body)])`.

| Swift | Signature | Returns |
|---|---|---|
| `run(_:inputs:stream:)` | `func run(_ tool: String, inputs: [String: JSONValue] = [:], stream: Bool = false) async throws -> AiResponse` | `AiResponse` — `stream` is a plain `Bool` argument, not an options object |
| `runText(_:inputs:)` | `func runText(_ tool: String, inputs: [String: JSONValue] = [:]) async throws -> String` | `String` — the label is **`inputs:`** |
| `upload(_:_:name:contentType:)` | `func upload(_ tool: String, _ data: Data, name: String = "audio", contentType: String = "") async throws -> UploadedFile` | `UploadedFile` — audio for a TRANSCRIBE tool only; pass `ref` as the tool's file input |
| `calls(limit:before:)` | `func calls(limit: Int? = nil, before: String? = nil) async throws -> AiCallPage` | `AiCallPage { calls: [AiCallRecord], nextCursor: String? }`; `AiCallRecord { id, tool, kind, provider, model, tokensIn, tokensOut, credits, outcome, refusalCode, latencyMs, answer, units, unitCount, createdAt }` — never the prompt |
| `chat(_:provider:tool:)` | `func chat(_ body: [String: JSONValue], provider: AiProvider? = nil, tool: String? = nil) async throws -> AiResponse` | `AiResponse` |
| `text(_:provider:tool:)` | `func text(_ body: [String: JSONValue], provider: AiProvider? = nil, tool: String? = nil) async throws -> String` | `String` |

`AiResponse` carries `status: Int`, `headers: [String: String]`, `ok: Bool`,
`creditsRemaining: Int?`, `refunded: Bool`, `tool: String?`, `isFake: Bool`,
`func data() async throws -> Data`, and two streams —
`func lines() -> AsyncThrowingStream<String, Error>` and
`func events() -> AsyncThrowingStream<String, Error>` (the SSE `data:`
payloads). `AiProvider` is `.openai`, `.anthropic`, `.google`.

**Raw calls are off by default.** `g.ai.chat(body)` — the browser sending
the provider's own request body — answers `403 raw_calls_off` unless the
owner sets `settings.ai.<provider>.rawCalls` to `true` in app.gemmein.json. Behind the switch, the raw route is what it always was: the body is
forwarded as sent (minus `provider`, and for Google minus `model` and
`stream`, which ride the URL), the provider's own status and bytes pass
straight back, a stream stays a stream, and a call that names no `tool`
runs as the **default tool** (one credit, the configured provider, any
allowed model). Both routes are for the browser
only: a server key is refused (`403 scope_denied`) — a server calls the
provider directly.

### Every call on `ai_calls`, and a tool's fields

**Every call lands on `ai_calls`**, the managed collection: who, which tool,
kind, provider, model, tokens in/out (when the provider said), credits, `units` and `unitCount` (what was metered — `tokens` and the count on a per-token tool, `call` and 1 otherwise; `null` before unit prices),
outcome, refusal code, latency, when. The **prompt and answer** ride the row
only when the owner switches *record calls* on for that tool — off by
default. A person reads their own (`g.ai.calls()`) with the answer and
**never the prompt** — the prompt is the tool's composed request (its
template or params, filled in), which only the owner reads, by app, in the
back office. Erasure removes a person's rows. An AI app or the CLI reads
Live's calls (`read ai_calls` with `env: "live"`, `npx gemmein read ai_calls
--live`) only under the Live-read grant's `logs` category, whose approval
says it includes AI call records, with their prompts and answers where a
tool's Record calls is on; prompts, answers and who called leave only while
"Customer details for AI assistants" is on.

| Method | Signature | Returns |
|--------|-----------|---------|
| `ai.run` | `(tool: string, inputs?: Record<string, string \| number \| boolean>, options?: { stream?: boolean; signal?: AbortSignal })` | `Promise<Response>` — the tool's provider's own answer, untouched (SSE when `stream`). A non-2xx from the provider is returned as-is; a Gemmein refusal throws `GemmeinError` |
| `ai.runText` | `(tool: string, inputs?: …, options?: { signal?: AbortSignal })` | `Promise<string>` — a non-stream run collected to one string, whichever provider answered; a provider's non-2xx throws `provider_error` |
| `ai.upload` | `(tool: string, file: File \| Blob \| { uri, name?, type?, size? }, options?: { name?: string; contentType?: string })` | `Promise<{ id, ref, contentType, sizeBytes }>` — audio (mp3, m4a, wav, webm, ogg, flac) for a TRANSCRIBE tool only, through the tool's own upload (`POST /ai/run/<tool>/upload`); the ref is sealed to the person and goes into `run(tool, { audio: ref })`; the cap is the tool's provider's (25 MB, 14 MB on Google), checked again at run time; `402 credits_exhausted` when the person cannot pay for one run; 60 an hour per person; an upload no run uses within 24 h is deleted |
| `ai.calls` | `(options?: { limit?: number; before?: string })` | `Promise<{ calls: AiCallRecord[]; nextCursor: string \| null }>` — the signed-in person's own calls, newest first |
| `ai.chat` | `(body: object, options?: { tool?: string; provider?: "openai" \| "anthropic" \| "google"; signal?: AbortSignal })` | `Promise<Response>` — RAW (needs the owner's switch): the fetch `Response`, untouched |
| `ai.text` | `(body: object, options?: { tool?: string; provider?: …; signal?: AbortSignal })` | `Promise<string>` — RAW, non-stream, one string |

- **The tool file.** `name` (the file name; fixed once created), `label`,
  `provider` (`openai` · `anthropic` · `google` · `replicate` · `fal` ·
  `assemblyai` · `deepgram` · `elevenlabs` · `runway` · `external` — your
  pipeline — a paid job on your server, AI or not — see **Runs → A pipeline** below), `model` (pin it —
  a composed call needs one; with none, the owner's first allowed model,
  else the provider's small default; `external` names none — no provider
  key, no alias, `model` is your own label or left out), `credits`,
  `requires`, `enabled`, `bounds` (on `external`,
  `bounds.deadlineMinutes` — see below), plus the implementation: `kind`
  (`chat`, the first, or `generate` · `transcribe` — **Runs**, below),
  `instructions` (the system turn, ≤ 20,000 chars — never leaves the
  server), `promptTemplate` (the user turn with `{{input}}` placeholders
  naming declared inputs; ≤ 20,000; absent = the inputs rendered one per
  line as `name: value`), `inputs` (≤ 20 of `{ name, type:
  text|number|boolean, required?, maxLength? }` — names 1–40 lowercase
  letters/digits/underscores, starting with a letter; a text input ≤ 4,000
  chars unless it says, ≤ 20,000), `recordCalls` (off by default). A tool
  with neither a template nor inputs composes nothing: `409 tool_incomplete`.
- **Priced or included.** `credits` is a whole
  number 1..10,000, or **0 only with `requires` set** — the tool costs
  nothing to whoever holds the access; the run or call is still metered
  and visible on the tool's page, only the charge is 0. `credits: 0` with
  no `requires` is refused at save: "a tool with no price must require
  access — set who can use it, or price it from 1 credit."
- **`requires`** — the plan or product NAMES that open the tool, at
  most 10, as app.gemmein.json writes them (`["Pro", "Max"]`): the person needs
  **any one** of them, so a Max plan may use a tool gated to Pro without a
  second grant. A key (`access:…`) or the default plan is refused; the
  engine stores the names as access keys, never written by hand.
  `403 entitlement_required` when none is held.
- **Inputs are checked by name** before any spend: an unknown input, a
  missing required one, a wrong type or a value over its cap is
  `400 invalid_inputs` — the message names the input and the rule. The run
  body is `{ inputs, stream? }` and at most 64 KB.

### A tool's file inputs, composition and refunds

- **File inputs — `accepts` (6 Oct 2026).** *What it is:* the kinds of
  file a person may hand a tool — `image`, `audio`, `video`, `document` —
  each a tick under `ai.tools.<name>` in app.gemmein.json (`"accepts": ["image",
  "document"]`), or asked of your AI. *What it does:* an input of
  `type: "file"` takes the ref an upload returned (`{ photo: upload.ref }`)
  — a file the person already uploaded to any collection, sealed, theirs.
  The server checks the kind, the model and the size **before anything is
  spent**, then hands the file to the provider: a short-lived signed link
  the provider fetches (OpenAI images, Anthropic, Replicate, fal,
  AssemblyAI, Deepgram, ElevenLabs, Runway, your own pipeline), the bytes
  inline when small (OpenAI audio, OpenAI transcription), or — Gemini,
  above 14 MB — streamed from storage into Gemini's Files API. Big files
  are never held in Gemmein's memory. *What it does NOT do:* it never
  sends a public URL, never extends a link past the call, never converts
  a file (a PDF stays a PDF; OpenAI chat audio must already be mp3 or
  wav), and never changes the tool's price. *Needs something else when:*
  a tick is only offered where the provider + model reads that kind —
  Gemini 1.5 / 2.x / 3.x: image, audio, video, PDF · OpenAI: image
  (gpt-4o, gpt-4.1, gpt-5, o1 / o3 / o4-mini), audio (gpt-4o-audio models;
  transcription: whisper-1, gpt-4o-transcribe) · Anthropic: image (Claude 3
  and later), PDF (Claude 3.5 Sonnet and later) · AssemblyAI · Deepgram ·
  ElevenLabs Scribe: audio, video · Replicate · fal: image, audio, video ·
  Runway: image · your own pipeline (`external`): all four. `npx gemmein check`
  refuses a tick the model doesn't take, naming the
  models that do (the same offline validator either way). Limits: the platform's max per file (video 500 MB, audio
  100 MB, images and documents 25 MB) and the provider's own; `inputMaxMb`
  (`{ "video": 200 }`) only ever tightens them. A chat tool ticks nothing
  until you tick it; a tool from before ticks keeps exactly what it took.
  `inputMaxMb` is config only — the dashboard shows no size field. Video
  inputs can cost more on your own provider key. A tool that ticks any kind
  is priced **per run**: a flat credit price per call, held and charged as
  that price alone — a file's size never changes it. A **per-token** tool
  with a tick is refused by `npx gemmein check`/`apply`,
  `/manage` and the dashboard: "A tool that takes files is priced per run — set a credit
  price per call, and lower its file size limit if you want to cap your
  cost." Text-only tools keep per-token pricing.
  With ticks set, a file input takes only a Gemmein file ref — a raw URL
  is refused (`400 invalid_inputs`); a tool without ticks keeps taking an
  https URL on a job tool. *Example:* `{ "kind": "chat", "provider":
  "google", "model": "gemini-2.5-flash", "accepts": ["image", "video"],
  "inputs": [{ "name": "clip", "type": "file", "required": true }] }` →
  `g.ai.run("describe-clip", { clip: upload.ref })`. *What happens if…*
  the file is a kind the tool doesn't tick → `400 input_not_accepted`
  (names the kinds it takes) · the tool's model can't read that kind (an
  alias repointed) → `409 input_not_supported` · the file is over the
  least of the three maxes → `413 input_too_large` (names the max) · the
  ref is sealed and not this person's, or was deleted → `400
  invalid_inputs` "file not found" · the provider refuses the file → a
  chat call answers `502 input_rejected` (nothing spent); a run fails
  with the provider's sentence and its hold is released · the person
  already has a large file streaming to the provider → `429 input_busy`
  on a chat call (one at a time per person); a run waits and retries ·
  the person can't cover the files' price on a per-token tool → `402
  credits_exhausted`, before any file is read.
- **Composition** per provider: OpenAI `messages` (system + user),
  `max_completion_tokens`; Anthropic `system` + `messages`, `max_tokens`;
  Google `systemInstruction` + `contents`, `generationConfig.maxOutputTokens`.
  The output ceiling is `bounds.maxOutputTokens` or 4,096 — a composed
  call is never "as long as the model likes". `bounds.stream: false`
  forces a non-stream answer.

- `tool` names an `ai_tools` row by its slug; omit it for the default tool.
  An unknown name is `404 unknown_tool`; a tool the owner switched off is
  `403 tool_disabled`; a tool gated with `requires` refuses a person who
  lacks that entitlement with `403 entitlement_required` (the message names
  the plan or product). A tool with a pinned `model` refuses a body that
  sets one with `403 model_pinned`; a tool with no pinned model follows the
  allowlist rule below. A tool's own `bounds.maxBodyBytes` (≤ 262,144)
  replaces the default 256 KB cap. `bounds.maxOutputTokens` is a ceiling: a
  larger or absent value in the body becomes the bound; a smaller one stays.
  It reaches the provider as ONE field, never two: the ceiling is written
  onto the field the body already used, and a second spelling of the same
  ceiling is folded away, so a browser cannot buy more output by naming the
  field the route was not watching. A body that names none is sent the
  current field — `max_completion_tokens` on OpenAI, `max_tokens` on
  Anthropic, `generationConfig.maxOutputTokens` on Google.
- `body` is exactly what the provider documents for its chat endpoint —
  OpenAI chat completions, Anthropic messages, Google generateContent. Its
  `model` field, when present, must match `^[A-Za-z0-9._:-]{1,80}$`; Google
  needs it (it rides the URL); when the owner lists allowed models (up to
  20 — the AI page's test call uses the first), any other answers
  `403 model_not_allowed`.
- `provider` is optional when one key is configured and required when more
  than one is (`400 provider_required`); a named tool fixes its own
  provider, and a `provider` in the body or `?provider=` that disagrees with
  it is `400 invalid_body`. No key at all is `409 ai_not_configured`.
  `?provider=` and `?stream=1` on the URL do what the body fields do.
- Response headers from Gemmein. `x-gemmein-credits-remaining` (the balance
  after this call) rides every answer that passed the spend.
  `x-gemmein-credit` reads `refunded`, and is there only when the credits
  came back. `x-gemmein-ai` reads `fake`, and is there only on the local
  engine's rehearsal answer. `x-gemmein-tool` names the tool; absent on the
  implicit default.
- **The refund rule.** The tool's credits are refunded only when the
  provider fails before its first byte (a non-2xx, or
  `502 provider_unreachable`). A stream that dies after the first byte is
  not refunded; hanging up early does not refund. A provider that echoes
  the key in a refusal reaches the app as `***<hint>`.
- Limits: 20 calls per person per minute (`429 ai_capped`, `resetAt`), 256 KB
  body by default (`413 payload_too_large`, unless a tool sets a smaller
  `bounds.maxBodyBytes`) nested at most 32 levels (`400 invalid_body`),
  170 s in all and, on a stream, 10 s to the first response headers. A
  tool's `credits` are 1–10,000; `bounds.maxOutputTokens` is 1–100,000,
  4,096 when the tool sets none. Every
  `/ai/chat` call counts toward the app's `api_requests` ceiling like any other
  request.

```ts
// app.gemmein.json — ai.tools.deep-research
// { "label": "Deep Research", "provider": "openai", "model": "gpt-4o", "credits": 20,
//   "requires": "access:pro-max",
//   "instructions": "You are a careful research assistant. Answer with sources.",
//   "promptTemplate": "Research this for a {{audience}} reader:\n\n{{question}}",
//   "inputs": [{ "name": "question", "type": "text", "required": true, "maxLength": 2000 },
//              { "name": "audience", "type": "text" }],
//   "bounds": { "maxOutputTokens": 4000 } }

const res = await g.ai.run("deep-research", { question: text, audience: "beginner" }, { stream: true })
for await (const chunk of res.body) render(chunk)      // the provider's SSE, byte for byte

const answer = await g.ai.runText("deep-research", { question: text })
const { calls } = await g.ai.calls()                     // the person's own history

// RAW — only behind the owner's "raw calls" switch for that provider key:
const raw = await g.ai.chat({ model: "gpt-4o-mini", stream: true, messages: [{ role: "user", content: text }] })
```

| code | status | meaning · do |
|------|--------|--------------|
| `raw_calls_off` | 403 | The browser may not compose provider requests for this provider — call a named tool with `g.ai.run`, or the owner sets `settings.ai.<provider>.rawCalls` to `true` in app.gemmein.json |
| `invalid_inputs` | 400 | An input is unknown, missing, the wrong type or over its cap — the message names it |
| `input_not_accepted` | 400 | The file is a kind the tool doesn't tick (or a type its provider can't read) — the message names what it takes |
| `input_too_large` | 413 | The file is over the least of the platform's, the provider's and the tool's max — the message names the max |
| `input_not_supported` | 409 | The tool's model can't read that kind of file — the owner picks a model that does in app.gemmein.json (or asks the AI) |
| `input_rejected` | 502 | The provider refused the file before answering — nothing was spent; check the file, or retry |
| `input_busy` | 429 | This person already has a large file on its way to the provider — retry when it finishes |
| `tool_incomplete` | 409 | The tool composes nothing (no template, no inputs) — give it one; the owner's or the file's fix |
| `unknown_tool` | 404 | No AI tool by this name in this environment — check the slug or the environment |
| `tool_disabled` | 403 | The owner switched this tool off — turn it on, or use another |
| `entitlement_required` | 403 | The tool's `requires` names a plan or product this person lacks — the message names it |
| `model_pinned` | 403 | This tool's model is fixed — leave `model` out of the body |
| `too_many_tools` | 409 | This environment already holds 150 AI tools — delete one before adding another |
| `invalid_tool` | 400 | Creating or updating a tool with a bad field — the message names which one and its rule |
| `credits_exhausted` | 402 | The person's balance is below the tool's price — the message names the tool, the price and the balance ("Deep Research costs 20 credits. You have 7.", singular for 1). Show the pack |
| `ai_not_configured` | 409 | No provider key on this app and environment — the owner pastes one on the AI page. A tool can be defined before its key exists; it runs the moment the key is pasted, and the console shows it as waiting on one until then |
| `provider_required` | 400 | More than one provider key is set — pass `provider` |
| `model_not_allowed` | 403 | The owner's allowlist names the models this app may call; the message lists them (only for a tool with no pinned model) |
| `ai_capped` | 429 | 20 calls per person per minute — wait for `resetAt` |
| `payload_too_large` | 413 | The body is over the cap (256 KB, or the tool's own `bounds.maxBodyBytes`) — shorten the conversation you send |
| `invalid_body` | 400 | The body must be the provider's JSON request object, nested at most 32 levels; or a named tool's own provider was contradicted |
| `session_required` | 401 | No signed-in person — sign in first |
| `scope_denied` | 403 | A secret key called the route — the route is for the browser; a server calls the provider directly |
| `provider_unreachable` | 502 | The provider did not answer before the first byte — nothing was charged (the tool's credits are refunded); retry |
| `provider_error` | the provider's | `g.ai.text` and `g.ai.runText` (client-side): the provider's own non-2xx, its message in `err.message` |
| `invalid_response` | 0 (client-side) | `g.ai.text` and `g.ai.runText`: a non-stream answer with no text to lift out — for a streaming body read the stream with `g.ai.chat` or `g.ai.run` |
| `ai_test_capped` | 429 | The AI page's test call — one a minute per app |

The owner's Usage page
counts AI calls for the last 30 days: spent by the customers' credits, priced
by the provider — Gemmein meters the calls, the provider bills the tokens.

---

## Runs — `g.runs`

A **job tool** answers with a **run**, not an answer. Its `kind` is
`generate` (an image, video or audio OUT) or `transcribe` (audio IN, text
out), on any provider whose key sells that kind — or `external`, your own
pipeline (below). **A provider serves every kind its key sells:**

| provider | chat | generate | transcribe | the models that name what they make |
|---|---|---|---|---|
| openai | yes | images (`gpt-image-1`), speech (`gpt-4o-mini-tts`), video (`sora-2`, async) | `whisper-1`, `gpt-4o-transcribe` | one key row serves all of it |
| google | yes | images (`imagen-4.0-generate-001`), video (`veo-3.0-generate-001`, async) | `gemini-2.5-flash` (audio in) | Gemini speech is not in this release |
| anthropic | yes | — | — | Claude reads files; it generates none |
| deepgram | — | — | `nova-3` | transcription only |
| replicate · fal | — | any model they host | any model they host | `owner/name`, `fal-ai/…` |
| assemblyai | — | — | yes | |
| elevenlabs | — | speech | `scribe_v2` | |
| runway | — | video (`gen4_turbo`, `gen4.5`) | — | |
| external | — | yes | yes | a pipeline (a paid job on your server, AI or not), no automation involved — it submits itself |

A tool whose provider does not serve its kind is refused at save with the
kind's sentence; on OpenAI and Google the model names what it makes
(`gpt-image-*`, `*-tts`, `whisper-*` or `*-transcribe`, `sora-*`; `imagen-*`,
`veo-*`, `gemini-*`), and that must match the tool's kind, refused at save
otherwise (a tool on an alias is checked when the alias resolves). A key's
model allowlist, when set, governs every kind on that key. **What is
metered is what is charged, and nothing metered charges the hold:** a
provider that reports no count for the tool's unit (gpt-4o-transcribe
reports no seconds; a Sora answer without `seconds`) settles the run at its
ceiling — so price such a tool per call or per character (the validator
refuses `seconds` on the OpenAI models that report none). A video tool
whose params ask for more seconds than `bounds.maxUnits` is refused at
save. The app
calls the same route as a chat tool — `POST /ai/run/<tool>` — and gets
**202 and a `Run`** at once: the provider has the job, Gemmein drives it to
its end, and the outputs land as **sealed files on the person** (the same
refs `g.files` reads). `g.ai.run(tool)` on a job tool returns that 202
`Response` whose body is `{ run }`; `g.runs.start` is the same call typed.

**Credits are reserved, then settled.** When the run is created the tool's
**ceiling** is held — `credits × ceil(bounds.maxUnits / per)`, or the
tool's price on a per-run tool — and `credits_exhausted` names it ("Deep
Research needs up to 12 credits. You have 7."). When the run ends the hold
**settles at what the provider metered**, up to the ceiling; what was not
used returns. A run that **fails** or is **cancelled** releases the hold. A
run that passes its **60-minute deadline** expires and releases. `reserved`
on the run is the hold; `charged` is the cost once ended (null while open).
`g.credits.balance()` carries the sum of open holds as `reserved`.

**The five statuses.** `queued` — created, the reservation taken, the
provider not yet asked · `running` — the provider has it; `progress` is
0..100 when the provider says · `succeeded` — ended well; `result` is set ·
`failed` — the provider or the sweep gave up; `error` says why; the hold is
released · `cancelled` — `g.runs.cancel` ended it; the hold is released.
Plus the timeout: `expired` — 60 minutes passed with no end; `error` says
so; the hold is released. `result` is null until `succeeded`, then
`{ files: [{ ref, contentType, sizeBytes, url, urlExpiresAt }], text }`.

**The file law.** A result file's `url` is a short-lived signed URL minted
for **that answer**; neither the ref nor the URL is proof of access. When
it lapses (`urlExpiresAt`), call `g.runs.get(id)` again for a fresh one — the
`ref` is what stays, and what `g.files` reads.

**A pipeline — a paid job on your server, AI or not** (job 3 of **Automations →
The three jobs**). When your own server does
work you charge for, it is a pipeline: Gemmein holds the price, sends the run
to your server, your server does the work and reports the units it used at
`/complete`, and the charge is settled — never above the hold. A pipeline is
configured as a tool whose `provider` is `external`: it names a **URL** —
your own compute — and runs on it as a PROVIDER, not a relay-carried hand-off: no provider key
(the key page refuses `external`), no alias, `model` your own label or
nothing. Starting a run makes the runs runner POST it straight to that
URL, signed, on the runner's own retry ladder — exactly as a job goes to
Replicate. **No automation row exists for a pipeline, ever.** Founder contract,
in full: give us a URL; we send the run, you send the answer; everything
else is optional.

An agent system behind that URL — a LangGraph graph, a CrewAI crew, a
multi-agent loop, a human in the middle, anything — is **one tool, one
run, one price**: Gemmein hands it the run signed (the person, the
inputs, a credit ceiling, a deadline up to 24 hours), the agent works on
its own compute, posts progress if it likes, and completes with text,
files and data that land in the person's files at what was metered.

- **Set up.** `url` (https only; `http://` to localhost only on the local
  rail — the same URL law `call_url` uses) and a signing secret, minted
  server-side on create (`aisk_…`), shown once, rotatable — never returned
  by a plain read. A start with no `url` answers `409 tool_incomplete`
  ("… names no URL — set where it runs") before any credit moves.
  `bounds.deadlineMinutes` (1..1440, default 60) — an `external` tool alone
  may set it — is how long a run may take before it expires.
- **The hand-off.** One signed POST (header and algorithm exactly as
  `call_url`'s, below, with the tool's own secret):
  ```jsonc
  {
    "run": { "id": "run_…", "tool": "poster", "kind": "generate", "units": "images", "reserved": 8, "createdAt": "…" },
    "params": { "prompt": "…" },       // sealed file inputs arrive as short-lived signed URLs
    "person": { "id": "usr_…", "email": "…" },
    "deadline": "…",
    "complete": { "url": "https://api.gemmein.com/runs/<app>/<env>/<id>/complete", "token": "…", "expiresAt": "<the deadline>" },
    "progress": { "url": "https://api.gemmein.com/runs/<app>/<env>/<id>/progress" },
    "fail": { "url": "https://api.gemmein.com/runs/<app>/<env>/<id>/fail" }
  }
  ```
  A 2xx **acknowledges** — the run is `running` from then, and the runner
  sends nothing more until your pipeline answers. Non-2xx, a timeout or no
  connection rides the retry ladder until the deadline, re-posting the
  same body; a 4xx other than 408/429 is terminal — "your pipeline refused
  the hand-off (http …)", the run `failed`, the hold released. Your
  pipeline dedupes re-deliveries on `run.id`.
- **The two required calls**, the token as `Authorization: Bearer <token>`,
  120 calls a minute from the same address:

  | call | body | answers |
  |---|---|---|
  | `POST …/complete` | `{ "units"?: n, "files"?: [{ "url": "https://…", "contentType"?: "…" }], "text"?: "…", "data"?: any }`, ≤ 64 KB | `200 { run }` — `succeeded`, settled at `units` (up to 10 files copied into the person's sealed files; `data` returned exactly as sent) |
  | `POST …/fail` | `{ "error"?: "…" }`, ≤ 2,000 characters | `200 { run }` — `failed`, the hold returned |

  Ending the run spends the token: a second `complete`, a `complete` after
  `fail`, or a call past the deadline answers `409 run_ended`.
- **`/progress` is optional** — the same token, non-spending, never takes
  the lease, callable any number of times: `{ "progress": 0..100, "note"?: "≤200 chars" }`
  → `200 { run }`, `run.progress` updated. `g.runs.watch`'s `onUpdate` sees
  it.
- **The helper does all of this.** `g.pipelines.handle(secret, fn, options?)`
  (below) verifies the signature, acknowledges, runs `fn`, and calls
  `/complete` or `/fail` for you.

```ts
// your-pipeline/route.ts — Vercel, Cloudflare Workers, Deno, Bun, Node 18+
export default g.pipelines.handle(process.env.PIPELINE_SECRET!, async (run, { progress }) => {
  await progress(50, "half way");
  return { text: `made: ${run.params.prompt}` };
});
```

Refused addresses (at save, and on every attempt) name the rule:
`https_only`, `ip_literal`, `own_host`, `unresolvable`, `private_address`.
**Chaining a run from an event.** A `run_started` automation
(`{ "kind": "run_started", "tool": "poster" }`) fires once a run starts on
that tool — react-only, never a hand-off obligation — so `email_person`
("your poster is on its way") or a `start_run` action chaining the next
tool for the same person may sit on it. This is how an agent runs one hop
at a time, in a sequence your app composes — Gemmein owns no graph of its
own and runs none of the agent's code. See the Automations section below: **`run_started`** and
**Actions → `start_run`**.

| Method | Signature | Returns |
|--------|-----------|---------|
| `runs.start` | `(tool: string, inputs?: Record<string, string \| number \| boolean>, options?: { key?: string; signal?: AbortSignal })` | `Promise<Run>` — the run as created (202): `queued`, the ceiling reserved. `key` (1–80 chars, no control characters) is your own dedupe key — a second start of the same tool with the same key answers the SAME run (its `id` says so) |
| `runs.get` | `(id: string)` | `Promise<Run>` — the run now; `result` once `succeeded`, its file URLs minted for this answer |
| `runs.list` | `(options?: { since?: string \| Date; limit?: number })` | `Promise<Run[]>` — the signed-in person's own runs, newest first; `since` = runs updated after that instant; `limit` 1..200 |
| `runs.cancel` | `(id: string)` | `Promise<Run>` — status `cancelled`, the reservation released |
| `runs.watch` | `(id: string, options?: { onUpdate?: (run: Run) => void; signal?: AbortSignal; intervalMs?: number })` | `Promise<Run>` — polls `get` from 2 s, backing off ×1.5 to 10 s (or a fixed `intervalMs`); `onUpdate` on every change of `updatedAt`; resolves on `succeeded` · `failed` · `cancelled` · `expired`; an aborted `signal` rejects `aborted` (status 0) |

```ts
const run = await g.runs.start("poster", { prompt: "a lighthouse at dusk" });
const done = await g.runs.watch(run.id, { onUpdate: (r) => setProgress(r.progress) });
if (done.status === "succeeded") img.src = done.result!.files[0]!.url!;
```

| code | status | meaning · do |
|------|--------|--------------|
| `runs_capped` | 429 | 10 open runs per person — wait for one to end, or cancel one |
| `credits_exhausted` | 402 | The balance is below the tool's ceiling — the message names the ceiling and the balance. Show the pack |
| `unknown_run` | 404 | No run by this id on this person |
| `run_ended` | 409 | `cancel` on a run that already ended — read its status |
| `session_required` | 401 | No signed-in person — sign in first |
| `scope_denied` | 403 | A secret key called the route — runs are the person's, from the browser |
| `aborted` | 0 (client-side) | `runs.watch`: the `signal` fired |

`start` also meets every refusal `g.ai.run` does for the tool itself —
`unknown_tool`, `tool_disabled`, `entitlement_required`, `invalid_inputs`,
`ai_not_configured`, `payload_too_large`, `ai_capped`.

**Swift.** `g.runs` names the same five methods. `watch` takes a trailing
`onUpdate` closure, and cancelling the calling `Task` stands where JS aborts a
`signal`: it throws `GemmeinError` `aborted` with status 0.

| Swift | Signature | Returns |
|---|---|---|
| `start(_:inputs:key:)` | `func start(_ tool: String, inputs: [String: JSONValue] = [:], key: String? = nil) async throws -> Run` | `Run` — the label is **`inputs:`**, as on `g.ai.run` |
| `get(_:)` | `func get(_ id: String) async throws -> Run` | `Run` |
| `list(since:limit:)` | `func list(since: String? = nil, limit: Int? = nil) async throws -> [Run]` | `[Run]` |
| `list(since:limit:)` with a `Date` | `func list(since: Date, limit: Int? = nil) async throws -> [Run]` | `[Run]` — sends the same ISO 8601 instant JS's `toISOString()` writes |
| `watch(_:intervalMs:onUpdate:)` | `func watch(_ id: String, intervalMs: Int? = nil, onUpdate: (@Sendable (Run) -> Void)? = nil) async throws -> Run` | `Run`, once ended — the same 2 s start, ×1.5 backoff and 10 s ceiling |
| `cancel(_:)` | `func cancel(_ id: String) async throws -> Run` | `Run` |

`Run` has the JS fields. `status` is a `RunStatus` (`.queued`, `.running`,
`.succeeded`, `.failed`, `.cancelled`, `.expired`, `.other(String)`, with
`isEnded`); `result` is a `RunResult { files: [RunResultFile], text: String? }`;
`data` is a `JSONValue?`; `handoff` is a `RunHandoff?`. A status a newer engine
adds arrives as `.other(String)`, so a `switch` on `RunStatus` needs a
`default`.

```swift
let run = try await g.runs.start("poster", inputs: ["prompt": "a lighthouse at dusk"])
let done = try await g.runs.watch(run.id) { r in Task { @MainActor in progress = r.progress ?? 0 } }
if done.status == .succeeded, let url = done.result?.files.first?.url { show(url) }
```

| code (the `/complete` · `/fail` · `/progress` calls) | status | meaning |
|---|---|---|
| `token_required` | 401 | No `Authorization: Bearer <token>` — the token came with the hand-off |
| `token_invalid` | 401 | The token does not match this run — or there is no run by this id (the same answer either way) |
| `run_ended` | 409 | The run already ended — cancelled, expired, or completed once |
| `run_busy` | 409 | A completion of this run is already in progress — wait for its answer, up to five minutes if that call was lost |
| `not_external` | 409 | A Gemmein-executed run completes on its own, never by a call |
| `invalid_body` | 400 | Not the call's JSON object — the message names the field |
| `payload_too_large` | 413 | Over the call's own cap — `/complete`/`/fail` 64 KB, `/progress` 4 KB |
| `hook_capped` | 429 | 120 calls a minute from the same address |

### Pipelines — `g.pipelines`

The receiving end of a tool on provider `external`: turns the hand-off,
the signature check and the two required calls into one call. Node-first,
but a plain Fetch-API function — the SAME function runs on Vercel,
Cloudflare Workers, Deno, Bun and Node 18+, with no host-specific code of
its own. What changes per host is `options.waitUntil` (below) — pass your
host's own keep-alive hook and the function is unmodified; skip it on a
host that freezes after the response and `fn`'s progress and completion
are lost silently. Standalone (no `apiUrl`, no session, no app key) — the
tool's own signing secret is the only credential it needs, so it is
exported at the top level rather than hung off `Gemmein` or
`GemmeinServer`.

| Method | Signature | Returns |
|--------|-----------|---------|
| `pipelines.handle` | `(secret: string, fn: (run: PipelineRun, ctx: { progress: (percent: number, note?: string) => Promise<void> }) => Promise<PipelineResult>, options?: { waitUntil?: (p: Promise<unknown>) => void; toleranceSeconds?: number })` | `(request: Request) => Promise<Response>` — a Fetch-API handler: verifies `x-gemmein-signature` (401 `bad_signature` on a bad or stale one, `fn` never reached), answers `200 { received: true }`, then runs `fn` in the background and POSTs its return to `/complete` (a thrown error's `message` to `/fail`) with the hand-off's token. Re-delivered hand-offs (same `run.id`) run `fn` once |

```ts
export default g.pipelines.handle(process.env.PIPELINE_SECRET!, async (run, { progress }) => {
  await progress(50, "half way");
  return { text: `made: ${run.params.prompt}` };
});
```

`PipelineRun` is `{ id, tool, kind, units, reserved, createdAt, params, person: { id, email }, deadline }`
— the hand-off's `run` and `params`, typed. `PipelineResult` is
`{ text?, files?: { url, contentType? }[], data?, units? }` — exactly
`/complete`'s body.

`options.waitUntil` — there is no way for `handle` to detect from inside
itself whether its host will freeze the process the instant the response
returns, so this is a rule, not something the helper checks for you:

| Host | Pass |
|------|------|
| Cloudflare Workers | `ctx.waitUntil` (your `fetch` handler's `ExecutionContext.waitUntil`) |
| Vercel, Node-runtime functions (the default for API routes / route handlers) | `after` from `next/server` (`waitUntil: (p) => after(p)`), or `waitUntil` from `@vercel/functions` outside Next.js — a Node-runtime function can be frozen right after the response, same as an edge worker |
| Vercel, Edge runtime | the edge `waitUntil` your handler is given — same shape as Cloudflare's |
| A long-lived Node/Bun/Deno process (not serverless) | nothing — the background run is a detached promise, kept alive by the event loop until it settles |

Skipping the hook on a host that needs one is silent: no error, no signal
— `fn` just never reaches `/complete` or `/fail`. `options.toleranceSeconds`
(default 300 — the same default the engine's own receiver verification
uses) widens the signature's timestamp window for clock drift you cannot
otherwise fix.

---

## Server gate — `gemmeinServer(sk).verifySession` / `holdings` / `grantAccess` / `revokeAccess` / `invitePerson`

This function is your own server code, running on your own host — Vercel, a
VPS, a cron box, anywhere. It asks Gemmein the only three questions it has:
*who is this person, what do they hold, change what they hold* — and, when
the person has never signed in, it can create them by email first.

| Method | Signature | Returns |
|--------|-----------|---------|
| `verifySession` | `(token)` | `Promise<{ ok: true, person: { id, email, role }, holdings: Holdings }>` — the browser's session token in, identity **and** holdings out. Needs no capability on the key (the caller already holds the person's token) and never touches the session: no extension, no last-seen |
| `holdings` | `(personId)` | `Promise<{ ok: true, person: { id, email, role, suspended }, holdings: Holdings }>` — for the paths with no token in hand. A **suspended** person is returned, flagged `suspended: true`, with their holdings; `verifySession` refuses them |
| `grantAccess` | `(personId, { entitlement, source?, expiresAt?, reason? })` | `Promise<{ ok: true, grant: Grant, holdings: Holdings }>` (201) — `holdings` is the state **after**; the owner's audit row carries before→after and the key's name |
| `revokeAccess` | `(personId, grantId, { reason? }?)` | `Promise<{ ok: true, grant: Grant, holdings: Holdings }>` — the returned grant carries `revokedAt` |
| `invitePerson` | `(email)` | `Promise<{ person: InvitedPerson, created: boolean }>` — create a person by email **before they sign in** (201 `created: true`), or find them (200 `created: false`); idempotent, case-insensitive, one id. `InvitedPerson = { id, email, role, invited, suspended }` — `invited` stays true until their first sign-in; a suspended person is returned flagged. The one server call that takes an email |
| `notify` | `(personId, { subject, text, kind?, key? })` | `Promise<{ sent, deduped?, recorded?, id, threadId, replyRail? }>` — email one of your verified people by id; see **Notify** above |
| `spendCredits` | `(personId, { amount?, reason, key? })` | `Promise<{ ok, spent, deduped, balance: { before, after }, event }>` — one conditional decrement, floored at zero; see **Credits** above |
| `collection<T>(name).get / .list / .update / .create / .delete` | `(as the browser client)` — `update(id, data, { published?, ifVersion? })` (approve a draft: `update(id, {}, { published: true })`), plus `create(data, { for?, from?, key?, published? })` and `delete(id)`; `get`/`create`/`update` → `GemmeinRecord<T>`, `list` → `ListResult<T>` | scoped per collection on the key — "reads only" or "reads and writes" (create, update, under any rule), "deletes too" its own tick; a full key reaches every collection; whose record a create makes is `{ for }` / `{ from, for }` per rule (see **Secret keys** in llms.txt); no auth access; see **Setup** |
| `testSession` | `(email)` | `Promise<{ token, expiresAt, user }>` — development only; `sk_live` throws `test_session_forbidden_live`; see **Reaffirm** below |


**Swift.** `GemmeinServer` ships in the Swift package for Swift that runs on a
server. It takes a secret key, and a secret key never belongs in an app bundle
— `Gemmein` refuses one.

| Swift | Signature | Returns |
|---|---|---|
| `verifySession(_:)` | `func verifySession(_ token: String) async throws -> PersonHoldings` | `PersonHoldings { person: GatePerson, holdings: Holdings }` — no `ok` field; a refusal throws |
| `holdings(_:)` | `func holdings(_ personId: String) async throws -> PersonHoldings` | `PersonHoldings` |
| `grantAccess(_:entitlement:source:expiresAt:reason:)` | `@discardableResult func grantAccess(_ personId: String, entitlement: String, source: ManualGrantSource? = nil, expiresAt: String? = nil, reason: String? = nil) async throws -> GrantResult` | `GrantResult { grant: Grant, holdings: Holdings }` |
| `revokeAccess(_:_:reason:)` | `@discardableResult func revokeAccess(_ personId: String, grantId: String, reason: String? = nil) async throws -> GrantResult` | `GrantResult` |
| `invitePerson(_:)` | `func invitePerson(_ email: String) async throws -> InviteResult` | `InviteResult { person: GatePerson, created: Bool }` |
| `notify(_:subject:text:kind:key:)` | `@discardableResult func notify(_ personId: String, subject: String, text: String, kind: NotifyKind? = nil, key: String? = nil) async throws -> NotifyResult` | `NotifyResult { sent: Bool, deduped: Bool?, id: String?, threadId: String?, replyRail: Bool?, recorded: Bool? }` — `subject` and `text` are required labels, not an options object |
| `spendCredits(_:amount:reason:key:)` | see **Credits** above | `SpendCreditsResult` |
| `collection(_:)` | `func collection(_ name: String) throws -> ServerCollectionClient` | `ServerCollectionClient` — `func get(_ id: String) async throws -> GemmeinRecord`, `func list(_ options: ListOptions = ListOptions()) async throws -> ListResult`, `@discardableResult func update(_ id: String, _ data: [String: JSONValue], published: Bool? = nil, ifVersion: Int? = nil, showFrom: ShowBound? = nil, showUntil: ShowBound? = nil, visibility: RecordVisibility? = nil) async throws -> GemmeinRecord`, `@discardableResult func create(_ data: [String: JSONValue], for person: String? = nil, from author: String? = nil, key: String? = nil, published: Bool? = nil, showFrom: Date? = nil, showUntil: Date? = nil, visibility: RecordVisibility? = nil) async throws -> GemmeinRecord`, `@discardableResult func create(_ data: [String: JSONValue], for recipients: [String], from author: String? = nil, key: String? = nil, showFrom: Date? = nil, showUntil: Date? = nil) async throws -> GemmeinRecord` (a direct record to up to 20 people), `func delete(_ id: String) async throws` |
| `testSession(_:)` | `func testSession(_ email: String) async throws -> AuthSession` | `AuthSession` — development only |

`GatePerson { id: String, email: String, role: String, suspended: Bool?, invited: Bool? }`,
`Holdings { access: [String], grants: [Grant], credits: Int? }` — a bare `Int?`
where JS nests `{ balance }`. `ManualGrantSource` is `.manual`, `.trial`,
`.promotion`, `.migration`; `NotifyKind` is `.event` or `.account`.

```ts
type Holdings = {
  access: string[]                 // the keys they hold NOW — ["access:pro"]
  grants: Grant[]                  // the LIVE grants behind them (revoked/expired are gone)
  credits: CreditBalance | null    // { balance, reserved, expiring } (engine 0.12.0+; { balance } alone from 0.8.0) — see Credits
}

type Grant = {
  id: string
  entitlement: string              // "access:<slug>" — the plan's or product's own key
  source: "subscription" | "purchase" | "manual" | "trial" | "promotion" | "migration" | "relay"
  startsAt: string
  expiresAt: string | null
  revokedAt?: string | null        // present on the grant revokeAccess returns
}
```

- **Pointing at a non-default server.** `gemmeinServer(sk, { apiUrl })` — the option
  is **`apiUrl`**. `baseUrl` is not an option name and is ignored in silence, so a
  test or E2E script that passes it runs against **production** without saying so.
- **One call per request.** `verifySession` answers identity *and* holdings
  together — don't call it twice, and don't cache the answer past the request.
- **Holdings, not billing.** The gate never returns subscription status,
  amounts, Stripe ids, or a grant's `sourceId` — the source **kind** only
  (`relay` is the kind an automation's `grant_access` writes; see
  **Automations**). Gate
  on what a person *holds*, never on what they pay. Person id, never an email.
- **Four capabilities, ticked by the human.** `verifySession` needs none.
  `holdings` needs **"Look up a person's access by id"**; `grantAccess` and
  `revokeAccess` need **"Grant and revoke access"**; `invitePerson` needs
  **"Create a person by email before they sign in"**; `spendCredits` needs
  **"Spend a person's credits"** — plain-English checkboxes the owner ticks
  when minting the key. Existing keys have all four off, so nothing in
  production changes.
- **The invite.** `invitePerson(email)` is how your server addresses
  someone who has never signed in — the envelope, the invoice, the client
  portal, the booking-winner email: create the person, hand them the file,
  address the record, notify them; their first sign-in lands on a ready
  account. The address is trimmed and lowercased; the person's row shows
  "Invited · hasn't signed in yet" in the owner's dashboard until they sign
  in, and is not counted in the app's active people before then. 500 invite calls per
  app per day — a fetch of an existing person is a call too.
- **Manual sources only.** `source` ∈ `manual | trial | promotion | migration`
  (default `manual`). Purchases and subscriptions come from the built-in Stripe
  path; a payment from any other provider that signs its webhooks drives access
  through an automation (source `relay`). A key cannot mint paid access. A key *may* end a payment-made grant (the same as the
  dashboard's "end this access"); the payment itself is untouched.
- **One grant, one reason.** `reason` (≤ 200 chars) is what the owner reads in
  their logs and is never edited. `sourceId` is minted per call, so two calls
  make two grants — call it once and keep your own retry key.
- **Nothing silent, within a stated bound.** Every `/server/*` call a **resolved
  secret key** makes, ok or refused, lands in that key's usage ledger — the owner
  reads the summary on their API keys page and the full day × route × outcome table in
  the key's own room. A rejected or publishable (`pk_`) key can't be attributed to a
  key row, so its refusal reaches only the request log. Refusals also write one audit
  row per key, route and code each hour (exact counts stay in the ledger); grants and
  revokes write full before→after rows, attributed to the key by name. A refusal
  counts as *use*: "last used" means last seen, not last worked.

| code | status | meaning · do |
|------|--------|--------------|
| `session_invalid` | 401 | No session matches this token — send the person to sign in again; never store or reuse tokens across people |
| `session_expired` | 401 | The session ended (the message names when) — send them back to sign-in |
| `session_revoked` | 401 | A newer sign-in, a sign-out, or the owner ended it — send them back to sign-in |
| `person_suspended` | 403 | The owner suspended this person — access is off until the owner reactivates them in the dashboard |
| `person_not_found` | 404 | No person with this id in this app and environment — ids come from `verifySession` or the dashboard, never from an email. Existence is never leaked |
| `capability_required` | 403 | The key's box isn't ticked — mint a key with "Look up a person's access by id" / "Grant and revoke access" / "Create a person by email before they sign in" / "Spend a person's credits" ticked (purchase and subscription grants come from the built-in Stripe path; another provider's payment grants through an automation) |
| `invalid_email` | 400 | `invitePerson`: the address must look like `name@domain` — trimmed, one `@`, a dotted domain, at most 254 characters, no whitespace |
| `invite_capped` | 429 | `invitePerson`: this app has made 500 invite calls today — the limit is temporary; write to hello@gemmein.com to raise it. `err.resetAt` says when the window ends |
| `invalid_source` | 400 | `purchase` / `subscription` asked for by hand — refused; those come from Stripe's signed webhook, and another provider's payment grants through an automation |
| `invalid_entitlement` | 400 | Not a valid `access:<slug>` key — or drop the key and pass the plan's or product's own NAME, which the gate resolves for you |
| `unknown_plan` | 400 | No plan or product by that name — the owner adds it via your AI (or in app.gemmein.json). (Checkout's `unknown_plan` is a **404**; the gate's is a **400** — it is a bad argument to a write, not a missing resource) |
| `grant_not_found` | 404 | Not this person's grant, in this app and environment — re-read `holdings` |
| `already_revoked` | 409 | A grant ends once (`revokedAt` is set and never edited) — it is already ended |
| `invalid_body` | 400 | One malformed field, whichever it is — `token` (missing, not a string, over 512 chars), `expiresAt` (unparseable or in the past), `reason` (not text, over 200 chars). Branch on the code, read the **message**: it names the field |
| `scope_denied` | 403 | Not a secret key — the gate is server-only, never the browser |
| `invalid_id` | 400 | A prototype name (`__proto__`, `constructor`, `prototype`) was sent as a person id or a grant id. Ids come from `verifySession()` or the dashboard — never from a name |
| `unknown_route` | 404 | Not one of the gate's six routes — the message lists them all |
| `method_not_allowed` | 405 | The right route, the wrong verb: `verifySession`, `grantAccess`, `revokeAccess` and `invitePerson` are POST, `holdings` is GET |

---

## Automations — `relays.<name>` in app.gemmein.json

Gemmein runs automations: it receives the event, maps the fields, authorises,
and carries out the action. An automation is one trigger — a
provider's webhook arriving, a clock, a record changing, your app calling it
by name — and one to ten of Gemmein's **own** verbs, run in order: write a
record, grant or revoke access, email the person, call your URL, charge the
person who called it. Gemmein runs no code of yours inside one; compute lives
on your host, behind `call_url` or as a pipeline. The definition sits under
`relays.<name>` in app.gemmein.json, which your AI writes directly and
`npx gemmein apply` carries to Development — or the owner writes in the
dashboard, which creates and edits it too, pauses, resumes, rotates and
deletes it, and shows where it came from ("from file, applied <when>" /
"edited here <when>"), its receiver URL, its secrets (shown once), every
event with each action's result, and a replay button. The one SDK method
is `g.relays.call` (an `app_call` automation, below); everything else is
app.gemmein.json and the dashboard.

### The three jobs

Decide the job before writing anything: **nothing charged → react. The user's
action costs credits → `app_call` + `spend_credits`. Your server does paid work
→ a pipeline. Custom logic → (later) `run_function`.**

1. **React — nothing is charged.** An event (`receiver`, `data_change`,
   `schedule`, `credits_low`, `run_started`) runs the automation; its actions are
   Gemmein's verbs, or `call_url` — a signed notice to your server.
2. **Charge for an action.** The user's action costs credits (book a class,
   unlock, post). The app calls an automation by name with `g.relays.call` BEFORE
   anything is written; the automation's first action, `spend_credits`, takes the
   CALLER's own credits — or refuses with 402 `credits_exhausted` so nothing
   else runs — then its other actions run. If what the charge pays for (the
   first write) fails, the charge is refunded once; once it is done the charge
   stands, and a later action that fails is a follow-up that retries.
3. **Charge for work.** Your own server does work you charge for, AI or not:
   that is a **pipeline** (**Runs → A pipeline**) — configured as a tool on
   provider `external`. Gemmein holds the price, your server works and reports
   units through `/complete`, and it is settled never above the hold. **If your
   server charges for the work, make it a pipeline, not `call_url`** —
   `call_url` moves no credits. **An automation can start a paid job too**
   (`start_run`): a payment, a record or a clock starts one for the event's
   person.

Custom logic no verb expresses will be a `run_function` step inside an automation
(not built yet); until then it runs on your own server. In every job the automation
is the secure boundary: who may call it, money keyed so a retry never charges
twice, every run on the audit trail, and a charge put back when the run does
not finish.
Stripe stays built in; any provider that signs its webhooks — GoCardless, Paddle,
Lemon Squeezy among them — drives access the same way through an automation, and the
founder keeps their provider. Receivers verify by STANDARD (the signature
recipe, Stripe's format, Standard Webhooks, a shared token), never by a
provider list. Best first: a signature, where the sender offers one; then a
token in a header; a token in the web address only as a last resort, because
servers write addresses into their logs. All three are accepted. This chapter is the full depth; `llms.txt` carries
the card, the worked example and one pointer here.

### The definition

An automation is a `trigger` (exactly one) and `actions` (run in order). The file reference — every key, value and limit — is the file's published JSON Schema (its address: the guide, llms.txt). Unknown fields are refused **by name**, one sentence per problem
(`invalid_definition`). A trigger's `kind` cannot change after creation —
delete and create instead.

### Triggers

**`receiver`** — `POST /hooks/<appId>/<name>`, provider-agnostic.

```jsonc
{
  "kind": "receiver",
  "verify": { "scheme": "signature", "header": "Webhook-Signature" },
  "map": { "event_id": "events.0.id", "event_type": "events.0.action", "person_email": "events.0.details.customer_email" },
  "when": { "event_type": "confirmed" }
}
```

| `verify.scheme` | what is checked |
|---|---|
| `signature` (the signature recipe) | the signature over the signed text — by default the raw body, or `<timestamp>.<body>` when a timestamp is named, inside the window; any one signature in the header matching is enough. A recipe whose text is not the raw body (`{params}`, `{token}`) accepts each signature once. Example recipes for the senders below: llms.txt (its Automations section), each proven against the sender's own published spec |
| `stripe` | the `stripe-signature` header (`t=`/`v1=`), 5-minute window |
| `svix` | `svix-id` / `svix-timestamp` / `svix-signature`, 5-minute window |
| `shared_token` | the token, in a header or, as a last resort, the web address; a match in either is enough. The body is not signed: see **Unsigned events** below |

**Verified senders.** Every sender these docs name — GitHub, GoCardless,
Lemon Squeezy, Shopify, Paddle Billing, Slack, Intercom, Square, Twilio,
Mailgun, SendGrid, Discord, Clerk and Resend (Standard Webhooks), Stripe,
RevenueCat — is proven with its own recipe and a fixture that builds a real
call from the sender's published spec and proves it verifies, and that the
wrong key or token fails. What else each fixture proves follows what the
sender signs:
- **Senders that sign the body** (Paddle Billing, Slack, GitHub, Shopify,
  GoCardless, Lemon Squeezy, Clerk, Resend, Standard Webhooks, Stripe,
  Intercom, Square, Twilio, SendGrid, Discord): a tampered body fails —
  and for Square and Twilio a changed URL or query string.
- **Senders that sign a timestamp** (Paddle Billing, Slack, Clerk, Resend,
  Standard Webhooks, Stripe, SendGrid, Discord, Mailgun): a stale
  timestamp fails. GitHub, Shopify, GoCardless, Lemon Squeezy, Intercom,
  Square and Twilio sign none; a resent event is caught by its event id
  instead.
- **Token-only and shared-token senders** (Mailgun, RevenueCat): the body
  is not authenticated — Mailgun's fixture proves a tampered token fails,
  RevenueCat's a wrong or missing token. See **Unsigned events** below.

A sender not on the list works the same way: read its
webhook docs for the algorithm, where the signature and timestamp sit, and
what text it signs, and write the recipe.

**Unsigned events — one rule.** Two kinds of receiver do not sign the
event's content: a `signature` recipe whose `signedPayload` ends in
`{token}` (Mailgun — one captured call can be replayed with any body, once,
inside the recipe's window: "within 5 minutes", or "at any time" with no
timestamp) and `shared_token` (the same token on every call — whoever
captures it can send any number of fake events, at any time). By default
such an automation only runs `write_record` and `call_url`. Every other action —
`grant_access`, `grant_credits`, `grant_plan`, `fulfil_product`,
`start_run`, `revoke_access`, `revoke_plan`, `refund_product`,
`email_person`, and any action added later — and a `map` that names
`person_email` (it creates people; `person_id` and `person_token` never
do) are refused `invalid_definition`, teaching the fix, everywhere
(dashboard, `npx gemmein check`/`apply`, the API, the MCP's
`read {what: "plan"}` and an apply to Live). A record an automation writes never
fires a `data_change` (the loop guard), so `write_record` cannot be turned
into a grant. The safer pattern: `call_url` to your function, which checks
the event with the sender's own API and writes a record with your secret
key; a `data_change` automation on that addressed or admin_write collection acts.

The founder's opt-in, automation by automation, is `"trigger": { …,
"trustUnsignedEvents": true }`. An AI never sets it without asking the
human, in plain words. With it on: the save answers a one-line warning
(the CLI's `check`/`apply` print it once), the automation's page shows it
beside the setting, Logs records `trustUnsignedEvents` before → after with
who did it, going live carries it with the warning in its plan, and the
automation's sentence reads "(trusts unsigned events)". A save that widens what a
captured call buys (a longer tolerance, no timestamp, a move to
`shared_token`) warns again; Logs records `forgeryWindow` before → after.
With `shared_token` it adds: never call a granting hook from your pages.
The opt-in is refused on a sender that signs the event. A stored automation that
breaks the rule refuses every event (401 `bad_signature`) and raises the
Problem `relay_unsigned_event`; an event that arrived unsigned never acts
after a change to its automation (it ends dead, "nothing ran"), and replaying it
answers 409 `unsigned_event`. `{params}` (Twilio) signs every field and is
not covered.

- **Secrets.** Minted by Gemmein at create (`rcv_…`), shown once, never readable
  again; rotate mints a new one. A provider that only shows its own secret
  (Stripe, svix senders) is stored through rotate with a `value`; an
  `ed25519` / `ecdsa-p256-sha256` recipe stores the sender's PUBLIC key,
  pasted — Gemmein never mints one (`provider_secret_required`), a private
  key or a non-key is `invalid_input`. Moving a recipe between a public key
  and a secret clears the stored value in the same write (save, `gemmein apply`, an apply to Live); an HMAC recipe that holds a key anyway refuses every
  event and raises the Problem `relay_key_as_secret`.
- **`map`** — up to 20 names, each a dotted path into the body
  (`events.0.details.customer_email`; prototype names are never followed;
  a form post is read as its fields, mapped by name).
  `event_id` is the dedupe key: a repeat answers `{ received: true,
  duplicate: true, eventId }` and runs nothing; without it the body's hash
  deduplicates within the same UTC day. `event_type` is what `when` usually
  reads. `person_email` names the person: created-or-fetched through the same
  invite as `invitePerson` (same daily cap, shown as invited until first sign-in,
  audited with the automation as the actor). Optional `paid_at` names the
  provider's payment-time field (unix seconds, milliseconds or ISO): a person
  who deleted their account comes back as a new customer only on a payment
  dated after the deletion; without it, a payment for a deleted address
  invites no one, grants nothing and is a Problem (`payment_erased_payer`)
  for the owner to refund or grant by hand. Every other name rides into
  templates as `{{mapped.<name>}}`.
- **`when`** — per mapped field, a literal (exact match) or an object of
  operators — the list's own filter grammar (**Filters**, under Data) — on the
  **mapped** fields; its keys must be in the map. A non-match answers 200 `{ received: true, ignored: "when" }` and
  records no event, so a typo in `when` reads as the provider never calling.
  Test with a real event first.
- **Answers.** 200 `{ received: true, eventId }` only once the event row is
  stored — the row is the acknowledgement.

| code | status | meaning |
|---|---|---|
| `unknown_receiver` | 404 | no receiver automation with this name on this app — a deleted one no longer receives, a paused one still does |
| `bad_signature` | 401 | the signature did not verify against this receiver's secret — check the secret and the header the scheme expects (also every event of a stored automation that breaks the unsigned-events rule, or whose HMAC recipe holds a public key — each with its founder Problem) |
| `too_many_signatures` | 400 | the header lists more than 8 signatures |
| `scheme_renamed` | 401 | a stored definition still names `hmac_sha256_header` — it is `signature` now; save the automation again |
| `body_too_large` | 413 | over 256 KB |
| `invalid_json` | 400 | the body is not JSON |
| `receiver_capped` | 429 | more than 120 verified events in a minute for this app; `resetAt` says when. Unverified traffic never spends this budget |
| `not_recorded` | 503 | the event could not be stored — nothing ran; send it again |

The URL names no environment: the secret decides which environment's
automation receives, so development and production may share a name, each
with its own secret. Renaming an automation renames its URL.

**`schedule`** — `{ "kind": "schedule", "every": "1d", "at": "09:00" }`.
One tick per period; an automation created mid-period first fires next
period; after a gap the most recent missed period runs late and older missed
periods land as dead rows you can replay.

**`credits_low`** — `{ "kind": "credits_low", "below": 20 }`. Fires once each
time a person's spendable credits fall from `below` or more to under it — a
spend, a refund's clawback, an expiry, a reservation for a run — and never
for a rise, so a person who tops up and runs low again fires again. The
person is the event's person; the payload's `event` is `{ balance, before,
below }`, so templates read `{{event.balance}}`. The same relay, the same crossing: one row
(`low:<personId>:<ledger row>`). A grant on this trigger is refused (see
**Actions**).

**`run_started`** — `{ "kind": "run_started", "tool": "poster" }`. React-only:
fires once when a person starts
a run on **any** tool — every one, or the one `tool` names — whatever its
provider; a run submits itself, so this trigger no longer gates on
provider `external` or requires a hand-off action beside it. The person is
the run's person; the payload's `event` carries the run, so templates read
`{{event.run.id}}` and `{{event.run.tool}}`. One row per run per automation,
ever (`run:<runId>`). Person actions ride it — `email_person`
("your poster is on its way"), or `start_run` to chain the next tool for
the same person; a grant is refused (see **Actions**). See **Runs → A pipeline** for how a `provider:
"external"` tool's run actually reaches your URL — never through this
trigger.

**`app_call`** — `{ "kind": "app_call", "who": "signed_in", "perMinute": 30 }`.
Your app calls the automation by name —
`g.relays.call(name, input?, { key? })`, `POST /relays/<name>/call
{ input?, key? }` with the public key and the person's session — and the relay
runs while it waits: **the charge and what it pays for run once, while the
caller waits; follow-ups after them retry on the automation ladder, from the automation
as it stood at the call.** The call is written down (`app_call_runs`, with a
lease) before the charge: if Gemmein's process stops in between, a recovery
pass refunds it once (nothing paid for was written) or lets the charge stand
(it was). The caller is the signed-in person from the session,
never a field in the body; they are the event's person, and a record the automation
writes for them (outside addressed and direct collections) is theirs — erased
with them. `{{event.input.<path>}}` reads what the app sent (16 KB at most; the
whole body 32 KB). `who: "anyone"` needs no session and has no caller: no
action that acts on a person, no `spend_credits`. An `app_call` automation never
grants or takes what a person holds (access, plans, products, credits granted)
— the one money action is `spend_credits`. `key` (≤ 200) makes a retry answer
the SAME run (`deduped: true`) — one run, one charge — and belongs to the
person who sent it; on an `anyone` automation it must be random (≥ 16 characters,
8 different). Limits, all checked before anything is written or charged: each
person 30 calls a minute per automation (`perMinute` lowers it); the app, across its
automations, Development 60 a minute and 2,000 a day, Live 1,200 a minute and
200,000 a day, callers who are not signed in a quarter of each.

| answer | when |
|---|---|
| 200 `{ ok, spent?, balance?, records?: [{ collection, id }], deduped?, followUps?, run: { id } }` | what the charge paid for is done; `spent`/`balance` when it charges; `followUps: "retrying" \| "failed"` when a follow-up after it did not finish (the charge stands) |
| 401 `session_required` | a `signed_in` automation with no session |
| 402 `credits_exhausted` (+ `balance`) | the caller has too few credits — nothing after the charge ran |
| 403 `scope_denied` | a secret key — your server uses the `/server` routes |
| 404 `not_callable` | no automation of that name whose trigger is `app_call` |
| 202 `call_in_progress` (+ `retryAfter`) | this key's call is still working (the retry waited up to 8 s) — ask again with the SAME key |
| 409 `call_not_finished` (+ `previous`, `refunded` or `refundPending`) | this key's call ended charging nothing, or was refunded — send a new key |
| 413 `input_too_large` | the app call's input over 16 KB, or the body over 32 KB |
| 400 `invalid_key` · `invalid_body` | the key is not text ≤ 200 (or not random on `anyone`); the body is not a JSON object |
| 429 `too_many_calls` · `daily_cap` | a person's minute, the app's minute or the app's day |
| 500 `relay_failed` (+ `refunded: { credits, balance }`, or `refundPending: { credits }`) | what the charge paid for failed; the charge came back (or is being retried until it lands) |
| 503 `relay_paused` | the automation is paused |

| Surface | Signature | Returns |
|---------|-----------|---------|
| `g.relays.call` | `(name: string, input?: unknown, options?: { key?: string; signal?: AbortSignal })` | `Promise<{ ok: true; run: { id: string }; spent?: number; balance?: number; records?: Array<{ collection: string; id: string }>; deduped?: boolean }>` — a refusal throws `GemmeinError` with the code and status above |

| Swift | Signature | Returns |
|---|---|---|
| `g.relays.call` | `func call(_ name: String, input: JSONValue = .null, key: String? = nil) async throws -> RelayCallResult` | `RelayCallResult { runId: String, spent: Int?, balance: Int?, records: [RelayCallRecord], deduped: Bool }` — `runId` flat where JS nests `run: { id }`; a refusal throws `GemmeinError` |

**`data_change`** — `{ "kind": "data_change", "collection": "bookings", "on": ["created"], "where": { "status": "won" } }`.
Fires for writes from your
app, the dashboard's editor and Stripe receipts, at most once per write per
automation; never for the runner's own writes (the loop guard) and never for
an account erasure. A `call_url` that writes back through the SDK does fire —
a loop through your host is yours to avoid. A definition change applies within
5 s. The person is the record's owner, else its recipient; an app-owned record
has none and person actions on it record `skipped`. **Authorisation law:** a
`where` on a field the signed-in user can write is a self-service grant —
authorise on fields they cannot set, or from a receiver. A grant here is
refused when a person can write the collection (see **Actions**).

### Actions

| type | notes |
|---|---|
| `write_record` | keyed per event so a retry never duplicates; written exactly as your app writes it (plain-text and file laws apply); `to: "person"` addresses it to the event's person and is required on addressed and direct collections; the record is app-owned — except on an `app_call` automation, where a record outside addressed and direct collections belongs to the caller |
| `grant_access` | source `relay`, the seventh grant source; skipped when this event already granted |
| `grant_credits` | adds to the person's credit balance as a promotional grant — free, the first to burn — once per event (a replay finds its own row); with `expiresInDays` what is left dies that many days after it lands; with `ref` the grant lands once per PERSON + ref, forever — a "first bonus" lands once for each person however many events, automations or months later land one; without `ref` it is once-per-event only; the ledger line reads "relay: <reason>"; it only adds — the one spend is `spend_credits`, on an `app_call` automation |
| `spend_credits` | **only on an `app_call` automation and only as its first action** (refused at save otherwise). Takes `amount` of the CALLER's own credits through the same path, floor and ledger as `POST /server/people/:id/credits/spend` — the free plan's allowance lands first, the ledger line reads the reason, one `credits_spend` Logs row names the automation. Too few → 402 `credits_exhausted` with the balance, and nothing after it runs. Keyed event + type + target, so the same call never charges twice; one per automation. It must pay for something: the first later action that creates or grants (on an app_call automation, a `write_record`) — refused at save without one. If that paid-for action fails the charge comes back once (`spend_refund`, "refunded: <relay> didn't finish"; a `credits_refund` Logs row); once it has succeeded the charge STANDS and every later action is a follow-up, retried on the automation ladder and never refunding ("charged; follow-up failed: <action>" on the run and in Logs if it ends dead) — and when that write fails, the answer says `refundPending` and Gemmein retries it (1 min, 5 min, 30 min, 2 h, then every 6 h) until it lands, exactly once. An app call's run is never replayed (409 `not_replayable`); a run with no live caller stops here (`no_caller`) |
| `revoke_access` | ends every live grant of that entitlement the person holds; skipped when none |
| `fulfil_product` | grants the product's key and credits to the event's person and writes the receipt, exactly as a Stripe purchase does; idempotent on `ref` (an absent `ref` → `rly:<eventId>`; a `ref` you wrote that names nothing on the event is refused, never replaced); a ref must be the provider's unique payment identifier; a ref already used by another purchase is refused and audited; the product's road must be this automation. The automation road binds by name: renaming or deleting the automation stops fulfilment until an automation with that name exists again; the product card shows it. |
| `refund_product` | takes back what `fulfil_product` under the same `ref` granted; `refund_product` may run from any automation in the environment; it refunds only a purchase an automation fulfilled, for the event's person and the product it names; idempotent on `ref` |
| `grant_plan` | writes the event's person's subscription on that plan — active, no Stripe customer id, stamped `rly:<eventId>` — grants the plan's key sourced on the subscription row (`sub:<id>`) and writes the commercial row under `ref`, exactly the steps a Stripe invoice takes; idempotent on `ref` (an absent `ref` → `rly:<eventId>`; a `ref` you wrote that names nothing on the event is refused, never replaced; a ref already used by another payment is refused and audited); a renewal is a new `ref` and keeps the plan active; the plan's road must be this automation (`relay_missing` at save time otherwise). One active plan per person: a grant of another plan is a switch. Active until `revoke_plan` — no lapse timer |
| `revoke_plan` | ends the person's relay-granted subscription on that plan: they land on the default plan and the key `grant_plan` gave is revoked (by-hand and purchase grants stay); may run from any automation in the environment; never ends a Stripe-billed subscription — that is Stripe's to end, and the event's result says so |
| `email_person` | rides `notify()`'s caps (200 per app per hour, 5 event sends per person per day) and the owner's sends switch; deduped per event; and rides `notify()`'s sender law — it goes only from your verified sender domain, wearing that domain's account word (`kind` only sets the cap class), and until one is verified this action alone is refused `sender_domain_required` and the event's result says so. Nothing is sent via Gemmein |
| `call_url` | https only, no template in the URL, no IP literal, never a gemmein.com host, no credentials in the URL |
| `run_function` | runs your hosted function (Development build, Edge) with the CALLER's own rights — an app call's person, taken from the stored run — plus the reach your human approved (`read`/`write` collections, `credits: "spend_caller"`, outside `hosts`); on an app call its answer is `output`. It may be what `spend_credits` pays for only when it writes a record (else `paid_for_nothing_written`, refunded); once it has written, the charge stands. Each secret is bound to its hosts when your human sets it — saving the function never widens that. Going live and an apply to Live carry a secret's NAME and binding, never its value: a Live function waits paused (`live_secrets_not_set`) until your human sets each Live value — the dashboard's Live secrets entry, or `npx gemmein change set secret --function <fn> --secret <NAME> --host <host> --live` from stdin, ticked in their browser (with the code). In Development too, the hosts are ticked in the browser — a command line's `--host` values are suggestions shown unticked, never bound by themselves |
| `start_run` | starts a run on `tool` for the EVENT's person — the same run `POST /ai/run/<tool>` starts, called on their behalf: credits held from THEM, never the automation. Not a hand-off — the run submits itself, on whatever provider the tool names (see **Runs**). An automation can start a paid job too: this is a tool — a pipeline included — starting for that person with nobody pressing a button: a saved record, a payment, a clock, a webhook or a call from your app fires it. A refusal from the run (`unknown_tool`, `tool_disabled`, `entitlement_required`, `invalid_inputs`, `credits_exhausted`, …) is a definition-level fact, recorded on the event and never retried on the ladder |

**A grant nobody paid for is refused.** An action that grants
(`grant_access`, `grant_credits`, `grant_plan`, `fulfil_product`) is refused
at save — `npx gemmein check`/`apply`, the dashboard, the API and an apply to Live —
on a trigger the receiving person can set off alone: `app_call`,
`credits_low`, `run_started`, an `openField`, and a `data_change` on a
collection a person can write (private, shared, community, direct) or
whose open field can set it off (`changed.field` is an open field). It
stands on a collection no app session writes (addressed, admin_write,
public_read, app_only) or when `changed.field` is one of its
`lockedFields`; `where` and `published` alone are not enough. An automation
saved before a later change made it member-fireable stays saved and flagged
(read app, Home, the apply answer) and stops running, every action, until
its trigger is changed: each stopped run is dead with the reason, and
Errors shows `relay_self_grant`. Going live doesn't carry it. With `shared_token` and `trustUnsignedEvents`: "A token
your app's own pages send is known to every member — never call a granting
hook from your pages; call it from the provider or your server."

**A record is only as safe as what can write it.** Unlock paid things with
the engine's own grants (plans, products, credits), from a payment or a
field only you can set. A record your pages read as "paid" is only as safe
as what can write it: a `write_record` a member can set off alone, into a
collection or field they can't write themselves, is saved with a warning
(the save answer, check, read app) when its target looks paid — a
`lockedFields` field, a collection a plan unlocks, or a name like tier,
plan, unlock or trial: "<who> can set this off, and it writes
<collection>.<field>, which they can't write themselves. Fine for logs and
notices; not for anything your app treats as paid." It never refuses or
stops a run.

**The `call_url` contract.** Gemmein POSTs JSON:

```jsonc
{
  "id": "<event id>",                       // the same id on every retry and replay
  "relay": { "id": "...", "name": "gocardless-paid" },
  "trigger": "receiver",                    // receiver | schedule | data_change | credits_low | run_started | app_call
  "event": { ... },                         // the stored payload: { event, mapped } | { record, previous? } | { tick }
  "person": { "id": "...", "email": "..." } | null,
  "results": [ ... ]                        // the actions that ran before this one
}
```

Headers: `content-type: application/json`, `user-agent: Gemmein-Relays/1`,
`X-Gemmein-Signature: t=<unix seconds>,v1=<hex>` where `v1` is the HMAC-SHA256
of `<t>.<body>` with the automation's signing secret (`asig_…`, shown once at
create, rotatable). Verify over the raw body, in constant time. 2xx is done; a
redirect is a failure and is never followed; 10 s timeout; the status and the
first 4 KB of the answer are kept on the event. **Not idempotent on Gemmein's
side:** every retry and replay POSTs the same `id` — deduplicate on it. The
whole event rides in the body, so the URL receives private data.

```js
import { createHmac, timingSafeEqual } from "node:crypto";
const [t, v1] = req.headers["x-gemmein-signature"].split(",").map((part) => part.slice(part.indexOf("=") + 1));
const expected = createHmac("sha256", process.env.GEMMEIN_SIGNING_SECRET).update(`${t}.${rawBody}`).digest("hex");
const ok = expected.length === v1.length && timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
```

Egress refusals arrive as the action's error, naming the rule: `https_only`,
`ip_literal`, `own_host`, `unresolvable`, `private_address`.

### Pipelines live under Runs

Superseded: a tool on provider
`external` is no longer a relay-carried hand-off — the run submits itself,
straight to the tool's own URL, no automation row involved. The hand-off body,
the `/complete` · `/fail` · `/progress` calls and the `g.pipelines.handle`
helper are documented once, in **Runs → A pipeline**, above.

### Templates

In string values only — `write_record.data`, `email_person.subject` / `text`,
`grant_access.reason`, `fulfil_product.ref` / `refund_product.ref`,
`grant_plan.ref` / `revoke_plan.ref`; never in
`call_url.url` or an `entitlement`:
`{{event.a.b}}` (the raw body), `{{mapped.x}}`, `{{record.data.x}}`,
`{{record.id}}`, `{{person.email}}`, `{{person.id}}`, `{{tick.periodStart}}`.
Mapped fields ride into templates as `{{mapped.<name>}}`; `{{event.<path>}}`
reads the raw payload.
A path that names nothing renders empty and adds a warning to the event;
objects render as JSON. No expressions, no filters. The one place an empty
render is a refusal rather than a blank is a `ref` you wrote on
`fulfil_product` / `refund_product` / `grant_plan` / `revoke_plan`.

### Lifecycle

Every trigger lands as a durable event row **before** any action runs.
`queued → running → done`, or `failed` with retries at 1m, 5m, 30m, 2h, 8h,
16h (seven attempts in all), then `dead`: the owner gets the
`relay_failed` alert (on by default, switchable) and a replay button that
resets the count. A definition-level failure (a suspended person, a missing
collection, an unknown entitlement) is dead on the first attempt. Actions stop
at the first failure. A retry skips the actions that already succeeded, unless
the automation was edited since. Replay runs every action again: `write_record`, `grant_credits`, `fulfil_product`,
`refund_product`, `grant_plan` and `email_person` find their own earlier work
and record `skipped`. If the run kept no record of its earlier email,
`email_person` may send it twice, and the run says so. `start_run`, `run_function`, `call_url`, `grant_access`,
`revoke_access` and `revoke_plan` aren't safe to repeat. Each run says which of
its steps they are (`replay` on `read relay_runs`), or that every step is safe.
Check what the run finished before you replay it. Events
are kept 30 days after they finish (done, dead or failed — queued and running
ones are never removed), then deleted, nightly in the cloud and by `gemmein check`'s own sweep. A recipe whose signed text is not the raw body (`{params}`,
`{token}`) accepts each signature once — the event is keyed by the signed
text — and a deleted automation's single-use records stay 24 hours after the
delete, so an automation re-made under its name refuses a used signature. Dedupe
lives on the event rows: for a sender that signs no timestamp (GitHub,
Intercom, Square, Twilio) a call captured more than 30 days ago could run
once more. A paused automation still records receiver events and record
changes (they wait for resume); schedule ticks during a pause are not
recorded. Every run is one audit row with per-action before→after; every grant,
email and record an automation makes is attributed to the automation by name.

**Changing a webhook's secret or token.** An automation holds one, so the old
and the new are never both accepted: a call with the wrong one answers 401
`bad_signature` and is not kept. Change it at the sender and here one straight
after the other, at a quiet time, then have the sender resend what was refused,
if it can. A sender that signs each call with both secrets while it changes
loses nothing: store the new one here while it does.

### Console codes

| code | status | meaning |
|---|---|---|
| `invalid_definition` | 400 | one sentence naming the field, why, and what to do |
| `relay_capped` | 400 | 150 automations in this environment — delete one, or fold two into one |
| `name_taken` | 409 | an automation with this name exists in this environment |
| `version_conflict` | 409 | the definition moved since it was read — re-read and reapply |
| `not_replayable` | 409 | replay applies to a dead, failed or done event; a queued or running one is already on its way |
| `unsigned_event` | 409 | the event arrived unsigned and the automation now acts without `trustUnsignedEvents` — replaying it would act on content nobody verified |
| `duplicate_grant_target` | 400 | two grant or take actions on one target in one automation — merge them |
| `trigger_kind_fixed` | 400 | a trigger's kind cannot change once created — create a new automation |
| `unknown_environment` | 400 | the environment does not belong to this app |
| `not_found` | 404 | no automation or event with this id in this app and environment |

**Current limits:** 150 automations per environment, 10 actions each, 120
events per minute, 32 KB stored per event (a larger body is truncated with a
flag; `mapped` survives), events kept 30 days after they finish. Limits are raised on request:
hello@gemmein.com.

**Apply, and going live.** `npx gemmein apply` carries app.gemmein.json's automations to the cloud app's
Development environment with the collections — contract, never data; the
cloud mints its own secrets. Live never gets an automation this way: a new,
changed or removed automation reaches it only through going live (the first time)
or `npx gemmein apply --live` with Live's own file, each its own line of the one plan your human
approves in the browser. Removing an automation is the file plus
`npx gemmein apply --remove "relays.<name>"` for Development, and the same
in Live's file with `npx gemmein apply --live` — there is no separate delete command. Every automation says where its definition came from —
from file, or edited in the dashboard — and when. An automation's name is fixed
once created: the receiver URL is built from it, so a rename is refused
(`invalid_definition`) — create the new one, delete the old in the
dashboard once the provider has moved.

---

## Views — `views.<name>` in app.gemmein.json

A view is a back-office page the founder opens in the dashboard — a table,
cards, a calendar or a board over ONE collection, with totals and buttons
that move a declared "one of" field through its allowed transitions. No
script runs; the vocabulary is closed, the same discipline a collection's
declared shape holds to. The definition is read the same way by
`npx gemmein check`, `npx gemmein apply`, and the cloud's `/manage/views` route,
so a bad recipe is refused the identical sentence everywhere.

### The definition

The file reference — every key, value and limit — is the file's published JSON Schema (its address: the guide, llms.txt). Unknown keys are refused by name (`unknown_view_setting`). Each
action moves one declared field through a compare-and-swap write; a view
action is the business side, so it may set a locked field to anything its
own recipe names; a move with no `from` fires from ANY current value, so it
confirms.

---

## Reaffirm — prove your app's boundaries in CI

Gemmein enforces the rules **server-side**, so your frontend is never the source
of truth. Because enforcement is server-side, a script of live calls can verify
it: `reaffirm.mjs` ships inside this npm package — copy it next to your app,
fill the CONFIG block at its top, run it on every deploy. You reaffirm
**because** Gemmein enforces — never because these checks are the enforcement.

Exit codes: `0` all proven · `1` boundary drift · `2` could not complete (a
config or connectivity failure, named as such — never a boundary verdict).

The CONFIG block: `PRIVATE_COLLECTION` (required) · `PUBLIC_COLLECTION`,
`DIRECT_COLLECTION`, `COMMUNITY_COLLECTION`, `GATED_COLLECTION` (each `""` to
skip — every skip prints its reason, so the CI log always says what was proven
and what was not) · `PROBE_FIELD`/`TEXT_FIELD` (your shapes' own field names —
dev shapes learn from writes, so the probes speak your app's shape) ·
`TEST_USERS` (three dev test emails).

**Tier A — anonymous, read/refusal only, safe against any environment
including live:** an anonymous caller is refused reading and writing the
private collection, and the public collection's exposure is stated with a
record count. A format-invalid collection name throws at the `collection()`
line; a wrong-but-well-formed name surfaces as `unknown_collection` and exits
`2` with "fix the CONFIG block" — a typo is never reported as drift.

**Tier B — dev environments only**, sessions minted without a sign-in code:

### `gemmeinServer(sk).testSession(email) → { token, expiresAt, user }`
**Dev only** — throws `test_session_forbidden_live` on an `sk_live` key, and
the server refuses it on a live environment too. The key needs the
test-sessions power (`npx gemmein change create server_key --name <name> --access <access>`,
the dashboard's "Sign in as a person in Development to test the app (test
sessions)" box); without it `403 capability_required`. Test **people** only: a
server key is refused the account owner's email
(`scope_denied`) — the CLI acts as the founder only after `npx gemmein login`
is approved in the browser (7 days), and only it links or syncs. Pass the `token` to
`gemmein(pk, { tokenStore })` to act as that user. Dev and live enforce the
*same* rules, so what is proven in dev holds in live.

What Tier B proves, per probe: B can't read A's private record and B's list
excludes it · `currentUser().userId` and `.data` shapes · the `since` contract
(a plain list carries the watermark to bootstrap from; malformed `since` →
`invalid_since`; a delta answers the next watermark) · a made-up file ref is
refused on write (`unknown_file`) · the uploader can `link()` their own file
and B is refused A's (`not_found`) · on a `direct` collection the recipient
sees the record, a third user is refused, and a file uploaded `{for}` one
person opens for that person only · HTML into a `community` field →
`html_not_allowed`, and an unpublished draft is invisible to the public · on a
gated collection, a user with no plan → `entitlement_required` carrying
`err.requires`.

Probe writes are deleted afterwards; probe uploads remain in dev storage
(files have no delete API yet) — two tiny PNGs per configured run. Against an
older **local** engine (< 0.4.8) the since/ghost-ref/handed-file probes fail
with a message naming the engine as the likely cause; the hosted API is always
current. Add a probe whenever you add a feature.

---

## Swift — the package

`GemmeinSwift` is the same HTTP contract and the same method names as
`@gemmein/sdk`, in Swift idiom, for iOS 17+ and macOS 14+, with no
dependencies:

```swift
.package(url: "https://github.com/gemmeinhq/gemmein-swift.git", from: "0.10.0")
```

Every method is beside its JavaScript twin in the sections above, under
**Swift**. Argument labels are as written there; everything that leaves the
device is `async throws` and throws `GemmeinError`. Gemmein's own checks hold
the two method lists equal and every signature on this page to the package's
own source, so a signature here is the signature the compiler sees.

```swift
let g = try Gemmein(appKey: "pk_live_…")
let notes = try g.collection("notes")
let page = try await notes.list(ListOptions(limit: 20, sort: .newest))
let note = try await notes.create(["title": .string(typed), "done": false])
```

### The client

| Swift | Signature | Returns |
|---|---|---|
| `Gemmein(appKey:…)` | `init(appKey: String, apiURL: URL = defaultAPIURL, tokenStore: TokenStore? = nil, platform: String? = nil, session: URLSession = .shared) throws` | `Gemmein` — throws `invalid_app_key` on an `sk_`, `missing_app_key` on anything that is not a `pk_` |
| `g.collection(_:intent:)` | `func collection(_ name: String, intent: String? = nil) throws -> CollectionClient` | `CollectionClient` — `g.storage.collection(_:intent:)` is the same factory, the same signature |
| `GemmeinServer(secretKey:…)` | `init(secretKey: String, apiURL: URL = defaultAPIURL, session: URLSession = .shared) throws` | `GemmeinServer` — see **Server gate** above |

`tokenStore`
defaults to `KeychainTokenStore`, so a relaunch keeps the person signed in;
`platform` defaults to this OS and is appended to `x-client-info`.
`g.auth`, `g.storage`, `g.subscriptions`, `g.payments`, `g.purchases`,
`g.account`, `g.files`, `g.credits`, `g.ai`, `g.runs`, `g.relays`, `g.people`,
`g.circles` and `g.tokenStore` are `public let`
properties on `Gemmein`.

### The three shapes that differ from JavaScript

- `credits.balance()` answers a bare **`Int`** — the number itself, not a
  `{ balance }` wrapper.
- `files.link(_:)` answers a `FileLink` whose `url` is a **`String`**; pass it
  through `URL(string:)` before `AsyncImage`.
- A record body and an AI body are `[String: JSONValue]`. A **literal** needs
  no ceremony (`["title": "Ran", "done": false, "seats": 4]`); a **variable**
  needs its case (`["title": .string(typed), "seats": .int(count)]`).

### The session store

`TokenStore` is a protocol — `func get() async -> String?`,
`func set(_ token: String) async throws`, `func clear() async`.
`KeychainTokenStore(appKey:)` is the default and `MemoryTokenStore(token:)` is
there for tests and for the app that catches `secure_store_unavailable`.
Only `set` throws, on all three of the SDK's stores.

Everything the package throws is a `GemmeinError`
(`status: Int`, `code: String`, `message: String`, `resetAt: String?`,
`requires: String?`, `docs: String?` — the code's own page, never on a Live app-key answer) — the same table below.

---

## Expo — `@gemmein/sdk/expo`

The same package, a second entry point. `export *` re-exports the whole core
surface, so an Expo app imports from one place; what follows is everything the
entry adds. The peers install in the app, not in your monorepo:
`npx expo install expo-secure-store expo-file-system`.

```ts
import { createExpoGemmein } from "@gemmein/sdk/expo"
import { AppState, Platform } from "react-native"

export const g = createExpoGemmein({ appKey: "pk_live_..." }, { AppState, Platform })
```

| Export | Signature | What it is |
|---|---|---|
| `createExpoGemmein` | `(options: GemmeinOptions, modules?: ExpoModules) => Gemmein` | The client. It **is** `Gemmein` — the four seams a phone has, filled in, plus the picker conversion in front of every `upload()`. Anything you pass in `options` wins over the defaults |
| `SecureStoreTokenStore` | `new SecureStoreTokenStore(appKey: string, secureStore?: SecureStoreModule)` | The `TokenStore` backed by `expo-secure-store` — `get(): Promise<string \| undefined>`, `set(token: string): Promise<void>`, `clear(): Promise<void>`. Keyed `gemmein_session_<first 20 of the app key>`, `WHEN_UNLOCKED_THIS_DEVICE_ONLY`, so the token never rides an iCloud backup. Reads and clears degrade to "signed out"; a refused **write** throws `secure_store_unavailable` |
| `appStateVisibility` | `(appState?: AppStateModule) => VisibilityHook` | The `visibility` hook `watch()` sleeps on, answered by React Native's `AppState` instead of `document.visibilityState`. Only `"active"` counts as visible; before the module resolves the app is treated as visible |
| `expoFetch` | `(injected?: typeof fetch) => typeof fetch` | `expo/fetch`, resolved on the first request, `globalThis.fetch` if it is not there. React Native's own fetch is XHR-backed and cannot give a streaming body, which is what `g.ai.chat({ stream: true })` and `g.ai.run(…, { stream: true })` return |
| `expoPlatformTag` | `(platform?: PlatformModule) => string` | The `platform` string on `x-client-info`: `expo-ios`, `expo-android`, `expo-web`, or `expo` when no `Platform` was passed |
| `expoUploadPart` | `(file: UploadInput, modules?: ExpoModules) => Promise<UploadInput>` | A picker's `{ uri, name, type, size }` turned into an `expo-file-system` `File`, because Expo's `FormData` refuses a bare picker part. Anything already carrying bytes passes through. Without `expo-file-system` it throws `upload_input_unsupported` |
| `SECURE_STORE_VALUE_LIMIT` | `2048` | The byte ceiling on a secure-store value. Over it, `set` throws `token_too_large` rather than letting iOS throw a native error the app cannot read |
| `ExpoModules` | `{ SecureStore?: SecureStoreModule; AppState?: AppStateModule; Platform?: PlatformModule; FileSystem?: FileSystemModule; fetch?: typeof fetch }` | The second argument. Every key optional: pass none and the entry resolves each module lazily on the first call that needs it; pass your own — an app's static imports, a test's fakes — and there is no dynamic resolution at all |

`SecureStoreModule`, `AppStateModule`, `PlatformModule` and `FileSystemModule`
are the exported types of those four slices — the little of each module this
entry calls, and nothing more. Nothing is imported from Expo or React Native at
module load, so the entry resolves in Node too.

---

## Errors — `GemmeinError`

Every failed call throws a `GemmeinError`:

```ts
class GemmeinError extends Error {
  status: number;     // HTTP status
  code: string;       // branch on this
  message: string;    // render this — reads correctly for users
  kind: OutcomeKind;  // what to do next — below
  resetAt?: string;   // present on 429 — wait until then, retry
  requires?: string;  // present on 403 entitlement_required — the plan/product key it asks for
  do?: string;        // the code's own next step, if it has one
  docs?: string;      // the code's table row on the docs site, a link for your human
}
```

The refusal's body is `{ code, kind, message, docs }`, with `do` only when
the code has its own next step (else act on `kind`): `docs` is the code's row.
`do` and `docs` are on what you and your AI receive: Development,
secret-key calls, the CLI and the MCP connector. A request made with the
Live app key (`pk_live_…`, what your customers' pages and phones send) is
answered without them, so nothing a customer reads names Gemmein. The
SDK's own refusals (status 0) carry neither.

### `kind` — what to do next

Every code sorts into one of eleven **kinds**, by what the app does next, not
by what went wrong — so a generated client can switch on `err.kind` once,
on day one, and stay correct as new codes are added later:

| kind | built-in default |
|---|---|
| `sign_in_again` | clear the session, show sign-in |
| `wait_until` | wait until `resetAt`, then allow again (rate limits, caps) |
| `retry` | retry with backoff, a fixed number of times |
| `show_upgrade` | show the plan that unlocks it |
| `buy_credits` | show the credit packs |
| `already_taken` | say the name/slot is taken; keep the form |
| `treat_as_absent` | render empty/none (not found, deleted, not visible to you) |
| `show_message` | show the server's plain sentence (a refusal the person can act on) |
| `developer_fault` | log loudly in development, generic message in production (bad input, a call the rules forbid) |
| `temporarily_unavailable` | show "try again shortly" (upstream down, maintenance) |
| `unknown` | a code newer than this SDK — the standing default is `show_message` |

The server sends `kind` on every refusal — computed once, from the one
table that knows what each code means (`denied` is `sign_in_again` at 401,
`wait_until` at 429, `developer_fault` at 500; `unknown_plan` is
`developer_fault` at 400, `treat_as_absent` at 404). `err.kind` trusts it
when it names a kind this SDK knows; otherwise a small table of the codes
this SDK itself raises before any request exists (`network_unreachable` and
the like), then a status fallback (401 → `sign_in_again`, 429 →
`wait_until`, 5xx → `temporarily_unavailable`) for an answer that reached
you without a usable `kind` — an older server, or something in front of it
that isn't Gemmein at all. The same precedence is on every `GemmeinError` in
`@gemmein/sdk`, `@gemmein/sdk/expo` and GemmeinSwift (`OutcomeKind`, an open
enum — a kind name this build doesn't know reads as `.unknown`, never a
crash).

Act on `err.kind`; `err.code` names the case. What one code means and
what to do: `guide {topic: "errors", name: "<code>"}` on the connector, or
`npx gemmein guide errors --name <code>` in a terminal. The gate's own codes
are in **Server gate** above, each with its action.

Keys: `pk_` (public, domain-locked, browser-safe) vs `sk_` (secret, server only).
