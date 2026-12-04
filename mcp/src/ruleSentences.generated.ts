// GENERATED. Do not edit; regenerate it.

export const RULE_SENTENCE: Readonly<Record<string, string>> = {
  "app_only": "Only you see or change this, through your dashboard, your server or an automation; no one in the app ever does.",
  "private": "In the app, only the person who added it can see it or change it.",
  "addressed": "You send these to one person at a time; each person sees only what you sent them.",
  "direct": "People send these to each other; in the app, only the sender and the people it was sent to read each one.",
  "shared": "Everyone signed in can see all of it, but each person can only add their own.",
  "admin_write": "Everyone signed in can read it; only you can add or change it.",
  "public_read": "Anyone on the internet can read it; only you can add or change it.",
  "community": "Anyone on the internet can read it; anyone signed in can add their own.",
};

export const RULE_ACCESS_SENTENCES: Readonly<Record<string, readonly string[]>> = {
  "app_only": ["Who reads: no one in the app.","Who writes: no one in the app.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "private": ["Who reads: only the person who added it.","Who writes: each person signed in, their own.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "addressed": ["Who reads: only the person it was sent to.","Who writes: only you.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "direct": ["Who reads: only its sender and the people it was sent to.","Who writes: anyone signed in sends; only the sender changes it.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "shared": ["Who reads: everyone signed in.","Who writes: each person signed in, their own.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "admin_write": ["Who reads: everyone signed in.","Who writes: only you.","Signed out, a visitor reads nothing.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "public_read": ["Who reads: anyone, signed in or not.","Who writes: only you.","Signed out, a visitor reads it.","Your dashboard, your server (a secret key) and relays read and write all of it."],
  "community": ["Who reads: anyone, signed in or not.","Who writes: each person signed in, their own.","Signed out, a visitor reads it.","Your dashboard, your server (a secret key) and relays read and write all of it."],
};

export const RULE_USE_FOR: Readonly<Record<string, string>> = {
  "app_only": "quiz answers and trusted scores",
  "private": "notes, tasks and settings",
  "addressed": "notifications, invoices and order status",
  "direct": "messages and requests between people",
  "shared": "team boards and feeds",
  "admin_write": "announcements and app settings",
  "public_read": "menus, listings and a single-author blog",
  "community": "boards, multi-author blogs and profiles",
};

export const APP_ONLY_REFUSED_SETTINGS: readonly string[] = ["openFields","lockedFields","publishing","fields","directInitiation","requires"];
