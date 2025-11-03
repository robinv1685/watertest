
-- Sample SQL Server schema and seed data for ClearWater Utility
CREATE DATABASE ClearWaterDB;
GO
USE ClearWaterDB;
GO

CREATE TABLE Regions (
  Id INT IDENTITY PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL
);

CREATE TABLE Facilities (
  Id INT IDENTITY PRIMARY KEY,
  Name NVARCHAR(150) NOT NULL,
  Type NVARCHAR(100) NOT NULL,
  RegionId INT FOREIGN KEY REFERENCES Regions(Id)
);

CREATE TABLE Staff (
  Id INT IDENTITY PRIMARY KEY,
  FullName NVARCHAR(200),
  Age INT,
  YearsToRetirement INT,
  RegionId INT FOREIGN KEY REFERENCES Regions(Id),
  FacilityId INT NULL,
  ContinuingEdCompleted BIT
);

-- Seed
INSERT INTO Regions (Name) VALUES ('North'),('South'),('East'),('West');

INSERT INTO Facilities (Name, Type, RegionId) VALUES
('North Plant','Water Treatment Plant',1),
('South Pump','Pump Station',2),
('East Plant','Water Treatment Plant',3),
('West Pump','Pump Station',4);

INSERT INTO Staff (FullName, Age, YearsToRetirement, RegionId, FacilityId, ContinuingEdCompleted) VALUES
('Alice Johnson',34,28,1,1,1),
('Bob Smith',58,7,2,2,0),
('Carol Lee',45,15,3,3,1),
('Dan Brown',62,3,4,4,0);
