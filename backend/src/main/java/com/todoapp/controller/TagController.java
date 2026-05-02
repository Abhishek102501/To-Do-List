package com.todoapp.controller;

import com.todoapp.dto.TagDto;
import com.todoapp.security.UserPrincipal;
import com.todoapp.service.TagService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tags")
@Tag(name = "Tags", description = "Tag management APIs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TagController {
    
    @Autowired
    private TagService tagService;
    
    @PostMapping
    @Operation(summary = "Create a new tag")
    public ResponseEntity<TagDto> createTag(@Valid @RequestBody TagDto tagDto) {
        TagDto createdTag = tagService.createTag(tagDto);
        return ResponseEntity.ok(createdTag);
    }
    
    @GetMapping
    @Operation(summary = "Get all tags")
    public ResponseEntity<List<TagDto>> getAllTags() {
        List<TagDto> tags = tagService.getAllTags();
        return ResponseEntity.ok(tags);
    }
    
    @GetMapping("/with-count")
    @Operation(summary = "Get all tags with task count")
    public ResponseEntity<List<TagDto>> getTagsWithTaskCount() {
        List<TagDto> tags = tagService.getTagsWithTaskCount();
        return ResponseEntity.ok(tags);
    }
    
    @GetMapping("/user")
    @Operation(summary = "Get tags used by current user")
    public ResponseEntity<List<TagDto>> getTagsByUser(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        List<TagDto> tags = tagService.getTagsByUser(userPrincipal.getId());
        return ResponseEntity.ok(tags);
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search tags by name")
    public ResponseEntity<List<TagDto>> searchTags(@RequestParam String name) {
        List<TagDto> tags = tagService.searchTags(name);
        return ResponseEntity.ok(tags);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get tag by ID")
    public ResponseEntity<TagDto> getTag(@PathVariable Long id) {
        TagDto tag = tagService.getTag(id);
        return ResponseEntity.ok(tag);
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update tag")
    public ResponseEntity<TagDto> updateTag(
            @PathVariable Long id,
            @Valid @RequestBody TagDto tagDto) {
        TagDto updatedTag = tagService.updateTag(id, tagDto);
        return ResponseEntity.ok(updatedTag);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete tag")
    public ResponseEntity<?> deleteTag(@PathVariable Long id) {
        tagService.deleteTag(id);
        return ResponseEntity.ok(new MessageResponse("Tag deleted successfully"));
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