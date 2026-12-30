// GENERATED. Do not edit; regenerate it.

/** One row of a code: per status, its kind, what happened, its own `do` when it has one, and a quoted `says`.
 *  `do` is the FINAL words for the AI and the CLI (a founder's do already reads "Your human must: …"):
 *  a renderer prints it as it is and never words it again; this copy carries no `who` to word it from. */
export type ErrorRow = { readonly status: string; readonly kind: string; readonly happened: string; readonly do?: string; readonly says?: string };
/** A kind: its name, what it means, what an app does next. */
export type KindRow = { readonly kind: string; readonly title: string; readonly means: string; readonly does: string };

export const ERROR_ROWS: Readonly<Record<string, readonly ErrorRow[]>> = {
 "aborted": [
  {
   "status": "0 (client-side)",
   "kind": "retry",
   "happened": "`g.runs.watch` stopped because its `signal` was aborted (in Swift, the calling `Task` was cancelled). The run itself carries on.",
   "do": "Call `g.runs.get` to read it."
  }
 ],
 "add_not_enabled": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Adding through a view: this view has no `add` declared.",
   "do": "Push a view that declares one."
  }
 ],
 "ai_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "20 AI calls per person per minute."
  }
 ],
 "ai_key_rejected": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The provider rejected the key in its one test call, so the key isn't saved or copied (on the AI page, a key page, or when Live takes Development's key)."
  }
 ],
 "ai_key_unreachable": [
  {
   "status": "400",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The provider couldn't be reached for the key's test call, so the key isn't saved or copied."
  }
 ],
 "ai_not_configured": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: No provider key on this app and environment. `message` is for the person (\"This feature isn't available right now.\"); in Development the owner's sentence is in `ownerDetail`, and Live never carries it."
  }
 ],
 "ai_test_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "The AI page's test call; one a minute per app."
  }
 ],
 "ai_verify_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "More than 6 keys were tried in a minute for this app."
  }
 ],
 "alias_in_use": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A model alias that AI tools run on can't move to another provider, or to a model a tool can't use; the message names the tools."
  }
 ],
 "already_confirmed": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "This upload was already confirmed.",
   "do": "Don't confirm twice."
  }
 ],
 "already_live": [
  {
   "status": "400",
   "kind": "already_taken",
   "happened": "Taking an app live (the first `npx gemmein promote`) when it is already live."
  },
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "A Live approval was asked for `go_live` on an app that is already live — refused before any approval link is made.",
   "do": "Change Live with its own file instead: `npx gemmein pull --live`, then `npx gemmein apply --live`."
  }
 ],
 "already_offline": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "The live site is already offline. Rebuilding it, or putting a version live, brings it back."
  }
 ],
 "already_refunded": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "The payment is already refunded in full. Nothing to do."
  }
 ],
 "already_revoked": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "A grant ends once, and `revokedAt` is set and never edited. It is already ended.",
   "do": "Don't retry."
  }
 ],
 "already_subscribed": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The signed-in person already has a subscription, so no second one is started."
  }
 ],
 "already_suspended": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "The customer is already suspended. Nothing was asked."
  }
 ],
 "already_waiting": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "The dashboard Inbox: a new conversation to someone who is already waiting on a reply under the same subject.",
   "do": "Reply in that conversation instead."
  }
 ],
 "answer_too_large": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "A JSON-RPC error inside a 200 answer from `/mcp`: the tool's answer is larger than the server sends at once.",
   "do": "Use `guide` with a `query` for one passage, or ask for less."
  }
 ],
 "apex_has_cname": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Replies were asked to arrive at the name itself on a subdomain that points at its host with a CNAME. A name that is a CNAME can’t receive mail itself. Nothing was changed.",
   "do": "Keep replies on `mail.<name>`."
  }
 ],
 "app_code_already_on": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "Your authenticator app is already on."
  }
 ],
 "app_code_invalid": [
  {
   "status": "401",
   "kind": "show_message",
   "happened": "\"That code didn't work. Use the newest code from your authenticator app — each one works once — or a recovery code.\""
  }
 ],
 "app_code_not_on": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "Your authenticator app isn't on, so there is nothing to turn off."
  }
 ],
 "app_code_not_pending": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "Setup was never started, or the code you scanned has been replaced."
  }
 ],
 "app_code_required": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: This act needs the code from the authenticator app (6 digits, a new one every 30 seconds), or a recovery code. It is asked on Live for what can't be taken back, cuts something off or opens something up, on the dashboard or approving it for an AI. It is asked before deleting the app, a customer, a collection, a function, an automation, an AI tool or its alias. It is asked before making, replacing or stopping a key or a secret, an AI provider's key included. It is asked before renaming an AI provider the owner added. It is asked before adding another domain or email domain after the first, or removing one. It is asked before disconnecting Stripe, deleting payments, or connecting Stripe again after the first time. It is asked before changing the app's own Google sign-in after the first time, or going back to Gemmein's. It is asked before taking the site offline, or turning it on or off at a domain the app already has. It is asked before letting more people into a collection. It is asked before letting the app send data to a new address. It is asked before letting an AI read Live or ask to reply to the app's customers. An apply of Live's file asks it only when a line deletes a collection, a function, an automation, an AI tool or its alias, allows a new address, lets more people into a collection or might let more people in. Adding a field doesn't count. It is also asked before deleting the account, turning the app code off, signing out other devices, cancelling the Gemmein plan, and switching a Live app off. Everything else is one click."
  }
 ],
 "app_code_sign_in_expired": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "The sign-in waited more than 5 minutes for the app code, or that step was already used. \"Start again with a new email code.\""
  }
 ],
 "app_code_spend_unrecorded": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't record a spend from the dashboard's own app code just now, and nothing was changed.",
   "do": "Try again in a moment."
  }
 ],
 "app_code_wait": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Ten wrong codes in a row: the next try waits (1 minute, then 5, 15, 1 hour and longer, up to 24 hours) and is not checked before then. \"Too many tries. Try again in …, or use a recovery code — it works now.\" A right code after the wait always works, so the account never locks."
  }
 ],
 "app_deleted": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "A founder's own dashboard tab, on an app that's since been deleted. The next call from that tab lands here, on a card named \"This app isn't here any more,\" with a button: Go to your apps, or Create my app if it was the last one on the account."
  }
 ],
 "app_file_refused": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A plan or a real apply of app.gemmein.json (`npx gemmein apply`, `npx gemmein pull`, `npx gemmein check`, or the connector's `app_file_apply` / `plan_read`) was refused before anything was written. The body's `refusals` names every problem, one message each — for example `config_app_required`, `unknown_key`, `invalid_rule`."
  }
 ],
 "app_limit_free": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Development is free for your first 3 apps — none of them can go live until the account has a plan."
  }
 ],
 "app_limit_plan_inactive": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "Your plan isn't active, so a new app was refused — every app you already have keeps working."
  }
 ],
 "app_limit_reached": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: An account holds as many apps as its plan allows — Launch 5, Run a business 10, Grow 25 — and making another was refused."
  }
 ],
 "app_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The collection is `app_only`: no app session reads or writes it, signed in or not, yours included. Signing in changes nothing. Only the dashboard, your server (a secret key) and relays reach it. Have your server or a relay copy what people may see into a collection they can read.",
   "do": "Don't retry."
  }
 ],
 "app_paused": [
  {
   "status": "402",
   "kind": "temporarily_unavailable",
   "happened": "This app is paused because your plan isn't active."
  }
 ],
 "app_paused_plan_limit": [
  {
   "status": "409",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your plan allows fewer apps than your account has, and this one is outside what it covers — every write is refused."
  }
 ],
 "app_session_cannot_manage": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A person signed in to the app called a route that only the CLI's management sign-in reaches. An app sign-in is a customer, the owner's own included; the CLI manages after `npx gemmein login`, approved in the browser, and everything else is in the dashboard."
  }
 ],
 "apply_partial": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A real apply (`npx gemmein apply`, the connector's `apply`) landed some sections, then a later section's own check refused it outright; the message names what landed, what failed and what was not attempted. Nothing already landed is repeated.",
   "do": "Fix the named refusal's own cause. In Development, pull again, put the edits back, then apply. On Live, `npx gemmein apply --live` sends the same file again; an AI reads Live's file again first."
  },
  {
   "status": "502",
   "kind": "retry",
   "happened": "A real apply landed some sections, then one of the `/manage/*` calls `apply` makes for a later section could not be reached (the nested failure carries `door_unreachable`), answered with a server error (`door_failed`, or that call's own code) or was rate-limited; the message names what landed, what failed and what was not attempted. Nothing already landed is repeated.",
   "do": "Wait a moment. In Development, pull again, put the edits back, then apply. On Live, `npx gemmein apply --live` sends the same file again; an AI reads Live's file again first. When payments was the step that couldn't be confirmed, check Payments on the dashboard (Live) before that."
  }
 ],
 "approval_key": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: On Keys: the key was handed to the CLI by a browser approval, so it isn't rotated or revoked there. The key ends with it."
  }
 ],
 "approval_limit": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On the page the approval link opens: 10 approvals already work for this app.",
   "do": "Revoke one on Settings → Connections, then approve this one."
  }
 ],
 "approval_plan_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The Live site serves another version than the one you approved rebuilding. Nothing was rebuilt and the approval is not used."
  },
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: What your AI is sending differs from what you approved (or Development changed before it ran). It asks for a fresh approval."
  }
 ],
 "audio_not_accepted": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`g.ai.upload` named a tool that isn't a transcribe tool. Audio uploads go only to a transcribe tool.",
   "do": "Upload images and documents to one of the app's collections and pass the ref."
  }
 ],
 "audit_unavailable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "A data export's row in Logs could not be written, so nothing was handed out."
  }
 ],
 "auth_expired": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "Session expired. The SDK auto-clears the token."
  }
 ],
 "authentication_required": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A product without a note can be bought signed out."
  }
 ],
 "author_not_visible": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "`list({ author })` on `private`, `addressed` or `admin_write`.",
   "do": "Drop `author`."
  }
 ],
 "bad_op": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A ctx call's own arguments are shaped wrong (a collection name, a limit, an amount, a reason …); the message names the argument."
  }
 ],
 "bad_response": [
  {
   "status": "the status answered",
   "kind": "temporarily_unavailable",
   "happened": "A payments sync got an answer Gemmein couldn't read; the message carries the start of it.",
   "do": "Try again."
  }
 ],
 "bad_signature": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "Receiver: the signature did not verify against this receiver's secret."
  }
 ],
 "beyond": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your AI's `plan_buy`, `npx gemmein change buy plan --tier <tier>` or Pay now asked for the Beyond tier (above 25 apps), which has no checkout."
  }
 ],
 "billing_past_due": [
  {
   "status": "402",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Going live or buying a plan: your last payment for Gemmein didn't go through. No payment page is made until then."
  }
 ],
 "billing_paused": [
  {
   "status": "402",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Going live or buying a plan: your Gemmein subscription is paused."
  }
 ],
 "billing_unavailable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Going live or buying a plan couldn't check billing with Stripe. Nothing changed."
  }
 ],
 "block_limit": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "A person already blocks the most people they can: 1,000 (50 in Development).",
   "do": "Unblock someone first."
  }
 ],
 "body_too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "Receiver: the body is over 256 KB."
  }
 ],
 "call_in_progress": [
  {
   "status": "202",
   "kind": "retry",
   "happened": "`g.relays.call`: this key's call is still working. The answer says when to ask.",
   "do": "Ask again with the same `key`, never a new one."
  }
 ],
 "call_not_finished": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "`g.relays.call`: this key's call ended without charging, or was refunded.",
   "do": "Send a new `key` to try again."
  }
 ],
 "capability_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The secret key doesn't have this permission. Purchases still come only from Stripe.",
   "do": "Your human must: Create a key with \"Look up a person's access by id\", \"Grant and revoke access\", \"Create a person by email before they sign in\" or \"Spend a person's credits\" ticked — tell them, then call again."
  }
 ],
 "carried_out_by_approve": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "A Live request was polled for a one-use token, which only an older CLI does.",
   "do": "Run `npx gemmein@latest`: the approval in the browser carries a Live action out, once, and the CLI reads what happened."
  }
 ],
 "changed_since_opened": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A record (or, on the dashboard, a collection's record editor) changed since the version you read: a view's action button was pressed, or a dashboard edit saved, against a version that has since moved."
  }
 ],
 "changed_since_read": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The post changed since it was read.",
   "do": "Run the command again to read it afresh, then decide."
  }
 ],
 "checking_with_stripe": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "The plan payment page is asking Stripe whether a payment went through before it closes. Nothing is said about money until Stripe answers."
  }
 ],
 "checkout_in_progress": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "The same person already has a checkout open for this plan. They finish it there, or try again in a few seconds.",
   "do": "Show the message."
  }
 ],
 "checkout_payment_failed": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A customer's payment failed at checkout (for example, the card was declined), so the plan or product they were buying wasn't granted. The message names the person. Nothing to undo; they can try again from your app, and Stripe shows the reason."
  }
 ],
 "checkout_ref_invalid": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A checkout didn't come from your app's checkout for this app, environment and plan, so it granted nothing. Customers buy through your app.",
   "do": "Refund or cancel it in Stripe."
  }
 ],
 "circle_creator": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The dashboard, the CLI or your AI removed a circle's creator from their own circle, and nothing changed."
  }
 ],
 "circle_creator_leaving": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The person who created a circle is leaving it."
  }
 ],
 "circle_creator_only": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "Only the person who created a circle adds or removes its members.",
   "do": "Ask its creator."
  }
 ],
 "circle_full": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "The circle holds the most members its plan allows: 50, 250 on Run a business, 1,000 on Grow.",
   "do": "Remove someone first."
  }
 ],
 "circle_limit": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "A person already created the most circles they can: 100 (10 in Development).",
   "do": "Disband one first."
  }
 ],
 "circle_member_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The dashboard, the CLI or your AI removed a person from a circle they aren't in, and nothing changed. `person_read` lists a circle's members."
  }
 ],
 "circle_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: No circle with that id has the person in it. `g.circles.list()` lists their circles."
  }
 ],
 "client_outdated": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "The call uses a tool or a format this Gemmein no longer answers. Nothing was done."
  }
 ],
 "collection_not_declared": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The collection has no declaration yet, and people other than the writer read it, so its fields are declared before anything is written.",
   "do": "Add them under `collections.<name>` in `app.gemmein.json` and run `npx gemmein apply`."
  }
 ],
 "collection_not_empty": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Deleting a collection that still has active records, without its record count confirmed, or with a count it no longer holds. `npx gemmein apply --remove collections.<name> --confirm-records <count>` (the connector: \"remove\" and \"confirmRecords\") removes the collection with its records; they can't be read again. The records don't have to be deleted first."
  }
 ],
 "config_app_required": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "app.gemmein.json's `config.app` is missing (nested in `app_file_refused`'s own `refusals`). The app's own name is required, so an apply can never land silently against the wrong app.",
   "do": "Run `npx gemmein pull` to get a file that already carries it."
  }
 ],
 "confirm_required": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "`g.auth.signOutDevice(id)` on another device needs a sign-in within the last 10 minutes. Gemmein emailed the person a confirm code.",
   "do": "Show a code field, then call `signOutDevice(id, { code })`. A wrong code is `invalid_code`; calling again without a code sends a new one."
  },
  {
   "status": "400",
   "kind": "show_message",
   "happened": "A rule change that lets more people see or write a collection's existing records goes through only with the loosening confirmed. On Live, the plan shows it, and your approval of the plan confirms it.",
   "do": "Run `npx gemmein apply --loosen \"collections.<name>\"`, or run apply in a terminal and answer yes."
  }
 ],
 "conflict": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "A keyed create, a floor or ceiling, or a stale `ifVersion` refused the write. This is expected."
  }
 ],
 "connect_first": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On the page the approval link opens: an AI app asked for Live access on its own, but it has no working connection to this app to widen. Live access only widens a connection that already works; it never makes one. Nothing was approved.",
   "do": "Connect the AI app first, without Live access, and approve that; then let it ask for Live access on its own."
  }
 ],
 "connection_ended": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "app_switch's own connection ended between the approval and the carry-out — nothing was switched.",
   "do": "Ask again — a fresh request is approved on a working connection."
  }
 ],
 "connector_error": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "A tool on the hosted connector couldn't finish: something in the input isn't the shape the guide teaches, or Gemmein hit an error of its own. Whatever was applied before it stopped stands. The AI calls `file_read` to see Development as it is now, checks the input against the guide (`guide` with a `query`), then tries again.",
   "do": "See The hosted connector (guide {topic: \"connector\"})."
  }
 ],
 "connector_unconfigured": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The hosted connector or its sign-in isn't configured on the server that answered (no public address set for it). Nothing your AI app sends can fix it."
  }
 ],
 "consent_terms_url_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Turning on the 14-day waiver needs `termsUrl`, the link to your Terms of Service. Nothing was changed."
  }
 ],
 "content_slot": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An `inbox-reply` template needs `{{content}}` exactly once."
  }
 ],
 "cpu_exceeded": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function used more CPU than a run may and was stopped.",
   "do": "Move heavy work to a `call_url` step."
  }
 ],
 "credits_ceiling": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "A credit that would carry the balance past 1,000,000,000; nothing was added.",
   "do": "See Credits (guide {topic: \"credits\"})."
  }
 ],
 "credits_exhausted": [
  {
   "status": "402",
   "kind": "buy_credits",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The person's balance is below the spend; the message carries the balance (\"this person has {balance} credits — the spend needs {amount}\")."
  }
 ],
 "daily_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "`g.relays.call`: the app has taken all the calls it can today, or all it takes from people who are not signed in."
  }
 ],
 "dashboard_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Asked for something an AI never does from a chat: customer details for AI assistants (Settings → Connections), revealing or rotating keys, Stripe settings (made in Stripe; the key itself on Payments), or sender domains (Domains). Each is yours to do on the dashboard. Deleting the app itself goes through your AI's `app_delete` instead — approved in your browser, on a page that shows what goes, with your authenticator code if it's on. The account itself is deleted by writing to support@gemmein.com from its sign-in address. The same answer comes for a team or ownership change (an account is one person, so none applies), a retention setting (retention is fixed), or a bulk export, bulk record change or bulk email (Gemmein sends no bulk email). Nothing changed."
  }
 ],
 "declaration_ambiguous": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `payments.plans` or `payments.products` in `app.gemmein.json` could match more than one plan or product already in Stripe; the message says which."
  }
 ],
 "dedupe_conflict": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "`spendCredits()`: the `key` already names a different movement, another kind or another person; a key is one movement, reused only to retry that same one."
  }
 ],
 "denied": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "A rate limit.",
   "do": "Wait until `resetAt`, then try again."
  },
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "Sign-in is missing for this call.",
   "do": "Sign the person in, then try again."
  },
  {
   "status": "500",
   "kind": "developer_fault",
   "happened": "An unexpected failure on the server. Nothing you sent caused it.",
   "do": "Try again later."
  }
 ],
 "deploy_failed": [
  {
   "status": "502",
   "kind": "retry",
   "happened": "Pushing a function: the runtime refused its upload, or didn't say whether it took it. The message says which.",
   "do": "Check the definition, then push it again."
  }
 ],
 "dev_key_on_live_site": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "In Live, once a day per domain: a page on one of the app's verified domains still calls with the Development key, so customers there reach Development data. \"Your live site <domain> is still using the Development key, so customers there reach Development data.\" `npx gemmein read domains` and `npx gemmein check` print it too. A preview address that is not a verified domain never raises it.",
   "do": "Run `npx gemmein read app` and switch the live build to the Live key (also on Keys, Live)."
  }
 ],
 "development_capped": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Cloud Development's email budget is spent: `notify()`, a relay's `email_person` and the purchase email share 20 a day per app and 50 a day per account. Live has no such budget."
  }
 ],
 "development_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Going live: what goes live, or an answer about the addresses the app sends data to, changed after it was read. Nothing was changed."
  }
 ],
 "development_differs": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Answered to a promote, which is gone for an app that is already live: the file differed from what Development held. Nothing was changed.",
   "do": "Change Live with its own file: `npx gemmein pull --live`, then `npx gemmein apply --live`."
  }
 ],
 "development_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A site is published from Development, with the Development key. The Live site changes only when you approve putting a Development version live.",
   "do": "Publish there."
  },
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The hosted connector's own Development-delete tool, or acting as a test member, was called on a connection whose environment isn't Development — nothing was deleted or done."
  }
 ],
 "development_only_key": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On a Development key page, the button that uses Development's key in Live was pressed. That page is Development's, and its key is pasted on it."
  }
 ],
 "development_unreadable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Going live: Gemmein couldn't read your Development just now. Nothing was changed."
  }
 ],
 "device_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.auth.signOutDevice(id)`: none of the person's signed-in devices has that id; it may already be signed out. `g.auth.devices()` lists the ones still signed in."
  }
 ],
 "domain_check_unavailable": [
  {
   "status": "503",
   "kind": "show_message",
   "happened": "Domain checks aren't switched on for this Gemmein, so the domain check can't run. Nothing changed."
  }
 ],
 "domain_exists": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "`npx gemmein change add domain`: the domain is already on this app. `npx gemmein read domains` shows its DNS records and whether it is verified.",
   "do": "Run `npx gemmein read domains` to see its records and whether it is verified."
  }
 ],
 "door_error": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "A key page's last try hit an error on Gemmein's side while checking the key, and nothing was saved.",
   "do": "Try again."
  }
 ],
 "door_failed": [
  {
   "status": "—",
   "kind": "retry",
   "happened": "A call Gemmein made for you answered with a server error and named no code of its own. For example: the rule check a real apply makes before its first write (answered at 502 with nothing applied, the call's own status in `failed.status`), one of the calls a real apply makes after that (nested in `apply_partial`'s own `failed.code`, at that response's 502, with the call's own status in `failed.status` and what already landed named), a tool your AI ran through the hosted connector (the call's status beside the code), or `ctx.credits.spend` in an Edge function (the status in `err.status`). Nothing about the request was wrong.",
   "do": "Try again. Where the call was making a change, first check whether that change landed."
  }
 ],
 "door_unreachable": [
  {
   "status": "502",
   "kind": "retry",
   "happened": "A call inside a real apply threw instead of answering: a timeout or a connection failure. On the rule check an apply makes before its first write, it is the answer itself, at 502 with nothing applied (the call named in `failed`). On one of the `/manage/*` calls `apply` makes in sequence after that, it is nested in `apply_partial`'s own `failed.code`, always carried at that response's 502.",
   "do": "Wait a moment. In Development, pull again, put the edits back, then apply. On Live, `npx gemmein apply --live` sends the same file again; an AI reads Live's file again first. When payments was the step that couldn't be confirmed, check Payments on the dashboard (Live) before that."
  }
 ],
 "draft_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "No such draft for this app. A draft not published within 7 days is discarded."
  }
 ],
 "duplicate_grant_target": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A relay has two grant or take actions on the same target: a product, an access key, a plan, or credits. A relay grants or takes each target once; merge the two into one action (for credits, one `grant_credits` with the summed amount). The message names the action and its target."
  }
 ],
 "duplicate_subscription": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "One customer has two live subscriptions in Stripe. Gemmein can't cancel in Stripe.",
   "do": "Cancel one there."
  }
 ],
 "edge_function_lock_busy": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "Another deploy, save or remove of this same function is already running — this one answered busy rather than wait indefinitely. Nothing about the function changed. Edge serializes one function's deploys so this should clear within seconds once the one ahead of it finishes.",
   "do": "Run the same command again in a moment."
  }
 ],
 "edge_unavailable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Edge, which runs functions, isn't available where this was answered, or couldn't start the run. Nothing ran."
  }
 ],
 "edit_not_enabled": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Editing through a view: this view has no `edit` declared.",
   "do": "Push a view that declares one."
  }
 ],
 "egress_capped": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function made more outside (fetch) calls than a run may."
  }
 ],
 "email_domain_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Your app's email setup has changed since your dashboard page loaded. `sendingDomain` names the domain that sends now.",
   "do": "Your human must: Reload the page to see it — tell them, then call again."
  }
 ],
 "email_domain_claimed": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "Another app already sends email from this domain."
  }
 ],
 "email_domain_exists": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "The app already sends email from a domain. An app sends from one domain at a time."
  }
 ],
 "email_domains_unavailable": [
  {
   "status": "503",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: This deployment has no email provider, so a custom sender domain can't be added here. Without a domain of your own, the app can send sign-in emails only, and they come from Gemmein's address."
  }
 ],
 "email_only": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Showing your site on a domain that only sends the app's email.",
   "do": "Add the address the site should be at (like `www.yourapp.com`) as its own domain."
  }
 ],
 "email_send_failed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The sign-in code email could not be sent (the email provider refused or failed the send, or could not be reached). The person’s earlier code, if they have one, still works; the code in any email from this try that does arrive won’t work. Retryable: show \"Try again in a moment\" and let the person ask again. The answer is the same for every address, and the try does not count toward the 3 per 15 minutes when the provider was down, busy or unreachable, or the time ran out before the email was handed over. A provider that takes the email but does not answer in time is not this error: the start answers `202`, and the code works when the email arrives."
  }
 ],
 "email_suppressed": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "10 of your customers' addresses have bounced or marked your mail as spam, and again at 20, 30 and so on. Gemmein no longer mails those addresses.",
   "do": "Check how addresses are collected and what the app's emails say."
  }
 ],
 "endpoint_budget": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "An OpenAI-compatible endpoint's answers passed this environment's budget: 50 MB in an hour or 500 MB in a day in Development, 1 GB and 4 GB in Live. Refused before anything is spent, until the window opens again. The person reads a neutral one outside Development. In Live, write to hello@gemmein.com to raise it."
  }
 ],
 "endpoint_busy": [
  {
   "status": "429",
   "kind": "retry",
   "happened": "5 calls to the endpoint were already open at once in Development (50 in Live). Nothing was spent: \"Too many AI answers are running at once for this app — try again in a moment.\"",
   "do": "Retry after a moment."
  }
 ],
 "endpoint_refused": [
  {
   "status": "502",
   "kind": "developer_fault",
   "happened": "An OpenAI-compatible endpoint's base URL resolved to a private, loopback, link-local or cloud-metadata address when the call ran, or the endpoint answered a redirect, which is never followed. Nothing was spent and no connection was made. `message` is for the person (\"This feature isn't available right now.\"); the AI page's last error names the rule."
  }
 ],
 "entitlement_required": [
  {
   "status": "403",
   "kind": "show_upgrade",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Signed in, but without the plan or product that unlocks this. On a collection: not on a plan (or holding a product) the collection is unlocked by, and `err.requires` carries that plan's key (one string). On an AI tool: the tool's `requires` names a plan or product this person lacks, and the message names it."
  }
 ],
 "environment_lookup_failed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't confirm this app's environment just now. Nothing was spent.",
   "do": "Try again in a moment."
  }
 ],
 "erase_unavailable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Deleting an account, with `g.account.delete()` or from People: Gemmein couldn't read the app's payments, which it needs to end the person's subscription in Stripe. Nothing was deleted and nothing changed in Stripe."
  }
 ],
 "erased_subscription_active": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A deleted customer's Stripe subscription is still running. Gemmein can't cancel it for you.",
   "do": "Cancel it in Stripe."
  }
 ],
 "export_rate_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "A person exports their own data once every 30 days, counted from their last export; the dashboard exports a person's data once a day. The message gives the date and, on the person's own export, says they can still ask the app's owner for their data. Only that refusal, the person's own within 30 days, carries `ownerContact`: the app's support address, or `null` when it has none. While an export of the same person is still being prepared, another is refused at once, and `resetAt` is a couple of minutes away."
  }
 ],
 "field_deprecated": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The write sets a field the collection's file marks `\"deprecated\": true`. A retired field takes no new values, and records that already have it keep it."
  }
 ],
 "field_locked": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A create or update named a field your collection's `\"lockedFields\"` setting locks — refused by naming it at all, whatever the value, even the field's own declared default. Only the business side changes it: your server (a secret key), a relay, an Edge function, a view's move action, or the dashboard. A create that leaves it out is born with the declared default already written."
  }
 ],
 "field_not_in_form": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Adding or editing through a view named a field the view's own `add.fields` or `edit.fields` doesn't list."
  }
 ],
 "field_too_long": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A sign-in field (`email`, `code`, the test-session fields) is over 500 characters; the message names the field."
  }
 ],
 "field_type_change": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A field changed kind in Live's file. A field on Live never changes kind, and one taken out stays retired there under its name with its old kind: add a new field with the new kind, under a new name. In Development an apply changes the kind."
  }
 ],
 "file_is_public": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A followers-only or circle post names a file that is public, someone else's, or not uploaded for that audience.",
   "do": "Upload it again with `{ visibility: \"followers\" }` (or the circle's visibility) and put that ref in the post."
  }
 ],
 "file_not_uploaded": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A product declared in `app.gemmein.json`'s `payments.products` delivers a file not yet uploaded.",
   "do": "Run `npx gemmein change attach_file product --product <product> --file <path>` to upload it, then `npx gemmein apply` again."
  }
 ],
 "file_quarantined": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "The stored bytes failed the content check; the file is held and won't be served."
  }
 ],
 "file_too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Over the size cap. The message states it; shrink it. A record's data is at most 32 KB (files go through uploads, never inline). On `g.ai.run()`: the inputs are over 64 KB. On `g.ai.chat()`: the raw body is over 256 KB; shorten the conversation you send."
  }
 ],
 "file_too_large_for_chat": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "A file put through a chat carries at most 1 MB (a base64 file about 750 KB)."
  }
 ],
 "finalize_timeout": [
  {
   "status": "422",
   "kind": "retry",
   "happened": "FAILED at `upload`: checking the files took longer than the time a publish has, and nothing was put up.",
   "do": "Run the publish again: files already checked are kept and are not sent again."
  }
 ],
 "follow_limit": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "A person already follows the most people they can: 5,000 (200 in Development).",
   "do": "Unfollow someone first."
  }
 ],
 "follow_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The dashboard, the CLI or your AI ended a follow that doesn't exist: that person doesn't follow the other and has no follow request waiting, and nothing changed. `person_read` lists who follows whom."
  }
 ],
 "forbidden": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The safety rules refused this."
  }
 ],
 "function_busy": [
  {
   "status": "—",
   "kind": "retry",
   "happened": "The app is already running as many functions at once as it may (in Development, 1 per app and 2 across your apps), so this run did not start. The run's own sentence names the function running now. An app's call through the relay answers 429."
  }
 ],
 "function_crashed": [
  {
   "status": "—",
   "kind": "retry",
   "happened": "The function crashed in the runtime. The run record carries what the runtime said; an app's call through the relay answers 500."
  }
 ],
 "function_in_use": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Answered to a promote, which is gone for an app that is already live: a function the file no longer declared was still run by an automation on Live. An apply to Live refuses the same thing. Its code is `use_promotion`, and its message names the function and the automation that still runs it. No promote is needed: change Live's file.",
   "do": "Remove the run_function step from that automation in Live's file (or keep the function), then apply it to Live."
  }
 ],
 "function_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: No function by that name is in this app and environment (a functions command, or a relay's `run_function` step)."
  }
 ],
 "function_paused": [
  {
   "status": "—",
   "kind": "wait_until",
   "happened": "Edge runs are paused for this app: its allowance is used up, or Live's secrets aren't all set. Nothing ran. An app's call through the relay answers 503."
  }
 ],
 "function_shape": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function's source doesn't export a function Gemmein can call: `export default` a function, or an object with `run(ctx, input)`."
  }
 ],
 "function_threw": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function's own code threw. The run record and `read {what: \"relay_runs\"}` (`npx gemmein read relay_runs`) carry its message, which is the function's, not Gemmein's."
  }
 ],
 "function_timeout": [
  {
   "status": "—",
   "kind": "retry",
   "happened": "The function ran too long and was stopped at its wall clock. An app's call through the relay answers 503."
  }
 ],
 "functions_capped": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This environment holds as many functions as it may.",
   "do": "Remove one first."
  }
 ],
 "functions_unavailable": [
  {
   "status": "501",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Functions isn't switched on for this deployment. Your AI's `apply` (pushing a function), running one, and a relay's `run_function` step all answer this the same way until it is."
  }
 ],
 "gate_target_missing": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Going live: a collection or AI tool is unlocked by a plan or product Live wouldn't have. The message names each one."
  }
 ],
 "go_live_blocked": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "A collection your users write to has no confirmed shape yet; the message names it."
  }
 ],
 "go_live_busy": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "Going live or buying a plan: Gemmein is still finishing your last try. Nothing new was charged."
  }
 ],
 "go_live_unfinished": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "Going live didn't finish. The message says which of five things happened: the charge credited; nothing charged; paid, one step left; Gemmein lost its hold, any charge stays until settled; or nothing is live yet, so press Go live again in a minute."
  }
 ],
 "gone": [
  {
   "status": "410",
   "kind": "treat_as_absent",
   "happened": "A connector sign-in link can't be used: it doesn't match a request, it was opened in a different browser from the one that started the sign-in, or the sign-in was already completed."
  }
 ],
 "google_login_code_expired": [
  {
   "status": "410",
   "kind": "sign_in_again",
   "happened": "The web redirect's login code (what the callback forwards in the URL, redeemed by `completeGoogleRedirect()`) was already used, or its 2-minute window passed.",
   "do": "Go back and start sign-in again."
  }
 ],
 "google_login_code_mismatch": [
  {
   "status": "400",
   "kind": "sign_in_again",
   "happened": "The web redirect's login code was redeemed by a browser holding no matching verifier — what a captured callback URL, handed to someone else, would look like. Logged, never a session.",
   "do": "Go back and start sign-in again, in the same browser."
  }
 ],
 "google_nonce_required": [
  {
   "status": "400",
   "kind": "sign_in_again",
   "happened": "The native/Expo direct exchange only: the ID token's nonce wasn't made by `getGoogleNonce()` for this app, or was already used — which is what a second exchange of the same token answers too.",
   "do": "Call `getGoogleNonce()` first and pass its nonce into Google's own sign-in request, before asking it for the ID token."
  }
 ],
 "google_signin_off": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Google sign-in isn't switched on for this app and environment."
  }
 ],
 "grant_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "Not this person's grant, in this app and environment.",
   "do": "Re-read `holdings()` for the current grant ids."
  }
 ],
 "handover_expired": [
  {
   "status": "410",
   "kind": "treat_as_absent",
   "happened": "The CLI confirmed a hand-over after its approval ended. A key the hand-over carried that was never collected is revoked.",
   "do": "Run the command again for a new one."
  }
 ],
 "hook_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your pipeline: more than 120 calls a minute to the run's `/complete`, `/fail` or `/progress` from the same sender."
  }
 ],
 "host_not_declared": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function called a host outside its `reach.hosts`; the call was refused and the message names the host.",
   "do": "Add the host to `reach.hosts`, or stop calling it."
  }
 ],
 "host_refused": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A request to `/mcp` was addressed to a host other than the connector's own address."
  }
 ],
 "html_not_allowed": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Community/addressed/direct store plain text.",
   "do": "Remove HTML tags, or turn on the collection's `allowsMarkup` setting (Content: allows markup) when the app renders HTML safely."
  }
 ],
 "identity_refused": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "The Google account was refused at sign-in, for example because the person is suspended in this app. Nobody was signed in. The person's Logs row says why."
  }
 ],
 "if_name_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Renaming the app needs `ifName`, the name you last saw, so a rename never overwrites one it didn't see."
  }
 ],
 "in_flight": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "A `notify()` with the same key is being sent right now. A delivered send answers idempotently.",
   "do": "Retry in a moment."
  }
 ],
 "inbound_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Mail to your support address past the Inbox ceiling: one conversation holds at most 500 messages, and an app at most 2,000 conversations. Mail past it is not added to the Inbox; a customer with a full conversation can write under a new subject."
  }
 ],
 "inbound_capped": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "Inbound mail passed this hour's limit (20 from one sender, or 300 from people who aren't your customers); the rest was dropped, not stored. Usually a mail loop or spam. Inbound mail belongs to no environment, so this row is in your app's default environment."
  }
 ],
 "inbox_auto_reply": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer's last message wasn't written by a person (an auto-reply, an out-of-office, a bounce or a mailing list), so an AI reply could start a mail loop. Nothing was sent.",
   "do": "Your human must: Reply from the dashboard's Inbox, or wait for the customer to write — tell them, then call again."
  }
 ],
 "inbox_recipient_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This address has had its 5 AI replies for this hour, across every conversation. Nothing was sent; `resetAt` says when the next can go."
  }
 ],
 "inbox_reply_cap": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "3 AI replies in a row with no answer from the customer. Nothing was sent; the next AI reply waits for the customer to write.",
   "do": "Your human must: Reply from the dashboard's Inbox — tell them, then call again."
  }
 ],
 "inbox_reply_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "In Live, AI replies passed 60 an hour for this connection or key, or 300 an hour for the app across every AI sender. Nothing was sent; `resetAt` (and `Retry-After` on the key route) says when the next can go.",
   "do": "Your human must: Reply from the dashboard's Inbox — tell them, then call again."
  }
 ],
 "inbox_thread_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This conversation has had its 10 AI replies for today. Nothing was sent; `resetAt` says when the next can go.",
   "do": "Your human must: Reply from the dashboard's Inbox — tell them, then call again."
  }
 ],
 "inbox_unauthenticated": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer's last message didn't pass DMARC, so its sender isn't proven, and an AI reply could reach someone who never wrote. An AI can ask to reply only to senders whose email passes DMARC; nothing was sent.",
   "do": "Your human must: Reply from the dashboard's Inbox, where the message is marked as an unverified sender — tell them, then call again."
  }
 ],
 "inbox_unreadable": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer's last message is still arriving, or Gemmein couldn't read it, so an AI can't tell whether a person wrote it. Nothing was sent. Meanwhile, replies go out from the dashboard's Inbox.",
   "do": "Try again in a minute."
  }
 ],
 "input_busy": [
  {
   "status": "429",
   "kind": "retry",
   "happened": "One large file at a time per person, or too many files are being handed to providers right now.",
   "do": "Try again when the last one is handed over."
  }
 ],
 "input_not_accepted": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "On `g.ai.run` or `g.runs.start`: a file input is one the tool doesn't take as a file, or a ref that isn't a file it accepts; the message names the input."
  }
 ],
 "input_not_supported": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "The tool's model doesn't take this kind of file (image, audio, video or document).",
   "do": "Your human must: Pick a model that does, or take that kind off the tool, in app.gemmein.json — tell them, then call again."
  }
 ],
 "input_rejected": [
  {
   "status": "502",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The provider didn't accept the file, or the request to it couldn't be put together; the message carries the reason."
  }
 ],
 "input_too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A file input is over the size this tool takes for its kind; the message names both sizes."
  }
 ],
 "insufficient_permissions": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The key wasn't approved by the account's owner."
  }
 ],
 "insufficient_scope": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A tool that reads Live was called on a connection without Live reads. The AI app asks for that approval; allow it only for an AI app you trust with your customers' data."
  }
 ],
 "internal_error": [
  {
   "status": "500",
   "kind": "temporarily_unavailable",
   "happened": "`g.relays.call`: the call could not be recorded, so nothing ran and nothing was charged.",
   "do": "Try again with the same `key`."
  }
 ],
 "interrupted": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A Live action was approved and Gemmein was interrupted while carrying it out. `request_read`, the approval page and the CLI report it, and say when it may have gone through. Otherwise nothing changed. The approval can no longer be used.",
   "do": "When the answer says it may have gone through, check the place it names (Logs, the domain, the site) before asking again. Ask again, and approve the new request."
  }
 ],
 "interval_locked": [
  {
   "status": "409",
   "kind": "wait_until",
   "happened": "Your own Gemmein billing: your year is paid, so monthly billing opens 30 days before it renews; the message names the date.",
   "do": "Try again from then."
  }
 ],
 "invalid_action": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A Live approval request names an action Gemmein doesn't approve. The message lists the ones it does."
  }
 ],
 "invalid_actions": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `actions` list is malformed; the message names the entry."
  }
 ],
 "invalid_alias": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A model alias under `ai.aliases.<name>` in `app.gemmein.json` has a name, provider or model Gemmein doesn't accept; the message names the fix."
  }
 ],
 "invalid_amount": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`spendCredits()`: `amount` outside 1 to 10,000, or not a whole number."
  }
 ],
 "invalid_app_key": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "Key not recognized: typo, or wrong environment."
  }
 ],
 "invalid_audience": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `for` isn't a person in this app."
  }
 ],
 "invalid_author": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`author` is `\"me\"` (signed in) or a person's user id."
  }
 ],
 "invalid_base_url": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An OpenAI-compatible provider's base URL was refused when it was saved: it is `http://`, an IP address, a gemmein.com host, or carries a user and password, a `?query` or a `#fragment`. The message names the rule.",
   "do": "Give the `https://` base URL the provider's docs show."
  }
 ],
 "invalid_body": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The request body, or a field in it, is not the shape this call takes; the message names the field that was wrong and the shape it takes."
  }
 ],
 "invalid_brand": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`sign-in.json` is not a valid brand config: an unknown key, a greeting or app name with a digit or an address, a colour that is not `#rrggbb` or is too light to read the code on, or a logo that is not an `https:` image. The message names which."
  }
 ],
 "invalid_circle_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A circle's name is 1 to 80 characters.",
   "do": "Send a name in that range."
  }
 ],
 "invalid_code": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "The sign-in code is wrong or past its 10 minutes."
  }
 ],
 "invalid_collection": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `collection` is missing, or doesn't name a declared collection."
  }
 ],
 "invalid_collection_name": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "`g.collection(name)` was given a name outside the grammar: lowercase letters, digits and underscores, starting with a letter, 2 to 63 characters (`tasks`, `user_notes`). Thrown synchronously, before any request exists, and the message echoes what it was given. A name that is legal but has no collection behind it is a different code (`unknown_collection`, 404).",
   "do": "Rename the collection to fit the grammar, then call `g.collection(name)` again."
  }
 ],
 "invalid_columns": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `columns` list is malformed; the message names the entry."
  }
 ],
 "invalid_consent": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The 14-day waiver switch isn't `{ \"digitalWaiver\": true, \"termsUrl\": \"https://…\" }` or `{ \"digitalWaiver\": false }`, or `termsUrl` isn't an https address."
  }
 ],
 "invalid_count": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`count()` takes only `where` and `search`; `list({ count: true })` is refused on a `since` delta."
  }
 ],
 "invalid_data": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Adding or editing through a view: the data sent wasn't a JSON object."
  }
 ],
 "invalid_date_window": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `dateWindow` is malformed."
  }
 ],
 "invalid_declaration": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Payments in `app.gemmein.json` can't be read; the message names the problem."
  }
 ],
 "invalid_definition": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A relay file has a problem; the message is one sentence naming the field, why, and what to do."
  }
 ],
 "invalid_device": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`g.auth.signOutDevice(id)` was given something that isn't a device id."
  }
 ],
 "invalid_direct_initiation": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A collection's `\"directInitiation\"` in `app.gemmein.json` is refused: it is on a collection that isn't `direct` (who starts a conversation means nothing there; remove it), or its value isn't one Gemmein knows."
  }
 ],
 "invalid_domain": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The domain can't be added: it isn't written as a domain name (lowercase, like `fernhall.app`, with no `https://` or path), or it is a shared host such as `vercel.app`."
  }
 ],
 "invalid_email": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Not a valid email address."
  }
 ],
 "invalid_email_domain": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The domain couldn't be set up to send your app's email; the message says why."
  }
 ],
 "invalid_email_for_checkout": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The signed-in person's email address is too long to carry through Stripe checkout, so no checkout was made.",
   "do": "Have the person sign in with a shorter address."
  }
 ],
 "invalid_entitlement": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Not a valid `access:<slug>` key."
  }
 ],
 "invalid_expand": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`expand` on a field or safety rule with no link shape; join in memory instead."
  }
 ],
 "invalid_fields": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A collection's `\"fields\"` in `app.gemmein.json` is refused: not an object, a field type Gemmein doesn't know, or a field shape it can't read. The message names the collection and the field. Nothing is created or changed."
  }
 ],
 "invalid_file": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The file is empty."
  }
 ],
 "invalid_file_content": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Uploaded bytes aren't the claimed type (usually a renamed file).",
   "do": "Send the real file, don't retry."
  }
 ],
 "invalid_filter": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`where` takes at most 5 fields, and values must be a string, number or boolean."
  }
 ],
 "invalid_form": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `add` or `edit` form is malformed; the message names the field."
  }
 ],
 "invalid_function": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A function's definition was refused: its name, source, reach or secrets aren't the shape Gemmein takes. The message names the part."
  }
 ],
 "invalid_id": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A prototype name (`__proto__`, `constructor`) was sent where a person id or a grant id belongs. Ids come from `verifySession()` or the dashboard, never from a name you built."
  }
 ],
 "invalid_id_token": [
  {
   "status": "400",
   "kind": "sign_in_again",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Google's ID token is forged, expired, malformed, carries no nonce at all, is for a different audience, or Google's own `email_verified` is false."
  }
 ],
 "invalid_input": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A field the CLI sent is missing or not one Gemmein accepts, for example a collection name, a domain, a relay's `ifVersion` or a secret scan's `result`. The message names the field."
  }
 ],
 "invalid_inputs": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "On `g.ai.run`: an input is unknown, missing, the wrong type or over its cap; the message names it."
  }
 ],
 "invalid_interval": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Going live: the billing interval must be month or year.",
   "do": "Pick one and try again."
  }
 ],
 "invalid_item": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The `item` on a purchase breaks the allowed shape."
  }
 ],
 "invalid_journey": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Testing a site: `journeys` is not readable. A run walks at most 3 journeys of 12 steps; the message names the journey and step, and lists the steps the test reads."
  }
 ],
 "invalid_json": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Receiver: the body is not JSON."
  }
 ],
 "invalid_key": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A keyed create's `key` doesn't match the allowed characters or length (1-120 chars of letters, numbers, `: _ . @ / -`); on `spendCredits()`, the `key` is not text of up to 200 characters."
  }
 ],
 "invalid_key_plan": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein change create server_key`: the key's request could not be read (a collection or access level it doesn't know). Nothing was made; the message names the part, and your AI runs the command again."
  }
 ],
 "invalid_kind": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`notify()`'s `kind` is neither `\"event\"` (capped per person) nor `\"account\"` (account activity: a sign-in, an access change, a billing problem)."
  }
 ],
 "invalid_layout": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `layout` is missing, or names a kind that isn't table, cards, calendar or board."
  }
 ],
 "invalid_library_path": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The Library path starts with / and names a page on your own domain, like /library (at most 200 characters)."
  }
 ],
 "invalid_limit": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`limit` isn't a whole number from 1 to 100. Nothing is cut down for you."
  }
 ],
 "invalid_list": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`list` on a people read isn't `following`, `followers`, `friends`, `blocked`, `requests` or `requested` (another person's lists are `followers` and `following`), or `limit` or `cursor` came without a list."
  }
 ],
 "invalid_locked_fields": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A collection's `\"lockedFields\"` setting is refused: it isn't an object naming each locked field and a text, number or true/false default; it names more than 10 fields; a field isn't declared in the collection's shape, is retired, is the wrong type for its default, or is also named in `\"openFields\"`; or the collection's rule is `admin_write`, `public_read`, `addressed` or `app_only`, where no app session ever writes a record, so locking one would do nothing (it works on `private`, `shared`, `community` and `direct`). `npx gemmein check`/`apply` and the dashboard's collection settings all refuse it before anything changes; the message names the fix."
  }
 ],
 "invalid_machine": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The approval request carries no machine name (up to 64 characters). The founder reads it on the page the approval link opens."
  }
 ],
 "invalid_manifest": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`npx gemmein publish` sent a file list Gemmein can't read: each entry is a path, a hash, a size and a content type, and the message names what is wrong."
  }
 ],
 "invalid_mappings": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`npx gemmein apply`: a “When Stripe says” rule on the Payments page no longer holds, for example its collection was deleted; the message names the problem."
  }
 ],
 "invalid_means": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `means`, its description for you, is missing or too long."
  }
 ],
 "invalid_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A name isn't one Gemmein takes; the message says which name it is and what it may be."
  }
 ],
 "invalid_op": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An atomic op targets a field that isn't a number in the collection's shape."
  }
 ],
 "invalid_open_fields": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A collection's `\"openFields\"` is refused: it is on `private` or `admin_write`, names a link, file or server-managed field, gives an operation Gemmein doesn't know, or has an empty `\"one of\"` list. The message names the fix; correct the collection file or Open fields on the collection's page in the dashboard's Data."
  }
 ],
 "invalid_path": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A path was refused. A site file’s path starts without a slash, has no empty, `.` or `..` parts, uses letters, digits and `. _ - ~` (also `! $ & ' ( ) * + , ; = : @`), is at most 300 characters and is not under `__gemmein/`; the message names the rule it broke. A request’s own path with an empty, `.` or `..` segment, a backslash or an encoded separator is refused too: call each route by its own path."
  }
 ],
 "invalid_person": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A secret key named a person where it can't: `{ from }` on anything but `direct`, any person on `admin_write` or `public_read` (those records are the app's), or an id that isn't a person of this app (ids come from `verifySession()`, `invitePerson()` or the dashboard). From app code, `{ from }` is refused: the signed-in person is always the author."
  }
 ],
 "invalid_plan": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your own Gemmein billing, on Usage: a plan change named an unknown tier or interval. A tier is Launch, Run a business or Grow; billing is monthly or yearly; one change moves either the account’s tier or the billing interval, not both."
  }
 ],
 "invalid_plans": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Payments in `app.gemmein.json`, or Live's plans when going live or applying to Live, would be refused; the message names the plan and the fix."
  }
 ],
 "invalid_precondition": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`ifVersion` must be a positive integer; pass the version you read."
  }
 ],
 "invalid_private": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`private` isn't `true` or `false`. `true` turns follows into requests the person accepts; `false` lets anyone follow and accepts the requests waiting."
  }
 ],
 "invalid_products": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Payments in `app.gemmein.json`, or Live's products when going live or applying to Live, would be refused; the message names the product and the fix."
  }
 ],
 "invalid_provider": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A key page was asked for a provider Gemmein doesn't connect. The provider is `openai`, `anthropic`, `google`, `replicate`, `fal`, `assemblyai`, `deepgram`, `elevenlabs`, `runway` or `openai-compatible`; a pipeline on your own server has no provider key, so set the tool's URL in app.gemmein.json."
  }
 ],
 "invalid_publish": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`published` is an option on public rules only, and never a data field."
  }
 ],
 "invalid_publishing": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A collection's `\"publishing\"` is `\"authors publish\"` or `\"owner approves\"`, and `\"owner approves\"` works on `community` and `shared`. It's refused outright on `public_read` and `app_only`: neither has posts for anyone to approve."
  }
 ],
 "invalid_query": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A read of a person's follows names neither a person (`person` with a `view` of following, followers, requests, requested or circles) nor a circle (`circle=cir_…`), or `env` isn't `development` or `live`."
  }
 ],
 "invalid_rankable": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A collection's `\"rankable\"` names more than 3 fields, a field twice, or a name that isn't a data field; on `community`, `shared` and `direct`, a field that isn't a declared number. The message names the field."
  }
 ],
 "invalid_reason": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`spendCredits()`: `reason` missing, not text, or over 200 characters."
  }
 ],
 "invalid_receipts_collection": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein apply`: the app's receipts collection no longer exists here, or isn't `addressed` (each buyer sees only their own)."
  }
 ],
 "invalid_recipient": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A support reply refused: the recipient is not a single plain address."
  }
 ],
 "invalid_recipients": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A list of recipients sent to a collection that is not direct (a record or a file upload); addressed takes one person per record."
  }
 ],
 "invalid_ref": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The value passed to a file link call is not a file reference. A ref is `file:<id>`, the value `upload()` returned; pass that, never a filename or a URL."
  }
 ],
 "invalid_reorder": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `reorder` isn't true or false; true needs the collection to declare a rankable field."
  }
 ],
 "invalid_request": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A request to `/mcp` wasn't one JSON-RPC message or a batch of at most 10, or a connector sign-in request is missing what OAuth requires (such as the PKCE `code_verifier`, 43 to 128 characters). The connector's sign-in addresses answer 405 with the same error when called with the wrong method. Your AI app's MCP client sends these."
  },
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "On the dashboard, this address isn't waiting for an answer. There was nothing to refuse."
  }
 ],
 "invalid_requires": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A `requires` (the dashboard's Unlocked by) names something that can't unlock; the message names the fix."
  }
 ],
 "invalid_response": [
  {
   "status": "0 (client-side)",
   "kind": "retry",
   "happened": "The SDK's own, with no HTTP status: a 200 from `verifyEmailCode()` that carried no session token, or a provider answer with no text where `g.ai.text()` or `g.ai.runText()` expected one (a streaming body: read the stream with `g.ai.chat()` or `g.ai.run()`)."
  }
 ],
 "invalid_return_path": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The return path starts with / and names a page on your own domain, like /thanks (at most 200 characters)."
  }
 ],
 "invalid_rule": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A collection's `rule` isn't one of the eight rules; the message lists them."
  }
 ],
 "invalid_scope": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The approval request's scope is neither `\"development\"` (`npx gemmein login`) nor `\"live\"` (one Live action)."
  }
 ],
 "invalid_seal_key": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`sealTo` on a Live request isn't the machine's X25519 public key (base64) for that request. Only a broken or foreign CLI sends one.",
   "do": "Run `npx gemmein@latest` and the command again."
  }
 ],
 "invalid_search": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`search` is over 200 characters."
  }
 ],
 "invalid_secret": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A function secret's value must be one line, within its length bounds; the message gives them."
  }
 ],
 "invalid_secret_hosts": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A function secret's hosts were refused and nothing was stored: hosts outside what was declared (a secret only goes to the hosts named for it; the message names them), no host list sent with Copy to Live, or hosts Development doesn't send the secret to, or no host at all (the message says which)."
  }
 ],
 "invalid_secret_key": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "`gemmeinServer()` got a missing or `pk_` key.",
   "do": "Pass the `sk_` key from a server environment variable."
  }
 ],
 "invalid_secret_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A function secret's name must be UPPER_CASE letters, digits and underscores."
  }
 ],
 "invalid_senders": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein change set sender_words` (or `sender_words_set`): the `senders` plan is missing, empty, or names something other than `account`, `support` or `news`."
  }
 ],
 "invalid_shape": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The live collection has no field with this name. A new field reaches the live collection when Live's own file declares it and the owner approves applying that file to Live (`npx gemmein apply --live`). This also covers a file field given the wrong kind (a document where the field takes an image, or the reverse), and the message names which."
  }
 ],
 "invalid_show_time": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`showFrom` / `showUntil` isn't an ISO 8601 instant with a zone (`2026-11-01T09:00:00Z`), the day doesn't exist, `showUntil` isn't later than `showFrom`, `null` came on a create, or the collection is `private` or `app_only` (nobody else reads it). The message names which."
  }
 ],
 "invalid_since": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`since` must be a strict ISO 8601 timestamp (pass the previous answer's watermark), and it fixes the order."
  }
 ],
 "invalid_sort": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`sort` isn't `\"newest\"`, `\"oldest\"`, `\"updated\"` or `{ by, order }`, or `order` isn't `\"desc\"` or `\"asc\"`. The message names the fix."
  }
 ],
 "invalid_source": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A `purchase` or `subscription` was asked for by hand, and that is refused. Access that money made comes only from Stripe or from the relay a product or plan is sold through; a key grants `manual`, `trial`, `promotion` or `migration`."
  }
 ],
 "invalid_stats": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`stats(field)` named something that isn't a data field (a letter, then up to 62 letters, digits or underscores), or was sent `since`, `sort`, `cursor`, `limit` or `expand`, which don't apply: stats answer over every record the filters admit."
  }
 ],
 "invalid_target": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A Live approval request is missing what it changes: the domain, the new name, the template or the key's name."
  }
 ],
 "invalid_timezone": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A `tz` parameter (reading a view's rows, or the dashboard's own record reads) isn't an IANA time zone name, such as `Europe/Paris`."
  }
 ],
 "invalid_token": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The connector's access token is unknown, expired, or its approval was revoked or ran out (an approval lasts 30 days). The AI app asks you to sign in again."
  }
 ],
 "invalid_tool": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Creating or updating an AI tool with a bad field; the message names it."
  }
 ],
 "invalid_totals": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `totals` list is malformed; the message names the entry."
  }
 ],
 "invalid_upload": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The upload call is missing its key."
  }
 ],
 "invalid_view": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A view's recipe doesn't match its collection: a column, total, layout or action names a field, or an action a choice, the collection hasn't declared — or, on an update, the definition tries to change the view's collection (fixed after creation; push a new view instead). The message names the field and the fix."
  }
 ],
 "invalid_view_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's own name breaks the naming rule: lowercase letters, digits and hyphens."
  }
 ],
 "invalid_visibility": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`visibility` isn't `\"followers\"`, `\"circle:<id>\"` or `\"everyone\"`, or it is set on a collection that isn't `community` or `shared`, or on a record with no person. Followers-only and circle posts belong in a `community` or `shared` collection."
  }
 ],
 "invalid_window": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view's `window` isn't true or false; true lets `edit` also set a record's own `showFrom` and `showUntil`."
  }
 ],
 "invite_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `invitePerson()`: 500 invite calls per app per day, a fetch of an existing person counting too; a receiver's `person_email` shares the cap and counts only a person it creates. The limit is temporary. `resetAt` says when the window ends."
  }
 ],
 "key_in_browser": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "An AI app asked for a secret key's value in the chat. A secret key it asks for is made when you approve it in the browser and shown there once; it never comes back into the chat."
  }
 ],
 "key_limit_reached": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "An environment holds at most 50 active secret keys, and making another was refused: “Revoke a key to make another”. Every active key is listed on Keys. Rotating a key is never refused."
  }
 ],
 "key_mismatch": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "`g.relays.call`: the same key came with a different `input` than the one it was first used with.",
   "do": "Send the exact original input to get that call's own result back, or use a new key for a different call."
  }
 ],
 "key_mode_mismatch": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Connecting Stripe: the restricted key is for the other mode. Development takes a test-mode key (`rk_test_…`) and Live a live-mode key (`rk_live_…`)."
  }
 ],
 "key_name_taken": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "`npx gemmein change create server_key`: the environment already has a key with that name, or `change revoke server_key` named one that two keys share."
  }
 ],
 "key_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "`npx gemmein change revoke server_key`: no working server key has that name in that environment. `npx gemmein read keys` shows the keys there are."
  }
 ],
 "key_rejected": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "On a key page or a provider key answer: the AI provider rejected the key, so it wasn't saved.",
   "do": "Copy the key again from the provider, since it may have been deleted or mistyped, and paste it."
  }
 ],
 "key_scope_mismatch": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "`gemmeinServer(sk, { expects })` compared the key's access with what the app needs before its first call, and the key has less or more. A key too broad is refused like a key too narrow. `err.missing` and `err.extra` say what, one plain sentence each (\"this key cannot write mentor, which the app needs\").",
   "do": "Make a key with exactly that access (`npx gemmein change create server_key`) and swap it in. Revoke the old one."
  }
 ],
 "last_call_failed": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "The problem reported for a saved AI provider key whose last call failed.",
   "do": "Make a test call from the key's page on the dashboard to see why."
  }
 ],
 "lease_lost": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "A relay's step was taken over by Gemmein's recovery before it finished. Its charge is refunded and nothing it would have written was written; the recovery runs the step.",
   "do": "Don't repeat it: the recovery runs the step."
  }
 ],
 "link_expired": [
  {
   "status": "403",
   "kind": "treat_as_absent",
   "happened": "The site download link has expired.",
   "do": "Ask for a fresh one: `npx gemmein pull --site`, `site_zip_read` or the Site room."
  }
 ],
 "links_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Live makes at most 50 new Payment Links a day for things already on sale (a new price, or turning the 14-day waiver or its terms link on or off). The message says how many this change needs and how many are left today.",
   "do": "Try again tomorrow, or change fewer items."
  }
 ],
 "live_approval_expired": [
  {
   "status": "403",
   "kind": "treat_as_absent",
   "happened": "That approval expired: an approval is good for 10 minutes after the click.",
   "do": "Run the command again."
  }
 ],
 "live_approval_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A Live action arrived without its approval: \"this Live action needs your approval in the browser, each time — ask for it again through the CLI or your AI app, which asks for it\"."
  }
 ],
 "live_approval_used": [
  {
   "status": "403",
   "kind": "already_taken",
   "happened": "That approval was already used; each Live action takes its own.",
   "do": "Run the command again."
  }
 ],
 "live_approval_wrong_action": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "That approval was given for a different action; each covers exactly the one it names."
  }
 ],
 "live_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Live changed after its file was read or its plan was approved (a dashboard edit, another apply, or a count a line states); the message names what moved. Before the carry-out, the whole plan is refused and nothing was carried. During an apply to Live, one automation is refused this way when a website it calls is off on Live and its approval didn't allow it: the answer is apply_partial, which names what landed before it."
  }
 ],
 "live_functions_read_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "Functions are saved, changed and removed in Development; Live's change by applying Live's own file (`npx gemmein apply --live`), with your approval.",
   "do": "Change it in Live's own file, then apply that to Live."
  }
 ],
 "live_grant_separate": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "A sign-in (`npx gemmein login`) or an AI app's connection also asked for Live access in the same request. Reading Live and replying to customers are never approved together with a sign-in, so nothing was approved.",
   "do": "Sign in or connect without Live access, then ask for it on its own: `npx gemmein login --live-read <categories>` or `npx gemmein login --inbox-reply`; from an AI app, `live_read_grant` or `inbox_reply_grant`."
  }
 ],
 "live_one_action": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "A Live change carries one action per call, and this one carried more. Nothing was asked.",
   "do": "Send each action as its own call with env \"live\"; each gets its own approval link."
  }
 ],
 "live_over_new_limit": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "Your own Gemmein billing: moving down to a tier that holds fewer Live apps than you have switched on right now, in your own words (“You have 6 live apps and Launch holds 5”). Nothing is charged or changed.",
   "do": "Your human must: Switch a Live app off under Usage → \"Your apps\", or stay on the bigger tier, then move down or try again — tell them, then call again."
  }
 ],
 "live_paused": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Live is paused: the Gemmein plan behind this app ended, or a failed payment stayed unpaid for 7 days. Every Live request answers it; Development keeps answering. To the people using the app (an app key): \"This app is temporarily unavailable. Please try again later.\" To your own server code (a server key): \"Your Gemmein subscription ended, so Live is paused. Development still works. Restart your plan from Usage.\" After an unpaid payment the second sentence is \"Your Gemmein payment didn't go through, so Live is paused. Development still works. Update your card from Usage.\" Nothing your app does lifts it, only the founder paying. Webhooks sent to Live are kept (answered 200 with `\"held\": true`) and run in order when Live is back."
  },
  {
   "status": "402",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Going live or an apply to Live while Live is paused. The message is the founder's sentence. `npx gemmein promote` and an apply to Live say it before any approval is asked for, and the preview of what would go still answers."
  }
 ],
 "live_read_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Reading Live outside the Live-read approval's categories (keys, site errors, records, app file, payments, people…). Nothing was read."
  }
 ],
 "live_secrets_not_set": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A function on Live is paused until every secret it needs is set in Live too. An app's call through the relay answers 503.",
   "do": "Set its secrets in Live with `npx gemmein change set secret --live`."
  }
 ],
 "live_unavailable": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Rotating a server key or an AI tool's secret in Live is a dashboard action. Nothing was rotated."
  }
 ],
 "login_required": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A Live action was asked for by a machine whose Development approval has ended or was revoked. The approval lasts 7 days."
  }
 ],
 "logo_unavailable": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The logo in `sign-in.json` could not be fetched when you saved: it is not a PNG, JPEG, GIF or WebP, is over 200 KB, redirects, or answered an error. Nothing is saved.",
   "do": "Fix the address or the image and save again."
  }
 ],
 "loosen_not_confirmed": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein apply`'s plan would widen what is allowed: more people could see or write existing records on a collection, or an AI provider's key could be used for more models or for raw calls."
  }
 ],
 "loosen_not_planned": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "`--loosen \"collections.<name>\"` named a collection the plan doesn't loosen. It only confirms a rule change the plan already named, never a second way to make one."
  }
 ],
 "media_rate_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "One person started 20 audio or video uploads this hour.",
   "do": "Try again after `resetAt`."
  }
 ],
 "memory_exceeded": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function ran out of memory (128 MB) and was stopped."
  }
 ],
 "method_not_allowed": [
  {
   "status": "405",
   "kind": "developer_fault",
   "happened": "The right route, the wrong verb: `verifySession()`, `grantAccess()`, `revokeAccess()`, `invitePerson()`, `notify()` and `spendCredits()` are POST, `holdings()` is GET."
  }
 ],
 "missing_app_key": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "No app key.",
   "do": "Get one at app.gemmein.com."
  }
 ],
 "missing_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Deleting a collection without naming it."
  }
 ],
 "missing_params": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A required field is absent or empty; the message names it (`missing email`). The SDK passes what you give it, so a blank form field reaches the API as missing — check it first."
  }
 ],
 "missing_text": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A send with no text.",
   "do": "Send something."
  }
 ],
 "model_not_allowed": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The message lists the ones it does. Only applies to a tool with no pinned model."
  }
 ],
 "model_pinned": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This AI tool's model is fixed."
  }
 ],
 "model_unavailable": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "The AI provider key is saved, but the model a tool uses isn't available to it; the answer names the model.",
   "do": "Choose another model for that tool in app.gemmein.json, or enable the model on the provider's account."
  }
 ],
 "moderation_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "Only the app's owner can publish this post. Either its collection waits for the owner's approval, or the owner took this post down.",
   "do": "Save without `published: true`. Publishing is done from the dashboard."
  }
 ],
 "move_not_allowed": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A view's action button was pressed from a state the move doesn't allow — its `from` doesn't include the record's current value — or the field it writes is no longer a declared `\"one of\"` open field at all (narrowed or retired since the view was made: push the view again once its recipe matches)."
  }
 ],
 "name_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The app was renamed since you read its name; nothing was renamed. The body carries `current`."
  }
 ],
 "name_conflict": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A plan and a product share a name."
  }
 ],
 "name_taken": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A relay with this name exists in this environment, or an app on the account already has this name (a deleted app's name is free)."
  }
 ],
 "network_unreachable": [
  {
   "status": "0 (client-side)",
   "kind": "retry",
   "happened": "The request never reached Gemmein: no connection, an offline device, a host that does not resolve, an `apiUrl` pointing at nothing. The message names the host and `err.cause` carries the transport's own error. The call is safe to retry. A call cancelled with `{ signal }` stays an `AbortError`.",
   "do": "Check the connection and the `apiUrl`."
  }
 ],
 "no_approval_needed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your AI asked you to approve a Development key. A Development key needs no approval."
  }
 ],
 "no_call_url": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A new signing secret was asked for on a relay that calls no URL, so nothing it does is signed.",
   "do": "Add a `call_url` action to its file first."
  }
 ],
 "no_caller": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A background run (a schedule or a webhook) has no signed-in caller, so it can only use its declared reach (`ctx.app.records`)."
  }
 ],
 "no_credit": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "The AI provider key is saved, but the provider account has no credit, so calls fail.",
   "do": "Add billing on the provider's account."
  }
 ],
 "no_environment": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The approval or key names an environment this app doesn't have: a Live key before the app is live, for one."
  }
 ],
 "no_library_domain": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A purchase email didn't leave: the app's web domain isn't verified yet, and the email links the Library and account page on that domain. Test members in Development get the email in the test mailbox.",
   "do": "Verify it on Domains."
  }
 ],
 "no_neighbor": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Reordering a view's rows: moving a row up or down with no neighbour at that end of the view's own order. Nothing to move past."
  }
 ],
 "no_paid_plan": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This change would leave Live with no paid plan. The message names the plan.",
   "do": "Mark another plan as `paid` under payments.plans in Live's file, then apply it to Live."
  }
 ],
 "no_person": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`notify()` was sent without a `personId`.",
   "do": "Pass the person's user id in this app, never an email address."
  }
 ],
 "no_plans": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "`g.subscriptions.manage()`: the app sells no plans (none listed, and no subscription still charging). A plan removed while members still pay keeps their portal open."
  }
 ],
 "no_subject": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`notify()`'s subject is missing or over 300 characters; the message says which."
  }
 ],
 "no_subscription": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "`g.subscriptions.manage()`: the signed-in person has never paid for a plan through Stripe, so there is nothing to manage.",
   "do": "Show the plans instead."
  },
  {
   "status": "400",
   "kind": "show_upgrade",
   "happened": "Your own Gemmein billing, on Usage: adding or removing a storage pack needs an active Gemmein subscription.",
   "do": "Finish billing setup, then try again."
  }
 ],
 "no_template": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "`gemmein read email_templates`: that email has no template in this environment, so it sends in Gemmein's plain design."
  }
 ],
 "no_text": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`notify()`'s text is missing or over 10,000 characters; the message says which. It is plain text: a notification, not a campaign."
  }
 ],
 "not_a_connection": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "app_switch moves an AI app's own connection to another app — the key that asked isn't a connector's.",
   "do": "Call app_switch on a connector's own connection."
  }
 ],
 "not_a_customer": [
  {
   "status": "404",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `notify()`'s recipient isn't a verified person of this app and environment. One code covers both cases on purpose: existence is never leaked."
  }
 ],
 "not_a_member": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The dashboard's alert settings: the email signed in to the dashboard isn't this account's.",
   "do": "Sign in with the account's email and try again."
  }
 ],
 "not_a_test_member": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The command names a real person, or a post or payment of one. The kit acts on test members only; real members are handled on the dashboard, and real payments are refunded in Stripe."
  }
 ],
 "not_active": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On Settings → Connections: the approval isn't working any more (it ended, was used, or was cancelled), so there is nothing to revoke."
  }
 ],
 "not_available": [
  {
   "status": "404",
   "kind": "show_message",
   "happened": "This server has no dashboard, so payments can't be set here.",
   "do": "Run `npx gemmein apply` to set the cloud's Development."
  },
  {
   "status": "501",
   "kind": "show_message",
   "happened": "This isn't switched on where this was answered. Nothing was done."
  },
  {
   "status": "503",
   "kind": "show_message",
   "happened": "This deployment has nowhere to hold a Development key's one-time reveal link, so the connector's `server_key_create` can't make one this way.",
   "do": "Your human must: Make the key on the dashboard instead — tell them, then call again."
  }
 ],
 "not_callable": [
  {
   "status": "404",
   "kind": "developer_fault",
   "happened": "`g.relays.call`: no relay of that name has an `app_call` trigger.",
   "do": "Check the name, and that the relay's trigger is `{ \"kind\": \"app_call\" }`."
  }
 ],
 "not_carried": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "One line of a go-live's plan that stays behind: the plan says why before you approve it (a condition you can change, named in the line), or a line not reached because an earlier step stopped it. An apply to Live is refused with this code too, when a field's name can't be used, a collection is full, or one change has to reach Live before another; the message says which.",
   "do": "Read the line's own sentence."
  }
 ],
 "not_carried_out": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A Live action that no approval carries out. It is recorded as the reason on a failed answer from `request_read` and on the approval page."
  }
 ],
 "not_development": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Setting a function's Development secret with a Live key. A Development secret is set with a Development key."
  }
 ],
 "not_external": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your pipeline called `/complete`, `/fail` or `/progress` on a run a provider executes; such a run completes on its own."
  }
 ],
 "not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A record you can't see. Existence is never leaked."
  }
 ],
 "not_in_circle": [
  {
   "status": "403",
   "kind": "treat_as_absent",
   "happened": "A circle's posts are for its members: a person posts to a circle only while they are in it.",
   "do": "Ask the circle's creator to add them."
  }
 ],
 "not_live": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your own Gemmein billing: changing the tier of an app that isn’t live. Its tier is chosen when it goes live."
  },
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Asking for a change to Live before the app has gone live."
  },
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The app isn't live yet, so Live has nothing to change and no keys to make."
  }
 ],
 "not_moderated": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "`approve` or `send-back` in a collection whose posts publish when their author says so."
  }
 ],
 "not_on_cloud": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your AI's `plan_buy` or `npx gemmein change buy plan --tier <tier>` reached a server that isn't Gemmein's cloud."
  }
 ],
 "not_open_field": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`open(id)` named a field that isn't open; only the author changes it, with `update()`. The message lists the open fields.",
   "do": "To let readers change it, name it under `\"openFields\"` in the collection file."
  }
 ],
 "not_pending": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On the page the approval link opens: the request can't be answered because it expired (a request lasts 10 minutes) or was already answered.",
   "do": "Run the command again for a fresh code."
  }
 ],
 "not_published": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This app has no site published, or nothing is served on the side asked for (rollback, rebuild, turning previews off)."
  }
 ],
 "not_rankable": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`list({ sort: { by } })` named a field the collection doesn't declare rankable.",
   "do": "Add it to `\"rankable\"` under `collections.<name>` in `app.gemmein.json` (a number field), then apply it."
  }
 ],
 "not_recorded": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't write down what this needs (the event, or the Logs row the change needs), so nothing ran and nothing was made. The message says what to do next."
  }
 ],
 "not_replayable": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Replay applies to a dead, failed or done event; a queued or running one is already on its way."
  }
 ],
 "not_retryable": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Try again on the approval page for a request that can't run again: it is still being carried out, it finished, or it was already tried again."
  }
 ],
 "not_saved": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Updating a relay that gains an action moving money or access: its waiting events couldn't be prepared for the change, so nothing was saved.",
   "do": "Try again."
  }
 ],
 "not_suspended": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Lifting a suspension with `person_unsuspend`: the test member isn't suspended, and nothing changed."
  }
 ],
 "not_verified": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Showing your site on a domain that isn't proved yours yet (`domain_show_site`, `npx gemmein change show_site domain --domain <domain>`, the domain's page).",
   "do": "Add its TXT record and wait for it to verify, then show the site."
  }
 ],
 "not_waiting": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The post isn't waiting: it is already published, was sent back, or its author took it down. A post sent back waits again once its author edits it."
  }
 ],
 "nothing_handed_over": [
  {
   "status": "404",
   "kind": "show_message",
   "happened": "The CLI confirmed a hand-over on a request that made nothing for that machine."
  }
 ],
 "nothing_to_cancel": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer has no paid subscription to cancel."
  }
 ],
 "nothing_to_retry": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Try again on a request Gemmein doesn't carry out, so there is nothing to run again."
  }
 ],
 "nothing_to_test": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Testing a site: this app has no draft and no published site to test, the draft has no files yet, or it has no `index.html`."
  }
 ],
 "notify_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `notify()` hit a cap of 5/person/day (event class) or 200/app/hour. Account-class skips only the per-person cap."
  }
 ],
 "op_failed": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A ctx call from the function couldn't be answered by Gemmein, or its channel failed. The function sees it as `GemmeinError` with this code."
  }
 ],
 "open_field_needs_person": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A secret key called `open(id)`. Each like, vote or flag is a signed-in person's own; your server sets a `\"one of\"` with `update()`, and counters and flags are never written for someone."
  }
 ],
 "open_field_not_allowed": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "`open(id)` on a `private` or `admin_write` collection, where nobody else can change a field.",
   "do": "Open fields work on `shared`, `community`, `public_read`, `addressed` and `direct`."
  }
 ],
 "open_field_too_fast": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "One person changed one record's open fields more than 10 times in a minute.",
   "do": "Show the last state and let them try again in a moment."
  }
 ],
 "open_field_write": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: App code wrote an open field through `create()` or `update()`. A secret key and the dashboard may set a `\"one of\"` to a listed choice, and counters and flags are never written directly."
  }
 ],
 "open_value_not_in_list": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A `\"one of\"` or `\"one per person of\"` field was given a value that isn't one of its choices, or a choice taken off its list; the message lists them.",
   "do": "Send a listed choice."
  },
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Pressing a view's button re-checks the collection's CURRENT open-field choices every time, not the recipe's own cached ones: the move's `to` (or a listed `from`) is no longer one of them."
  }
 ],
 "ops_concurrent": [
  {
   "status": "—",
   "kind": "retry",
   "happened": "The function had too many ctx calls in flight at once.",
   "do": "Await each ctx call, or run fewer at once."
  }
 ],
 "ops_exhausted": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function made more ctx (read and write) calls than a run may."
  }
 ],
 "origin_not_allowed": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The request came from an address this key does not allow. The Development app key works from any secure (https) address, such as a browser builder's preview, a host's preview deploy or your own domain, and from localhost, before and after go-live, with nothing to list. The Live app key works only on the app's verified domains. A Live key on a local page is told: \"Your Live app key refuses local pages; work locally with your Development app key.\" A Development key on any other local address is told: \"With a Development app key, local pages work only on localhost or 127.0.0.1, over http or https.\" Plain http on a public name, a file or a sandboxed frame is told: \"A Development app key works from any secure (https) address, and over plain http only on localhost or 127.0.0.1.\" The body carries `reason` (`no_key`, `secret_key`, `unknown_key`, `local`, `address`, `domain` or `insecure`) to branch on, never the sentence, and, once the key names an app, `live` (true once the app is live) and `environment` (`development` or `production`: whose rule refused the page). A key problem is about the key, whatever the page's address. With no key: \"This request has no app key. Add the app key npx gemmein read app prints.\" With a secret key: \"A secret key never goes in a browser. Use the app key npx gemmein read app prints.\" With a key Gemmein doesn't know: \"This app key isn't recognised. Use the app key npx gemmein read app prints.\" A refused https address on the Live key shows on Logs."
  }
 ],
 "origin_refused": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A browser called `/mcp` from a page that is not https (or this computer). The connector answers https pages only."
  }
 ],
 "output_not_json": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function returned something JSON can't carry.",
   "do": "Return plain data: objects, arrays, text, numbers, true, false or null."
  }
 ],
 "output_too_large": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function's answer is over 256 KB.",
   "do": "Return less, or store it and return a reference."
  }
 ],
 "owner_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Only the app’s owner switches Customer details for AI assistants (Settings → Connections); it is never switched from a chat or the CLI."
  }
 ],
 "owner_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: On the page the approval link opens: the email signed in to Gemmein doesn't own this app."
  }
 ],
 "paid_for_nothing_written": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A `spend_credits` step paid for a `run_function` step that wrote nothing, so the charge is refunded."
  }
 ],
 "parent_ended": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "On the page the approval link opens: the machine that asked has lost its own approval (it ended or was revoked), so there is nothing to approve."
  }
 ],
 "parse_error": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The body sent to `/mcp` isn't valid JSON (JSON-RPC error -32700).",
   "do": "Send one JSON-RPC message, or a batch, as JSON."
  }
 ],
 "payload_too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Over the size cap. The message states it; shrink it. A record's data is at most 32 KB (files go through uploads, never inline). On `g.ai.run()`: the inputs are over 64 KB. On `g.ai.chat()`: the raw body is over 256 KB; shorten the conversation you send."
  }
 ],
 "payment_confirming": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "Stripe has a payment for this app and Gemmein is confirming it. Nothing is charged twice.",
   "do": "Reload the page in a moment."
  }
 ],
 "payment_erased_payer": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment for an address whose owner deleted their account. Nothing was granted.",
   "do": "Refund it, or grant it by hand if it is a new purchase."
  }
 ],
 "payment_gave_nothing": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment arrived, and the customer got nothing for it. The message says what they paid for, and names the payment when its number is known.",
   "do": "Do what the message says. Either stop the subscription and refund the payment, or give the customer what they paid for in People. If that plan or product was removed, give them another one that is still on sale."
  }
 ],
 "payment_held_expired": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment or a full refund reached Live while it was paused, and waited there for more than 30 days. Nothing was given for the payment, and nothing was taken back for the refund. The message names the payment. When an event from Stripe couldn't be read, it names the days to check in Stripe instead.",
   "do": "Do what the message says. Refund the payment in Stripe, or end the refunded customer's access in People."
  }
 ],
 "payment_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `refund`: no payment with that reference in Development yet."
  }
 ],
 "payment_required": [
  {
   "status": "402",
   "kind": "show_upgrade",
   "happened": "Going live needs a card on Gemmein billing. Charging starts when you go live.",
   "do": "Your human must: Pay for the plan on the dashboard's Go live page — tell them, then call again."
  }
 ],
 "payments_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Live's payments changed since you looked."
  }
 ],
 "payments_closed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Payments are turned off in this environment, so nothing can be added or copied into it."
  }
 ],
 "payments_live_refused": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Payments are set in Development, or in Live's file through its approval; a Live price is never set directly."
  }
 ],
 "payments_not_configured": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: No plans or products exist in this environment, or Stripe isn't connected in this environment."
  }
 ],
 "payments_not_saved": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't save payments just now. Nothing was changed.",
   "do": "Try again in a moment."
  }
 ],
 "payments_off": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Payments are turned off in this environment, so `checkout` and `buy` are refused and nothing can be bought here."
  }
 ],
 "payments_unconfirmed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't confirm the payments save.",
   "do": "In Development, read payments again (`npx gemmein read file --section payments`) to see what was saved. On Live, check Payments on the dashboard before anything is sent again."
  }
 ],
 "payments_unreadable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Connecting a Stripe key on the Payments page: Gemmein couldn't read this environment's payments to check the key. Nothing was saved.",
   "do": "Try again in a moment."
  }
 ],
 "people_limit_reached": [
  {
   "status": "403",
   "kind": "temporarily_unavailable",
   "happened": "“This app isn’t taking new sign-ups right now.” Legacy only — current pricing has no people limit, so no app receives this code any more. People already signed up keep working."
  }
 ],
 "person_erased": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The conversation's customer was erased, so their address is gone from it. A reply, from an AI or the dashboard's Inbox, is refused with nothing sent: \"This person was erased — there is no address to reply to.\" Fetching one of their messages again is refused too: \"This person was erased — their message is not fetched again.\""
  }
 ],
 "person_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: No person with this id in this app and environment; ids come from `verifySession()` or the dashboard, never from an email. Existence is never leaked."
  }
 ],
 "person_private": [
  {
   "status": "403",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A private account's followers and following show only to the people it accepted."
  }
 ],
 "person_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A secret key's `create()` or `upload()` on `private`, `shared` or `community` names no person; pass `{ for: personId }`. On `direct`, name both: `{ from: authorId, for: recipientId }`."
  }
 ],
 "person_storage_full": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "One person's files would pass their share: the larger of 10% of the app's storage or 2 GB."
  }
 ],
 "person_suspended": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Access stays off until the owner reactivates them in the dashboard. `holdings()` still answers, flagged `suspended: true`."
  }
 ],
 "person_unavailable": [
  {
   "status": "403",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A follow, a message or a direct file across a block, whoever made the block. The answer never says who blocked."
  }
 ],
 "pick_an_app": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "On the page the approval link opens: you have several apps.",
   "do": "Choose which one this Development approval is for."
  }
 ],
 "plan_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Going live: the plan or its price changed since it was shown. Nothing was charged."
  }
 ],
 "plan_ended": [
  {
   "status": "402",
   "kind": "show_upgrade",
   "happened": "Buying a plan: the account's Gemmein plan has ended, so its Live apps are paused."
  }
 ],
 "plan_has_no_link": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "The plan has no Payment Link Gemmein made in this environment yet."
  }
 ],
 "plan_mode_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The plan payment page changed while it was open."
  }
 ],
 "plan_not_purchasable": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "That's the free default plan; nothing to buy."
  }
 ],
 "plan_not_sellable": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.subscriptions.checkout` on a plan sold through a relay, or not sold yet, so it has no Payment Link to open."
  }
 ],
 "plan_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A Live approval request states no plan: the exact body it will send."
  }
 ],
 "plan_too_long": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Applying app.gemmein.json to Live: the change has more lines than one approval can hold. Nothing was asked for and nothing changed.",
   "do": "Send it to Live in smaller parts."
  }
 ],
 "plan_unconfirmed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Going live: Gemmein couldn't confirm your plan change with Stripe. Nothing is live yet. Press Go live again in a minute."
  }
 ],
 "plan_unfinished": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "The plan payment didn't finish. The page says whether the charge was credited or nothing was charged.",
   "do": "Try again in a few minutes."
  }
 ],
 "plan_unreadable": [
  {
   "status": "409",
   "kind": "temporarily_unavailable",
   "happened": "Going live or buying a plan: Gemmein couldn't read your plan."
  }
 ],
 "platform_changed": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "An AI-asked go-live for an app that ran only as a mobile app, approved after the app changed to run on the web too. The approval's confirmation that no secret key ships in the app covered only the mobile app, so nothing went live and nothing was charged.",
   "do": "Ask again; the new request is approved in the browser."
  }
 ],
 "platform_domain": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The domain is the app's Gemmein address, which comes with its site and is not removed through domains. Your own domain can be added alongside it."
  }
 ],
 "portal_rate_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "`g.subscriptions.manage()`: the person opened the portal more than 10 times in 10 minutes. Development also allows an app 100 opens an hour.",
   "do": "Show the message and let them try again in a few minutes."
  }
 ],
 "portal_unavailable": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "`g.subscriptions.manage()`: the customer portal can't open right now, because Stripe isn't connected here or the key lacks Customer portal: Write. The message is safe to show; in Development, `ownerDetail` says what the owner fixes on the Payments page."
  },
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "`g.subscriptions.manage()`: Gemmein couldn't read the app's payments for a moment, or Stripe was busy. Nothing changed. The message tells the customer to try again."
  },
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "`g.subscriptions.manage()`: Gemmein couldn't reach Stripe to open the portal. Stripe was unreachable; nothing in your app needs fixing. Nothing changed.",
   "do": "Let them try again shortly."
  }
 ],
 "posts_unpublished": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A rule change that shows every record (to `private`, `admin_write`, `addressed` or `direct`) while some posts aren't published: waiting, sent back, taken down by their author, or a draft. \"2 posts aren't published — publish or delete them first.\""
  }
 ],
 "posts_waiting": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Owner approval can't be turned off, and the rule can't move to one without approval, while posts wait for it. The answer carries `waiting`, the count."
  }
 ],
 "preview_address": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The domain is your host's preview address (`my-app.vercel.app`); Gemmein can't check it or send from it."
  }
 ],
 "preview_link_off": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The preview link is off, so it has no link to change. That makes a new link: `site_share_link` with `on: true`, `npx gemmein change share_link site --on`, or Turn on on the Site page."
  }
 ],
 "price_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`npx gemmein apply`: a plan or product sells through Stripe without a price; the message names it. Gemmein makes its Payment Link from the price, so give it one."
  }
 ],
 "product_not_sellable": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.payments.buy` on a product sold through a relay, not sold yet, or with no Payment Link Gemmein made, so it has no Payment Link to open."
  }
 ],
 "promote_partial": [
  {
   "status": "502",
   "kind": "retry",
   "happened": "A promote from before 0.31.6 stopped part-way: one step on Live failed or didn't answer. `carried` and `notCarried` name every line. A promote is gone for an app that is already live.",
   "do": "Read Live's file with `npx gemmein pull --live`, add what was not carried, then `npx gemmein apply --live`."
  },
  {
   "status": "409",
   "kind": "show_message",
   "happened": "A promote from before 0.31.6 stopped part-way: Live refused one line, and `failed` names it with its own code and reason. A promote is gone for an app that is already live.",
   "do": "Read Live's file with `npx gemmein pull --live`, change what the reason names, add what was not carried, then `npx gemmein apply --live`."
  }
 ],
 "protected_account": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: This account is protected: it can't be deleted, and nothing is applied to Live on its apps; retrying cannot help."
  }
 ],
 "prove_needs_test_members": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The connector’s app_prove tool: a proof signs in as two test members, and Development has fewer than two. It also answers when Development has no public key to sign test members in with: open the app's Development on the dashboard once, then try again."
  }
 ],
 "provider_busy": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "The AI provider key is saved, but the provider was busy, so the test call didn't finish.",
   "do": "Nothing: Gemmein tests the key again on the next check."
  }
 ],
 "provider_error": [
  {
   "status": "the provider's",
   "kind": "show_message",
   "happened": "Thrown by `g.ai.text()` and `g.ai.runText()`: the provider's own non-2xx, its message in `err.message`; `g.ai.chat()` and `g.ai.run()` return it as it came.",
   "do": "See AI tools (guide {topic: \"ai-tools\"})."
  }
 ],
 "provider_outcome_unknown": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "The email provider didn't give a clear answer, so Gemmein can't tell if this domain's email has stopped. The domain is still here. If you were removing the domain, your site may already be off it.",
   "do": "Try again in a minute to finish."
  }
 ],
 "provider_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "More than one provider key is set and the call named none; pass `provider`."
  }
 ],
 "provider_secret_required": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Gemmein was asked to make the secret for a relay whose sender always makes its own: Stripe's format (paste its `whsec_…`), or an `ed25519` or `ecdsa-p256-sha256` recipe (paste the sender's public key).",
   "do": "Paste it on the automation's page (Automations → <name>), or pipe it to `npx gemmein change set_signing_secret relay --name <name>`."
  }
 ],
 "provider_unavailable": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Removing a domain: the mail provider couldn't take its email half down. The domain is still here."
  },
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't reach the hosting network just now to update the preview."
  },
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Changing or turning off the preview link: not everyone is cut off yet. Unpublishing the preview: Gemmein couldn't reach the hosting network and nothing changed."
  }
 ],
 "provider_unreachable": [
  {
   "status": "502",
   "kind": "retry",
   "happened": "The provider did not answer before the first byte; nothing was charged and the credit is refunded.",
   "do": "Call again in a moment."
  }
 ],
 "publish_budget": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "Never an answer of its own: the reason a publish went up untested when Gemmein ran out of time to test the pages. The publish answers PUBLISHED and says “Published UNTESTED” with this reason. It isn't a fault in the site."
  }
 ],
 "publish_done": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "That publish was already finished."
  }
 ],
 "publish_in_progress": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "Another publish of this site is running."
  },
  {
   "status": "503",
   "kind": "retry",
   "happened": "Your preview is being updated: another update of this site is finishing.",
   "do": "Try again in a minute."
  }
 ],
 "publish_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "No such publish for this app, or one that was not finished within an hour and was discarded."
  }
 ],
 "publishable_key_refused": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Connecting Stripe: the pasted key is a publishable key (`pk_…`), which can't create anything.",
   "do": "Create a restricted key in Stripe and paste that."
  }
 ],
 "rate_limit_exceeded": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Too many Google sign-in attempts for this app and address, on the start, nonce, token or exchange call — independent of the sign-in code email's own limit."
  }
 ],
 "rate_limited": [
  {
   "status": "429",
   "kind": "retry",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Too many approval requests, or too many codes tried, from this network, or more than 20 plan payment pages from one account in an hour (use the page already sent). `resetAt` says when to try again."
  }
 ],
 "raw_calls_off": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "The browser may not compose provider requests for this provider (`g.ai.chat`).",
   "do": "Call a named tool with `g.ai.run`, or set `settings.ai.<provider>.rawCalls` to true in app.gemmein.json."
  }
 ],
 "reach_denied": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function asked for something outside its declared reach; the message names it.",
   "do": "Declare it in the function's `reach`, or stop asking for it."
  }
 ],
 "read_failed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Removing a domain: Gemmein couldn't read this app's sender domain right now, so nothing was removed (`npx gemmein change remove domain --domain <domain>` and the dashboard's own domain removal run the same check).",
   "do": "Try again in a minute."
  }
 ],
 "receipt_required": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The CLI confirmed a hand-over without the receipt that came inside it, or with a wrong one. Only the machine holding the request's key can open the receipt.",
   "do": "Run the command again."
  }
 ],
 "receiver_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Receiver: more than 120 verified events in a minute for this app; `resetAt` says when. Unverified traffic never spends this budget."
  }
 ],
 "receiver_secret_unreadable": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "Changing how an automation checks its sender: Gemmein couldn't read the automation's secret just now, so it couldn't tell whether the secret still fits. The automation was not changed.",
   "do": "Try again in a minute."
  }
 ],
 "receiver_secret_wont_open": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Changing how an automation checks its sender: Gemmein can't open the automation's stored secret, and trying again won't open it. The automation was not changed.",
   "do": "Paste a new secret for the automation, then try again."
  }
 ],
 "record_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: An AI's `record_update`, `record_delete` or `record_publish` named a record id Live doesn't have in that collection, so nothing was asked of you."
  }
 ],
 "refund_in_stripe": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A refund is never made from a chat. Once Stripe confirms it, a full refund ends what the payment unlocked and takes back its credits; a part refund leaves what it unlocked in place and takes back its credits in proportion.",
   "do": "Refund it in Stripe → Payments → Refund, with the amount, the customer and the payment the answer gives."
  }
 ],
 "refund_without_purchase": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment provider told one of your automations about a refund. A day later, no purchase with that reference had reached this app. Nothing was given, and nothing is owed. If a purchase with that reference, for the same person and product, arrives within 30 days of the refund, it is recorded and marked refunded straight away. The customer gets nothing from it, and no email is sent. This Problem then closes.",
   "do": "Look up the reference with the payment provider that sent the refund."
  }
 ],
 "refusals_not_logged": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "More than 200 refused purchases from signed-out visitors in one hour; the rest of that hour were counted, not listed one by one."
  }
 ],
 "refused": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "Gemmein refused the request and named no more specific code. The message says why. Nothing was changed.",
   "do": "Change what the message names (a field to send, a value to fix), then send the call again."
  }
 ],
 "relay_capped": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The environment holds 150 relays. Limits are raised on request.",
   "do": "Delete one, or fold two into one."
  }
 ],
 "relay_event_busy": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "The run is still queued or running. Only a finished run (done, failed or dead) runs again."
  }
 ],
 "relay_event_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "No relay run with that id in Live. `read {what: \"relay_runs\", env: \"live\"}` (`npx gemmein read relay_runs --live`) lists them."
  }
 ],
 "relay_failed": [
  {
   "status": "500",
   "kind": "show_message",
   "happened": "`g.relays.call`: what the charge paid for failed (the collection was removed, the write was refused). The credits came back once; the answer carries `refunded: { credits, balance }`, or `refundPending` while Gemmein retries the refund until it lands. It is also the alert a relay raises when an event ends dead."
  }
 ],
 "relay_grant_refused": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "`g.relays.call`: the automation gives access, a plan, credits or a product to whoever calls it, so it doesn't run and nothing was charged. A permanent refusal: calling again answers the same.",
   "do": "Your human must: Change the automation's trigger: give paid access from a payment automation, from a change to a field members can't set (lockedFields), or from a collection no member writes (addressed, admin_write) — tell them, then call again."
  }
 ],
 "relay_key_as_secret": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A relay that checks a shared secret holds a public key, so every event is refused: \"this relay's stored value is a public key; paste the sender's signing secret\".",
   "do": "Paste the sender's signing secret on the automation's page (Automations → <name>)."
  }
 ],
 "relay_missing": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A relay action, or a product's or plan's `sold`, names a relay that doesn't exist in this environment."
  }
 ],
 "relay_paused": [
  {
   "status": "503",
   "kind": "retry",
   "happened": "`g.relays.call`: the relay is paused, so nothing was charged.",
   "do": "Resume it on the Automations page, or try again later."
  }
 ],
 "relay_self_grant": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "An automation gives access, a plan, credits or a product on a trigger a member can set off alone, so it stops running, every action and not only the grant, until its trigger changes: \"Automation <name> stops running until you change its trigger: <who> could set it off and get <what> free.\"",
   "do": "Your human must: Change its trigger: give paid access from a payment automation, from a change to a field members can't set (lockedFields), or from a collection no member writes (addressed, admin_write) — tell them, then call again."
  }
 ],
 "relay_unsigned_event": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A relay acts on events its sender doesn't sign, without the opt-in, so every event is refused: \"this relay acts on events its sender doesn't sign — every event is refused until you set trigger.trustUnsignedEvents: true on it, or keep it to write_record and call_url\".",
   "do": "See Unsigned events (guide {topic: \"relays\"})."
  }
 ],
 "relays_delayed": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "In Live, a relay's events waited more than 30 seconds to run. They are kept and run in order; the message says whether your own relays were at their limit.",
   "do": "See Relays (guide {topic: \"relays\"})."
  }
 ],
 "relays_dev_capped": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A Development app passed 120 immediate automation runs in an hour (300 across your account); the rest run within minutes, none dropped."
  }
 ],
 "relays_held": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A relay's event waited more than 60 seconds behind an earlier event for the same record or person; the message names the relay it waits behind and why.",
   "do": "Resume or fix that relay."
  }
 ],
 "remove_failed": [
  {
   "status": "502",
   "kind": "retry",
   "happened": "Deleting a function timed out partway through, so it may not have been removed from Cloudflare. Nothing about the stored listing changed otherwise."
  }
 ],
 "remove_not_confirmed": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The plan would remove something this file no longer names (nested in `app_file_refused`'s own `refusals`).",
   "do": "Confirm every planned removal by name: `npx gemmein apply --remove \"<kind.name>\"` (repeatable; the connector's `apply` sends the same names in its own `remove` list)."
  }
 ],
 "remove_not_planned": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "`--remove` (or the connector's `apply` `remove` list) named something the plan does not remove (nested in `app_file_refused`'s own `refusals`). `remove` only confirms a removal the plan already named, never a second way to delete something."
  }
 ],
 "reorder_not_allowed": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Reordering a view's rows: the view's collection no longer declares a rankable field — it did when the view was pushed.",
   "do": "Push the view again once its recipe matches."
  }
 ],
 "reorder_not_enabled": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Reordering a view's rows: this view has no `reorder` declared.",
   "do": "Push a view that declares one."
  }
 ],
 "replace_every_key_setup_failed": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "Approving “Replace every key” (Keys, `server_key_replace_all`, or `npx gemmein change replace_all server_key`): Gemmein couldn't start replacing your Live key, so nothing was made or changed, the reason on a failed answer from `request_read` and on the approval page.",
   "do": "Ask again."
  }
 ],
 "reply_has_secret": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A reply to a customer holds something shaped like a secret key. A key never goes to a customer; nothing was asked or sent — rewrite the reply without it."
  }
 ],
 "reply_only": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This direct collection only allows replying to people who wrote to you first."
  }
 ],
 "request_limit": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "A person has the most follow requests waiting that they can have: 500 sent (50 in Development), or 1,000 received (100 in Development).",
   "do": "Cancel one, or try again once some are answered."
  }
 ],
 "request_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "No follow request from that person is waiting. `g.people.requests()` lists the ones that are."
  }
 ],
 "resend_error": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The email provider refused or didn't answer while setting up the domain's email. If it refused, nothing changed: try again in a minute."
  }
 ],
 "reserved_key": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A `notify()` key starting `gemmein:`. Those keys are Gemmein's own.",
   "do": "Choose another."
  }
 ],
 "reserved_name": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An OpenAI-compatible endpoint's name includes a provider Gemmein connects directly.",
   "do": "Choose that provider from the list, or give the endpoint a name of its own (like OpenRouter or Azure)."
  }
 ],
 "result_refused": [
  {
   "status": "422",
   "kind": "developer_fault",
   "happened": "Your pipeline's `/complete` couldn't be stored, or its tool no longer exists. The run failed and its hold was returned."
  }
 ],
 "return_url_not_allowed": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The web redirect's `returnUrl` isn't one of this app's verified domains or a Gemmein host. Checked first, on both the start of the redirect and the callback that lands back from Google.",
   "do": "Pass a verified address."
  }
 ],
 "reveal_link_failed": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "After you approved a new Development key's one-time reveal link, Gemmein couldn't store the link, so the key was revoked rather than left live with no way to ever read it. Nothing is live under it.",
   "do": "Run the command again in a minute."
  }
 ],
 "review_required": [
  {
   "status": "428",
   "kind": "show_message",
   "happened": "Going live without naming the Development you reviewed.",
   "do": "Check the list of what goes live once more, then press Go live."
  }
 ],
 "rule_conflict": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A create names a collection that already exists with another rule."
  }
 ],
 "run_busy": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "Your pipeline: a completion of this run is already in progress.",
   "do": "Wait for its answer, up to five minutes if that call was lost."
  }
 ],
 "run_ended": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.runs.cancel` on a run that already ended, or your pipeline called `/complete`, `/fail` or `/progress` on one."
  }
 ],
 "runs_capped": [
  {
   "status": "429",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.runs.start`: the person already has 10 runs open (queued or running)."
  }
 ],
 "scan_changed": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "An AI-asked go-live approved after Gemmein's check of the app for secret keys changed (a site it could read when your AI asked couldn't be read when you approved), so your confirmation no longer covers it. Nothing went live and nothing was charged.",
   "do": "Ask again; the new request is approved in the browser."
  }
 ],
 "scheme_renamed": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "A relay saved before the `hmac_sha256_header` scheme was renamed `signature` refuses every event until its definition is saved again; nothing else changes. A definition that names the old scheme is refused at save with `invalid_definition`, naming the new one."
  }
 ],
 "scope_denied": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Secret key used outside its dashboard-configured scope:\n- A scoped key called a collection it wasn't given, tried to write when it may only read, or tried to delete when only \"deletes too\" would allow it. A full key reaches every collection, including ones added later.\n- A secret key asked to sign in as the account's owner — that's the CLI's own `npx gemmein login`, approved in the browser.\n- On `g.ai.chat()`: a secret key called it. `g.ai.chat()` is for the browser; a server calls the provider directly."
  }
 ],
 "seal_key_required": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A Development server key was approved for a CLI that sent no key to lock it to its machine, so the key was made and revoked at once.",
   "do": "Run `npx gemmein@latest` and the command again."
  }
 ],
 "secret_file": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A chat put named a file that is never sent to a site: a secret-shaped file (`.env`, `*.pem`, `*.key`, `id_rsa` and the like) or a dot-file. Nothing was put. A key belongs in a relay or the app's own server; the page uses its public key."
  }
 ],
 "secret_hosts_in_browser": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A function's Live secret is bound to the host(s) your human ticks in their own browser, in the approval Gemmein opens — never typed or chosen by the CLI or an AI directly. Nothing was stored by the call that got this refusal; stage the value (piped from stdin, never on the command line) and open that approval with `npx gemmein change set secret --function <function> --secret <SECRET> --host <host>`."
  }
 ],
 "secret_hosts_outside_reach": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Using Development's value for a Live secret: the websites Development sends it to aren't among those Live's function reaches, or the approval named a wider one. Nothing was stored.",
   "do": "Type the secret's value for Live on the function's page in the dashboard."
  }
 ],
 "secret_key_expired": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A key handed out by a browser approval has ended; the message names the instant.",
   "do": "Run `npx gemmein login` and approve it again; this machine's Development approval lasts 7 days."
  }
 ],
 "secret_key_in_client": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "A secret key (`sk_`) was handed to `gemmeinServer()` running in a browser or a mobile app; it refuses to run there.",
   "do": "Keep the key on the app's own server (an API route, a server action, a worker) and call that from the app."
  }
 ],
 "secret_key_public": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Going live reads your live site, and it found a secret key on a public page, or in a script that page loads from your own site.",
   "do": "Move the key to the app's server and redeploy. Then replace the key. A Gemmein key is replaced under Keys in the dashboard. Any other key is replaced at its provider. Then go live again."
  }
 ],
 "secret_key_refused": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Connecting Stripe: the pasted key is a secret key (`sk_…`). It can move money, so Gemmein doesn't hold it.",
   "do": "Create a restricted key in Stripe and paste that."
  }
 ],
 "secret_not_declared": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The function doesn't name that secret in its `secrets`."
  }
 ],
 "secret_not_for_host": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function sent a secret to a host the secret isn't bound to; the call was refused."
  }
 ],
 "secret_not_in_development": [
  {
   "status": "404",
   "kind": "show_message",
   "happened": "Using Development's value for a Live secret: Development holds no value for it. Nothing was stored.",
   "do": "Type the secret's value for Live on the function's page in the dashboard."
  }
 ],
 "secret_not_staged": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Setting a Live function secret: the value staged for the approval is gone (a stage lasts 15 minutes) or was already taken by another approval. Nothing was stored."
  }
 ],
 "secret_scan_confirm_required": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "A mobile-only app has no website for Gemmein to scan when you go live.",
   "do": "Run `npx gemmein check` on the built app, or confirm that no secret key ships in the app: in the dashboard, or with `npx gemmein promote --confirm-no-secret-key` (the confirmation is logged)."
  }
 ],
 "secret_scan_failed": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Going live checks the last scan the CLI recorded, and that scan found a secret key in your build.",
   "do": "Move the key to the app's server and rebuild. Then replace the key. A Gemmein key is replaced under Keys in the dashboard. Any other key is replaced at its provider. Then run `npx gemmein check` again."
  }
 ],
 "secret_scan_incomplete": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Going live couldn't finish reading one of your verified domains for secret keys within its 15 s budget, and there's no CLI scan on record to fall back on.",
   "do": "Run `npx gemmein check` in the project, or confirm in the dashboard that no secret key ships in the site (the confirmation is logged), then go live again."
  }
 ],
 "secret_unreadable": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Using Development's value for a Live secret: Development's value can't be read here. Nothing was stored.",
   "do": "Type the secret's value for Live on the function's page in the dashboard."
  }
 ],
 "secure_store_unavailable": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "Sign-in couldn't save the session token, so it throws instead of returning a session that would be lost on the next launch. All three of the SDK's stores raise it:\n- `BrowserTokenStore` (`@gemmein/sdk`): the browser refused the `localStorage` write (private mode past its quota, site data blocked, a sandboxed iframe).\n- `@gemmein/sdk/expo`: `expo-secure-store` is not installed, or the device refused the write.\n- Swift `KeychainTokenStore`: the Keychain refused, and the OSStatus is in the message. `-34018` is an unsigned build with no keychain access group, so sign the app (ad-hoc is enough).The store's own error is on `err.cause` (in Swift, in the message). Reads and clears stay lenient on all three: an unreadable store means signed out, never a crash. The session itself is valid, so an app that should keep running catches this one code and rebuilds its client with a `MemoryTokenStore`. See [Mobile](/mobile)"
  }
 ],
 "send_failed": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The mail could not be sent, or the sending domain could not be checked just then. Nothing was sent or recorded and no cap is spent."
  }
 ],
 "sender_domain_required": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `notify()`, a relay's `email_person`, and the dashboard Inbox (a new conversation or a reply) send only from your own verified sender domain. Until one is verified on the Domains page, the send is refused: nothing is sent or recorded, no cap is spent. Before a domain is verified, Gemmein sends two kinds of email for your app: sign-in codes and sign-in alerts. Nothing else. A test member’s email in Development needs no domain: it lands in the test mailbox."
  }
 ],
 "sends_disabled": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Addressed records are sent from the dashboard or a relay."
  }
 ],
 "sensitive_field": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A declared field's name says it holds health or medical data, biometric data, a government ID number or payment card details (`ssn`, `passport_number`, `card_number`, `cvc`, `diagnosis` and similar). Collections don't hold these, and payments go through Stripe. `npx gemmein check`/`apply`, your AI's `apply` and the dashboard's field editor all refuse it."
  }
 ],
 "session_expired": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "`verifySession()`: the session ended (the message names when).",
   "do": "Send the person back to sign-in."
  }
 ],
 "session_invalid": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "`verifySession()`: no session matches this token."
  }
 ],
 "session_required": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.ai.chat()` or `g.credits.balance()` without a signed-in person."
  }
 ],
 "session_revoked": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "`verifySession()`: a newer sign-in, a sign-out, or the owner ended this session.",
   "do": "Send the person back to sign-in."
  }
 ],
 "shape_changed": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "A collection's shape changed since the list was shown."
  }
 ],
 "share_link_changes_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Development changes each app's share link up to 20 times a day, and today's changes are used. The link you have still works."
  }
 ],
 "sign_in_required": [
  {
   "status": "401",
   "kind": "sign_in_again",
   "happened": "The hosted connector was asked for a tool that needs your app before the AI app signed in. The answer carries a `WWW-Authenticate` challenge, and the AI app opens your browser on Gemmein's approval page; after Approve it repeats the call.",
   "do": "Approve it, if this request was asked for."
  }
 ],
 "simulation_failed": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "Development only: the local payment simulator couldn't complete the round trip."
  }
 ],
 "site_errors_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "A site sent its error reports for the hour (120 on Development, 600 on Live), or one visitor sent too many in a few minutes. More reports are dropped until the limit resets."
  }
 ],
 "site_errors_off": [
  {
   "status": "403",
   "kind": "temporarily_unavailable",
   "happened": "Error reports are switched off for this environment, so its pages' errors aren't collected right now."
  }
 ],
 "site_failed": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "Putting a site version live, or a Live rebuild, failed. The site's own FAILED words, with the step, the file and the fix, are the reason on a failed answer from `request_read` and on the approval page."
  }
 ],
 "site_file_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Development takes up to 4,000 file puts a day for each app from a chat, and today's are used."
  }
 ],
 "site_file_mismatch": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A file Gemmein holds, or the copy it received, does not match its hash, so it is not served; nothing changed at the site's address. A publish from a computer answers it as FAILED at `upload` (422), naming the file."
  }
 ],
 "site_file_missing": [
  {
   "status": "422",
   "kind": "developer_fault",
   "happened": "FAILED at `upload`: a file in the publish was not sent to Gemmein, or the copy Gemmein received is a different size from the one the publish named. The answer names the file; nothing was put up.",
   "do": "Run the publish again: it sends only what is missing."
  }
 ],
 "site_publish_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Development publishes each app's site up to 200 times a day, and today's are used. Batch several changes into one publish; a publish that changes nothing does not count."
  }
 ],
 "site_revoke_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Development turns each app's previews off up to 20 times a day, and today's are used."
  }
 ],
 "site_rollback_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Development rolls each app's site back up to 100 times a day, and today's are used."
  }
 ],
 "site_test_cap": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Development tests a site up to 20 times a day for each app and 60 times a day for each account, and a publish is tested up to 200 times a day for each app. Today's are used."
  }
 ],
 "site_test_failed": [
  {
   "status": "422",
   "kind": "show_message",
   "happened": "FAILED at `test`: an uncaught JavaScript error in the draft's own files, a page that never finishes loading, a page that crashes the browser, or a page that keeps asking for files stopped the publish. The answer names the page, the file and line when known, and the fix; nothing was put up."
  }
 ],
 "site_test_failed_to_run": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "The test could not run. A publish goes ahead and says “Published UNTESTED” with the reason; `site_test` on its own says it could not run."
  }
 ],
 "site_test_no_pages": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "The test ran out of time before a page loaded, so no page was tested. A publish still goes up and says “Published UNTESTED” with this reason; `site_test` on its own answers this code. It isn't a fault in the site.",
   "do": "Test again in a minute."
  }
 ],
 "site_test_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Reading a test run: no run with that id for this app. Reports are kept 7 days, the newest 20."
  }
 ],
 "site_test_running": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "A test of this site has been running longer than a test can. `site_test_read` shows the last runs.",
   "do": "Try again in a minute."
  }
 ],
 "site_test_unavailable": [
  {
   "status": "503",
   "kind": "show_message",
   "happened": "Testing a site isn't switched on where this request was answered. Publishing still works.",
   "do": "Publish the draft without a test."
  }
 ],
 "site_too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "The draft would be over 50 MiB, the most a site holds. On a download: that version is too large to hand back as one zip."
  }
 ],
 "sites_unavailable": [
  {
   "status": "503",
   "kind": "temporarily_unavailable",
   "happened": "Publishing sites is not switched on where this request was answered. Nothing was published."
  }
 ],
 "size_mismatch": [
  {
   "status": "422",
   "kind": "developer_fault",
   "happened": "FAILED at `upload`: a file in the publish was not sent to Gemmein, or the copy Gemmein received is a different size from the one the publish named. The answer names the file; nothing was put up.",
   "do": "Run the publish again: it sends only what is missing."
  }
 ],
 "slow_down": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The CLI asked whether a request was approved more often than every few seconds. The answer carries the `interval` to wait; the CLI follows it."
  }
 ],
 "source_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Receiver: more than 60 unverified calls in a minute from one address. Verified events count against the app, unverified ones against the address they came from; `resetAt` says when."
  }
 ],
 "stale_report": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "An error report's time is more than 5 minutes from now, so it was refused."
  }
 ],
 "start_rate_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "The dashboard Inbox: 30 new conversations in an hour from this app. Replies in existing conversations are not counted.",
   "do": "Wait a moment."
  }
 ],
 "step_attempts": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "A key page has had its 10 tries.",
   "do": "Start again from a new link."
  }
 ],
 "step_attention": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Stripe's bill and Gemmein's records disagree about the account's plan, so the plan payment page stopped and Gemmein's team was alerted. Nothing more is charged.",
   "do": "Don't send another payment link. Write to hello@gemmein.com."
  }
 ],
 "step_busy": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "A key is still being checked on the page."
  }
 ],
 "step_cancelled": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The key page or plan payment page was cancelled, and nothing changed."
  }
 ],
 "step_closed": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "A key page had already ended, and nothing changed."
  }
 ],
 "step_done": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "The plan payment page is finished.",
   "do": "Reload it to see where the account's plan stands."
  }
 ],
 "step_env_changed": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A key page is for another environment than the one open now.",
   "do": "Reload it."
  }
 ],
 "step_expired": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The link of a key page or plan payment page expired, and nothing changed."
  }
 ],
 "step_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The link of a key page or plan payment page isn't for this Gemmein account, or it has ended."
  }
 ],
 "step_open_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "An account opened 30 key pages in an hour.",
   "do": "Use the page already sent, or try again later."
  }
 ],
 "step_rate_limited": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "One account tried more than 30 keys on key pages in an hour.",
   "do": "Wait a little, then try again."
  }
 ],
 "step_revoked": [
  {
   "status": "409",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The key page or plan payment page was withdrawn before it was used, and nothing changed."
  }
 ],
 "step_used": [
  {
   "status": "409",
   "kind": "already_taken",
   "happened": "A key was already saved on this page, so nothing more is taken from it."
  }
 ],
 "storage_over_new_limit": [
  {
   "status": "409",
   "kind": "show_upgrade",
   "happened": "Your own Gemmein billing: removing a storage pack or moving a Live app down a tier while its files don't fit the storage it would have afterwards (its tier's storage plus the packs left). Nothing is charged or changed.",
   "do": "Delete files, or keep or add a pack, then try again."
  }
 ],
 "store_error": [
  {
   "status": "500",
   "kind": "temporarily_unavailable",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A change did not reach Gemmein's store, or was made but could not be read back (adding a domain, for one). The message says whether anything was added."
  }
 ],
 "stripe_account_in_use": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein apply` changing payments: this environment's Stripe account is connected to another Gemmein account, so payments here can't change. Connecting that account's key on the Payments page is refused the same way."
  },
  {
   "status": "—",
   "kind": "show_message",
   "happened": "This Stripe account is connected to another Gemmein account, so payments here can't be changed. Connecting that account's key on the Payments page is refused with the same code (409)."
  }
 ],
 "stripe_connection_broken": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "Gemmein's checks found your Stripe key revoked or changed, or its webhook deleted, disabled, pointed elsewhere or missing events.",
   "do": "Open Payments to fix it."
  }
 ],
 "stripe_key_broken": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Stripe no longer accepts the key Gemmein holds (revoked or changed), so Gemmein stopped using it. Payment Links already out keep selling."
  }
 ],
 "stripe_key_needed": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A plan or product priced to sell through Stripe needs a Stripe key here; the message names the item."
  }
 ],
 "stripe_key_permissions": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The Stripe key lacks a permission this change needs; the message names it."
  }
 ],
 "stripe_key_plan_rows": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A first plan sold through Stripe (by `npx gemmein apply`, on the Payments page, or by an apply to Live) on a key made with the five permissions for products. A key that sells plans needs two more: Customer portal and Subscriptions, both under Billing, set to Write. Nothing was made in Stripe, and payments were not changed."
  }
 ],
 "stripe_key_rejected": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Stripe refused the key while Gemmein worked in Stripe; nothing was saved."
  }
 ],
 "stripe_key_required": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `npx gemmein apply`: a plan or product sells through Stripe and Stripe isn't connected here."
  }
 ],
 "stripe_key_too_broad": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The Stripe key was changed and can now do more than Gemmein needs, so Gemmein stopped using it."
  }
 ],
 "stripe_link_off": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "A Payment Link Gemmein turned off can't sell again; the message names the item.",
   "do": "Set a price to make a new one."
  }
 ],
 "stripe_link_still_on": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A Payment Link that Gemmein should have turned off is still on in Stripe, so it may still take payments. Gemmein tries again every hour.",
   "do": "Turn it off in Stripe, under Payment Links."
  }
 ],
 "stripe_not_connected": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `pay` or `refund`: Development has no Stripe key."
  }
 ],
 "stripe_payment_unresolved": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment arrived that no plan or product can be named for. Nothing was granted.",
   "do": "Grant it by hand or refund it in Stripe."
  }
 ],
 "stripe_payments_closed": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A payment arrived after payments were turned off. Nothing was granted.",
   "do": "Refund it in Stripe or grant it by hand."
  }
 ],
 "stripe_refused": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Stripe refused the change; the message gives Stripe's reason. Nothing was changed in Gemmein."
  }
 ],
 "stripe_secret_typed": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "Using Development's value for a Live secret whose name or value is a Stripe key: Stripe keys are always typed for Live. Nothing was stored.",
   "do": "Type the secret's value for Live on the function's page in the dashboard."
  }
 ],
 "stripe_terms_url_missing": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Stripe needs your Terms of Service link before a checkout can ask buyers to agree to it. Nothing was changed.",
   "do": "Add it in Stripe (Settings → Business → Public details), then try again."
  }
 ],
 "stripe_unreachable": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't reach Stripe. Nothing was saved."
  }
 ],
 "stripe_wrong_mode": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "Stripe sent a test-mode event to Live's address, or a live-mode one to Development's. Nothing was written.",
   "do": "Point the Stripe webhook at the right environment."
  }
 ],
 "subrequests_exceeded": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function made more calls (fetches and ctx calls together) than a run may."
  }
 ],
 "subscription_from_relay": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer's plan came from a relay (`grant_plan`), so the system that sent that event decides it."
  }
 ],
 "subscription_unknown": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "The customer's plan has no Stripe subscription on record to cancel. Gemmein hears it from Stripe's webhook."
  }
 ],
 "system_collection": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Collections named starting `__` are the platform's own; no app session and no key reads, writes, or deletes them."
  }
 ],
 "template_empty": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An email template with no HTML."
  }
 ],
 "template_too_large": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An email template is over 100 KB. Host images at `https:` addresses and trim the HTML."
  }
 ],
 "templates_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Email templates take 60 saves and 120 previews an hour per app (150 and 300 per account).",
   "do": "Wait for `resetAt`, or preview with `npx gemmein read email_preview --name <name>`."
  }
 ],
 "templates_live_refused": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A Live email template was changed on its own. Live's email templates change with Live's own file: `npx gemmein pull --live`, change the template there, then `npx gemmein apply --live`."
  }
 ],
 "test_call_unavailable": [
  {
   "status": "501",
   "kind": "show_message",
   "happened": "This server can't call an automation as a test member.",
   "do": "Nothing to change — try again later."
  }
 ],
 "test_checkout_unknown": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "`pay`: checking a slow test payment with Stripe failed; the message gives Stripe's reason.",
   "do": "Check Payments in Logs, then try again in a moment."
  }
 ],
 "test_kit_capped": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: The kit's daily allowance in Development is spent: 200 changes, 20 test checkouts or 20 refunds. `resetAt` says when it opens again."
  }
 ],
 "test_kit_development_only": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "A kit command in Live. Nothing changed: Live's people are real, so approving, suspending and signing out there are done on the dashboard."
  }
 ],
 "test_kit_ref_refused": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A paid invoice carried the test kit's marker, but its checkout reference wasn't one Gemmein signed for that test member and item in this app's Development. Nothing was granted.",
   "do": "Pay test payments through `change pay test_payment` or test_payment_pay."
  }
 ],
 "test_members_full": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "Development holds 20 test members."
  }
 ],
 "test_pay_live_key_refused": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `pay` or `refund`: Development's Stripe key isn't a test-mode (sandbox) key, so nothing was charged or refunded. The kit never touches live money."
  }
 ],
 "test_pay_outcome_unknown": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "`pay`: Stripe didn't answer, so the test payment's outcome is unknown and it may have been made. Check Payments in Logs before paying again.",
   "do": "Read test_payments for the member before paying again."
  }
 ],
 "test_pay_refused": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "`pay`: nothing was paid. The checkout link isn't the app's own Payment Link for that test member, it is a plan's free-trial link (the test kit can't prove free trials yet), Stripe refused the test payment and the message gives Stripe's reason, or Stripe left the payment unpaid and it was withdrawn. A key without the test-payment rows is never refused here: the payment link and Stripe's test card go to your human.",
   "do": "Pay through `change pay test_payment` or test_payment_pay, which asks the app's own checkout for the member's link; when Stripe refused, fix what its reason names."
  }
 ],
 "test_pay_unavailable": [
  {
   "status": "501",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Nothing was paid or refunded: this server can't run test payments or refunds through Stripe, can't read the invoice a refund names, or Stripe's answer lacked a part the test payment needs (the subscription's first invoice, or the payment to confirm)."
  }
 ],
 "test_refund_no_payment": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "`refund`: Stripe holds no payment on that invoice (`in_…`), so nothing was refunded.",
   "do": "Read test_payments for the member and refund the payment it names."
  }
 ],
 "test_refund_outcome_unknown": [
  {
   "status": "502",
   "kind": "temporarily_unavailable",
   "happened": "`refund`: Stripe didn't answer, so the outcome is unknown and the refund may have been made. The same refund run again within 24 hours never refunds twice."
  }
 ],
 "test_refund_refused": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `refund`: Stripe refused the refund; the message gives Stripe's reason. If the key lacks a permission the refund needs, the answer is `stripe_key_permissions`, naming that row: Charges and Refunds: Write, or Invoices: Read for a refund by invoice (`in_…`) before Stripe's webhook has paired the invoice with its payment."
  }
 ],
 "test_session_forbidden_live": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "`testSession()` only works in Development.",
   "do": "Use an `sk_dev_` key."
  }
 ],
 "text_too_long": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The text exceeds the maximum length; shorten it."
  }
 ],
 "thread_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: An AI reply named a conversation that doesn't exist, belongs to another app, or that no customer started (a send the customer never answered). An AI replies only inside a conversation a customer started."
  }
 ],
 "token_in_url": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The connector's token was sent in the address.",
   "do": "Send it in the `Authorization` header (Bearer), never in the address."
  }
 ],
 "token_invalid": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your pipeline's token doesn't match this run, or no run has this id (the same answer either way)."
  }
 ],
 "token_required": [
  {
   "status": "401",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Your pipeline called `/complete`, `/fail` or `/progress` without `Authorization: Bearer <token>`. The token came with the hand-off."
  }
 ],
 "token_too_large": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "`@gemmein/sdk/expo`: a value over 2,048 bytes was handed to the device secure store, which iOS refuses with a native throw the app cannot read. A Gemmein session token is two orders of magnitude smaller.",
   "do": "Store the token, not the session payload. See Mobile (guide {topic: \"mobile\"})."
  }
 ],
 "too_large": [
  {
   "status": "413",
   "kind": "developer_fault",
   "happened": "The upload is over 510 MB, the most one upload stores. The SDK reports it as `upload_failed` with status 413."
  }
 ],
 "too_many_aliases": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "An environment holds at most 50 model aliases.",
   "do": "Remove one first."
  }
 ],
 "too_many_calls": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `g.relays.call`: one person, or the app, passed the calls it may make in a minute; `resetAt` says when. A person gets 30 a minute per relay."
  }
 ],
 "too_many_changes": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: One person changed their follows, blocks, requests, circles or private on/off switch past the per-minute budget shared across all of them, or past a narrower per-kind-per-hour limit. `resetAt` says when."
  }
 ],
 "too_many_files": [
  {
   "status": "413",
   "kind": "show_message",
   "happened": "A site holds at most 2,000 files."
  }
 ],
 "too_many_open_uploads": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Too many uploads in progress: one person has 5 files of any type started and not confirmed, or 1 GB of them.",
   "do": "Confirm one, or wait an hour."
  }
 ],
 "too_many_pending": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Too many approval requests from this address or network are already waiting."
  }
 ],
 "too_many_recipients": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A direct message, or a file uploaded to a direct collection, names more than 20 people.",
   "do": "Send one addressed record each, or use a shared collection."
  }
 ],
 "too_many_signatures": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The signature header lists more than 8 signatures. A sender lists one, or two or three while it rotates its secret."
  }
 ],
 "too_many_tools": [
  {
   "status": "409",
   "kind": "show_message",
   "happened": "An environment holds at most 150 AI tools."
  }
 ],
 "tool_disabled": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "The owner switched this AI tool off."
  }
 ],
 "tool_incomplete": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: On `g.ai.run`: the tool composes nothing, no prompt template and no inputs."
  }
 ],
 "trial_already_used": [
  {
   "status": "—",
   "kind": "already_taken",
   "happened": "The customer already had a free trial or a paid plan here, so this trial grants nothing.",
   "do": "Cancel it in Stripe."
  }
 ],
 "trial_ref_invalid": [
  {
   "status": "—",
   "kind": "show_message",
   "happened": "A free-trial checkout didn't come from your app's trial offer, so it granted nothing.",
   "do": "Cancel it in Stripe."
  }
 ],
 "trigger_kind_fixed": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A relay's trigger kind can't change once it exists: its receiver address, secret, schedule or hook would not carry over."
  }
 ],
 "undeclared_collections": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "Going live was refused before the card step, and nothing was charged: a community, shared or direct collection has no fields declared. The message names each one.",
   "do": "Declare its fields under `collections.<name>` in `app.gemmein.json` and run `npx gemmein apply`, then go live."
  }
 ],
 "undeclared_field": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "The write carries a field the collection doesn't declare; the message names it, with an example.",
   "do": "Declare it under `\"fields\"` in `collections.<name>` in `app.gemmein.json`, then apply it."
  }
 ],
 "unknown": [
  {
   "status": "—",
   "kind": "unknown",
   "happened": "An AI provider key is saved, but its test call answered something Gemmein didn't expect. On an approved Live action, the same code means Gemmein started it but couldn't confirm it finished.",
   "do": "Make a test call from the key's page on the dashboard to see more. On a Live action, check where the message says before asking again."
  }
 ],
 "unknown_ai_tool": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "Removing an AI tool from Development with `npx gemmein apply --remove ai.tools.<name>`: Development doesn't have a tool by that name."
  }
 ],
 "unknown_code": [
  {
   "status": "404",
   "kind": "sign_in_again",
   "happened": "On the page the approval link opens: the code doesn't match a request.",
   "do": "Check it against the one the terminal printed (a code lasts 10 minutes), or run `npx gemmein login` again."
  }
 ],
 "unknown_collection": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "Collection doesn't exist."
  },
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "(Alongside this code's existing 404 row above — this status is specific to saving a view.) Saving a view names a collection this environment doesn't have.",
   "do": "Declare the collection under `collections.<name>` in `app.gemmein.json` and apply it, then save the view again."
  }
 ],
 "unknown_collection_setting": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "A collection's declaration in `app.gemmein.json` carries a key the grammar doesn't know, refused by name at `npx gemmein check` and before `apply` calls the cloud: \"feed: \"whoCanStart\" isn't a collection setting — the settings are rule, requires, publishing, openFields, lockedFields, directInitiation, rankable, fields\". Nothing is created or changed."
  }
 ],
 "unknown_do": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "The call names an action that isn't one on that thing. Nothing was changed.",
   "do": "Use one of the actions the answer lists for it."
  }
 ],
 "unknown_field": [
  {
   "status": "404",
   "kind": "developer_fault",
   "happened": "A field's default named a field the collection's shape doesn't have; `valid` lists the fields it has."
  }
 ],
 "unknown_file": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A ref-shaped value points at a file that doesn't exist or isn't yours to hand. This is enforced on every rule, for creates and updates, from app code and the dashboard alike."
  }
 ],
 "unknown_item": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: `pay`: the item isn't a product or paid plan sold in Development; the message names what is."
  }
 ],
 "unknown_move": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Pressing a view's button named a move that isn't one of that view's declared actions."
  }
 ],
 "unknown_op": [
  {
   "status": "—",
   "kind": "developer_fault",
   "happened": "The function named a ctx call Gemmein doesn't have; the message lists the ones it has."
  }
 ],
 "unknown_plan": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "Checkout for a plan that doesn't exist. The message lists the app's plans, so there is nothing to check out."
  },
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "From `grantAccess()`: no plan or product by that name.",
   "do": "Your human must: Add it in app.gemmein.json — tell them, then call again."
  }
 ],
 "unknown_product": [
  {
   "status": "404",
   "kind": "developer_fault",
   "happened": "No product by that name in this environment. The message is safe to show the buyer.",
   "do": "Read what this environment sells on Logs; in Development the response carries it as `ownerDetail`."
  },
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A `g.payments.buy()` that names no product. The message lists what the app sells.",
   "do": "Name one."
  }
 ],
 "unknown_receiver": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "A [relay](/relays) receiver: no receiver with this name on this app. A deleted relay no longer receives; a paused one still does."
  }
 ],
 "unknown_record": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A link points at a record that doesn't exist (live only).",
   "do": "Fix the id."
  }
 ],
 "unknown_relay": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "A connector Live read named a webhook relay Live doesn't have."
  }
 ],
 "unknown_request": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "The CLI asked about a request Gemmein doesn't have."
  }
 ],
 "unknown_route": [
  {
   "status": "404",
   "kind": "developer_fault",
   "happened": "This path is not a `/server` route; the message lists the valid ones."
  }
 ],
 "unknown_run": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "`g.runs.get`, `watch` or `cancel`: no run by this id for the signed-in person."
  }
 ],
 "unknown_template": [
  {
   "status": "400",
   "kind": "treat_as_absent",
   "happened": "An email template's name is not one Gemmein sends: `sign-in`, `purchase`, `notify`, `notify-account`, `notify-event`, `email-person` or `inbox-reply`."
  },
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Reading or deleting an email template by name — the dashboard's own template editor, or the hosted connector's Development-delete tool — named something that isn't one of the seven Gemmein sends. Development has no template of its own by that name to read or remove."
  }
 ],
 "unknown_tool": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "No AI tool by that name in this environment."
  }
 ],
 "unknown_variable": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "An email template uses a `{{var}}` its email does not have. The message names the ones it has."
  }
 ],
 "unknown_view": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "Deleting a view — leave it out of `app.gemmein.json` and apply, or delete it on the Views page: Development doesn't have a view by that name.",
   "do": "Check the name on the Views page."
  }
 ],
 "unknown_view_setting": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A view declaration names a key that isn't one of a view's settings; the message lists them."
  }
 ],
 "unknown_what": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "The call names a category or a thing the tool doesn't have. Nothing was done."
  }
 ],
 "unreachable": [
  {
   "status": "—",
   "kind": "temporarily_unavailable",
   "happened": "Gemmein couldn't reach the AI provider, so the key wasn't saved.",
   "do": "For an OpenAI-compatible provider, check the base URL, then paste the key again. For any other provider, try again in a moment."
  }
 ],
 "unsigned_event": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "Replay was refused: the event arrived without its content signed (the sender signed only a token, or sent a shared token), and the relay now runs an action that needs `trigger.trustUnsignedEvents`. Nothing ran.",
   "do": "Set the opt-in on the relay to let such events act, or let this one go. See Unsigned events (guide {topic: \"relays\"})."
  }
 ],
 "unsupported_audio_type": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`g.ai.upload`: the file isn't audio this tool takes, or has no type.",
   "do": "Send mp3, m4a, wav, webm, ogg or flac with its audio content type."
  }
 ],
 "unsupported_file_type": [
  {
   "status": "415",
   "kind": "developer_fault",
   "happened": "Upload isn't an allowed type: images (JPEG/PNG/WebP/GIF/HEIC), documents (PDF/ZIP/EPUB), audio (mp3/m4a/wav/webm/ogg/flac/aac) or video (mp4/webm/mov)."
  }
 ],
 "unsupported_media_type": [
  {
   "status": "415",
   "kind": "developer_fault",
   "happened": "A request to `/mcp` wasn't sent as JSON.",
   "do": "Send JSON-RPC with `content-type: application/json`."
  }
 ],
 "unsupported_response_format": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: A transcribe tool asks its provider for a format Gemmein can't store: `text`, `srt`, `vtt`, a template, or `verbose_json` on a model that doesn't offer it. Refused when the tool is saved, never during a run; the message names the formats that work."
  }
 ],
 "upload_incomplete": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Confirm was called before the bytes finished uploading.",
   "do": "Finish the upload first."
  }
 ],
 "upload_input_unsupported": [
  {
   "status": "0 (client-side)",
   "kind": "temporarily_unavailable",
   "happened": "`@gemmein/sdk/expo`: `upload()` was handed a picker's `{ uri }` and `expo-file-system` is not installed, so there is nothing to read the bytes with.",
   "do": "Install it (`npx expo install expo-file-system`), or pass a `Blob` or an `expo-file-system` `File`."
  }
 ],
 "upload_refused": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "The bytes don't match the upload that was started (another file name, type or size, or the upload expired). The SDK reports it as `upload_failed` with status 403.",
   "do": "Start the upload again."
  }
 ],
 "usage_limit_exceeded": [
  {
   "status": "429",
   "kind": "wait_until",
   "happened": "Storage is past its limit and the grace (the lesser of 10% over or 7 days) has run out; uploads are refused. Files already stored stay. No `resetAt`: the limit is on stored bytes, not time. (Counter usage is never refused or charged: past a monthly ceiling the owner is told once a month)."
  }
 ],
 "use_promotion": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Something was written straight into Live that changes only with Live's own file: a `community`, `shared` or `direct` collection, or a Live setting the file declares (where the app lives, the email switches, Google sign-in). Edit Live's file and apply it to Live."
  },
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "A Live request asked on its own for a change that Live's own file makes: a promote (it is gone), removing a collection, a relay, an AI tool or an email template, or changing where the app lives, the email switches or Google sign-in. Nothing was asked. Edit Live's file and apply it to Live. An apply to Live answers it too when its file takes away something Live still uses, or makes a change Live can't take; so does removing a website from Development that something on Live still calls. The message then names it and what to do, and nothing was changed."
  }
 ],
 "user_suspended": [
  {
   "status": "403",
   "kind": "show_message",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: Sign-in: the code was right, but the owner suspended this person, so no session is made. It stays refused until the owner reactivates them in the dashboard."
  }
 ],
 "version_conflict": [
  {
   "status": "409",
   "kind": "retry",
   "happened": "The relay's definition moved since it was read."
  }
 ],
 "version_files_removed": [
  {
   "status": "410",
   "kind": "treat_as_absent",
   "happened": "Gemmein keeps the files of the newest 50 versions and of what is served. This version keeps its history row but not its files, so it can't be rolled back to, put live, rebuilt or downloaded."
  }
 ],
 "version_not_found": [
  {
   "status": "404",
   "kind": "treat_as_absent",
   "happened": "This site has no such version. `npx gemmein read site_status` or `site_status_read` lists them."
  }
 ],
 "version_not_published": [
  {
   "status": "409",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: That version never went up (it failed, was discarded or is still waiting for its files)."
  }
 ],
 "version_required": [
  {
   "status": "428",
   "kind": "developer_fault",
   "happened": "Applying a payments change without the version the plan read.",
   "do": "Update the gemmein CLI and run `npx gemmein apply` again."
  }
 ],
 "views_capped": [
  {
   "status": "400",
   "kind": "show_message",
   "happened": "An environment holds at most 100 views.",
   "do": "Remove one first."
  }
 ],
 "window_not_enabled": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "Adding or editing through a view sent `showFrom` or `showUntil` on a view with no `window` declared."
  }
 ],
 "wrong_app": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "This code is answered in more than one place; the response's own message says which. One case: On the page the approval link opens: a Live request is for the app that asked, and can't be approved for another."
  }
 ],
 "wrong_env": [
  {
   "status": "200",
   "kind": "developer_fault",
   "happened": "The call asks for an environment the operation doesn't act in. Nothing was done."
  }
 ],
 "wrong_host": [
  {
   "status": "403",
   "kind": "developer_fault",
   "happened": "An error report came from an address that isn't this app's site, so it was refused."
  }
 ],
 "wrong_open_operation": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "`open(id)` used the wrong operation for the field: a counter takes `count(field, 1)` or `-1`, a `\"one of\"` takes `set()`, a `\"one per person of\"` takes `choose()`, a flag takes `flag(field, true)` or `false`. The message names the right call."
  }
 ],
 "wrong_step": [
  {
   "status": "400",
   "kind": "developer_fault",
   "happened": "A key page is for another kind of key (Stripe or an AI provider) than the one pasted.",
   "do": "Open the page that was sent for this key."
  }
 ]
};

