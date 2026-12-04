-- Add Kawasaki Railcar Manufacturing Co., Ltd. to the requester company list.
-- Table: company_list (PCS DB)
-- Safe to re-run: inserts only when the English name is not already present.

INSERT INTO `company_list` (`company_name`, `company_jap`, `company_desc`, `company_loc`)
SELECT
  'Kawasaki Railcar Manufacturing Co., Ltd.',
  '川崎車両株式会社',
  '技術本部 技術戦略部 技術管理課',
  '大阪入国管理局　様'
WHERE NOT EXISTS (
  SELECT 1
  FROM `company_list`
  WHERE `company_name` = 'Kawasaki Railcar Manufacturing Co., Ltd.'
);
