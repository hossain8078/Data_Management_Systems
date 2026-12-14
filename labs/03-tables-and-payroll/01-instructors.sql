Use SaskPoly
CREATE TABLE Instructor (
ID int,
LastName nvarchar(35),
FirstName nvarchar(40),
DepartmentID int,
Primary key(ID)
);
GO

USE SaskPoly
INSERT INTO Instructor VALUES (1,'Horvath','Zach',1)
INSERT INTO Instructor VALUES (2,'Kopytko','Hannah',1)
INSERT INTO Instructor VALUES (3,'Barkey','Michael',1)
INSERT INTO Instructor VALUES (4,'Dance','Michael',1)
INSERT INTO Instructor VALUES (5,'Craig','Neilson',1)
INSERT INTO Instructor VALUES (6,'Islam','Rayhan',1)
GO

SELECT * FROM Instructor;
GO

USE SaskPoly
SELECT FirstName,LastName FROM Instructor;
GO

SELECT 'Full Name   '+ FirstName + ':' + LastName FROM Instructor;
GO

SELECT 'It will be my Name   '+SYSTEM_USER;
GO

SELECT * FROM Instructor
Where FirstName = 'Michael'
GO

DELETE FROM Instructor
WHERE ID=5;
GO

Update Instructor
SET LastName = 'VANCE'
WHERE ID=4;
GO

UPDATE Instructor
SET LastName= 'Barklay'
Where FirstName ='Michael';
