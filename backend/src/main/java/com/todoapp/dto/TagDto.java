package com.todoapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public class TagDto {
    
    private Long id;
    
    @NotBlank
    @Size(max = 50)
    private String name;
    
    @Size(max = 7)
    private String color = "#6B7280";
    
    private LocalDateTime createdAt;
    
    private Long taskCount;
    
    // Constructors
    public TagDto() {}
    
    public TagDto(String name) {
        this.name = name;
    }
    
    public TagDto(String name, String color) {
        this.name = name;
        this.color = color;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getColor() {
        return color;
    }
    
    public void setColor(String color) {
        this.color = color;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public Long getTaskCount() {
        return taskCount;
    }
    
    public void setTaskCount(Long taskCount) {
        this.taskCount = taskCount;
    }
}