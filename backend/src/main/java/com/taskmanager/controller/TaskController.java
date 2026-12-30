package com.taskmanager.controller;

import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.model.Task;
import com.taskmanager.repository.TaskRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Task endpoints. The owner always comes from the login token, never from the request. */
@RestController
@RequestMapping("/tasks")
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    /** GET /tasks — the logged-in user's tasks. */
    @GetMapping
    public List<Task> getTasks(@AuthenticationPrincipal Jwt jwt) {
        return taskRepository.findByUserId(jwt.getSubject());
    }

    /** POST /tasks — creates a task owned by the logged-in user. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody Task task) {
        long now = System.currentTimeMillis();
        task.setId(null); // never let a client overwrite an existing row
        task.setUserId(jwt.getSubject());
        task.setCreatedAt(now);
        task.setUpdatedAt(now);
        return taskRepository.save(task);
    }

    /** PUT /tasks/{id} — replaces the fields of one of your tasks. */
    @PutMapping("/{id}")
    public Task updateTask(@AuthenticationPrincipal Jwt jwt, @PathVariable Long id,
                           @Valid @RequestBody Task updatedTask) {
        Task existing = findOwned(id, jwt);

        existing.setTitle(updatedTask.getTitle());
        existing.setNotes(updatedTask.getNotes());
        existing.setDate(updatedTask.getDate());
        existing.setStart(updatedTask.getStart());
        existing.setEnd(updatedTask.getEnd());
        existing.setCategory(updatedTask.getCategory());
        existing.setPriority(updatedTask.getPriority());
        existing.setDone(updatedTask.isDone());
        existing.setUpdatedAt(System.currentTimeMillis());

        return taskRepository.save(existing);
    }

    /** PATCH /tasks/{id}/done — toggles the done flag. */
    @PatchMapping("/{id}/done")
    public Task toggleDone(@AuthenticationPrincipal Jwt jwt, @PathVariable Long id) {
        Task existing = findOwned(id, jwt);
        existing.setDone(!existing.isDone());
        existing.setUpdatedAt(System.currentTimeMillis());
        return taskRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@AuthenticationPrincipal Jwt jwt, @PathVariable Long id) {
        taskRepository.delete(findOwned(id, jwt));
        return ResponseEntity.noContent().build();
    }

    /** Someone else's task gives the same 404 as a missing one. */
    private Task findOwned(Long id, Jwt jwt) {
        return taskRepository.findByIdAndUserId(id, jwt.getSubject())
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id " + id));
    }
}
