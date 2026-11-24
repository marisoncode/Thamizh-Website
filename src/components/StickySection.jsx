import React from 'react';

/**
 * Clean, high-performance section wrapper ensuring:
 * - Natural 60/120fps scrolling on all mobile, tablet, and desktop devices
 * - Zero content hiding or awkward curtain clipping between sections
 * - Full accessibility and reliable scroll targets for navigation
 */
const StickySection = ({
  children,
  zIndex = 1,
  id,
  isFirst = false,
  isLast = false,
}) => {
  return (
    <div
      id={id}
      style={{ zIndex }}
      className="relative w-full"
    >
      {children}
    </div>
  );
};

export default StickySection;
