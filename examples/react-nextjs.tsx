import React, { useEffect } from 'react';

interface VouchKitWallProps {
  /** Your space slug from https://getvouchkit.cloud.run/app */
  slug: string;
  className?: string;
}

const SCRIPT_SRC = 'https://getvouchkit.cloud.run/embed.js';

export const VouchKitWall: React.FC<VouchKitWallProps> = ({ slug, className }) => {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [slug]);

  return <div className={className} data-vouchkit-space={slug} />;
};

export default VouchKitWall;
