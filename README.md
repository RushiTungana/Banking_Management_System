# Banking Management System

A portfolio project with two parts:

1. **Java + JDBC + MySQL console application** — demonstrates OOP, JDBC, SQL persistence, prepared statements, and transaction handling.
2. **HTML + CSS + JavaScript web demo** — a responsive banking dashboard that can be deployed to Vercel. The included web demo uses browser `localStorage` so it works without a backend.

> Educational portfolio simulation only. Do not use real customer information, real money, or treat this as a production banking system.

## Run the Vercel web demo locally
Open `index.html` directly in a browser, or run a local static server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy the web demo to Vercel
1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: `.` (project root).
6. Deploy.

The `vercel.json` file provides clean static hosting configuration. No Java runtime or SQL database is required for this localStorage demo.

## Important: localStorage vs online SQL
- `localStorage` is suitable for a simple portfolio demonstration on one browser/device. Data stays in that browser, can be cleared by the user, and is not shared with other users or devices.
- For a real multi-user web application, use an online backend/API and a hosted database (for example, managed MySQL or PostgreSQL). Never connect browser JavaScript directly to a database or expose database credentials in frontend code.
- Vercel hosts the static frontend here. The Java JDBC console app is not automatically deployed by this static Vercel setup. To connect a web frontend to Java/MySQL, deploy the Java API on a Java-capable host and connect it to a hosted SQL database; set the API URL in frontend configuration.
- This project currently keeps the Java JDBC console app and the localStorage web demo as separate implementations. They do not synchronize data.

## Run the Java + JDBC + MySQL console application
Requirements: JDK 17+, Maven 3.8+, MySQL 8+.
1. Execute `src/main/resources/schema.sql` in MySQL Workbench.
2. Configure `src/main/resources/db.properties`.
3. Run:
```bash
mvn clean package
mvn exec:java
```

## Features in the web demo
- Create accounts with a demo account number and customer name
- Read, search, update and delete customer accounts (full CRUD)
- Deposit and withdraw demo funds
- View balance and transaction history
- Search accounts
- Responsive layout for desktop and mobile
- Browser localStorage persistence

## Java project structure
- `model`: Account and BankTransaction
- `dao`: BankingDAO and JdbcBankingDAO
- `service`: validation and business rules
- `util`: database connection
- `Main`: console menu

## Security and production limitations
This is not a real banking product. The web demo stores sample account data in browser storage without server-side authentication or authorization. It is intentionally for learning and portfolio demonstration only. A production financial application needs secure server-side identity, authorization, audit logging, encryption, backups, fraud controls, regulatory review, and a properly designed payment/banking integration.
