/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
  BlockControls,
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
  useBlockProps,
  useInnerBlocksProps,
} from '@wordpress/block-editor';
import { getBlockDefaultClassName } from '@wordpress/blocks';
import { Button, PanelBody } from '@wordpress/components';
import { dispatch } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';

const TEMPLATE = [
  ['core/paragraph', { placeholder: __('Korte introductietekst.', 'sage') }],
];

const ALLOWED_BLOCKS = ['core/buttons', 'core/heading', 'core/paragraph'];

const Edit = ({ attributes, setAttributes }) => {
  const { imageId, focalPoint } = attributes;
  const blockProps = useBlockProps({
    className: 'alignfull',
  });
  const blockClassName = getBlockDefaultClassName(
    blockProps?.['data-type'] || '',
  );

  const handleImageSelect = (image) => {
    setAttributes({ imageId: image.id });
    dispatch(editorStore).editPost({ featured_media: image.id });
  };

  const handleImageRemove = () => {
    setAttributes({ imageId: 0 });
    dispatch(editorStore).editPost({ featured_media: 0 });
  };

  const handleFocalPointChange = (value) => {
    setAttributes({ focalPoint: value });
  };

  const innerBlocksProps = useInnerBlocksProps(
    {
      className: `${blockClassName}__content`,
    },
    { allowedBlocks: ALLOWED_BLOCKS, template: TEMPLATE },
  );

  return (
    <>
      <div {...blockProps}>
        {!!imageId && (
          <div className={`${blockClassName}__image-container`}>
            <Image
              className={`${blockClassName}__image`}
              id={imageId}
              focalPoint={focalPoint}
              onChangeFocalPoint={handleFocalPointChange}
              size="large"
              canEditImage={false}
            />
          </div>
        )}
        <div className={`${blockClassName}__container`}>
          <div {...innerBlocksProps} />
        </div>
      </div>
      <InspectorControls>
        <PanelBody title={__('Afbeelding', 'sage')}>
          <MediaUploadCheck>
            <MediaUpload
              onSelect={handleImageSelect}
              allowedTypes={['image']}
              value={imageId}
              render={({ open }) => (
                <Button
                  onClick={open}
                  variant={imageId ? 'secondary' : 'primary'}
                >
                  {imageId
                    ? __('Media vervangen', 'sage')
                    : __('Media toevoegen', 'sage')}
                </Button>
              )}
            />
          </MediaUploadCheck>
          {!!imageId && (
            <Button onClick={handleImageRemove} isDestructive>
              {__('Verwijderen', 'sage')}
            </Button>
          )}
        </PanelBody>
      </InspectorControls>
    </>
  );
};

export default Edit;
