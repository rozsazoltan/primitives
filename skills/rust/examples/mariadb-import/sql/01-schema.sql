CREATE TABLE animal_map (
    tenant_id BIGINT UNSIGNED NOT NULL,
    code CHAR(4) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    animal_id BIGINT UNSIGNED NOT NULL,
    PRIMARY KEY (tenant_id, code)
) ENGINE=InnoDB;
CREATE TABLE stage_weight (
    event_id BIGINT UNSIGNED PRIMARY KEY,
    code CHAR(4) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    grams INT UNSIGNED NOT NULL
) ENGINE=InnoDB;
CREATE TABLE weight_event (
    tenant_id BIGINT UNSIGNED NOT NULL,
    event_id BIGINT UNSIGNED NOT NULL,
    animal_id BIGINT UNSIGNED NOT NULL,
    grams INT UNSIGNED NOT NULL,
    PRIMARY KEY (tenant_id, event_id),
    INDEX by_animal (tenant_id, animal_id, event_id)
) ENGINE=InnoDB;
INSERT INTO animal_map VALUES (3,'0007',42), (4,'0007',99);
INSERT INTO stage_weight VALUES (101,'0007',12000), (102,'0007',9000);
