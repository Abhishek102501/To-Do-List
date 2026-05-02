package com.todoapp.service;

import com.todoapp.model.ActivityType;
import com.todoapp.model.Task;
import com.todoapp.model.TaskActivity;
import com.todoapp.model.User;
import com.todoapp.repository.TaskActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class TaskActivityService {
    
    @Autowired
    private TaskActivityRepository taskActivityRepository;
    
    public void logActivity(Task task, User user, ActivityType type, String description) {
        TaskActivity activity = new TaskActivity();
        activity.setTask(task);
        activity.setUser(user);
        activity.setType(type);
        activity.setDescription(description);
        
        taskActivityRepository.save(activity);
    }
    
    public void logActivity(Task task, User user, ActivityType type, String description, 
                          String oldValue, String newValue) {
        TaskActivity activity = new TaskActivity();
        activity.setTask(task);
        activity.setUser(user);
        activity.setType(type);
        activity.setDescription(description);
        activity.setOldValue(oldValue);
        activity.setNewValue(newValue);
        
        taskActivityRepository.save(activity);
    }
    
    public List<TaskActivity> getTaskActivities(Long taskId) {
        return taskActivityRepository.findByTaskIdOrderByCreatedAtDesc(taskId);
    }
    
    public List<TaskActivity> getUserActivities(Long userId, int limit) {
        return taskActivityRepository.findByUserIdOrderByCreatedAtDesc(userId, limit);
    }
}