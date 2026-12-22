# K Star — Reference-matched anime portfolio

Responsive portfolio inspired by your uploaded reference: pale lavender canvas, thin desktop-style frame, centered navigation, pink/blue anime character artwork, floating image windows, soft 3D cloud decorations, wireframe grid, project cards and contact form.

## Stack
- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Java 17, Spring Boot 3, REST API, JDBC
- Database: MySQL 8

## Requirements
Install Java 17+, Maven 3.6+ and MySQL 8+.

## Setup
1. Create the database:
   ```sql
   CREATE DATABASE kstar_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. From the project root, set the MySQL login and run Spring Boot.

   Windows PowerShell:
   ```powershell
   $env:DB_USERNAME="root"
   $env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
   mvn spring-boot:run
   ```

   macOS/Linux:
   ```bash
   export DB_USERNAME="root"
   export DB_PASSWORD="YOUR_MYSQL_PASSWORD"
   mvn spring-boot:run
   ```

3. Open http://localhost:8080

Spring Boot automatically creates the `projects` and `contact_messages` tables and inserts three demo projects at startup.

## API
- `GET /api/health` — database health check
- `GET /api/projects` — projects from MySQL
- `POST /api/messages` — validates and stores a contact message

## Customize
- Edit `src/main/resources/static/index.html` for name, profile text, email and social links.
- Edit `style.css` for colors and layout.
- Add/edit project rows in MySQL:
  ```sql
  USE kstar_portfolio;
  INSERT INTO projects(title,description,project_url,display_order,is_visible)
  VALUES('My Project','Project description','https://github.com/yourname/project',4,TRUE);
  ```

## Included interactions
Responsive hamburger navigation, active navigation state, scroll reveal animations, live clock, draggable and closable floating image windows, clickable project/social links, and contact form submission to MySQL.

## Notes
This is a starter application, not a production-hardened service. Before deployment, configure HTTPS, rate limiting, spam protection and operational security. Replace all sample identity/contact/project data before publishing.
