interface PictureSlotProps {
  label: string
  aspectRatio: '4 / 3' | '16 / 7'
  src?: string
  alt?: string
  className?: string
}

export function PictureSlot({
  label,
  aspectRatio,
  src,
  alt,
  className = '',
}: PictureSlotProps) {
  return (
    <div
      data-picture-slot=""
      style={{ aspectRatio }}
      className={`anim-card w-full rounded-[28px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex items-center justify-center text-[14px] text-[var(--text-muted)] ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? label}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
        />
      ) : (
        label
      )}
    </div>
  )
}
