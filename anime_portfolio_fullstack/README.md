# K Star — Anime-inspired Full-stack Software Engineer Portfolio

A responsive portfolio based on your reference image, built with **HTML, CSS, JavaScript, Java (Spring Boot), JDBC and MySQL**.

## Project contents

- `src/main/resources/static/` — frontend (HTML, CSS, JavaScript and anime character image)
- `src/main/java/com/kstar/portfolio/` — Java REST API
- `src/main/resources/schema.sql` — database table definitions
- `src/main/resources/data.sql` — sample project records
- `database.sql` — creates the MySQL database
- `pom.xml` — Maven dependencies

## Requirements

1. Java 17 or newer
2. Maven 3.6+
3. MySQL 8+

## Setup

### 1. Create the database

Open MySQL Workbench or a MySQL terminal and run:

```sql
CREATE DATABASE kstar_portfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

The Spring Boot app automatically creates the tables and inserts sample projects when it starts.

### 2. Configure your MySQL login

The default settings are:
- Database: `kstar_portfolio`
- Username: `root`
- Password: `change_me`

Set your actual password before running the app.

**Windows PowerShell**
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
mvn spring-boot:run
```

**macOS / Linux**
```bash
export DB_USERNAME="root"
export DB_PASSWORD="YOUR_MYSQL_PASSWORD"
mvn spring-boot:run
```

If your MySQL server uses a different host or port, set `DB_URL`, for example:
```bash
export DB_URL="jdbc:mysql://localhost:3307/kstar_portfolio?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
```

### 3. Run the website

From the project root:

```bash
mvn spring-boot:run
```

Open **http://localhost:8080** in your browser. The frontend and Java API are served from the same application.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check that the server/database responds |
| GET | `/api/projects` | Read visible portfolio projects from MySQL |
| POST | `/api/messages` | Validate and save a contact message |

Example contact request:
```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "message": "Hello! I would like to work with you."
}
```

## Customize your portfolio

Edit `src/main/resources/static/index.html`:
- Change `K Star` to your name.
- Change `hello@example.com` to your email.
- Replace the social profile URLs.
- Update the About and Experience text.

Edit the projects in MySQL to show your real projects:
```sql
USE kstar_portfolio;
INSERT INTO projects (title, description, project_url, display_order, is_visible)
VALUES ('My App', 'What my app does.', 'https://github.com/yourname/project', 4, TRUE);
```

Update skills in `index.html` and styling in `style.css`.

## Important notes

- This is a learning/demo portfolio starter. Before public deployment, add authentication for any admin features, HTTPS, rate limiting and stronger operational protections.
- Contact messages are stored in MySQL; this starter intentionally does not expose a public endpoint to read them.
- Replace all sample profile details and links before publishing.
- The Google Fonts stylesheet requires an internet connection; the site still works with fallback fonts.
