START TRANSACTION;
SELECT s.event_id
FROM stage_weight AS s
LEFT JOIN animal_map AS m ON m.tenant_id = 3 AND m.code = s.code
LEFT JOIN weight_event AS w ON w.tenant_id = 3 AND w.event_id = s.event_id
WHERE m.animal_id IS NULL
   OR (w.event_id IS NOT NULL AND (w.animal_id <> m.animal_id OR w.grams <> s.grams));
