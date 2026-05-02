package com.todoapp.service;

import com.todoapp.dto.CategoryDto;
import com.todoapp.model.Category;
import com.todoapp.model.User;
import com.todoapp.repository.CategoryRepository;
import com.todoapp.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CategoryService {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    public CategoryDto createCategory(CategoryDto categoryDto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (categoryRepository.existsByNameAndUser(categoryDto.getName(), user)) {
            throw new RuntimeException("Category with this name already exists");
        }
        
        Category category = new Category();
        category.setName(categoryDto.getName());
        category.setDescription(categoryDto.getDescription());
        category.setColor(categoryDto.getColor());
        category.setUser(user);
        
        Category savedCategory = categoryRepository.save(category);
        return convertToDto(savedCategory);
    }
    
    public CategoryDto updateCategory(Long categoryId, CategoryDto categoryDto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Category category = categoryRepository.findByIdAndUser(categoryId, user)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        // Check if name is being changed and if new name already exists
        if (!category.getName().equals(categoryDto.getName()) && 
            categoryRepository.existsByNameAndUser(categoryDto.getName(), user)) {
            throw new RuntimeException("Category with this name already exists");
        }
        
        category.setName(categoryDto.getName());
        category.setDescription(categoryDto.getDescription());
        category.setColor(categoryDto.getColor());
        
        Category updatedCategory = categoryRepository.save(category);
        return convertToDto(updatedCategory);
    }
    
    public void deleteCategory(Long categoryId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Category category = categoryRepository.findByIdAndUser(categoryId, user)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        categoryRepository.delete(category);
    }
    
    public CategoryDto getCategory(Long categoryId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Category category = categoryRepository.findByIdAndUser(categoryId, user)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        return convertToDto(category);
    }
    
    public List<CategoryDto> getAllCategories(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Category> categories = categoryRepository.findByUserOrderByNameAsc(user);
        return categories.stream().map(this::convertToDto).collect(Collectors.toList());
    }
    
    public List<CategoryDto> getCategoriesWithTaskCount(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<Object[]> results = categoryRepository.findCategoriesWithTaskCount(user);
        
        return results.stream().map(result -> {
            Category category = (Category) result[0];
            Long taskCount = (Long) result[1];
            
            CategoryDto dto = convertToDto(category);
            dto.setTaskCount(taskCount);
            return dto;
        }).collect(Collectors.toList());
    }
    
    private CategoryDto convertToDto(Category category) {
        CategoryDto dto = modelMapper.map(category, CategoryDto.class);
        dto.setUserId(category.getUser().getId());
        return dto;
    }
}