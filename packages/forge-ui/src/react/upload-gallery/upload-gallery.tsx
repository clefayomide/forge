'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import { forwardRef } from 'react';

import { AddIcon, CloseIcon } from '../../icons/index.ts';
import {
  fileKeys,
  usePreviews,
  useFileDrop,
  useFileSelection,
} from '../../internal/file-selection/index.ts';
import { cn } from '../../utils/cn/index.ts';
import { ButtonIcon } from '../button-icon/index.ts';
import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';

import { DEFAULT_UPLOAD_GALLERY_LABELS } from './constants.ts';
import type { UploadGalleryProps } from './types.ts';

/**
 * Several images, such as product or listing photos: a grid of thumbnails,
 * each with a remove button, and a tile that adds more. Drop images on it
 * to add them too. A native file input underneath keeps forms, `required`
 * and Base UI's Field working; it takes the focus, the ref and the other
 * props.
 */
export const UploadGallery = forwardRef<HTMLInputElement, UploadGalleryProps>(
  function UploadGallery(
    {
      size = 'md',
      animation = 'none',
      accept = 'image/*',
      maxFiles,
      maxSize,
      onFilesChange,
      onReject,
      labels,
      className,
      style,
      disabled = false,
      onChange,
      ...props
    },
    ref,
  ) {
    const text = { ...DEFAULT_UPLOAD_GALLERY_LABELS, ...labels };
    const selection = useFileSelection({
      multiple: true,
      accept,
      maxFiles,
      maxSize,
      onChange,
      onFilesChange,
      onReject,
    });
    const drop = useFileDrop(selection);
    const { files } = selection;
    const keys = fileKeys(files);
    const previews = usePreviews(files);
    const full = maxFiles !== undefined && files.length >= maxFiles;

    return (
      <Flex
        ref={selection.rootRef}
        className={cn('forge-upload-root forge-upload-gallery', className)}
        style={style}
        direction="column"
        gap="sm"
        data-size={size}
        data-dragging={drop.dragging ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        data-animation={animation === 'none' ? undefined : animation}
        {...drop.dropProps}
      >
        <BaseInput
          {...props}
          ref={ref}
          type="file"
          className="forge-upload-input"
          accept={accept}
          multiple
          disabled={disabled}
          onChange={selection.handleChange}
        />
        <Flex
          className="forge-upload-list forge-upload-gallery-grid"
          render={<ul />}
          gap="sm"
          wrap
        >
          {files.map((file, index) => (
            <li
              key={keys[index]}
              className="forge-upload-item forge-upload-gallery-tile"
            >
              {previews.has(file) ? (
                <img
                  className="forge-upload-gallery-image"
                  src={previews.get(file)}
                  alt={file.name}
                />
              ) : null}
              <ButtonIcon
                className="forge-upload-remove"
                variant="secondary"
                size="sm"
                aria-label={text.remove(file.name)}
                disabled={disabled}
                onClick={() => selection.remove(index)}
              >
                <CloseIcon />
              </ButtonIcon>
            </li>
          ))}
          {full ? null : (
            // Hidden from screen readers: the input is the control they use.
            <li className="forge-upload-gallery-tile" aria-hidden>
              <Flex
                className="forge-upload-trigger forge-upload-gallery-add"
                direction="column"
                align="center"
                justify="center"
                gap="2xs"
                onClick={selection.open}
              >
                <AddIcon />
                <Text render={<span />} size="sm">
                  {text.add}
                </Text>
              </Flex>
            </li>
          )}
        </Flex>
        <Text className="forge-upload-status" size="sm" role="status">
          {selection.rejections.length > 0
            ? text.rejected(selection.rejections)
            : ''}
        </Text>
      </Flex>
    );
  },
);
