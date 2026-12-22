INSERT INTO projects (title, description, project_url, display_order, is_visible)
SELECT 'Petal — Creative Hub', 'A bright space for sharing creative projects.', 'https://github.com/', 1, TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Petal — Creative Hub');

INSERT INTO projects (title, description, project_url, display_order, is_visible)
SELECT 'DevBoard', 'A clean dashboard for developer workflows.', 'https://github.com/', 2, TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'DevBoard');

INSERT INTO projects (title, description, project_url, display_order, is_visible)
SELECT 'Cloud Notes', 'A simple app for ideas and daily notes.', 'https://github.com/', 3, TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Cloud Notes');
