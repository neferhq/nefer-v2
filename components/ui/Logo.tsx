import Image from "next/image";
import logoLight from "@/app/icon.svg";
import logoDark from "@/app/dark.svg";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  suffix = site.tld,
}: {
  className?: string;
  suffix?: string;
}) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="size-[22px] transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110"
      >
        <Image
          src={logoLight}
          alt=""
          width={22}
          height={22}
          className="hidden size-full dark:block"
        />
        <Image
          src={logoDark}
          alt=""
          width={22}
          height={22}
          className="size-full dark:hidden"
        />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight">
        {site.brand}
        <span className="text-slate-500 dark:text-slate-400">{suffix}</span>
      </span>
    </span>
  );
}