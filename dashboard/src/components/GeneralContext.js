
import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
    openOrderWindow: (uid, mode) => {},
    closeBuyWindow: () => {},
    refreshHoldings: () => {},
    holdingsRefresh: 0,
    fundsRefresh: 0,
});

export const GeneralContextProvider = (props) => {
    const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
    const [selectedStockUID, setSelectedStockUID] = useState("");
    const [selectedMode, setSelectedMode] = useState("");

    const [holdingsRefresh, setHoldingsRefresh] = useState(0);
    const [fundsRefresh, setFundsRefresh] = useState(0);

    const handleOpenOrderWindow = (uid, mode) => {
        setIsBuyWindowOpen(true);
        setSelectedStockUID(uid);
        setSelectedMode(mode);
    };

    const handleCloseBuyWindow = () => {
        setIsBuyWindowOpen(false);
        setSelectedStockUID("");
        setSelectedMode("");
    };

    const refreshHoldings = () => {
        setHoldingsRefresh((prev) => prev + 1);
    };

    const refreshFunds = () => {
        setFundsRefresh((prev) => prev + 1);
    };

    return (
        <GeneralContext.Provider
            value={{
                openOrderWindow: handleOpenOrderWindow,
                closeBuyWindow: handleCloseBuyWindow,
                refreshHoldings: refreshHoldings,
                holdingsRefresh: holdingsRefresh,
                refreshFunds: refreshFunds,
                fundsRefresh: fundsRefresh,
            }}
        >
            {props.children}

            {isBuyWindowOpen && (
                <BuyActionWindow
                    uid={selectedStockUID}
                    mode={selectedMode}
                />
            )}
        </GeneralContext.Provider>
    );
};

export default GeneralContext;
