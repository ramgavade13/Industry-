import Image from "next/image";
import Link from "next/link";

type EmbelLogoProps = {
  href?: string;
  size?: "sm" | "md";
  className?: string;
};

export default function EmbelLogo({ href, size = "md", className = "" }: EmbelLogoProps) {
  const imgHeight = size === "sm" ? "h-8" : "h-10 sm:h-11";
  const padding = size === "sm" ? "px-2.5 py-1" : "px-3 py-1.5";

  const badge = (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-white border border-brand/25 shadow-sm ${padding} ${className}`}
    >
      <Image
        src="/embel-logo.png"
        alt="Embel Technologies"
        width={947}
        height={427}
        priority
        className={`${imgHeight} w-auto object-contain select-none`}
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus-visible:outline-none rounded-xl">
        {badge}
      </Link>
    );
  }

  return badge;
}
