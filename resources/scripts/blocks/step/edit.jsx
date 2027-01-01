/*
 * External dependencies
 */
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

const TEMPLATE = [
  ['core/heading', { level: 3, placeholder: __('Titel van de stap', 'sage') }],
  ['core/paragraph', { placeholder: __('Beschrijf deze stap...', 'sage') }],
];

const Edit = () => {
  const innerBlocksProps = useInnerBlocksProps(useBlockProps(), {
    allowedBlocks: ['core/heading', 'core/paragraph'],
    template: TEMPLATE,
    templateLock: false,
  });

  return <li {...innerBlocksProps} />;
};

export default Edit;
