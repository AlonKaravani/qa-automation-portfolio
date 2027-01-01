# QA Automation Portfolio — Alon Karavani

System Tester / QA Automation portfolio built around one system — a login screen — tested at every layer.

## Background
Mechanical Practical Engineer (honors) with integration and assembly experience on complex systems at Elbit, and a full-stack course graduate (SVCollege: JavaScript, TypeScript, React, Node.js, Express, MongoDB/Mongoose, JWT, Git/GitHub, Postman). My strength is understanding a system, finding faults, and testing it in depth — from the screen, through the API and database, to automated tests in code.

## What's here
1. **Test cases** — valid login, wrong password, empty field, account lockout, forgot password
2. **Bug report** — a correct password bypassing account lockout (high Severity and Priority)
3. **QA concepts** — Smoke, Regression after a fix, Boundary Values
4. **SQL & API (Postman)** — verifying stored state in the database and status codes (200/400/401/423)
5. **Automation** — login tests in code (`login.test.js`), Arrange / Act / Assert
6. **Bug report (SauceDemo)** — checkout blocked by a last name field that does not accept typing, found by exploring as problem_user (`bug-report-saucedemo-checkout.md`)

## The automation tests
- Wrong password → `401 Unauthorized`, no token
- Correct password on a locked account → `423 Locked` (or 403, depending on the system), no token

I automated these two tests because they must work in every version of the system. Checking them by hand each time would take too long and could miss a bug. My next step is to run the same tests on a real website with Playwright.
