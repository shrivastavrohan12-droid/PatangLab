import React, { useState, useCallback } from "react";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  portfolioVersion: 0,
  refreshPortfolio: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [portfolioVersion, setPortfolioVersion] = useState(0);

  const handleOpenBuyWindow = useCallback((stock) => {
    setSelectedStock(stock);
    setIsBuyWindowOpen(true);
  }, []);

  const handleCloseBuyWindow = useCallback(() => {
    setIsBuyWindowOpen(false);
    setSelectedStock(null);
  }, []);

  const refreshPortfolio = useCallback(() => {
    setPortfolioVersion((version) => version + 1);
  }, []);

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        portfolioVersion,
        refreshPortfolio,
      }}
    >
      {children}
      {isBuyWindowOpen && selectedStock && (
        <BuyActionWindow stock={selectedStock} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
