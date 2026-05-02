package com.todoapp.repository;

import com.todoapp.model.Priority;
import com.todoapp.model.Task;
import com.todoapp.model.TaskStatus;
import com.todoapp.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    Page<Task> findByUserOrderBySortOrderAscCreatedAtDesc(User user, Pageable pageable);
    
    Page<Task> findByUserAndStatusOrderBySortOrderAscCreatedAtDesc(User user, TaskStatus status, Pageable pageable);
    
    Page<Task> findByUserAndPriorityOrderBySortOrderAscCreatedAtDesc(User user, Priority priority, Pageable pageable);
    
    @Query("SELECT t FROM Task t WHERE t.user = :user AND " +
           "(LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY t.sortOrder ASC, t.createdAt DESC")
    Page<Task> findByUserAndKeyword(@Param("user") User user, @Param("keyword") String keyword, Pageable pageable);
    
    @Query("SELECT t FROM Task t WHERE t.user = :user AND t.category.id = :categoryId " +
           "ORDER BY t.sortOrder ASC, t.createdAt DESC")
    Page<Task> findByUserAndCategoryId(@Param("user") User user, @Param("categoryId") Long categoryId, Pageable pageable);
    
    @Query("SELECT t FROM Task t JOIN t.tags tag WHERE t.user = :user AND tag.id = :tagId " +
           "ORDER BY t.sortOrder ASC, t.createdAt DESC")
    Page<Task> findByUserAndTagId(@Param("user") User user, @Param("tagId") Long tagId, Pageable pageable);
    
    List<Task> findByUserAndDueDateBetweenAndStatusNot(User user, LocalDateTime start, LocalDateTime end, TaskStatus status);
    
    List<Task> findByUserAndDueDateBeforeAndStatusNot(User user, LocalDateTime dateTime, TaskStatus status);
    
    Optional<Task> findByIdAndUser(Long id, User user);
    
    @Query("SELECT COUNT(t) FROM Task t WHERE t.user = :user")
    Long countByUser(@Param("user") User user);
    
    @Query("SELECT COUNT(t) FROM Task t WHERE t.user = :user AND t.status = :status")
    Long countByUserAndStatus(@Param("user") User user, @Param("status") TaskStatus status);
    
    @Query("SELECT COUNT(t) FROM Task t WHERE t.user = :user AND t.priority = :priority")
    Long countByUserAndPriority(@Param("user") User user, @Param("priority") Priority priority);
    
    @Query("SELECT COUNT(t) FROM Task t WHERE t.user = :user AND t.dueDate < :now AND t.status != :status")
    Long countOverdueTasks(@Param("user") User user, @Param("now") LocalDateTime now, @Param("status") TaskStatus status);
    
    @Query("SELECT t FROM Task t WHERE t.user = :user AND t.status = :status " +
           "ORDER BY t.sortOrder ASC, t.createdAt DESC")
    List<Task> findByUserAndStatusOrderBySortOrder(@Param("user") User user, @Param("status") TaskStatus status);
}