package com.taskmanager.repository;

import com.taskmanager.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/**
 * Data-access interface for {@link Task}. Spring Data JPA generates the implementation
 * at runtime — no SQL is written here.
 */
public interface TaskRepository extends JpaRepository<Task, Long> {

    /** All tasks belonging to one user. */
    List<Task> findByUserId(String userId);

    Optional<Task> findByIdAndUserId(Long id, String userId);
}
