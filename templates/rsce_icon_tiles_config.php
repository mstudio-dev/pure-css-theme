<?php

return [
    'label'           => ['Icon-Kacheln', 'Bis zu 4 verlinkte Icon-Kacheln'],
    'contentCategory' => 'texts',
    'standardFields'  => ['cssID'],
    'fields'          => [
        'tiles' => [
            'label'        => ['Kacheln'],
            'elementLabel' => 'Kachel %s',
            'inputType'    => 'list',
            'minItems'     => 1,
            'maxItems'     => 4,
            'fields'       => [
                'icon' => [
                    'label'     => ['Icon'],
                    'inputType' => 'select',
                    'options'   => [
                        'icon-strassenbau'        => 'Straßenbau',
                        'icon-tiefbau'            => 'Tiefbau',
                        'icon-pflasterarbeiten'   => 'Pflasterarbeiten',
                        'icon-sonstige-leistungen' => 'Sonstige Leistungen / Recycling',
                    ],
                    'eval'      => ['mandatory' => true, 'tl_class' => 'w50'],
                ],
                'label' => [
                    'label'     => ['Beschriftung'],
                    'inputType' => 'text',
                    'eval'      => ['mandatory' => true, 'tl_class' => 'w50'],
                ],
                'href' => [
                    'label'     => ['Link-URL'],
                    'inputType' => 'url',
                    'eval'      => ['tl_class' => 'w50'],
                ],
            ],
        ],
    ],
];
