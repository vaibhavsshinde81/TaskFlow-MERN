# Verification record
Executed: `node --test server/*.test.js` — 8 passed, 0 failed.
Cases: defaults and trimming; blank title; numeric title; excessive title; invalid priority; invalid status; invalid description; null body.

Pending integration checks (requires installed dependencies and MongoDB):
- POST valid task: 201 and persisted document.
- GET tasks: 200 and created task present after restart.
- PUT task: 200 and changed status persisted.
- DELETE task: 204; subsequent list excludes it.
- POST blank title: 400; no new document.
- PUT invalid ID: 400; valid missing ID: 404.
- Browser: create, edit, search, status filter, delete, reload, mobile layout, API failure message.
- Build: npm run build.