export const KIND_ROWS: readonly KindRow[] = [
 {
  "kind": "sign_in_again",
  "title": "Sign in again",
  "means": "The call needs a signed-in person, and the session is missing, expired, revoked or no longer valid.",
  "does": "Clear the session and show sign-in. Once the person has signed in, make the call again."
 },
 {
  "kind": "wait_until",
  "title": "Wait, then try again",
  "means": "A rate limit or a cap was reached. The answer says when it lifts: `resetAt` on the error, or the time the message names.",
  "does": "Wait until `resetAt`, then allow the action again. Don't retry before then."
 },
 {
  "kind": "retry",
  "title": "Try again",
  "means": "The call didn't finish, or another change landed at the same moment. Nothing is wrong with what was sent.",
  "does": "Make the same call again, with backoff, a fixed number of times. A call sent with an idempotency key is safe to repeat with the same key."
 },
 {
  "kind": "show_upgrade",
  "title": "Show the upgrade",
  "means": "The account or the app is on a plan that doesn't include this, or has used what its plan allows.",
  "does": "Show the plan that unlocks it. Only the account's owner can change the plan."
 },
 {
  "kind": "buy_credits",
  "title": "Buy credits",
  "means": "The person's credit balance is below what this costs.",
  "does": "Show the credit packs. Don't repeat the same spend until the balance covers it."
 },
 {
  "kind": "already_taken",
  "title": "Already taken",
  "means": "What the call asked for is already there: a name or a slot is held by something else, or the change is already made.",
  "does": "Say what is taken and keep the form, so the person can choose another. When the change is already made, treat it as done."
 },
 {
  "kind": "treat_as_absent",
  "title": "Treat as absent",
  "means": "What the call named isn't there: it doesn't exist, was deleted, or isn't visible to this caller.",
  "does": "Show it as empty or gone, and refresh any list that still shows it. Don't retry."
 },
 {
  "kind": "show_message",
  "title": "Show the message",
  "means": "A refusal the person can act on. Its message says what happened and what to do, in words that are safe to show.",
  "does": "Show `message` as it is. Don't send the same call again unchanged."
 },
 {
  "kind": "developer_fault",
  "title": "Fix the code",
  "means": "The call itself is wrong: bad input, a missing setting, or a call the app's rules don't allow. Sending it again unchanged gets the same answer.",
  "does": "In Development, log it and fix the call, the file or the setting the message names. In Live, show a general message to the person."
 },
 {
  "kind": "temporarily_unavailable",
  "title": "Try again shortly",
  "means": "Gemmein, or a provider it depends on, can't do this right now. Nothing that was sent caused it.",
  "does": "Say that it's unavailable for now, and try again later, never in a tight loop."
 },
 {
  "kind": "unknown",
  "title": "Unknown",
  "means": "A code newer than the client, or one with no kind of its own.",
  "does": "Show `message`, the same as for Show the message."
 }
];
