
import React, { useState } from "react";
import "./Apps.css";

const Apps = () => {
  // Input states
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [duration, setDuration] = useState(10);

  // Calculate SIP returns
  const calculateSIP = () => {
    const P = Number(monthlyInvestment);
    const r = Number(annualReturn) / 12 / 100;
    const n = Number(duration) * 12;

    if (P <= 0 || r < 0 || n <= 0) {
      return {
        invested: 0,
        returns: 0,
        total: 0,
      };
    }

    const invested = P * n;

    let total;

    if (r === 0) {
      total = invested;
    } else {
      total = P * ((Math.pow(1 + r, n) - 1) / r);
    }

    const returns = total - invested;

    return {
      invested,
      returns,
      total,
    };
  };

  const result = calculateSIP();

  // Format values in Indian currency format
  const formatAmount = (amount) => {
    return amount.toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className="apps-page">

      <div className="apps-heading">
        <h2>Applications</h2>
        <p>Explore useful investment tools on Tradexa.</p>
      </div>

      <div className="sip-card">

        <div className="sip-header">
          <div>
            <h3>SIP Calculator</h3>
            <p>Calculate the potential growth of your investments.</p>
          </div>

          <div className="sip-icon">
            <i className="fa fa-calculator"></i>
          </div>
        </div>

        <div className="sip-content">

          <div className="sip-inputs">

            <div className="sip-field">
              <label>Monthly Investment (₹)</label>

              <input
                type="number"
                min="1"
                value={monthlyInvestment}
                onChange={(e) =>
                  setMonthlyInvestment(e.target.value)
                }
              />
            </div>

            <div className="sip-field">
              <label>Expected Annual Return (%)</label>

              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={annualReturn}
                onChange={(e) =>
                  setAnnualReturn(e.target.value)
                }
              />
            </div>

            <div className="sip-field">
              <label>Investment Duration (Years)</label>

              <input
                type="number"
                min="1"
                max="50"
                value={duration}
                onChange={(e) =>
                  setDuration(e.target.value)
                }
              />
            </div>

          </div>

          <div className="sip-results">

            <p className="result-heading">
              Estimated Investment Value
            </p>

            <h2>₹{formatAmount(result.total)}</h2>

            <div className="result-row">
              <span>Invested Amount</span>
              <strong>₹{formatAmount(result.invested)}</strong>
            </div>

            <div className="result-row">
              <span>Estimated Returns</span>
              <strong className="profit">
                ₹{formatAmount(result.returns)}
              </strong>
            </div>

            <div className="result-row">
              <span>Total Value</span>
              <strong>₹{formatAmount(result.total)}</strong>
            </div>

          </div>

        </div>

        <p className="sip-disclaimer">
          Note: These are illustrative estimates based on the
          expected annual return. Actual market returns may vary.
        </p>

      </div>

    </div>
  );
};

export default Apps;
