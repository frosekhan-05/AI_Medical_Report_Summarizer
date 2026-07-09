package com.aimedical.controller;

import com.aimedical.entity.MedicalReport;
import com.aimedical.service.ReportService;
import org.apache.tika.Tika;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/report")
public class ReportController {

    private static final Logger logger = LoggerFactory.getLogger(ReportController.class);

    @Autowired
    private ReportService reportService;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadReport(@RequestParam("file") MultipartFile file, Authentication authentication) {
        try {
            if (file == null || file.isEmpty()) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("error", "Uploaded file is empty");
                return ResponseEntity.badRequest().body(error);
            }

            logger.info("Received file: {}", file.getOriginalFilename());

            Tika tika = new Tika();
            String reportText = tika.parseToString(file.getInputStream());
            
            if (reportText == null || reportText.trim().isEmpty()) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("error", "Extracted text from PDF is empty");
                return ResponseEntity.badRequest().body(error);
            }

            logger.info("Extracted Text Length: {}", reportText.length());
            String preview = reportText.length() > 500 ? reportText.substring(0, 500) : reportText;
            logger.info("First 500 characters of extracted text:\n{}", preview);
            
            MedicalReport report = reportService.processAndSaveReport(authentication.getName(), file.getOriginalFilename(), reportText);
            
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            logger.error("Error processing file upload", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("error", e.getMessage()); // Return the real exception message (Requirement 9)
            errorResponse.put("details", e.getClass().getName());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    @PostMapping("/summarize")
    public ResponseEntity<?> summarizeText(@RequestBody String reportText, Authentication authentication) {
        try {
            if (reportText == null || reportText.trim().isEmpty()) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("error", "Provided text is empty");
                return ResponseEntity.badRequest().body(error);
            }
            logger.info("Extracted Text Length: {}", reportText.length());
            String preview = reportText.length() > 500 ? reportText.substring(0, 500) : reportText;
            logger.info("First 500 characters of extracted text:\n{}", preview);

            MedicalReport report = reportService.processAndSaveReport(authentication.getName(), "Pasted Text", reportText);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            logger.error("Error summarizing text", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("error", e.getMessage()); // Return the real exception message
            errorResponse.put("details", e.getClass().getName());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    @GetMapping("/history")
    public ResponseEntity<List<MedicalReport>> getHistory(Authentication authentication) {
        return ResponseEntity.ok(reportService.getUserReports(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getReport(@PathVariable Long id, Authentication authentication) {
        try {
            return ResponseEntity.ok(reportService.getReportById(id, authentication.getName()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReport(@PathVariable Long id, Authentication authentication) {
        try {
            reportService.deleteReport(id, authentication.getName());
            return ResponseEntity.ok("Report deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadReport(@PathVariable Long id, Authentication authentication) {
        try {
            MedicalReport report = reportService.getReportById(id, authentication.getName());
            
            String content = "Medical Report Summary\n\n" +
                    "Title: " + report.getTitle() + "\n\n" +
                    "Summary:\n" + report.getSummary() + "\n\n" +
                    "Disease Mentioned:\n" + report.getDisease() + "\n\n" +
                    "Medications:\n" + report.getMedications() + "\n\n" +
                    "Recommendations & Abnormal Values:\n" + report.getRecommendations() + "\n\n";
                    
            byte[] bytes = content.getBytes();

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"report_summary_" + id + ".txt\"")
                    .contentType(MediaType.TEXT_PLAIN)
                    .body(bytes);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage().getBytes());
        }
    }
}
