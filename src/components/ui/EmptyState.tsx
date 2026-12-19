import React from 'react';
import { CloudSvg } from './DecorativeSvg';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center text-center rounded-lg border border-border bg-bg-soft px-6 py-14">
    <CloudSvg className="w-20 h-11 mb-4" />
    <h3 className="text-h3 font-bold mb-2">{title}</h3>
    <p className="text-body text-cocoa-soft max-w-md mb-6">{description}</p>
    {actionLabel && onAction && (
      <Button variant="secondary" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);
