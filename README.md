# FinanceTracker

## Available Scripts

Start the development server:

FinanceTracker is a React application for tracking income, expenses, balances, spending categories, budgets, and recent transactions. Data entered by the user is stored locally in the browser using `localStorage`. The project was created with React and Vite.

## Features

- Dashboard overview
- Balance, income, and expense summary cards
- Spending overview chart
- Recent transactions list
- Add transaction form
- Transaction categories
- Income and expense management
- Navigation between dashboard sections
- Responsive component-based layout

## Technologies

- React
- Vite
- JavaScript
- CSS
- ESLint

## Project Structure

```bash
src
├── assets            # Assets like images and fonts
├── components        # Reusable components
├── layouts           # Layout components
├── pages             # Page components
├── services          # API services and mock data
```

## Getting Started

### Prerequisites

Install the following software before running the project:

- Node.js
- npm

### Installation

Clone the repository: `git clone <repo-url>`
Navigate to the project directory:

Install the dependencies:

## Data Storage

The application uses data entered by the user through the application forms.

The following user-created data is stored in the browser's `localStorage`:

- Transactions
- Budgets
- Categories
- Selected finance data

The data remains available after refreshing or reopening the application in the same browser. It is not stored in a remote database and is not shared between browsers or devices.

The application creates default transaction categories when no categories are present in `localStorage`.

## Current Limitations

- Data is stored only in the browser's `localStorage`.
- Data is not synchronized with a server or database.
- Data is not shared between browsers or devices.
- Authentication is for demonstration purposes only.
- Backend integration is not implemented.
- Passwords are not securely hashed or stored by a backend service.

## Future Improvements

- Add local storage or database persistence.
- Use one shared transaction state across the application.
- Add transaction editing and deletion.
- Implement transaction search and filtering.
- Add charts for income and expense trends.
- Add budget management.
- Connect the application to a backend API.
- Add unit and component tests.

## License

This project is intended for learning and demonstration purposes.

## Demo Login Credentials

The application currently uses local demo authentication. Use either account below:

| Username | Password |
|----------|----------|
| `admin`  | `123456` |

These credentials are for demonstration only. Authentication is not connected to a backend service.
