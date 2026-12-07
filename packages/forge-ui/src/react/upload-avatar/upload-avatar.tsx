'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import { forwardRef } from 'react';
import type { MouseEvent } from 'react';

import { ImageIcon, UploadIcon } from '../../icons/index.ts';
import {
  usePreviews,
  useFileDrop,
  useFileSelection,
} from '../../internal/file-selection/index.ts';
import { cn } from '../../utils/cn/index.ts';
import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';

import { DEFAULT_UPLOAD_AVATAR_LABELS } from './constants.ts';
import type { UploadAvatarProps } from './types.ts';

// The button only forwards clicks to the input, so it never takes focus.
const keepFocus = (event: MouseEvent) => event.preventDefault();

/**
 * One image, such as a profile photo or a logo: a round or square preview
 * of the chosen image, a button to choose or change it, and one to remove
 * it. Drop an image on the preview to choose it too. A native file input
 * underneath keeps forms, `required` and Base UI's Field working; it takes
 * the focus, the ref and the other props.
 */
export const UploadAvatar = forwardRef<HTMLInputElement, UploadAvatarProps>(
  function UploadAvatar(
    {
      size = 'md',
      animation = 'none',
      shape = 'circle',
      accept = 'image/*',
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
    const text = { ...DEFAULT_UPLOAD_AVATAR_LABELS, ...labels };
    const selection = useFileSelection({
      multiple: false,
      accept,
      maxFiles: 1,
      maxSize,
      onChange,
      onFilesChange,
      onReject,
    });
    const drop = useFileDrop(selection);
    const [file] = selection.files;
    const previews = usePreviews(selection.files);
    const preview = file ? previews.get(file) : undefined;

    return (
      <Flex
        ref={selection.rootRef}
        className={cn('forge-upload-root forge-upload-avatar', className)}
        style={style}
        align="center"
        gap="md"
        data-size={size}
        data-shape={shape}
        data-disabled={disabled ? '' : undefined}
        data-animation={animation === 'none' ? undefined : animation}
      >
        <BaseInput
          {...props}
          ref={ref}
          type="file"
          className="forge-upload-input"
          accept={accept}
          disabled={disabled}
          onChange={selection.handleChange}
        />
        {/* Hidden from screen readers: the input is the control they use,
            and announces the chosen file's name. */}
        <Flex
          className="forge-upload-avatar-preview"
          align="center"
          justify="center"
          aria-hidden
          data-dragging={drop.dragging ? '' : undefined}
          onClick={selection.open}
          {...drop.dropProps}
        >
          {preview ? (
            <img
              key={preview}
              className="forge-upload-item forge-upload-avatar-image"
              src={preview}
              alt=""
            />
          ) : (
            <ImageIcon className="forge-upload-avatar-placeholder" />
          )}
        </Flex>
        <Flex direction="column" align="start" gap="xs">
          <Flex align="center" gap="xs">
            <Button
              className="forge-upload-trigger"
              variant="outline"
              size={size}
              startIcon={<UploadIcon />}
              tabIndex={-1}
              aria-hidden
              disabled={disabled}
              onMouseDown={keepFocus}
              onClick={selection.open}
            >
              {file ? text.change : text.choose}
            </Button>
            {file ? (
              <Button
                className="forge-upload-remove"
                variant="ghost"
                size={size}
                disabled={disabled}
                onClick={() => selection.remove(0)}
              >
                {text.remove}
              </Button>
            ) : null}
          </Flex>
          <Text className="forge-upload-status" size="sm" role="status">
            {selection.rejections.length > 0
              ? text.rejected(selection.rejections)
              : ''}
          </Text>
        </Flex>
      </Flex>
    );
  },
);
