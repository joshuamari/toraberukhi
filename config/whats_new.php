<?php

function getWhatsNewReleases(string $currentVersion = ''): array
{
    $releases = [
        [
            'version' => '1.1.3',
            'date' => '2026-12-02',
            'highlights' => [
                [
                    'type' => 'added',
                    'text' => 'Kawasaki Railcar Manufacturing Co., Ltd. (KRM) added to Requester\'s Information',
                ],
                [
                    'type' => 'added',
                    'text' => 'KRM department is Engineering Control Section, Engineering Strategy Department, Engineering Division',
                ],
                [
                    'type' => 'changed',
                    'text' => 'Selecting KRM fills the requester name and telephone for Yoichi Miyake',
                ],
            ],
        ],
        [
            'version' => '1.1.2',
            'date' => '2026-09-29',
            'highlights' => [
                [
                    'type' => 'changed',
                    'text' => 'Dispatch request copy contact information updated',
                ],
            ],
        ],
        [
            'version' => '1.1.1',
            'date' => '2026-09-04',
            'highlights' => [
                [
                    'type' => 'changed',
                    'text' => 'Environmental Plant Dept. renamed to Environmental Equipment Dept.',
                ],
                [
                    'type' => 'fixed',
                    'text' => 'Dashboard and Report now show your assigned group in the navbar',
                ],
            ],
        ],
        [
            'version' => '1.1.0',
            'date' => '2026-08-25',
            'highlights' => [
                [
                    'type' => 'added',
                    'text' => 'Submit date-change and cancellation requests from Request List (PCS reviews them)',
                ],
                [
                    'type' => 'added',
                    'text' => 'Change Requests page to view your requests and withdraw pending ones',
                ],
                [
                    'type' => 'added',
                    'text' => 'Activity history on Request List',
                ],
                [
                    'type' => 'added',
                    'text' => 'Re-entry permit status on Request List, dashboard, and Report',
                ],
                [
                    'type' => 'added',
                    'text' => 'Dashboard cards for on-process dispatches and expiring passport or visa',
                ],
                [
                    'type' => 'added',
                    'text' => 'In-app guides on Request List and Change Requests',
                ],
                [
                    'type' => 'changed',
                    'text' => 'Dashboard, Request List, and Change Requests layout',
                ],
            ],
        ],
        [
            'version' => '1.0.0',
            'date' => '2024-04-29',
            'highlights' => [
                [
                    'type' => 'added',
                    'text' => 'Initial release',
                ],
            ],
        ],
    ];

    foreach ($releases as &$release) {
        $release['current'] = $release['version'] === $currentVersion;
    }
    unset($release);

    return $releases;
}
