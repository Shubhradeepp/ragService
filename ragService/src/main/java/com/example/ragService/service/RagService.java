package com.example.ragService.service;

import com.example.ragService.entity.ChatMessage;
import com.example.ragService.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class RagService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;
    private final ChatMessageRepository messageRepo;

    public String ask(String sessionId, String question) {

        log.info("========== RAG SEARCH START ==========");
        log.info("Session: {}", sessionId);
        log.info("User Question: {}", question);

        // 1. Vector search
        List<Document> docs = vectorStore.similaritySearch(question);

        log.info("Retrieved {} chunks from vector store", docs.size());

        if (docs.isEmpty()) {
            log.warn("No relevant documents found in vector store.");
            return "I couldn't find any relevant information in the knowledge base.";
        }

        // 2. Build context safely
        String context = docs.stream()
                .map(Document::getText)
                .filter(text -> text != null && !text.isBlank())
                .reduce("", (a, b) -> a + "\n" + b);

        log.info("Context prepared. Sending to LLM...");

        // 3. Call LLM
        String response = chatClient.prompt()
                .system("""
                        You are a helpful assistant.
                        Answer ONLY using the provided context.
                        If context is not sufficient, say you don't know.
                        """)
                .user(u -> u.text("""
                        Context:
                        {context}

                        Question:
                        {question}
                        """)
                        .param("context", context)
                        .param("question", question))
                .call()
                .content();

        // 4. SAVE CHAT HISTORY (IMPORTANT FIX)
        messageRepo.save(ChatMessage.builder()
                .sessionId(sessionId)
                .question(question)
                .answer(response)
                .role("USER")
                .timestamp(LocalDateTime.now())
                .build()
        );

        log.info("Chat saved to DB for session: {}", sessionId);

        log.info("========== RAG SEARCH END ==========");

        return response;
    }
}