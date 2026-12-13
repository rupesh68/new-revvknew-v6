'use client';

import * as React from 'react';
import Link from 'next/link';

export const Button = React.forwardRef(function Button(
  {
    as,
    href,
    variant = 'default',
    size = 'md',
    loading = false,
    disabled = false,
    fullWidth = false,
    pill = false,
    shiny = false,
    leftIcon,
    rightIcon,
    iconMotion,
    className,
    children,
    type,
    onClick,
    ...props
  },
  ref,
) {
  const Component = as ?? (href ? Link : 'button');
  const isDisabled = disabled || loading;
  const isNativeButton = Component === 'button';
  const isIconOnly = size.startsWith('icon');

  const classes = [
    'ui-btn',
    `ui-btn-${size}`,
    `ui-btn-${variant}`,
    fullWidth && 'ui-btn-full',
    pill && 'ui-btn-pill',
    shiny && 'ui-btn-shiny',
    loading && 'ui-btn-loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const stateProps = isNativeButton
    ? { type: type ?? 'button', disabled: isDisabled }
    : {
        href,
        'aria-disabled': isDisabled || undefined,
        tabIndex: isDisabled ? -1 : props.tabIndex,
      };

  return (
    <Component
      ref={ref}
      className={classes}
      data-motion={iconMotion}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...stateProps}
      {...props}
    >
      {loading ? <span className="ui-btn-spinner" aria-hidden="true" /> : null}
      <span className="ui-btn-content">
        {leftIcon ? <span className="ui-btn-icon-wrap">{leftIcon}</span> : null}
        {isIconOnly ? <span className="ui-btn-icon-wrap">{children}</span> : children}
        {rightIcon ? <span className="ui-btn-icon-wrap">{rightIcon}</span> : null}
      </span>
    </Component>
  );
});

Button.displayName = 'Button';
