package com.todoapp.repository;

import com.todoapp.model.TaskActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskActivityRepository extends JpaRepository<TaskActivity, Long> {
    
    List<TaskActivity> findByTaskIdOrderByCreatedAtDesc(Long taskId);
    
    @Query("SELECT ta FROM TaskActivity ta WHERE ta.user.id = :userId " +
           "ORDER BY ta.createdAt DESC LIMIT :limit")
    List<TaskActivity> findByUserIdOrderByCreatedAtDesc(@Param("userId") Long userId, @Param("limit") int limit);
    
    @Query("SELECT ta FROM TaskActivity ta WHERE ta.task.id = :taskId " +
           "ORDER BY ta.createdAt DESC LIMIT :limit")
    List<TaskActivity> findByTaskIdOrderByCreatedAtDescLimit(@Param("taskId") Long taskId, @Param("limit") int limit);
}