package com.example.ragService.DTO;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@Getter
@Setter
public class QuestionRequest {

    @NotBlank
    private String sessionId;

    private String question;

}