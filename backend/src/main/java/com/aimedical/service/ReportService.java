package com.aimedical.service;

import com.aimedical.entity.MedicalReport;
import com.aimedical.entity.User;
import com.aimedical.repository.ReportRepository;
import com.aimedical.repository.UserRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GroqService groqService;

    public MedicalReport processAndSaveReport(String userEmail, String filename, String reportContent) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Call Groq API
        String aiResponseJson = groqService.analyzeReport(reportContent);

        MedicalReport report = new MedicalReport();
        report.setUser(user);
        report.setTitle(filename);
        report.setOriginalReport(reportContent);

        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(aiResponseJson);
            
            report.setSummary(rootNode.path("summary").asText());
            report.setDisease(rootNode.path("disease").asText());
            report.setMedications(rootNode.path("medications").asText());
            
            String abnormalAndExplanations = rootNode.path("abnormal_values").asText() + "\n\nExplanations:\n" + rootNode.path("explanations").asText();
            report.setRecommendations(rootNode.path("recommendations").asText() + "\n\n" + abnormalAndExplanations);

        } catch (Exception e) {
            // Fallback if parsing fails, just dump everything into summary
            report.setSummary(aiResponseJson);
        }

        return reportRepository.save(report);
    }

    public List<MedicalReport> getUserReports(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return reportRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public MedicalReport getReportById(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return reportRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Report not found"));
    }

    public void deleteReport(Long id, String userEmail) {
        MedicalReport report = getReportById(id, userEmail);
        reportRepository.delete(report);
    }
}
