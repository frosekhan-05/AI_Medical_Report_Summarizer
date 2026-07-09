package com.aimedical.repository;

import com.aimedical.entity.MedicalReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReportRepository extends JpaRepository<MedicalReport, Long> {
    List<MedicalReport> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<MedicalReport> findByIdAndUserId(Long id, Long userId);
}
