
package devPilot.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CitationDto {

    private String filePath;
    private Integer startLine;
    private Integer endLine;
    private String language;
}
