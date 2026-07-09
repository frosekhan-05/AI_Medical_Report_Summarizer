package com.aimedical.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;
import jakarta.annotation.PostConstruct;

import java.net.UnknownHostException;
import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GroqService {

    private static final Logger logger = LoggerFactory.getLogger(GroqService.class);

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public GroqService(RestTemplateBuilder restTemplateBuilder) {
        this.restTemplate = restTemplateBuilder
                .setConnectTimeout(Duration.ofSeconds(15))
                .setReadTimeout(Duration.ofSeconds(60))
                .build();
        this.objectMapper = new ObjectMapper();
    }

    @PostConstruct
    public void init() {
        String maskedKey = (apiKey != null && apiKey.length() > 4) ? 
            "*".repeat(apiKey.length() - 4) + apiKey.substring(apiKey.length() - 4) : "INVALID_KEY";
        
        logger.info("========== GROQ DEBUG ==========");
        logger.info("Groq URL: {}", apiUrl);
        logger.info("API Key Loaded: YES ({})", maskedKey);
        
        try {
            logger.info("Starting health check: Testing connectivity to https://api.groq.com");
            restTemplate.getForEntity("https://api.groq.com", String.class);
            logger.info("Successfully connected to https://api.groq.com (Health check passed).");
        } catch (Exception e) {
            logger.error("Health check failed (note: 404/401 is normal, UnknownHostException is not). Root cause: {}", e.getMessage());
        }
        logger.info("================================");
    }

    private String executeWithRetry(Map<String, Object> requestBody, HttpHeaders headers, String modelName) {
        int maxRetries = 3;
        int attempt = 0;
        
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        String requestBodyJson = "";
        try {
            requestBodyJson = objectMapper.writeValueAsString(requestBody);
        } catch (Exception ignored) {}

        String maskedKey = (apiKey != null && apiKey.length() > 4) ? 
            "*".repeat(apiKey.length() - 4) + apiKey.substring(apiKey.length() - 4) : "INVALID_KEY";

        while (attempt < maxRetries) {
            attempt++;
            try {
                logger.info("==========================");
                logger.info("Groq URL: {}", apiUrl);
                logger.info("API Key Loaded: {}", maskedKey);
                logger.info("Model: {}", modelName);
                logger.info("Headers: {}", headers);
                logger.info("Request JSON:\n{}", requestBodyJson);

                ResponseEntity<String> response = restTemplate.exchange(
                        apiUrl,
                        HttpMethod.POST,
                        entity,
                        String.class
                );

                logger.info("Response JSON:\n{}", response.getBody());
                logger.info("HTTP Status: {}", response.getStatusCode());
                logger.info("Exception: NONE");
                logger.info("Root Cause: NONE");
                logger.info("==========================");

                String jsonResponse = response.getBody();
                JsonNode rootNode = objectMapper.readTree(jsonResponse);
                JsonNode textNode = rootNode.path("choices").get(0).path("message").path("content");
                
                if (textNode.isMissingNode()) {
                    throw new RuntimeException("Failed to parse Groq response: " + jsonResponse);
                }
                
                String responseText = textNode.asText().trim();
                if (responseText.startsWith("```json")) responseText = responseText.substring(7);
                if (responseText.startsWith("```")) responseText = responseText.substring(3);
                if (responseText.endsWith("```")) responseText = responseText.substring(0, responseText.length() - 3);
                
                return responseText.trim();
                
            } catch (ResourceAccessException e) {
                logger.error("==========================");
                logger.error("Groq URL: {}", apiUrl);
                logger.error("API Key Loaded: {}", maskedKey);
                logger.error("Model: {}", modelName);
                logger.error("Headers: {}", headers);
                logger.error("Request JSON:\n{}", requestBodyJson);
                logger.error("Response JSON: NONE");
                logger.error("HTTP Status: NONE");
                logger.error("Exception: {}", e.getClass().getName());
                logger.error("Root Cause: {}", e.getMessage(), e);
                logger.error("==========================");
                
                Throwable cause = e.getCause();
                
                if (attempt == maxRetries) {
                    if (cause instanceof java.net.UnknownHostException || e.getMessage().contains("UnknownHostException")) {
                        return "Unable to connect to Groq API. DNS Resolution failed (UnknownHostException). Please check your internet connection.";
                    } else if (cause instanceof java.net.SocketTimeoutException) {
                        return "Groq API connection timed out (SocketTimeoutException). Please try again later.";
                    } else if (cause instanceof java.net.ConnectException) {
                        return "Connection refused to Groq API (ConnectException). Please check your firewall or network.";
                    } else if (cause instanceof javax.net.ssl.SSLHandshakeException) {
                        return "SSL Handshake failed with Groq API (SSLHandshakeException). Please check your certificates.";
                    }
                    throw new RuntimeException("Network error connecting to Groq API: " + e.getMessage(), e);
                }
                logger.warn("Retry {}/{} after ResourceAccessException...", attempt, maxRetries);
                try { Thread.sleep(2000); } catch (InterruptedException ie) { Thread.currentThread().interrupt(); }
                
            } catch (HttpClientErrorException | HttpServerErrorException e) {
                logger.error("==========================");
                logger.error("Groq URL: {}", apiUrl);
                logger.error("API Key Loaded: {}", maskedKey);
                logger.error("Model: {}", modelName);
                logger.error("Headers: {}", headers);
                logger.error("Request JSON:\n{}", requestBodyJson);
                logger.error("Response JSON:\n{}", e.getResponseBodyAsString());
                logger.error("HTTP Status: {}", e.getStatusCode());
                logger.error("Exception: {}", e.getClass().getName());
                logger.error("Root Cause: {}", e.getMessage(), e);
                logger.error("==========================");
                
                if (e instanceof HttpClientErrorException) {
                    throw new RuntimeException("Groq API Error: " + e.getResponseBodyAsString(), e);
                }
                
                if (attempt == maxRetries) {
                    throw new RuntimeException("Groq Server Error: " + e.getResponseBodyAsString(), e);
                }
                logger.warn("Retry {}/{} after Server Error...", attempt, maxRetries);
                try { Thread.sleep(2000); } catch (InterruptedException ie) { Thread.currentThread().interrupt(); }
                
            } catch (Exception e) {
                logger.error("==========================");
                logger.error("Groq URL: {}", apiUrl);
                logger.error("API Key Loaded: {}", maskedKey);
                logger.error("Model: {}", modelName);
                logger.error("Headers: {}", headers);
                logger.error("Request JSON:\n{}", requestBodyJson);
                logger.error("Response JSON: NONE");
                logger.error("HTTP Status: NONE");
                logger.error("Exception: {}", e.getClass().getName());
                logger.error("Root Cause: {}", e.getMessage(), e);
                logger.error("==========================");
                throw new RuntimeException("Unexpected error communicating with Groq API: " + e.getMessage(), e);
            }
        }
        throw new RuntimeException("Failed to connect to Groq API after " + maxRetries + " attempts");
    }

    public String analyzeReport(String reportText) {
        String systemPrompt = "You are an experienced medical assistant.\n\n" +
                "Analyze the following medical report and generate a JSON response strictly adhering to the following structure. Do NOT include markdown formatting or backticks around the JSON:\n" +
                "{\n" +
                "  \"summary\": \"Overall Summary\",\n" +
                "  \"disease\": \"Diseases Mentioned\",\n" +
                "  \"medications\": \"Medicines Mentioned\",\n" +
                "  \"abnormal_values\": \"Important Lab Results and Abnormal Values\",\n" +
                "  \"recommendations\": \"Doctor Recommendations and Lifestyle Advice\",\n" +
                "  \"explanations\": \"Explain difficult medical terms in simple English\"\n" +
                "}\n\n" +
                "Keep the response short, accurate and easy for a patient to understand.";

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", "llama-3.3-70b-versatile");
        requestBody.put("temperature", 0.2);
        
        Map<String, String> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", systemPrompt);
        
        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", "Medical Report:\n" + reportText);
        
        requestBody.put("messages", List.of(systemMessage, userMessage));

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(List.of(MediaType.APPLICATION_JSON));
        
        return executeWithRetry(requestBody, headers, "llama-3.3-70b-versatile");
    }

    public String askQuestion(String question) {
        String systemPrompt = "You are a helpful and knowledgeable AI Medical Assistant for the 'AI Medical Report Summarizer' application. " +
                "Answer the user's medical questions clearly, concisely, and accurately in simple English. " +
                "Important: Always include a disclaimer that you are an AI and they should consult a doctor for serious concerns.";

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", "llama-3.3-70b-versatile");
        requestBody.put("temperature", 0.5);
        
        Map<String, String> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", systemPrompt);
        
        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", question);
        
        requestBody.put("messages", List.of(systemMessage, userMessage));

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(List.of(MediaType.APPLICATION_JSON));
        
        return executeWithRetry(requestBody, headers, "llama-3.3-70b-versatile");
    }
}
