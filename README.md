# Rushi Bank — Banking Management System

A responsive, browser-based banking management dashboard built using **HTML, CSS, and JavaScript**. This portfolio project demonstrates basic customer account management and banking transaction workflows.

> **Demo project only:** This application uses the browser's `localStorage`. It does not connect to a real bank, server, or shared database. No real money is transferred.

## Project Overview

Rushi Bank provides a simple dashboard to manage demo customer accounts and record deposits and withdrawals. The interface includes an overview, account management, quick fund actions, and transaction history.

## Screenshots

### 1. Dashboard overview
![Banking dashboard overview](docs/screenshots/01-dashboard-overview.webp)

### 2. Transaction history
![Transaction history](docs/screenshots/02-transaction-history.webp)

### 3. Manage funds — deposit and withdrawal
![Manage funds](docs/screenshots/03-manage-funds.webp)

### 4. Create customer account
![Create account form](docs/screenshots/04-create-account.webp)

## Technologies Used

- **HTML5** — page structure and forms
- **CSS3** — responsive layout, cards, tables, and modal styling
- **JavaScript** — application logic, validation, CRUD operations, and transaction handling
- **Browser LocalStorage** — saves demo accounts and transaction records in the current browser
- **Vercel** — static website hosting

## Features

### Dashboard
- Displays total demo balance.
- Displays the number of accounts.
- Displays the number of recorded transactions.
- Provides navigation to Overview, Accounts, and Transactions.

### Account management — CRUD
- **Create:** Add a customer using name, email, and opening balance.
- **Read:** View accounts and search by customer name or account number.
- **Update:** Edit customer details.
- **Delete:** Remove an account and its associated transaction history.

### Fund management
- Select an account.
- Enter an amount.
- Deposit funds.
- Withdraw funds, subject to available-balance validation.
- View updated balances.

### Transaction history
- Records deposit and withdrawal activity.
- Displays a transaction reference, account number, transaction type, date, amount, and balance after the transaction.

### Demo data controls
- Includes sample accounts and transactions.
- Provides a reset option to clear the demo data saved in the current browser.

## Application Workflow

1. Open the banking dashboard.
2. The JavaScript application reads saved demo data from browser LocalStorage.
3. The dashboard calculates and displays account and transaction summaries.
4. Create a customer account or search existing accounts.
5. Update customer information or delete an account when required.
6. Select an account and perform a deposit or withdrawal.
7. The application validates the amount and available balance.
8. The account balance and transaction history are updated.
9. Updated data is saved in LocalStorage and remains available in the same browser.

## Project Structure

```text
Banking-Management-System/
├── index.html
├── README.md
├── vercel.json
└── web/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

The screenshots and expanded project documentation in this documentation package are organized as:

```text
docs/
├── PROJECT_DOCUMENTATION.md
└── screenshots/
    ├── 01-dashboard-overview.webp
    ├── 02-transaction-history.webp
    ├── 03-manage-funds.webp
    └── 04-create-account.webp
```

## Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

No package installation or build command is required for this static frontend.

## Deploy on Vercel

1. Push the project files to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) using GitHub.
3. Select **Add New → Project** and import the repository.
4. Configure the project:

   | Setting | Value |
   |---|---|
   | Framework Preset | Other |
   | Root Directory | `./` |
   | Build Command | Leave blank |
   | Output Directory | `.` |
   | Install Command | Leave blank |

5. Click **Deploy**.
6. Open the generated Vercel URL and test the application.

## Important Limitations

- This is a frontend demo, not a production banking application.
- Data is stored locally in each browser using LocalStorage.
- Data is not synchronized between different users, browsers, or devices.
- Clearing browser site data may remove saved demo records.
- There is no real authentication, server-side authorization, payment processing, or bank integration.
- Do not enter real financial or personal information.

## Learning Outcomes

- Building a responsive dashboard with HTML and CSS.
- Using JavaScript to manage application state and user interactions.
- Implementing Create, Read, Update, and Delete operations.
- Validating form inputs and transaction amounts.
- Updating account balances and maintaining transaction records.
- Persisting browser-side data with LocalStorage.
- Organizing and deploying a static frontend project using GitHub and Vercel.

## Author

**Rushi Tungana**  
GitHub: [RushiTungana](https://github.com/RushiTungana)

---

*Developed as a portfolio / learning project.*
