package com.example.ragService.DTO;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChatHistoryResponse {

    private String role;
    private String question;
    private String answer;
    private LocalDateTime timestamp;
}
