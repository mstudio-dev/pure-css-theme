<?php

namespace App\ContaoHooks;

use Contao\CoreBundle\DependencyInjection\Attribute\AsHook;
use Contao\FilesModel;
use Contao\FrontendTemplate;
use Contao\Module;
use Contao\System;

class ParallaxArticleHook
{
    #[AsHook('compileArticle')]
    public function onCompile(FrontendTemplate $template, array $article, Module $module): void
    {
        $template->parallaxBgUrl     = '';
        $template->parallaxBleed     = !empty($article['parallaxBleed']);
        $template->parallaxImgWidth  = 0;
        $template->parallaxImgHeight = 0;

        if (empty($article['parallaxSRC'])) {
            return;
        }

        $file = FilesModel::findByUuid($article['parallaxSRC']);

        if ($file === null) {
            return;
        }

        $projectDir = System::getContainer()->getParameter('kernel.project_dir');
        $imagePath  = $projectDir . '/' . $file->path;

        if (!is_file($imagePath)) {
            return;
        }

        $width  = (int) ($article['parallaxWidth']  ?? 0);
        $height = (int) ($article['parallaxHeight'] ?? 0);

        if ($width > 0 || $height > 0) {
            try {
                $imageFactory            = System::getContainer()->get('contao.image.factory');
                $image                   = $imageFactory->create($imagePath, [$width ?: null, $height ?: null, 'crop']);
                $template->parallaxBgUrl = '/' . $image->getUrl($projectDir);

                $template->parallaxImgWidth  = $width  ?: 0;
                $template->parallaxImgHeight = $height ?: 0;
            } catch (\Exception $e) {
                $template->parallaxBgUrl = '/' . $file->path;
            }
        } else {
            $template->parallaxBgUrl = '/' . $file->path;
        }

        if (!$template->parallaxImgWidth || !$template->parallaxImgHeight) {
            $dimensions = @getimagesize($imagePath);
            if ($dimensions) {
                $template->parallaxImgWidth  = (int) $dimensions[0];
                $template->parallaxImgHeight = (int) $dimensions[1];
            }
        }
    }
}
