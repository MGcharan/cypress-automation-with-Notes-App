# Cypress Automation - Notes App E2E & API Test Suite

## Project Overview
End-to-end test automation for [practice.expandtesting.com](https://practice.expandtesting.com/notes/app) Notes App using Cypress.

## Test Cases (14 tests)

### UI Tests
- **TC001** - Register with existing email (duplicate check)
- **TC002** - Login with valid credentials
- **TC003a** - Login with invalid email
- **TC003b** - Login with short password (client-side validation)
- **TC003c** - Login with invalid password (server-side error)
- **TC004** - Create a new note
- **TC005** - Edit a note
- **TC006** - View a note + toggle completed
- **TC007** - Delete a note

### API Tests (cy.request)
- **TC008a** - API Login
- **TC008b** - API Create note (POST)
- **TC008c** - API Get notes (GET)
- **TC008d** - API Update note (PUT)
- **TC008e** - API Delete note (DELETE)

### Mock API Test (cy.intercept)
- **TC009** - Mock API response

### Hooks
- **before()** - Register new user with unique email
- **beforeEach()** - Load fixture data
- **after()** - Cleanup - delete test user via API

## Tech Stack
- Cypress 16.5.1
- JavaScript
- GitHub Actions CI/CD

## How to Run
```bash
npm install
npx cypress run
npx cypress open  # Interactive mode
```

## CI/CD
GitHub Actions pipeline auto-runs on every push to main branch. 