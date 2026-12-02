package com.example.ragService.controller;

import com.example.ragService.entity.ChatSession;
import com.example.ragService.repository.ChatSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/session")
@RequiredArgsConstructor
public class ChatSessionController {

    private final ChatSessionRepository sessionRepo;

    @PostMapping
    public ChatSession createSession() {

        String sessionId = UUID.randomUUID().toString();

        ChatSession session = ChatSession.builder()
                .sessionId(sessionId)
                .createdAt(LocalDateTime.now())
                .build();

        return sessionRepo.save(session);
    }
}