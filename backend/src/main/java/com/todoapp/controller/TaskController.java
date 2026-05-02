package com.todoapp.controller;

import com.todoapp.dto.TaskDto;
import com.todoapp.model.Priority;
import com.todoapp.model.TaskStatus;
import com.todoapp.security.UserPrincipal;
import com.todoapp.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@Tag(name = "Tasks", description = "Task management APIs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TaskController {
    
    @Autowired
    private TaskService taskService;
    
    @PostMapping
    @Operation(summary = "Create a new task")
    public ResponseEntity<TaskDto> createTask(
            @Valid @RequestBody TaskDto taskDto,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        TaskDto createdTask = taskService.createTask(taskDto, userPrincipal.getId());
        return ResponseEntity.ok(createdTask);
    }
    
    @GetMapping
    @Operation(summary = "Get all tasks with pagination")
    public ResponseEntity<Page<TaskDto>> getAllTasks(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.getAllTasks(userPrincipal.getId(), page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get task by ID")
    public ResponseEntity<TaskDto> getTask(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        TaskDto task = taskService.getTask(id, userPrincipal.getId());
        return ResponseEntity.ok(task);
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update task")
    public ResponseEntity<TaskDto> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskDto taskDto,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        TaskDto updatedTask = taskService.updateTask(id, taskDto, userPrincipal.getId());
        return ResponseEntity.ok(updatedTask);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete task")
    public ResponseEntity<?> deleteTask(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        taskService.deleteTask(id, userPrincipal.getId());
        return ResponseEntity.ok(new MessageResponse("Task deleted successfully"));
    }
    
    @GetMapping("/status/{status}")
    @Operation(summary = "Get tasks by status")
    public ResponseEntity<Page<TaskDto>> getTasksByStatus(
            @PathVariable TaskStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.getTasksByStatus(userPrincipal.getId(), status, page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/priority/{priority}")
    @Operation(summary = "Get tasks by priority")
    public ResponseEntity<Page<TaskDto>> getTasksByPriority(
            @PathVariable Priority priority,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.getTasksByPriority(userPrincipal.getId(), priority, page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search tasks by keyword")
    public ResponseEntity<Page<TaskDto>> searchTasks(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.searchTasks(userPrincipal.getId(), keyword, page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/category/{categoryId}")
    @Operation(summary = "Get tasks by category")
    public ResponseEntity<Page<TaskDto>> getTasksByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.getTasksByCategory(userPrincipal.getId(), categoryId, page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/tag/{tagId}")
    @Operation(summary = "Get tasks by tag")
    public ResponseEntity<Page<TaskDto>> getTasksByTag(
            @PathVariable Long tagId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Page<TaskDto> tasks = taskService.getTasksByTag(userPrincipal.getId(), tagId, page, size);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/overdue")
    @Operation(summary = "Get overdue tasks")
    public ResponseEntity<List<TaskDto>> getOverdueTasks(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<TaskDto> tasks = taskService.getOverdueTasks(userPrincipal.getId());
        return ResponseEntity.ok(tasks);
    }
    
    @PatchMapping("/{id}/status")
    @Operation(summary = "Update task status")
    public ResponseEntity<TaskDto> updateTaskStatus(
            @PathVariable Long id,
            @RequestParam TaskStatus status,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        TaskDto updatedTask = taskService.updateTaskStatus(id, status, userPrincipal.getId());
        return ResponseEntity.ok(updatedTask);
    }
    
    @PutMapping("/reorder")
    @Operation(summary = "Reorder tasks")
    public ResponseEntity<?> reorderTasks(
            @RequestBody List<Long> taskIds,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        taskService.reorderTasks(userPrincipal.getId(), taskIds);
        return ResponseEntity.ok(new MessageResponse("Tasks reordered successfully"));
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