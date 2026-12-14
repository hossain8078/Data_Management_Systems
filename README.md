# Data Management Systems

SQL Server, MongoDB and Power BI coursework by **Md Alamgir Hossain**.

## [Final project · Retail sales analytics](final-project-retail-sales/)

Follow 200 transactions from CSV imports through SSIS into a SQL Server star schema. The project guide explains the Power BI findings and how to reconcile source and warehouse totals.

## Database labs

The numbering follows the original submissions. Each lab is an independent exercise.

| Lab | Focus | What to explore |
| --- | --- | --- |
| [01 · Relational integrity](labs/01-relational-integrity/) | SQL Server | Create employee and timesheet tables, then compare a blocked deletion with a deletion matching no rows. |
| [03 · Tables and payroll](labs/03-tables-and-payroll/) | SQL Server | Practise instructor CRUD and model earnings and deductions. |
| [05 · SQL aggregation](labs/05-sql-aggregation/) | SQL Server | Analyse pay periods, hours and employee records with filters and aggregates. |
| [07 · MongoDB CRUD](labs/07-mongodb-crud/) | MongoDB | Insert, update and delete a restaurant, then query nested fields. |
| [09 · MongoDB queries](labs/09-mongodb-queries/) | MongoDB | Filter arrays, match patterns and sort results across boroughs. |
| [10 · Student enrolment](labs/10-power-bi-enrolment/) | Power BI | Model 100 students, four courses and 400 enrolments. |

## [Midterm · Equipment rentals](midterm/equipment-management/)

Run the setup and solution scripts in order in an isolated database named `Midterm2025`. The exercises cover keys, relationships, rental payments, subqueries and joins. **Setup drops and recreates tables.**

## Running the labs

**SQL Server** — Use disposable databases in SQL Server Management Studio. Run the numbered scripts in order within each lab. Lab 01 and the payroll exercise each create their own tables in a fresh `Employees` database. Lab 03 also uses `SaskPoly` for the instructor exercise. Lab 05 uses the employee and timesheet data from Lab 01. Run constraint tests individually. The original job-code example targets code 20, which is absent from the supplied seed rows. Employee identifiers in the SIN column are synthetic placeholders.

**MongoDB** — Import all four [JSON Lines files](labs/mongodb-data/) into an empty local collection. From the repository root, use PowerShell with MongoDB Database Tools and mongosh installed.

```powershell
Get-ChildItem labs/mongodb-data/*.jsonl | Sort-Object Name | ForEach-Object {
    mongoimport --db restaurant_lab --collection restaurants --file $_.FullName
}
mongosh restaurant_lab --eval "db.restaurants.countDocuments({})"
mongosh restaurant_lab --file labs/07-mongodb-crud/restaurants.js
mongosh restaurant_lab --file labs/09-mongodb-queries/restaurants.js
```

Expect 3,772 documents before running the exercises. Lab 07 writes to this collection. Use a fresh copy for repeat runs.

**Power BI** — Import the three Lab 10 CSVs. Create one-to-many relationships from students to enrollments on StudentID and from courses to enrollments on CourseID. Put major on matrix rows, grade on columns and the count of EnrollmentID in values. Count distinct StudentID for student headcount. Counting enrolment rows gives 400 instead of 100.

[MIT licence](LICENSE)
