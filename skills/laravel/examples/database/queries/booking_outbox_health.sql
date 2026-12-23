SELECT
    COUNT(CASE WHEN sent_at IS NULL AND quarantined_at IS NULL THEN 1 END) AS active_pending,
    COUNT(CASE WHEN sent_at IS NULL AND quarantined_at IS NULL AND next_attempt_at <= CURRENT_TIMESTAMP THEN 1 END) AS due,
    COUNT(CASE WHEN quarantined_at IS NOT NULL THEN 1 END) AS quarantined,
    COUNT(CASE WHEN permanent_failed_at IS NOT NULL THEN 1 END) AS permanent_failures,
    MIN(CASE WHEN sent_at IS NULL AND quarantined_at IS NULL THEN created_at END) AS oldest_active_at
FROM booking_outbox;
