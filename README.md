# Loan EMI Calculator

A simple, responsive **Loan EMI Calculator** built using React and Vite. This application helps users calculate their monthly loan instalment (EMI), total interest payable, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## 1. Project Overview

The Loan EMI Calculator provides an easy way to estimate loan repayment details using the standard EMI calculation formula.

Users can enter their loan details and calculate the monthly EMI along with the total interest and overall repayment amount.

## 2. Technologies Used

- **React.js** – Frontend UI development
- **JavaScript (ES6+)** – Calculation logic and functionality
- **Vite** – Development server and build tool
- **CSS3** – Styling and responsive layout
- **Lucide React** – Icons

## 3. Features

- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate in percentage.
- Enter loan tenure in years.
- Calculate monthly EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Validate user inputs.
- Handle zero-interest loan calculations.
- Display results in Indian currency format.
- Responsive design for desktop and mobile devices.


## 4. EMI Calculation Logic

The application uses the standard reducing-balance EMI formula.

**EMI Formula:**

EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1]

Where:

- **P** = Principal loan amount
- **R** = Monthly interest rate
- **N** = Total number of monthly instalments

### Calculation Steps

1. Convert annual interest rate into monthly interest rate.

   Monthly Rate = Annual Rate / (12 × 100)

2. Convert loan tenure into months.

   Total Months = Tenure in Years × 12

3. Calculate monthly EMI using the formula.

4. Calculate total repayment.

   Total Repayment = EMI × Total Months

5. Calculate total interest.

   Total Interest = Total Repayment − Principal Amount

For a zero-interest loan, EMI is calculated by dividing the principal amount by the number of monthly instalments.

## 5. Input Validation

The application validates the following inputs:

| Field | Validation |
|---|---|
| Loan Amount | Must be greater than zero |
| Interest Rate | Must be between 0% and 100% |
| Loan Tenure | Must be greater than zero and up to 50 years |
| Empty Fields | All fields are mandatory |

Appropriate error messages are displayed when invalid values are entered.

## 6. Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js (18 or later recommended)
- npm
- Visual Studio Code
- Modern web browser (Chrome, Edge, Firefox)

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
```

### Step 2: Navigate to Project Directory

```bash
cd loan-emi-calculator
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Lucide React

```bash
npm install lucide-react
```

### Step 5: Start Development Server

```bash
npm run dev
```

### Step 7: Open Application

Open the URL displayed in your terminal.

Usually:

```text
http://localhost:5173/
```

## 9. Build for Production

To create an optimized production build, execute:

```bash
npm run build
```

The production-ready files will be generated inside the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## 10. Sample Test Case

| Input / Output | Expected Value |
|---|---:|
| Loan Amount | ₹10,00,000 |
| Annual Interest Rate | 8.5% |
| Loan Tenure | 20 Years |
| Monthly EMI | Approximately ₹8,678 |
| Total Interest | Approximately ₹10,82,827 |
| Total Repayment | Approximately ₹20,82,827 |

## 11. Future Enhancements

The following features can be added in future versions:

- Interactive sliders for loan amount, interest rate, and tenure.
- Live EMI calculation when inputs change.
- Principal vs. interest pie chart.
- Detailed monthly amortization schedule.
- Download EMI calculation report as PDF.
- Loan prepayment calculator.
- Support for different loan types (Home Loan, Personal Loan, Car Loan).