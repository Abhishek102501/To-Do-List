package com.todoapp.controller;

import com.todoapp.dto.CategoryDto;
import com.todoapp.security.UserPrincipal;
import com.todoapp.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories")
@Tag(name = "Categories", description = "Category management APIs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CategoryController {
    
    @Autowired
    private CategoryService categoryService;
    
    @PostMapping
    @Operation(summary = "Create a new category")
    public ResponseEntity<CategoryDto> createCategory(
            @Valid @RequestBody CategoryDto categoryDto,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        CategoryDto createdCategory = categoryService.createCategory(categoryDto, userPrincipal.getId());
        return ResponseEntity.ok(createdCategory);
    }
    
    @GetMapping
    @Operation(summary = "Get all categories")
    public ResponseEntity<List<CategoryDto>> getAllCategories(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<CategoryDto> categories = categoryService.getAllCategories(userPrincipal.getId());
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/with-count")
    @Operation(summary = "Get all categories with task count")
    public ResponseEntity<List<CategoryDto>> getCategoriesWithTaskCount(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<CategoryDto> categories = categoryService.getCategoriesWithTaskCount(userPrincipal.getId());
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get category by ID")
    public ResponseEntity<CategoryDto> getCategory(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        CategoryDto category = categoryService.getCategory(id, userPrincipal.getId());
        return ResponseEntity.ok(category);
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update category")
    public ResponseEntity<CategoryDto> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryDto categoryDto,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        CategoryDto updatedCategory = categoryService.updateCategory(id, categoryDto, userPrincipal.getId());
        return ResponseEntity.ok(updatedCategory);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete category")
    public ResponseEntity<?> deleteCategory(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        categoryService.deleteCategory(id, userPrincipal.getId());
        return ResponseEntity.ok(new MessageResponse("Category deleted successfully"));
    }
    
    // Inner class for response messages
    public static class MessageResponse {
        private String message;
        
        public MessageResponse(String message) {
            this.message = message;
        }
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
    }
}