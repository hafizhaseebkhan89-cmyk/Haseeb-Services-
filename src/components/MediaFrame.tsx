import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-charcoal-light ${className}`}
    >
      {failed ? (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-deep via-charcoal to-obsidian px-6 text-center">
          <ImageIcon className="h-7 w-7 text-sky-accent/80" aria-hidden="true" />
          <p className="text-sm font-medium text-mist">{fallbackLabel}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
