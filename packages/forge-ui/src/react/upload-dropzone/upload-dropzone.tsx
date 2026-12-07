'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import { forwardRef, useId } from 'react';

import { CloseIcon, FileIcon, UploadIcon } from '../../icons/index.ts';
import {
  fileKeys,
  useFileDrop,
  useFileSelection,
} from '../../internal/file-selection/index.ts';
import { cn } from '../../utils/cn/index.ts';
import { ButtonIcon } from '../button-icon/index.ts';
import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';

import { DEFAULT_UPLOAD_DROPZONE_LABELS } from './constants.ts';
import type { UploadDropzoneProps } from './types.ts';

/**
 * A drop area for files: drag files onto it, or click it to open the file
 * chooser. The chosen files are listed under it with their size and a
 * remove button. With `multiple`, each pick or drop adds to the files. A
 * native file input underneath keeps forms, `required` and Base UI's Field
 * working; it takes the focus, the ref and the other props.
 */
export const UploadDropzone = forwardRef<HTMLInputElement, UploadDropzoneProps>(
  function UploadDropzone(
    {
      size = 'md',
      animation = 'none',
      description,
      maxFiles,
      maxSize,
      onFilesChange,
      onReject,
      labels,
      className,
      style,
      multiple = false,
      disabled = false,
      accept,
      onChange,
      'aria-describedby': describedBy,
      ...props
    },
    ref,
  ) {
    const descriptionId = useId();
    const text = { ...DEFAULT_UPLOAD_DROPZONE_LABELS, ...labels };
    const selection = useFileSelection({
      multiple,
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

    return (
      <Flex
        ref={selection.rootRef}
        className={cn('forge-upload-root forge-upload-dropzone', className)}
        style={style}
        direction="column"
        gap="sm"
        data-size={size}
        data-disabled={disabled ? '' : undefined}
        data-animation={animation === 'none' ? undefined : animation}
      >
        <BaseInput
          {...props}
          ref={ref}
          type="file"
          className="forge-upload-input"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-describedby={
            describedBy ?? (description ? descriptionId : undefined)
          }
          onChange={selection.handleChange}
        />
        {/* Hidden from screen readers: the input above is the control they
            use; the description reaches them through aria-describedby. */}
        <Flex
          className="forge-upload-trigger forge-upload-dropzone-area"
          direction="column"
          align="center"
          justify="center"
          gap="xs"
          aria-hidden
          data-dragging={drop.dragging ? '' : undefined}
          onClick={selection.open}
          {...drop.dropProps}
        >
          <UploadIcon className="forge-upload-dropzone-icon" />
          <Text render={<span />} size="sm">
            {multiple ? text.promptMultiple : text.prompt}
          </Text>
          {description ? (
            <Text id={descriptionId} render={<span />} size="sm" tone="muted">
              {description}
            </Text>
          ) : null}
        </Flex>
        {files.length > 0 ? (
          <Flex
            className="forge-upload-list"
            render={<ul />}
            direction="column"
            gap="xs"
          >
            {files.map((file, index) => (
              <Flex
                key={keys[index]}
                className="forge-upload-item forge-upload-dropzone-file"
                render={<li />}
                align="center"
                gap="sm"
              >
                <FileIcon className="forge-upload-dropzone-file-icon" />
                <Text
                  className="forge-upload-dropzone-file-name"
                  render={<span />}
                  size="sm"
                  title={file.name}
                >
                  {file.name}
                </Text>
                <Text render={<span />} size="sm" tone="muted" tabular>
                  {text.fileSize(file.size)}
                </Text>
                <ButtonIcon
                  className="forge-upload-remove"
                  size="sm"
                  aria-label={text.remove(file.name)}
                  disabled={disabled}
                  onClick={() => selection.remove(index)}
                >
                  <CloseIcon />
                </ButtonIcon>
              </Flex>
            ))}
          </Flex>
        ) : null}
        <Text className="forge-upload-status" size="sm" role="status">
          {selection.rejections.length > 0
            ? text.rejected(selection.rejections)
            : ''}
        </Text>
      </Flex>
    );
  },
);
