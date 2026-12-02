package com.example.ragService.service;

import com.example.ragService.entity.DocumentEntity;
import com.example.ragService.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.document.Document;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.core.io.FileSystemResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class DocumentService {

    private final VectorStore vectorStore;
    private final DocumentRepository documentRepository;

    public String upload(MultipartFile file) throws Exception {

        if (file.isEmpty()) {
            throw new RuntimeException("Uploaded file is empty.");
        }

        if (!"application/pdf".equalsIgnoreCase(file.getContentType())) {
            throw new RuntimeException("Only PDF files are supported.");
        }

        File tempFile = null;

        try {

            log.info("Uploading file: {}", file.getOriginalFilename());

            tempFile = File.createTempFile("upload-", ".pdf");
            file.transferTo(tempFile);

            PagePdfDocumentReader reader =
                    new PagePdfDocumentReader(new FileSystemResource(tempFile));

            List<Document> documents = reader.get();

            TokenTextSplitter splitter = TokenTextSplitter.builder()
                    .withChunkSize(500)
                    .withMaxNumChunks(1000)
                    .build();

            List<Document> chunks = splitter.apply(documents);

            for (Document chunk : chunks) {
                chunk.getMetadata().put("fileName", file.getOriginalFilename());
            }

            vectorStore.add(chunks);

            // ✅ SAVE FILE INFO IN DB
            DocumentEntity entity = DocumentEntity.builder()
                    .fileName(file.getOriginalFilename())
                    .contentType(file.getContentType())
                    .fileSize(file.getSize())
                    .totalPages(documents.size())
                    .totalChunks(chunks.size())
                    .uploadedAt(LocalDateTime.now())
                    .build();

            documentRepository.save(entity);

            return "Upload successful: " + file.getOriginalFilename();

        } finally {
            if (tempFile != null) tempFile.delete();
        }
    }
}