/**
 * WordPress dependencies
 */
import { addFilter, applyFilters } from '@wordpress/hooks';

const defaultUnregisterStyles = [
	{ block: 'core/button', styles: [ 'outline', 'fill' ] },
	{ block: 'core/image', styles: [ 'default', 'rounded' ] },
	{ block: 'core/separator', styles: [ 'default', 'wide', 'dots' ] },
	{
		block: 'core/social-links',
		styles: [ 'default', 'logos-only', 'pill-shape' ],
	},
	{ block: 'core/quote', styles: [ 'large', 'default', 'plain' ] },
];

// Allow project-level overrides
const unregisterStyles = applyFilters(
	'yard.default-unused-styles',
	defaultUnregisterStyles
);

/**
 * Remove the styles while the block registers, instead of unregistering them
 * on domReady: Vite loads this file as a module script, which runs before
 * WordPress registers the core blocks, so unregisterBlockStyle() would have
 * nothing to remove yet.
 */
addFilter(
	'blocks.registerBlockType',
	'theme/remove-default-block-styles',
	( settings, name ) => {
		const remove = unregisterStyles.find(
			( { block } ) => block === name
		)?.styles;

		if ( ! remove || ! settings.styles ) {
			return settings;
		}

		return {
			...settings,
			styles: settings.styles.filter(
				( style ) => ! remove.includes( style.name )
			),
		};
	}
);
