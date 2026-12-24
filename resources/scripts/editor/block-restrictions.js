/**
 * Restrict which blocks can be placed inside a parent block.
 *
 * The rules come from config/gutenberg.php (`innerBlockRestrictions`) and are
 * printed on window.theme.gutenberg by the BlockServiceProvider. They are set
 * as the parent's `allowedBlocks`, which the editor uses for the inserter,
 * drag and drop and transforms.
 */

/**
 * WordPress dependencies
 */
import { addFilter } from '@wordpress/hooks';

const { blockSets = {}, innerBlockRestrictions = {} } =
	window.theme?.gutenberg ?? {};

/**
 * Resolve a rule (blockSet + add - remove) to a list of block names.
 *
 * @param {Object}   rule
 * @param {string}   [rule.blockSet]
 * @param {string[]} [rule.add]
 * @param {string[]} [rule.remove]
 * @return {string[]} Allowed block names.
 */
const resolveAllowedBlocks = ( { blockSet, add = [], remove = [] } ) => {
	if ( blockSet && ! Array.isArray( blockSets[ blockSet ] ) ) {
		// eslint-disable-next-line no-console
		console.error( `[block-restrictions] Unknown block set "${ blockSet }"` );
	}

	const base = blockSets[ blockSet ] ?? [];

	return [ ...new Set( [ ...base, ...add ] ) ].filter(
		( name ) => ! remove.includes( name )
	);
};

addFilter(
	'blocks.registerBlockType',
	'theme/inner-block-restrictions',
	( settings, name ) => {
		const rule = innerBlockRestrictions[ name ];

		if ( ! rule ) {
			return settings;
		}

		return { ...settings, allowedBlocks: resolveAllowedBlocks( rule ) };
	}
);
