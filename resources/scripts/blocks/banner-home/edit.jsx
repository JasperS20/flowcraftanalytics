/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import { getBlockDefaultClassName } from '@wordpress/blocks';

const TEMPLATE = [
  ['core/heading', { placeholder: __('Banner titel', 'sage') }],
  ['core/paragraph', { placeholder: __('Korte introductietekst.', 'sage') }],
];

const ALLOWED_BLOCKS = ['core/buttons', 'core/heading', 'core/paragraph'];

const Edit = () => {
  const blockProps = useBlockProps({
    className: 'alignfull',
  });
  const blockClassName = getBlockDefaultClassName(
    blockProps?.['data-type'] || '',
  );

  const innerBlocksProps = useInnerBlocksProps(
    {
      className: `${blockClassName}__content`,
    },
    { allowedBlocks: ALLOWED_BLOCKS, template: TEMPLATE },
  );

  return (
    <>
      <div {...blockProps}>
        <div className={`${blockClassName}__container`}>
          <div {...innerBlocksProps} />
        </div>
      </div>
    </>
  );
};

export default Edit;
