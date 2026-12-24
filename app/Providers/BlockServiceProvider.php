<?php

namespace App\Providers;

use App\Blocks\Block;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

class BlockServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        add_action('init', fn () => $this->registerBlocks());
        add_filter('block_categories_all', fn (array $categories) => $this->registerBlockCategory($categories));
        add_filter('allowed_block_types_all', fn ($allowed, $context) => $this->restrictBlocksForPostType($allowed, $context), 10, 2);
        add_action('admin_head', fn () => $this->printEditorConfig());
    }

    /**
     * Register every block in resources/scripts/blocks/<name>/block.json.
     *
     * Rendering is resolved by convention:
     * - App\Blocks\<Name> exists       → that class renders the block
     * - views/blocks/<name>.blade.php  → App\Blocks\Block renders the view
     * - neither                        → static block, the output of save() is used
     */
    protected function registerBlocks(): void
    {
        foreach (glob(resource_path('scripts/blocks/*/block.json')) ?: [] as $metadata) {
            $path = dirname($metadata);
            $name = basename($path);
            $class = 'App\\Blocks\\'.Str::studly($name);

            $args = match (true) {
                class_exists($class) => ['render_callback' => new $class],
                View::exists("blocks.{$name}") => ['render_callback' => new Block],
                default => [],
            };

            register_block_type($path, [...$args, ...$this->registerBlockStyles($name)]);
        }
    }

    /**
     * Register the block's compiled style.css and editor-style.css (Vite entries, see vite.config.js).
     *
     * WordPress loads style_handles on the frontend and in the editor canvas, editor_style_handles only in the editor.
     *
     * @return array<string, string[]>
     */
    protected function registerBlockStyles(string $name): array
    {
        $files = [
            'style_handles' => 'style.css',
            'editor_style_handles' => 'editor-style.css',
        ];

        $args = [];

        foreach ($files as $key => $file) {
            if (! file_exists(resource_path("scripts/blocks/{$name}/{$file}"))) {
                continue;
            }

            $handle = 'theme-'.$name.'-'.pathinfo($file, PATHINFO_FILENAME);

            wp_register_style($handle, Vite::asset("resources/scripts/blocks/{$name}/{$file}"), [], null);

            $args[$key] = [$handle];
        }

        return $args;
    }

    /**
     * Add the "theme" category that the custom blocks use in their block.json.
     */
    protected function registerBlockCategory(array $categories): array
    {
        return [
            [
                'slug' => 'theme',
                'title' => __('Thema', 'sage'),
                'icon' => null,
            ],
            ...$categories,
        ];
    }

    /**
     * Limit the blocks available in the editor per post type (config: gutenberg.postTypeBlockRestrictions).
     *
     * Note: this applies to the whole editor, nested blocks included.
     */
    protected function restrictBlocksForPostType(bool|array $allowed, \WP_Block_Editor_Context $context): bool|array
    {
        $rule = config("gutenberg.postTypeBlockRestrictions.{$context->post?->post_type}");

        if (! is_array($rule)) {
            return $allowed;
        }

        $blocks = $this->resolveAllowedBlocks($rule);

        // Respect blocks that earlier filters have already disallowed.
        return is_array($allowed)
            ? array_values(array_intersect($allowed, $blocks))
            : $blocks;
    }

    /**
     * Resolve a rule (blockSet + add - remove) to a list of block names.
     */
    protected function resolveAllowedBlocks(array $rule): array
    {
        $set = $rule['blockSet'] ?? null;
        $base = $set ? config("gutenberg.blockSets.{$set}") : [];

        if (! is_array($base)) {
            _doing_it_wrong(__METHOD__, sprintf('Unknown block set "%s" in config/gutenberg.php.', $set), '');
            $base = [];
        }

        $blocks = array_diff([...$base, ...($rule['add'] ?? [])], $rule['remove'] ?? []);

        return array_values(array_unique($blocks));
    }

    /**
     * Expose the block sets and inner block restrictions to the editor scripts.
     */
    protected function printEditorConfig(): void
    {
        if (! get_current_screen()?->is_block_editor()) {
            return;
        }

        $config = [
            'blockSets' => config('gutenberg.blockSets', []),
            'innerBlockRestrictions' => config('gutenberg.innerBlockRestrictions', []),
        ];

        wp_print_inline_script_tag(
            'window.theme = Object.assign(window.theme || {}, { gutenberg: '.wp_json_encode($config).' });'
        );
    }
}
