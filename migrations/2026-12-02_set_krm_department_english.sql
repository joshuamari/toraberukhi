-- Replace KRM departments with one English entry.
-- Table: requesters_dep (PCS DB)
-- Removes the Japanese hierarchy name and the three separate English names.
-- Safe to re-run: the single English name is inserted only when it is missing.

DELETE `d`
FROM `requesters_dep` AS `d`
INNER JOIN `company_list` AS `c` ON `c`.`id` = `d`.`comp_id`
WHERE `c`.`company_name` = 'Kawasaki Railcar Manufacturing Co., Ltd.'
  AND `d`.`department_name` IN (
    '技術本部 技術戦略部 技術管理課',
    'Engineering Division',
    'Engineering Strategy Department',
    'Engineering Control Section'
  );

INSERT INTO `requesters_dep` (`department_name`, `comp_id`)
SELECT 'Engineering Control Section, Engineering Strategy Department, Engineering Division', `id`
FROM `company_list`
WHERE `company_name` = 'Kawasaki Railcar Manufacturing Co., Ltd.'
  AND NOT EXISTS (
    SELECT 1
    FROM `requesters_dep` AS `d`
    INNER JOIN `company_list` AS `c` ON `c`.`id` = `d`.`comp_id`
    WHERE `c`.`company_name` = 'Kawasaki Railcar Manufacturing Co., Ltd.'
      AND `d`.`department_name` = 'Engineering Control Section, Engineering Strategy Department, Engineering Division'
  );
