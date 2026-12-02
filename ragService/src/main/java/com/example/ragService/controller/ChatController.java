package com.example.ragService.controller;

import com.example.ragService.DTO.ChatHistoryResponse;
import com.example.ragService.DTO.QuestionRequest;
import com.example.ragService.DTO.QuestionResponse;
import com.example.ragService.entity.ChatMessage;
import com.example.ragService.repository.ChatMessageRepository;
import com.example.ragService.service.RagService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/chat")
@RequiredArgsConstructor
public class ChatController {

    private final RagService ragService;
    private final ChatMessageRepository messageRepo;

    @PostMapping("/ask")
    public ResponseEntity<QuestionResponse> ask(@RequestBody QuestionRequest request) {

        String answer = ragService.ask(
                request.getSessionId(),
                request.getQuestion()
        );

        return ResponseEntity.ok(new QuestionResponse(answer));
    }

    @GetMapping("/history/{sessionId}")
    public List<ChatHistoryResponse> getHistory(@PathVariable String sessionId) {

        List<ChatMessage> messages =
                messageRepo.findBySessionIdOrderByTimestampAsc(sessionId);

        return messages.stream()
                .map(m -> ChatHistoryResponse.builder()
                        .role(m.getRole())
                        .question(m.getQuestion())
                        .answer(m.getAnswer())
                        .timestamp(m.getTimestamp())
                        .build())
                .toList();
    }
}