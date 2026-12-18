
import { useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays } from "lucide-react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("20");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  const calculateEMI = () => {
    const P = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please enter all fields.");
      setResult(null);
      return;
    }

    if (!Number.isFinite(P) || P <= 0) {
      setError("Loan amount must be greater than zero.");
      setResult(null);
      return;
    }

    if (!Number.isFinite(annualRate) ||
        annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0 and 100%.");
      setResult(null);
      return;
    }

    if (!Number.isFinite(years) || years <= 0 || years > 50) {
      setError("Tenure must be between 0 and 50 years.");
      setResult(null);
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    const emi = monthlyRate === 0
      ? P / months
      : (P * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - P;

    setResult({ emi, totalInterest, totalPayment });
    setError("");
  };

  return (
    <div className="container">
      <header className="header">
        <Calculator size={30} />
        <h1>Loan EMI Calculator</h1>
      </header>

      <p className="subtitle">
        Calculate your monthly loan repayment easily.
      </p>

      <div className="calculator">
        <div className="input-section">
          <label>Loan Amount (₹)</label>
          <div className="input-box">
            <IndianRupee size={18} />
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter loan amount"
            />
          </div>

          <label>Annual Interest Rate (%)</label>
          <div className="input-box">
            <Percent size={18} />
            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter interest rate"
            />
          </div>

          <label>Loan Tenure (Years)</label>
          <div className="input-box">
            <CalendarDays size={18} />
            <input
              type="number"
              min="0.1"
              max="50"
              step="0.5"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure"
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button onClick={calculateEMI}>
            Calculate EMI
          </button>
        </div>

        <div className="result-section">
          <h2>Loan Summary</h2>

          {result ? (
            <>
              <div className="result-card">
                <span>Monthly EMI</span>
                <h1>{formatINR(result.emi)}</h1>
              </div>

              <div className="result-row">
                <span>Total Interest</span>
                <strong>{formatINR(result.totalInterest)}</strong>
              </div>

              <div className="result-row">
                <span>Total Repayment</span>
                <strong>{formatINR(result.totalPayment)}</strong>
              </div>
            </>
          ) : (
            <p className="placeholder">
              Enter loan details and click Calculate EMI.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;