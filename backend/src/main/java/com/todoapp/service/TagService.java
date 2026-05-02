package com.todoapp.service;

import com.todoapp.dto.TagDto;
import com.todoapp.model.Tag;
import com.todoapp.repository.TagRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TagService {
    
    @Autowired
    private TagRepository tagRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    public TagDto createTag(TagDto tagDto) {
        if (tagRepository.existsByName(tagDto.getName())) {
            throw new RuntimeException("Tag with this name already exists");
        }
        
        Tag tag = new Tag();
        tag.setName(tagDto.getName());
        tag.setColor(tagDto.getColor());
        
        Tag savedTag = tagRepository.save(tag);
        return modelMapper.map(savedTag, TagDto.class);
    }
    
    public TagDto updateTag(Long tagId, TagDto tagDto) {
        Tag tag = tagRepository.findById(tagId)
                .orElseThrow(() -> new RuntimeException("Tag not found"));
        
        // Check if name is being changed and if new name already exists
        if (!tag.getName().equals(tagDto.getName()) && 
            tagRepository.existsByName(tagDto.getName())) {
            throw new RuntimeException("Tag with this name already exists");
        }
        
        tag.setName(tagDto.getName());
        tag.setColor(tagDto.getColor());
        
        Tag updatedTag = tagRepository.save(tag);
        return modelMapper.map(updatedTag, TagDto.class);
    }
    
    public void deleteTag(Long tagId) {
        Tag tag = tagRepository.findById(tagId)
                .orElseThrow(() -> new RuntimeException("Tag not found"));
        
        tagRepository.delete(tag);
    }
    
    public TagDto getTag(Long tagId) {
        Tag tag = tagRepository.findById(tagId)
                .orElseThrow(() -> new RuntimeException("Tag not found"));
        
        return modelMapper.map(tag, TagDto.class);
    }
    
    public List<TagDto> getAllTags() {
        List<Tag> tags = tagRepository.findAll();
        return tags.stream().map(tag -> modelMapper.map(tag, TagDto.class)).collect(Collectors.toList());
    }
    
    public List<TagDto> getTagsWithTaskCount() {
        List<Object[]> results = tagRepository.findTagsWithTaskCount();
        
        return results.stream().map(result -> {
            Tag tag = (Tag) result[0];
            Long taskCount = (Long) result[1];
            
            TagDto dto = modelMapper.map(tag, TagDto.class);
            dto.setTaskCount(taskCount);
            return dto;
        }).collect(Collectors.toList());
    }
    
    public List<TagDto> searchTags(String name) {
        List<Tag> tags = tagRepository.findByNameContainingIgnoreCase(name);
        return tags.stream().map(tag -> modelMapper.map(tag, TagDto.class)).collect(Collectors.toList());
    }
    
    public List<TagDto> getTagsByUser(Long userId) {
        List<Tag> tags = tagRepository.findTagsByUserId(userId);
        return tags.stream().map(tag -> modelMapper.map(tag, TagDto.class)).collect(Collectors.toList());
    }
    
    public TagDto getOrCreateTag(String name, String color) {
        return tagRepository.findByName(name)
                .map(tag -> modelMapper.map(tag, TagDto.class))
                .orElseGet(() -> {
                    TagDto newTagDto = new TagDto(name, color);
                    return createTag(newTagDto);
                });
    }
}