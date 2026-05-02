package com.todoapp.service;

import com.todoapp.dto.TaskDto;
import com.todoapp.model.*;
import com.todoapp.repository.CategoryRepository;
import com.todoapp.repository.TagRepository;
import com.todoapp.repository.TaskRepository;
import com.todoapp.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private TagRepository tagRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    @Autowired
    private TaskActivityService taskActivityService;
    
    public TaskDto createTask(TaskDto taskDto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = new Task();
        task.setTitle(taskDto.getTitle());
        task.setDescription(taskDto.getDescription());
        task.setPriority(taskDto.getPriority());
        task.setStatus(taskDto.getStatus());
        task.setDueDate(taskDto.getDueDate());
        task.setSortOrder(taskDto.getSortOrder());
        task.setUser(user);
        
        // Set category if provided
        if (taskDto.getCategory() != null && taskDto.getCategory().getId() != null) {
            Category category = categoryRepository.findByIdAndUser(taskDto.getCategory().getId(), user)
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            task.setCategory(category);
        }
        
        // Set tags if provided
        if (taskDto.getTags() != null && !taskDto.getTags().isEmpty()) {
            Set<Tag> tags = new HashSet<>();
            for (var tagDto : taskDto.getTags()) {
                Tag tag = tagRepository.findById(tagDto.getId())
                        .orElseThrow(() -> new RuntimeException("Tag not found: " + tagDto.getId()));
                tags.add(tag);
            }
            task.setTags(tags);
        }
        
        Task savedTask = taskRepository.save(task);
        
        // Log activity
        taskActivityService.logActivity(savedTask, user, ActivityType.CREATED, "Task created");
        
        return convertToDto(savedTask);
    }
    
    public TaskDto updateTask(Long taskId, TaskDto taskDto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findByIdAndUser(taskId, user)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        // Track changes for activity log
        String oldStatus = task.getStatus().toString();
        String oldPriority = task.getPriority().toString();
        
        task.setTitle(taskDto.getTitle());
        task.setDescription(taskDto.getDescription());
        task.setPriority(taskDto.getPriority());
        task.setStatus(taskDto.getStatus());
        task.setDueDate(taskDto.getDueDate());
        task.setSortOrder(taskDto.getSortOrder());
        
        // Update category
        if (taskDto.getCategory() != null && taskDto.getCategory().getId() != null) {
            Category category = categoryRepository.findByIdAndUser(taskDto.getCategory().getId(), user)
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            task.setCategory(category);
        } else {
            task.setCategory(null);
        }
        
        // Update tags
        if (taskDto.getTags() != null) {
            Set<Tag> tags = new HashSet<>();
            for (var tagDto : taskDto.getTags()) {
                Tag tag = tagRepository.findById(tagDto.getId())
                        .orElseThrow(() -> new RuntimeException("Tag not found: " + tagDto.getId()));
                tags.add(tag);
            }
            task.setTags(tags);
        } else {
            task.getTags().clear();
        }
        
        Task updatedTask = taskRepository.save(task);
        
        // Log activities
        taskActivityService.logActivity(updatedTask, user, ActivityType.UPDATED, "Task updated");
        
        if (!oldStatus.equals(taskDto.getStatus().toString())) {
            taskActivityService.logActivity(updatedTask, user, ActivityType.STATUS_CHANGED, 
                    "Status changed from " + oldStatus + " to " + taskDto.getStatus());
        }
        
        if (!oldPriority.equals(taskDto.getPriority().toString())) {
            taskActivityService.logActivity(updatedTask, user, ActivityType.PRIORITY_CHANGED, 
                    "Priority changed from " + oldPriority + " to " + taskDto.getPriority());
        }
        
        return convertToDto(updatedTask);
    }
    
    public void deleteTask(Long taskId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findByIdAndUser(taskId, user)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        taskActivityService.logActivity(task, user, ActivityType.DELETED, "Task deleted");
        taskRepository.delete(task);
    }
    
    public TaskDto getTask(Long taskId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findByIdAndUser(taskId, user)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        return convertToDto(task);
    }
    
    public Page<TaskDto> getAllTasks(Long userId, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserOrderBySortOrderAscCreatedAtDesc(user, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public Page<TaskDto> getTasksByStatus(Long userId, TaskStatus status, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserAndStatusOrderBySortOrderAscCreatedAtDesc(user, status, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public Page<TaskDto> getTasksByPriority(Long userId, Priority priority, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserAndPriorityOrderBySortOrderAscCreatedAtDesc(user, priority, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public Page<TaskDto> searchTasks(Long userId, String keyword, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserAndKeyword(user, keyword, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public Page<TaskDto> getTasksByCategory(Long userId, Long categoryId, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserAndCategoryId(user, categoryId, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public Page<TaskDto> getTasksByTag(Long userId, Long tagId, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Task> tasks = taskRepository.findByUserAndTagId(user, tagId, pageable);
        
        return tasks.map(this::convertToDto);
    }
    
    public List<TaskDto> getOverdueTasks(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Task> tasks = taskRepository.findByUserAndDueDateBeforeAndStatusNot(
                user, LocalDateTime.now(), TaskStatus.COMPLETED);
        
        return tasks.stream().map(this::convertToDto).collect(Collectors.toList());
    }
    
    public TaskDto updateTaskStatus(Long taskId, TaskStatus status, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findByIdAndUser(taskId, user)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        TaskStatus oldStatus = task.getStatus();
        task.setStatus(status);
        
        Task updatedTask = taskRepository.save(task);
        
        // Log activity
        taskActivityService.logActivity(updatedTask, user, ActivityType.STATUS_CHANGED, 
                "Status changed from " + oldStatus + " to " + status);
        
        if (status == TaskStatus.COMPLETED) {
            taskActivityService.logActivity(updatedTask, user, ActivityType.COMPLETED, "Task completed");
        }
        
        return convertToDto(updatedTask);
    }
    
    public void reorderTasks(Long userId, List<Long> taskIds) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        for (int i = 0; i < taskIds.size(); i++) {
            final Long taskId = taskIds.get(i);
            Task task = taskRepository.findByIdAndUser(taskId, user)
                    .orElseThrow(() -> new RuntimeException("Task not found: " + taskId));
            task.setSortOrder(i);
            taskRepository.save(task);
        }
    }
    
    private TaskDto convertToDto(Task task) {
        TaskDto dto = modelMapper.map(task, TaskDto.class);
        dto.setUserId(task.getUser().getId());
        dto.setOverdue(task.isOverdue());
        dto.setCompleted(task.isCompleted());
        return dto;
    }
}