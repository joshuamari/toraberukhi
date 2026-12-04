<?php

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This script must be run from the command line.\n");
    exit(1);
}

require_once __DIR__ . '/../bootstrap.php';

$companyName = 'Kawasaki Railcar Manufacturing Co., Ltd.';
$departmentName = 'Engineering Control Section, Engineering Strategy Department, Engineering Division';
$removeNames = [
    '技術本部 技術戦略部 技術管理課',
    'Engineering Division',
    'Engineering Strategy Department',
    'Engineering Control Section',
];

$selectCompany = $connpcs->prepare(
    'SELECT id FROM company_list WHERE company_name = :name'
);
$selectCompany->execute([':name' => $companyName]);
$companyId = $selectCompany->fetchColumn();

if (!$companyId) {
    fwrite(STDERR, "Company \"{$companyName}\" was not found in company_list.\n");
    exit(1);
}

$delete = $connpcs->prepare(
    'DELETE FROM requesters_dep
     WHERE comp_id = :comp_id AND department_name = :name'
);
$removed = 0;

foreach ($removeNames as $name) {
    $delete->execute([
        ':comp_id' => $companyId,
        ':name' => $name,
    ]);
    $removed += $delete->rowCount();
}

$selectDepartment = $connpcs->prepare(
    'SELECT id FROM requesters_dep WHERE comp_id = :comp_id AND department_name = :name'
);
$selectDepartment->execute([
    ':comp_id' => $companyId,
    ':name' => $departmentName,
]);
$departmentId = $selectDepartment->fetchColumn();

if ($departmentId) {
    echo "Already present: \"{$departmentName}\" (id {$departmentId}). Removed {$removed} old KRM department row(s).\n";
    exit(0);
}

$insert = $connpcs->prepare(
    'INSERT INTO requesters_dep (department_name, comp_id) VALUES (:name, :comp_id)'
);
$insert->execute([
    ':name' => $departmentName,
    ':comp_id' => $companyId,
]);

echo "Inserted requesters_dep id {$connpcs->lastInsertId()} for company id {$companyId}: \"{$departmentName}\". Removed {$removed} old KRM department row(s).\n";
