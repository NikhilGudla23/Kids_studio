import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  note?: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  note,
  description,
  align = 'left',
  as = 'h2',
  className = '',
}) => {
  const Tag = as;
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="text-eyebrow text-coral-deep">{eyebrow}</span>
      )}
      <Tag className={as === 'h1' ? 'text-h1 font-bold' : as === 'h2' ? 'text-h2 font-bold' : 'text-h3 font-bold'}>
        {title}
      </Tag>
      {note && (
        <span className="font-hand text-2xl text-coral-deep leading-snug">{note}</span>
      )}
      {description && (
        <p className="text-body text-cocoa-soft leading-relaxed">{description}</p>
      )}
    </div>
  );
};
