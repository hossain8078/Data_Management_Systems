# Retail sales analytics

**SQL Server · SSIS · Power BI**  
January 2025 | 5 stores | 3 provinces | 6 products

Which products drive revenue, and where do sales volumes tell a different story? This project follows 200 retail transactions from CSV files through a SQL Server star schema to a Power BI dashboard.

[Source data](data/) · [SSIS project](ssis/) · [SQL schema](sql/01-schema.sql) · [Validation queries](sql/02-validate.sql)

This folder contains the source data and warehouse pipeline. The Power BI workbook, dashboard export and illustrated PDF guides are distributed separately in the project archive. Steps 1–4 below use only the files in this folder.

## Dashboard findings

The saved report shows **343.51K in sales** and **750 units sold**. Alberta leads with 156.30K in sales. Electronics accounts for 264 units, only nine more than stationery, yet generates substantially more revenue. The product breakdown points to high-priced laptops as the main driver.

## Data pipeline

| Stage | Implementation |
| --- | --- |
| Source | `data/` contains the product catalogue and sales transactions. |
| Transform | SSIS parses dates in C# script components, removes duplicate dimension values and looks up warehouse keys. |
| Store | `FactSales` records transaction ID, price, quantity and sales amount. Foreign keys connect it to `DimDate`, `DimStore` and `DimProduct`. |
| Analyse | Power BI compares sales and quantities by product, category, store, province and date. |

## Rebuild on Windows

1. Create an empty SQL Server database named `FranchiseSales`. Run `sql/01-schema.sql` in SQL Server Management Studio.
2. Open `ssis/SSIS Tutorial.sln` in Visual Studio with the Integration Services Projects extension. The project targets SQL Server 2025.
3. Point both flat file connection managers to the CSVs under `data/`. The default folder is `C:\retail-sales\data`. Confirm that `LocalHost.FranchiseSales` connects to your SQL Server instance using Windows authentication.
4. Run `RetailSales_ELT.dtsx` once against the empty tables. Check the dimension loads before reviewing the fact load. Run `sql/02-validate.sql` to compare totals, identify duplicate transactions and check sales calculations.
5. **Optional, with the project archive.** Open `power-bi/retail-sales.pbix` in Power BI Desktop. Update the SQL Server connection in Data source settings before refreshing.

## Data quality

The source has 200 unique transaction IDs. Of these, 43 lack a price and six lack a quantity, with one transaction missing both. The 152 rows with both values total **839 units and 375,411.81 in sales** before date validation and lookups.

The dashboard totals differ from this baseline. Date parsing uses `DateTime.TryParse` with the local culture, so mixed date formats can produce different results across machines. Check rejected dates, unmatched keys and report filters before attributing the difference to a specific step.

## Project team

Md Alamgir Hossain and Md Moksudul Haque  
Academic project · [MIT licence](../LICENSE)
