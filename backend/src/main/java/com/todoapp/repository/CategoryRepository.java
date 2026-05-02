package com.todoapp.repository;

import com.todoapp.model.Category;
import com.todoapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    
    List<Category> findByUserOrderByNameAsc(User user);
    
    Optional<Category> findByIdAndUser(Long id, User user);
    
    Optional<Category> findByNameAndUser(String name, User user);
    
    Boolean existsByNameAndUser(String name, User user);
    
    @Query("SELECT c, COUNT(t) as taskCount FROM Category c LEFT JOIN c.tasks t " +
           "WHERE c.user = :user GROUP BY c ORDER BY c.name ASC")
    List<Object[]> findCategoriesWithTaskCount(@Param("user") User user);
}