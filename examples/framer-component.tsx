import * as React from 'react';
import { addPropertyControls, ControlType } from 'framer';

interface Props {
  spaceSlug: string;
}

const SCRIPT_SRC = 'https://getvouchkit.cloud.run/embed.js';

/**
 * Drop-in Framer Code Component for VouchKit Wall of Love.
 * Create a free space slug at https://getvouchkit.cloud.run/app
 */
export default function VouchKitWall(props: Props) {
  const { spaceSlug } = props;

  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [spaceSlug]);

  return (
    <div style={{ width: '100%', minHeight: 160 }}>
      <div data-vouchkit-space={spaceSlug || 'your-space-slug'} />
    </div>
  );
}

addPropertyControls(VouchKitWall, {
  spaceSlug: {
    type: ControlType.String,
    title: 'Space Slug',
    defaultValue: 'your-space-slug',
    placeholder: 'e.g. acme-studio-a1b2',
  },
});
