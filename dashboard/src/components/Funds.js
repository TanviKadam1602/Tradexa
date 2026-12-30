
import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import GeneralContext from "./GeneralContext";

const Funds = () => {
  const { fundsRefresh } = useContext(GeneralContext);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    api.get("/funds")
      .then((res) => {
        setBalance(res.data.balance);
      })
      .catch((err) => {
        console.log("Error fetching funds:", err);
      });
  }, [fundsRefresh]);

  const formatAmount = (amount) =>
    Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <>
      <div className="funds">
        <p>Virtual funds available in your Tradexa account</p>
        <button className="btn btn-green">Add funds</button>
        <button className="btn btn-blue">Withdraw</button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{formatAmount(balance)}</p>
            </div>

            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹0.00</p>
            </div>

            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{formatAmount(balance)}</p>
            </div>

            <hr />

            <div className="data">
              <p>Opening Balance</p>
              <p>₹50,000.00</p>
            </div>

            <div className="data">
              <p>Payin</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>SPAN</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Delivery margin</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Exposure</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Options premium</p>
              <p>₹0.00</p>
            </div>

            <hr />

            <div className="data">
              <p>Total Collateral</p>
              <p>₹0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <button className="btn btn-blue">Open Account</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
