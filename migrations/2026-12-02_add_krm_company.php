<?php

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This script must be run from the command line.\n");
    exit(1);
}

require_once __DIR__ . '/../bootstrap.php';

$companyName = 'Kawasaki Railcar Manufacturing Co., Ltd.';
$companyJap = '川崎車両株式会社';
$companyDesc = '技術本部 技術戦略部 技術管理課';
$companyLoc = '大阪入国管理局　様';

$select = $connpcs->prepare(
    'SELECT id, company_name FROM company_list WHERE company_name = :name'
);
$select->execute([':name' => $companyName]);
$row = $select->fetch();

if ($row) {
    echo "Already applied: company_list already has \"{$companyName}\" (id {$row['id']}).\n";
    exit(0);
}

$insert = $connpcs->prepare(
    'INSERT INTO company_list (company_name, company_jap, company_desc, company_loc)
     VALUES (:name, :jap, :descr, :loc)'
);
$insert->execute([
    ':name' => $companyName,
    ':jap' => $companyJap,
    ':descr' => $companyDesc,
    ':loc' => $companyLoc,
]);

$id = $connpcs->lastInsertId();
echo "Inserted company_list id {$id}: \"{$companyName}\".\n";
