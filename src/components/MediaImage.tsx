import React, { useState } from 'react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1b0c2e] via-[#100818] to-[#050505] text-center p-4 ${className}`}
      >
        <div>
          <div className="mx-auto mb-2 h-8 w-8 rounded-full border border-[#8500FF]/40 bg-[#8500FF]/20 flex items-center justify-center text-xs font-bold text-[#c78cff]">
            CS
          </div>
          <p className="text-xs font-medium text-white/80 line-clamp-2">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
