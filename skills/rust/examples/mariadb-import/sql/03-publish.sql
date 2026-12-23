INSERT INTO weight_event (tenant_id, event_id, animal_id, grams)
SELECT 3, s.event_id, m.animal_id, s.grams
FROM stage_weight AS s
JOIN animal_map AS m ON m.tenant_id = 3 AND m.code = s.code
LEFT JOIN weight_event AS w ON w.tenant_id = 3 AND w.event_id = s.event_id
WHERE w.event_id IS NULL;
COMMIT;
SELECT COUNT(*), SUM(grams) FROM weight_event WHERE tenant_id = 3 AND animal_id = 42;
