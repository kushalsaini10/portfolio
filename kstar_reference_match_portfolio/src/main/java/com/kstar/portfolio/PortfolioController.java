package com.kstar.portfolio;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortfolioController {
    private final JdbcTemplate jdbc;

    public PortfolioController(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return jdbc.query(
            "SELECT id, title, description, project_url FROM projects WHERE is_visible = TRUE ORDER BY display_order, id",
            (rs, n) -> new Project(rs.getLong("id"), rs.getString("title"),
                rs.getString("description"), rs.getString("project_url"))
        );
    }

    @PostMapping("/messages")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> saveMessage(@Valid @RequestBody ContactRequest request) {
        int count = jdbc.update(
            "INSERT INTO contact_messages(name,email,message) VALUES(?,?,?)",
            request.name().trim(), request.email().trim(), request.message().trim()
        );
        if (count != 1) throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Message was not saved");
        return Map.of("status", "saved");
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        jdbc.queryForObject("SELECT 1", Integer.class);
        return Map.of("status", "ok", "database", "connected");
    }
}
