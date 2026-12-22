-- OrangeHRM CI: run after installation, before Playwright.
START TRANSACTION;

-- 1. Add only missing active job titles. Let MySQL assign IDs.
INSERT INTO ohrm_job_title (job_title)
SELECT src.job_title
FROM (
    SELECT 'engineer2' AS job_title
    UNION ALL SELECT 'senior engineer'
    UNION ALL SELECT 'staff engineer'
) AS src
LEFT JOIN ohrm_job_title AS existing
    ON existing.job_title = src.job_title AND existing.is_deleted = 0
WHERE existing.id IS NULL;

-- 2. Skip categories already created by the installer.
INSERT INTO ohrm_job_category (name)
SELECT src.name
FROM (
    SELECT 'Officials and Managers' AS name
    UNION ALL SELECT 'Professionals'
    UNION ALL SELECT 'Technicians'
    UNION ALL SELECT 'Sales Workers'
    UNION ALL SELECT 'Operatives'
    UNION ALL SELECT 'Office and Clerical Workers'
    UNION ALL SELECT 'Craft Workers'
    UNION ALL SELECT 'Service Workers'
    UNION ALL SELECT 'Laborers and Helpers'
) AS src
LEFT JOIN ohrm_job_category AS existing ON existing.name = src.name
WHERE existing.id IS NULL;

-- 3. Seed a fresh CI tree, keeping the installer's company name and root ID.
-- Use the mysql CLI in batch mode without --force. Never run against a live HR database.
CREATE TEMPORARY TABLE ci_units AS
SELECT name, unit_id, lft, rgt, `level` FROM ohrm_subunit WHERE 1 = 0;
INSERT INTO ci_units VALUES
    ('development',    '001',         2,  7, 1),
    ('finance',        '002',         8,  9, 1),
    ('sales',          '003',        10, 11, 1),
    ('administration', '004',        12, 13, 1),
    ('human resource', '005',        14, 15, 1),
    ('design',         '001-001',     3,  6, 2),
    ('function',       '001-001-001', 4,  5, 3);

-- Only expand a single empty root. A second run leaves the tree unchanged.
SELECT COUNT(*) INTO @unit_count FROM ohrm_subunit;
UPDATE ohrm_subunit SET rgt = 16
WHERE @unit_count = 1 AND `level` = 0 AND lft = 1 AND rgt = 2;
SET @add_units = ROW_COUNT();

INSERT INTO ohrm_subunit (name, unit_id, lft, rgt, `level`)
SELECT name, unit_id, lft, rgt, `level` FROM ci_units
WHERE @add_units = 1 ORDER BY lft;

-- Fail the CI batch on a different tree, instead of overwriting existing units.
-- A duplicate key here means the installation does not match the expected tree.
CREATE TEMPORARY TABLE ci_unexpected_subunit_tree (guard_id INT PRIMARY KEY);
INSERT INTO ci_unexpected_subunit_tree VALUES (1);
INSERT INTO ci_unexpected_subunit_tree
SELECT 1 WHERE (SELECT COUNT(*) FROM ohrm_subunit) <> 8
   OR NOT EXISTS (SELECT 1 FROM ohrm_subunit WHERE `level` = 0 AND lft = 1 AND rgt = 16)
   OR EXISTS (
       SELECT 1 FROM ci_units AS expected
       LEFT JOIN ohrm_subunit AS actual
         ON actual.unit_id = expected.unit_id AND actual.name = expected.name
        AND actual.lft = expected.lft AND actual.rgt = expected.rgt
        AND actual.`level` = expected.`level`
       WHERE actual.id IS NULL
   );
DROP TEMPORARY TABLE ci_units, ci_unexpected_subunit_tree;
COMMIT;

-- Show the resulting options in the CI log.
SELECT job_title FROM ohrm_job_title WHERE is_deleted = 0 ORDER BY job_title;
SELECT name FROM ohrm_job_category ORDER BY name;
SELECT name, unit_id, lft, rgt, `level` FROM ohrm_subunit ORDER BY lft;
