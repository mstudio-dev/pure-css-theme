<?php


return [
    'label' => ['Simple Hero', 'Einfacher Hero'],
    'contentCategory' => 'texts',
    'standardFields' => ['cssID'],
    'fields' => [
        'headline' => [
            'label' => ['Headline'],
            'inputType' => 'text',
            'eval' => ['tl_class' => 'w50'],
        ],
        'subline' => [
            'label' => ['Subline'],
            'inputType' => 'text',
            'eval' => ['tl_class' => 'w50'],
        ],
        'image' => [
            'label' => ['Bild'],
            'inputType' => 'fileTree',
            'eval' => ['filesOnly' => true, 'fieldType' => 'radio', 'mandatory' => true, 'tl_class' => 'clr w50'],
        ],
        'imageSize' => [
            'label' => ['Bildgröße'],
            'inputType' => 'imageSize',
            'options' => \Contao\System::getContainer()->get('contao.image.sizes')->getAllOptions(),
            'eval' => ['includeBlankOption' => true, 'chosen' => true, 'tl_class' => 'w50'],
        ],
    ],
];