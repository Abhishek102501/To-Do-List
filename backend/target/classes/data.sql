-- Insert test user (password is 'password' encoded with BCrypt)
INSERT INTO users (username, email, password, first_name, last_name, role, enabled, created_at, updated_at) 
VALUES ('demo', 'demo@taskflow.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Demo', 'User', 'USER', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert another test user
INSERT INTO users (username, email, password, first_name, last_name, role, enabled, created_at, updated_at) 
VALUES ('abhishek', 'abhishek@taskflow.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Abhishek', 'Sharma', 'USER', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert some sample categories for the demo user
INSERT INTO categories (name, description, color, user_id, created_at, updated_at)
VALUES 
('Work', 'Work related tasks', '#7c6fe0', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Personal', 'Personal tasks and goals', '#1D9E75', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Learning', 'Learning and development', '#2563eb', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert some sample tasks for the demo user
INSERT INTO tasks (title, description, priority, status, due_date, sort_order, user_id, category_id, created_at, updated_at)
VALUES 
('Make money', 'Focus on income generation and financial goals', 'MEDIUM', 'TODO', DATEADD('DAY', 7, CURRENT_TIMESTAMP), 1, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Build portfolio site', 'Create a professional portfolio website', 'HIGH', 'TODO', DATEADD('DAY', 14, CURRENT_TIMESTAMP), 2, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Prepare for interview', 'Study and practice for upcoming job interview', 'MEDIUM', 'TODO', DATEADD('DAY', 3, CURRENT_TIMESTAMP), 3, 1, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Review Spring Boot notes', 'Go through Spring Boot documentation and notes', 'LOW', 'TODO', DATEADD('DAY', 10, CURRENT_TIMESTAMP), 4, 1, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Complete project documentation', 'Write comprehensive documentation for the current project', 'HIGH', 'IN_PROGRESS', DATEADD('DAY', 5, CURRENT_TIMESTAMP), 5, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Learn React hooks', 'Deep dive into React hooks and best practices', 'MEDIUM', 'COMPLETED', DATEADD('DAY', -2, CURRENT_TIMESTAMP), 6, 1, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert some sample tags
INSERT INTO tags (name, color, created_at)
VALUES 
('urgent', '#dc2626', CURRENT_TIMESTAMP),
('frontend', '#2563eb', CURRENT_TIMESTAMP),
('backend', '#7c6fe0', CURRENT_TIMESTAMP),
('learning', '#1D9E75', CURRENT_TIMESTAMP);

-- Link tasks with tags
INSERT INTO task_tags (task_id, tag_id)
VALUES 
(2, 1), -- Build portfolio site - urgent
(2, 2), -- Build portfolio site - frontend
(3, 1), -- Prepare for interview - urgent
(4, 3), -- Review Spring Boot notes - backend
(4, 4), -- Review Spring Boot notes - learning
(6, 2), -- Learn React hooks - frontend
(6, 4); -- Learn React hooks - learning