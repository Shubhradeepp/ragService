package com.example.ragService.controller;

import com.example.ragService.entity.DocumentEntity;
import com.example.ragService.repository.DocumentRepository;
import com.example.ragService.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;
    private final DocumentRepository documentRepository;

    // ✅ upload
    @PostMapping("/upload")
    public ResponseEntity<String> upload(@RequestParam("file") MultipartFile file) {
        try {
            return ResponseEntity.ok(documentService.upload(file));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // 📄 GET ALL DOCUMENTS
    @GetMapping
    public ResponseEntity<List<DocumentEntity>> getAllDocuments() {
        return ResponseEntity.ok(documentRepository.findAll());
    }

    // 👁 GET SINGLE DOCUMENT
    @GetMapping("/{fileName}")
    public ResponseEntity<DocumentEntity> getDocument(@PathVariable String fileName) {
        return documentRepository.findByFileName(fileName)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}