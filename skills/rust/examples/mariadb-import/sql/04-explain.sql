EXPLAIN FORMAT=JSON
SELECT event_id, grams FROM weight_event
WHERE tenant_id = 3 AND animal_id = 42 AND event_id > 100
ORDER BY event_id LIMIT 50;
