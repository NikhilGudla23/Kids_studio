import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'text';

const BASE =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold text-btn rounded-pill transition-all duration-fast ease-studio disabled:opacity-50 disabled:cursor-not-allowed';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'min-h-[48px] px-6 py-3 bg-coral text-cocoa shadow-soft hover:bg-coral-hover hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'min-h-[48px] px-6 py-3 bg-transparent text-cocoa border border-cocoa/35 hover:bg-bg-soft hover:border-cocoa hover:-translate-y-0.5 active:translate-y-0',
  text:
    'min-h-[44px] px-1 py-2 text-coral-deep underline underline-offset-4 decoration-coral-deep/50 hover:decoration-coral-deep',
};

interface CommonProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  'aria-label'?: string;
};

type ButtonAsAnchor = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export const Button: React.FC<ButtonProps> = (props) => {
  const { variant = 'primary', className = '', children } = props;
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`.trim();

  if ('to' in props && props.to) {
    return (
      <Link
        to={props.to}
        className={classes}
        onClick={props.onClick}
        aria-label={props['aria-label']}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { variant: _v, className: _c, children: _ch, ...anchorRest } = props;
    return (
      <a className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = 'button', ...btnRest } =
    props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...btnRest}>
      {children}
    </button>
  );
};
