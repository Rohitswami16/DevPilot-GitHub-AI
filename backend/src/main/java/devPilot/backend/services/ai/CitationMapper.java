package devPilot.backend.services.ai;

import java.util.List;
import java.util.Map;

import org.springframework.ai.document.Document;
import org.springframework.stereotype.Component;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import devPilot.backend.dto.CitationDto;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class CitationMapper {

    private final JsonMapper jsonMapper;

    /**
     * Converts a vector-store Document into an API citation.
     */
    public CitationDto fromDocument(Document document) {

        Map<String, Object> meta = document.getMetadata();

        return new CitationDto(
                stringVal(meta.get("filePath")),
                intVal(meta.get("startLine")),
                intVal(meta.get("endLine")),
                stringVal(meta.get("language"))
        );
    }

    /**
     * Converts a list of citations into JSON.
     */
    public String toJson(List<CitationDto> citations) {

        try {
            return jsonMapper.writeValueAsString(citations);

        } catch (JacksonException e) {
            return "[]";
        }
    }

    private String stringVal(Object value) {

        return value == null ? null : String.valueOf(value);
    }

    private Integer intVal(Object value) {

        if (value == null) {
            return null;
        }

        if (value instanceof Number number) {
            return number.intValue();
        }

        try {
            return Integer.valueOf(String.valueOf(value));

        } catch (NumberFormatException e) {
            return null;
        }
    }

    public List<CitationDto> fromJson(String json) {
        if (json == null || json.isBlank()) {
            return List.of();
        }

        try {
            return jsonMapper.readValue(
                    json,
                    new tools.jackson.core.type.TypeReference<List<CitationDto>>() {
            }
            );
        } catch (JacksonException e) {
            return List.of();
        }
    }
}
