USE FranchiseSales;
GO
SELECT COUNT(*) AS FactRows, COUNT(DISTINCT TransactionID) AS Transactions,
       SUM(QuantitySold) AS Units, SUM(TotalSales) AS Sales
FROM dbo.FactSales;

SELECT s.Province, SUM(f.QuantitySold) AS Units, SUM(f.TotalSales) AS Sales
FROM dbo.FactSales AS f JOIN dbo.DimStore AS s ON s.StoreKey = f.StoreKey
GROUP BY s.Province ORDER BY Sales DESC;

-- Both checks should return no rows for one fact per transaction.
SELECT TransactionID, COUNT(*) AS Copies FROM dbo.FactSales
GROUP BY TransactionID HAVING COUNT(*) > 1;

SELECT TransactionID, TotalSales, UnitPrice * QuantitySold AS ExpectedSales
FROM dbo.FactSales WHERE TotalSales <> UnitPrice * QuantitySold;
