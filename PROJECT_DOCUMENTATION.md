# Banking Management System — Project Documentation

## 1. Introduction

The Banking Management System is a browser-based demo application designed to demonstrate common banking account-management operations. The application provides a dashboard where users can create and manage demo customer accounts, record deposits and withdrawals, and review transaction history.

This implementation is a static frontend portfolio project. It uses HTML, CSS, JavaScript, and browser LocalStorage. It is not connected to a real banking service or shared backend database.

## 2. Objectives

- Create a clean and responsive banking dashboard.
- Demonstrate customer account CRUD operations.
- Perform demo deposit and withdrawal operations.
- Maintain a transaction history.
- Persist demo data in the browser.
- Publish the static website using Vercel.

## 3. Tools and Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the dashboard, forms, and content |
| CSS3 | Styling, responsive layout, cards, tables, and modal |
| JavaScript | CRUD logic, validations, calculations, and event handling |
| LocalStorage | Browser-side persistence of demo records |
| GitHub | Source-code version control and repository hosting |
| Vercel | Static website deployment |

## 4. Main Modules

### 4.1 Dashboard / Overview

The overview displays summary information such as total demo balance, total accounts, and transaction count. It also provides access to the account and transaction sections.

### 4.2 Customer Account Management

The account module demonstrates CRUD:

- **Create:** The user opens the Create Account form and enters a customer name, email address, and opening balance.
- **Read:** The application displays saved accounts and supports searching by name or account number.
- **Update:** The user can edit the supported customer details.
- **Delete:** The user can remove an account. The demo application also removes the transaction history associated with that account.

### 4.3 Fund Management

The Manage Funds section lets the user select an account and enter an amount.

**Deposit workflow**
1. Select an account.
2. Enter a valid positive amount.
3. Choose Deposit.
4. The application adds the amount to the account balance.
5. A deposit record is added to transaction history.

**Withdrawal workflow**
1. Select an account.
2. Enter a valid positive amount.
3. Choose Withdraw.
4. The application checks that the account has sufficient balance.
5. If valid, the amount is deducted and a withdrawal record is added to transaction history.

### 4.4 Transaction History

The transaction table records demo activities. The displayed fields include reference, account number, type, date, amount, and balance after the transaction.

### 4.5 Reset Demo Data

The reset control clears demo accounts and transaction records saved in the current browser. Use it only when you want to restart the demo.

## 5. End-to-End Application Workflow

```text
User opens index.html
        |
        v
HTML loads the dashboard structure
        |
        v
CSS applies layout and responsive styling
        |
        v
JavaScript initializes the application
        |
        v
Read demo data from LocalStorage
        |
        v
Render dashboard, accounts, and transactions
        |
        v
User selects an operation
        |
        +--------------------+--------------------+
        |                    |                    |
        v                    v                    v
  Create account        Update account       Delete account
        |                    |                    |
        +--------------------+--------------------+
                             |
                             v
                    Save updated demo data
                             |
                             v
                    Refresh visible dashboard

For fund operations:
Select account -> Enter amount -> Validate input
-> Deposit / Withdraw -> Update balance
-> Add transaction record -> Save to LocalStorage
-> Refresh dashboard and transaction history
```

## 6. Data Storage

The frontend uses the browser's LocalStorage to save demo information. This allows data to remain available after a page refresh in the same browser profile.

LocalStorage is not a server database. Each browser profile has its own local data. A different visitor will not automatically see the same accounts or transactions.

## 7. Screenshots

### Dashboard overview
![Dashboard overview](screenshots/01-dashboard-overview.webp)

The dashboard presents the total demo balance, number of accounts, transaction count, account table, and quick fund-management panel.

### Transaction history
![Transaction history](screenshots/02-transaction-history.webp)

The transaction history shows demo deposits and withdrawals with references, dates, amounts, and resulting balances.

### Manage funds
![Manage funds](screenshots/03-manage-funds.webp)

The Manage Funds panel allows the user to select an account and perform a demo deposit or withdrawal. It also provides a reset-demo-data option.

### Create account
![Create account](screenshots/04-create-account.webp)

The Create Account form collects the customer's name, email address, and opening balance.

## 8. Local Execution

1. Clone or download the repository.
2. Open the project directory.
3. Open `index.html` in a modern browser.
4. Use the dashboard to create accounts and test demo transactions.

The static frontend does not require Node.js, Maven, or a database server to open in a browser.

## 9. GitHub and Vercel Deployment Workflow

1. Create a GitHub repository.
2. Upload `index.html`, `README.md`, `vercel.json`, and the `web` folder while preserving the folder structure.
3. Commit the files.
4. Sign in to Vercel with GitHub.
5. Import the repository as a new Vercel project.
6. Select the **Other** framework preset.
7. Leave the build and install commands blank.
8. Set the output directory to `.`.
9. Deploy and open the generated website URL.
10. Test account creation, editing, deletion, deposits, withdrawals, and transaction history.

The screenshots in this documentation package can be uploaded into the repository under `docs/screenshots/`. The Markdown image links will then render on the GitHub README and documentation page.

## 10. Testing Checklist

- [ ] Dashboard opens without a blank page.
- [ ] Existing demo accounts appear.
- [ ] Account search works.
- [ ] A new account can be created.
- [ ] Customer details can be edited.
- [ ] An account can be deleted.
- [ ] A deposit updates the selected account balance.
- [ ] A withdrawal updates the balance when sufficient funds are available.
- [ ] A withdrawal exceeding the available balance is rejected.
- [ ] Deposit and withdrawal records appear in transaction history.
- [ ] Data remains after refreshing the same browser.
- [ ] Reset demo data clears the browser's demo records.
- [ ] Deployed Vercel URL opens successfully.

## 11. Limitations and Future Enhancements

### Current limitations
- LocalStorage is used instead of a backend database.
- There is no shared data between users or devices.
- There is no real user authentication or authorization.
- The application does not connect to banks or process real payments.
- Local browser data can be removed by clearing site data.

### Possible future enhancements
- Add a Java / Spring Boot backend.
- Connect MySQL for centralized data storage.
- Add secure login and role-based access.
- Add server-side validation and audit logging.
- Add automated tests and API integration.

## 12. Conclusion

The project demonstrates a basic banking dashboard and frontend account-management workflow. It applies HTML, CSS, and JavaScript to implement account CRUD operations, demo fund transactions, transaction history, and browser-side persistence. GitHub is used to host the source code, and Vercel can host the static frontend.

**Project type:** Portfolio / educational demo  
**Frontend stack:** HTML, CSS, JavaScript  
**Storage:** Browser LocalStorage  
**Deployment target:** Vercel
