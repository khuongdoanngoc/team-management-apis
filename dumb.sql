-- Team Management Database - Sample Data
-- Execute this script to insert sample data

USE TeamManagement;
GO

-- Clear existing data (optional, uncomment if you want to reset)
-- DELETE FROM Tasks;
-- DELETE FROM Members;
-- DBCC CHECKIDENT ('Tasks', RESEED, 0);
-- DBCC CHECKIDENT ('Members', RESEED, 0);
-- GO

-- Insert Members
INSERT INTO Members (name, email, avatar, role) VALUES
('Leslie Alexander', 'leslie.alexander@example.com', 'https://i.pravatar.cc/150?img=1', 'Frontend Developer'),
('Jerome Bell', 'jerome.bell@example.com', 'https://i.pravatar.cc/150?img=2', 'UI/UX Designer'),
('Courtney Henry', 'courtney.henry@example.com', 'https://i.pravatar.cc/150?img=3', 'Project Manager'),
('Floyd Miles', 'floyd.miles@example.com', 'https://i.pravatar.cc/150?img=4', 'Frontend Developer'),
('John Tran', 'john.tran@example.com', 'https://i.pravatar.cc/150?img=5', 'Backend Developer'),
('Sandra Nguyen', 'sandra.nguyen@example.com', 'https://i.pravatar.cc/150?img=6', 'Content Writer');
GO

-- Insert Tasks
INSERT INTO Tasks (name, type, status, dueDate, assigneeId) VALUES
('Write dashboad requirement', 'document', 'In Progress', '2025-11-18', 1),
('Confirm All task design', 'design', 'Completed', '2025-10-20', 2),
('Update Members document', 'document', 'Pending', '2025-12-18', 3),
('Implement settings page - UI', 'development', 'In Progress', '2025-11-18', 4),
('Implement settings page - Server', 'development', 'In Progress', '2025-11-18', 5),
('Update translation terms', 'document', 'Pending', '2025-11-18', 6);
GO

-- Verify data
SELECT 'Members Count' as TableName, COUNT(*) as RecordCount FROM Members
UNION ALL
SELECT 'Tasks Count', COUNT(*) FROM Tasks;
GO

SELECT * FROM Members;
GO

SELECT 
    t.id,
    t.name as TaskName,
    t.type,
    t.status,
    t.dueDate,
    m.name as AssigneeName
FROM Tasks t
LEFT JOIN Members m ON t.assigneeId = m.id;
GO

