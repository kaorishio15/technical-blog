type CoverProps = {
  src: string;
  alt: string;
  className?: string;
};

const COVER_WIDTH = 508;
const COVER_HEIGHT = 384;

export default function Cover({ src, alt, className = "" }: CoverProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[508px] overflow-hidden bg-cream-deep ${className}`}
      style={{ aspectRatio: `${COVER_WIDTH} / ${COVER_HEIGHT}` }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="h-full w-full" aria-hidden="true" />
      )}
    </div>
  );
}
