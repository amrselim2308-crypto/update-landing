import React from 'react';

interface MihwarBrandIconProps {
  className?: string;
}

/** Shared Mihwar mark used by the site header, favicon, and learning suite. */
export const MihwarBrandIcon: React.FC<MihwarBrandIconProps> = ({
  className = 'w-9 h-9',
}) => {
  return (
    <img
      src="/images/mihwar-earth-logo.webp"
      alt=""
      aria-hidden="true"
      width={36}
      height={36}
      draggable={false}
      className={`block shrink-0 rounded-xl object-contain ${className}`}
    />
  );
};
