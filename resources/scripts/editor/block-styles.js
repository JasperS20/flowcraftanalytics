/**
 * WordPress dependencies
 */
import { registerBlockStyle } from '@wordpress/blocks';
import domReady from '@wordpress/dom-ready';

const blockStyles = {
	'core/button': [
		{
			name: 'yellow',
			label: 'Geel',
		},
    {
      name: 'light-blue',
      label: 'Lichtblauw',
    }
	],
};

domReady( () => {
	Object.entries( blockStyles ).forEach( ( [ block, styles ] ) => {
		styles.forEach( ( style ) => {
			registerBlockStyle( block, style );
		} );
	} );
} );
