'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import { forwardRef } from 'react';
import type { MouseEvent } from 'react';

import { CloseIcon, UploadIcon } from '../../icons/index.ts';
import {
  fileKeys,
  useFileSelection,
} from '../../internal/file-selection/index.ts';
import { cn } from '../../utils/cn/index.ts';
import { Button } from '../button/index.ts';
import { ButtonIcon } from '../button-icon/index.ts';
import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';

import {
  DEFAULT_UPLOAD_LABELS,
  DEFAULT_UPLOAD_MAX_CHIPS,
} from './constants.ts';
import type { UploadProps } from './types.ts';

// The button only forwards clicks to the input, so it never takes focus.
const keepFocus = (event: MouseEvent) => event.preventDefault();

/**
 * A compact file picker: a button that opens the file chooser, and the
 * chosen files as chips with a remove button each. With `multiple`, each
 * pick adds to the files. A native file input underneath keeps forms,
 * `accept`, `required` and Base UI's Field working; it takes the focus,
 * the ref and the other props.
 */
export const Upload = forwardRef<HTMLInputElement, UploadProps>(function Upload(
  {
    size = 'md',
    animation = 'none',
    maxChips = DEFAULT_UPLOAD_MAX_CHIPS,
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
    ...props
  },
  ref,
) {
  const text = { ...DEFAULT_UPLOAD_LABELS, ...labels };
  const selection = useFileSelection({
    multiple,
    accept,
    maxFiles,
    maxSize,
    onChange,
    onFilesChange,
    onReject,
  });
  const { files } = selection;
  const shown = files.slice(0, Math.max(0, maxChips));
  const keys = fileKeys(shown);
  const hidden = files.length - shown.length;

  return (
    <Flex
      ref={selection.rootRef}
      className={cn('forge-upload-root forge-upload', className)}
      style={style}
      align="center"
      gap="sm"
      wrap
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
        onChange={selection.handleChange}
      />
      {/* Hidden from screen readers and the tab order: the input above is
            the control they use, named by its label. */}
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
        {multiple ? text.chooseMultiple : text.choose}
      </Button>
      {files.length === 0 ? (
        <Text
          className="forge-upload-empty"
          render={<span />}
          size="sm"
          tone="muted"
          aria-hidden
        >
          {text.empty}
        </Text>
      ) : (
        <Flex
          className="forge-upload-list forge-upload-chips"
          render={<ul />}
          align="center"
          gap="xs"
          wrap
        >
          {shown.map((file, index) => (
            <Flex
              key={keys[index]}
              className="forge-upload-item forge-upload-chip"
              render={<li />}
              align="center"
              gap="2xs"
            >
              <Text
                className="forge-upload-chip-name"
                render={<span />}
                size="sm"
                title={file.name}
              >
                {file.name}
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
          {hidden > 0 && (
            <Flex
              className="forge-upload-chip"
              render={<li />}
              align="center"
              data-more=""
            >
              <Text render={<span />} size="sm" tone="muted">
                {text.more(hidden)}
              </Text>
            </Flex>
          )}
        </Flex>
      )}
      <Text className="forge-upload-status" size="sm" role="status">
        {selection.rejections.length > 0
          ? text.rejected(selection.rejections)
          : ''}
      </Text>
    </Flex>
  );
});
