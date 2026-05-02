package com.todoapp.repository;

import com.todoapp.model.Tag;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TagRepository extends JpaRepository<Tag, Long> {
    
    Optional<Tag> findByName(String name);
    
    List<Tag> findByNameContainingIgnoreCase(String name);
    
    Boolean existsByName(String name);
    
    @Query("SELECT t, COUNT(task) as taskCount FROM Tag t LEFT JOIN t.tasks task " +
           "GROUP BY t ORDER BY t.name ASC")
    List<Object[]> findTagsWithTaskCount();
    
    @Query("SELECT DISTINCT t FROM Tag t JOIN t.tasks task WHERE task.user.id = :userId " +
           "ORDER BY t.name ASC")
    List<Tag> findTagsByUserId(@Param("userId") Long userId);
}