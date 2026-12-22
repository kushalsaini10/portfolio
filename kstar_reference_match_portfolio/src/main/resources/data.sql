INSERT INTO projects(title,description,project_url,display_order,is_visible)
SELECT 'Petal Creative','Creative community platform','https://github.com/',1,TRUE
WHERE NOT EXISTS(SELECT 1 FROM projects WHERE title='Petal Creative');
INSERT INTO projects(title,description,project_url,display_order,is_visible)
SELECT 'Dev Dashboard','Productivity for developers','https://github.com/',2,TRUE
WHERE NOT EXISTS(SELECT 1 FROM projects WHERE title='Dev Dashboard');
INSERT INTO projects(title,description,project_url,display_order,is_visible)
SELECT 'Cloud Notes','Simple notes application','https://github.com/',3,TRUE
WHERE NOT EXISTS(SELECT 1 FROM projects WHERE title='Cloud Notes');
