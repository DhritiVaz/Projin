import Image from "next/image";

export function Logo({ withWordmark = true, size = 28 }: { withWordmark?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center leading-none" style={{ gap: Math.round(size * 0.12) }}>
      <Image
        src="/logo.png"
        alt="Projin"
        width={size}
        height={size}
        quality={100}
        className="shrink-0 dark:invert"
        style={{ display: "block", marginTop: Math.round(size * 0.08) }}
        priority
      />
      {withWordmark && (
        <span
          className="font-semibold leading-none"
          style={{ fontSize: Math.max(14, size * 0.38) }}
        >
          projin
        </span>
      )}
    </span>
  );
}
