import Image from "next/image";
import { cn } from "@/lib/cn";

/** Client logo (1400×414 trimmed PNG with transparent background). */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo.png"
      alt="Fisio Brio — fisioterapia, saúde, bem-estar"
      width={1400}
      height={414}
      loading={priority ? "eager" : undefined}
      sizes="(min-width: 1024px) 190px, 150px"
      className={cn("h-auto w-[150px] lg:w-[180px]", className)}
    />
  );
}
