/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import { getBlockDefaultClassName } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import './editor-style.css';

const TEMPLATE = [
  [
    'core/heading',
    {
      placeholder: __('Koptekst h3', 'sage'),
      level: 3,
    },
  ],
  [
    'core/paragraph',
    {
      placeholder: __(
        'Korte inleiding van maximaal 5 regels. Plaats een link achter de koptekst voor een volledig klikbare kaart.',
        'sage',
      ),
    },
  ],
];

const Edit = () => {
  const blockProps = useBlockProps();
  const blockClassName = getBlockDefaultClassName(
    blockProps?.['data-type'] || '',
  );

  const innerBlocksProps = useInnerBlocksProps(
    {
      className: `${blockClassName}__body`,
    },
    { template: TEMPLATE },
  );

  return (
    <>
      <div {...blockProps}>
        <div {...innerBlocksProps} />
      </div>
    </>
  );
};

export default Edit;
