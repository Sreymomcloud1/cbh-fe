import { avatarColor, cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "rounded";
  className?: string;
}

const sizes = {
  sm:  "h-7 w-7 text-[11px]",
  md:  "h-9 w-9 text-xs",
  lg:  "h-10 w-10 text-sm",
  xl:  "h-16 w-16 text-xl",
};

const shapes = {
  circle:  "rounded-full",
  rounded: "rounded-xl",
};

export function Avatar({ initials, size = "md", shape = "circle", className }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center font-bold",
        sizes[size],
        shapes[shape],
        avatarColor(initials),
        className
      )}
    >
      {initials}
    </div>
  );
}
