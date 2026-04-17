<?php

return array(
	'label' => array(
		'Timeline',
		'Erzeugt eine vertikale Zeitleiste für beispielsweise Chroniken',
	),
	'types' => array('content'),
	'contentCategory' => 'texts',
	'standardFields' => array('cssID', 'headline'),
	'fields' => array(		
		'cards' => array(
			'label' => array('', ''),
			'elementLabel' => 'Card %s',
			'inputType' => 'list',
			'fields' => array(
				'image' => array(
					'label' => array('Bild', ''),
					'inputType' => 'fileTree',
					'eval' => array(
						'fieldType' => 'radio',
						'filesOnly' => true,
						//'tl_class' => 'w50',
						'extensions' => implode(',', Contao\System::getContainer()->getParameter('contao.image.valid_extensions')),
					),
				),
				'icon' => array(
					'label' => array('Icon (SVG)', 'SVG-Icon aus files/theme/icons/ wählen'),
					'inputType' => 'fileTree',
					'eval' => array(
						'fieldType'  => 'radio',
						'filesOnly'  => true,
						'path'       => 'files/theme/icons',
						'extensions' => 'svg',
						'tl_class'   => 'clr',
					),
				),
				'headline' => array(
					'label' => array('Überschrift', ''),
					'inputType' => 'text',
					'eval' => array('tl_class' => 'clr'),
				),
				'text' => array(
					'label' => array('Beschreibung', ''),
					'inputType' => 'textarea',
					'eval' => array('rte' => 'tinyMCE'),
				),
				'inverted' => array(
					'label' => array('Invertiert', 'Card wird auf Desktops rechts dargestellt'),
					'inputType' => 'checkbox',
					'eval' => array('tl_class' => 'w50'),
				),				
			),
		),
	),
);
