-- Run each example separately. A foreign key violation is expected.
USE Employees
--Step 1: Insert the new Job record into the Job table first. 
--This ensures JobCode 88 exists before we try to assign it to employees.

INSERT INTO Job (JobCode, [Description], RayRate)
VALUES (88, 'Instructor', 25.50);

--Step 2: Update the Employee table to change the code.
--Change the JobCode from 20 to 88 for all affected employees.
-- it will find out every JobCode has value 20 in it then will replace the value with 88
UPDATE Employee
SET JobCode = 88
WHERE JobCode = 20; 

--Step 3: Remove the old Job record.
--Now that no employees are linked to JobCode 20, as we replace this code by 88, and this code can be safely deleted.

DELETE FROM Job
WHERE JobCode = 20;
GO

USE Employees
-- Attempting to delete employee 32177 
DELETE FROM Employee 
WHERE EmpID = 32177;

/*The execution failed and returned a Foreign Key constraint error (likely a "Reference Constraint" violation).

The record was not deleted. The Timesheet table contains records associated with EmpID 32177.
In the database schema, the EmpID in the Timesheet table is a Foreign Key that references the Employee table.
SQL Server enforces referential integrity. This prevents you from deleting a parent record (Employee) if child records (Timesheets) 
still exist, as those timesheets would become "orphaned" with no valid employee to point to.*/
GO

USE Employees
DELETE FROM Employee 
WHERE EmpID = 1350;--This Id does not exist.

/* When trying to delete a non-existent employee ID like 1350, 
   the SQL statement DOES execute properly. 
*/
GO

Use Employees
SELECT * FROM Timesheet;
