<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Block sets
    |--------------------------------------------------------------------------
    |
    | Reusable lists of blocks, referenced by name in the restrictions below.
    |
    */

    'blockSets' => [
        'content' => [
            'core/button',
            'core/buttons',
            'core/columns',
            'core/embed',
            'core/file',
            'core/gallery',
            'core/group',
            'core/heading',
            'core/image',
            'core/list',
            'core/list-item',
            'core/paragraph',
            'core/quote',
            'core/separator',
            'core/spacer',
            'core/table',
            'core/video',
        ],

        'minimalContent' => [
            'core/button',
            'core/buttons',
            'core/columns',
            'core/heading',
            'core/list',
            'core/list-item',
            'core/paragraph',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Inner block restrictions
    |--------------------------------------------------------------------------
    |
    | Which blocks may be placed inside a parent block, keyed by the parent.
    |
    | blockSet: name of a set from `blockSets`
    | add:      extra blocks on top of the set
    | remove:   blocks removed from the final list
    |
    */

    'innerBlockRestrictions' => [
        'theme/section' => [
            'blockSet' => 'content',
            'add' => ['theme/steps'],
        ],

        'core/media-text' => [
            'blockSet' => 'minimalContent',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Post type restrictions
    |--------------------------------------------------------------------------
    |
    | Which blocks are available at all in the editor of a post type. This
    | applies to nested blocks too, so a set must include child blocks such
    | as core/list-item and the inner blocks of your custom blocks.
    |
    */

    'postTypeBlockRestrictions' => [
        // 'post' => [
        //     'blockSet' => 'content',
        //     'add' => ['theme/section'],
        //     'remove' => ['core/video'],
        // ],
    ],
];
