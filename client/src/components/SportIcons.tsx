import { cn } from "@/lib/utils";

interface SportIconProps {
  className?: string;
  size?: number;
}

export function TableTennisIcon({ className, size = 48 }: SportIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="28" fill="currentColor" opacity="0.1" />
      <ellipse cx="28" cy="30" rx="16" ry="20" fill="currentColor" opacity="0.8" />
      <rect x="40" y="44" width="4" height="16" rx="2" fill="currentColor" transform="rotate(-30 40 44)" />
      <circle cx="48" cy="18" r="6" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function BadmintonIcon({ className, size = 48 }: SportIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="28" fill="currentColor" opacity="0.1" />
      <ellipse cx="32" cy="18" rx="10" ry="14" fill="currentColor" opacity="0.8" />
      <rect x="30" y="30" width="4" height="24" rx="2" fill="currentColor" />
      <circle cx="32" cy="56" r="4" fill="currentColor" opacity="0.6" />
      <path d="M22 18 L32 10 L42 18" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
    </svg>
  );
}

export function SquashIcon({ className, size = 48 }: SportIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="28" fill="currentColor" opacity="0.1" />
      <ellipse cx="28" cy="24" rx="14" ry="18" fill="currentColor" opacity="0.8" />
      <ellipse cx="28" cy="24" rx="8" ry="12" fill="currentColor" opacity="0.2" />
      <rect x="38" y="38" width="4" height="20" rx="2" fill="currentColor" transform="rotate(-20 38 38)" />
      <circle cx="50" cy="14" r="5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function TennisIcon({ className, size = 48 }: SportIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="32" cy="32" r="28" fill="currentColor" opacity="0.1" />
      <ellipse cx="26" cy="26" rx="16" ry="20" fill="currentColor" opacity="0.8" />
      <ellipse cx="26" cy="26" rx="10" ry="14" fill="currentColor" opacity="0.2" />
      <rect x="38" y="42" width="5" height="18" rx="2" fill="currentColor" transform="rotate(-25 38 42)" />
      <circle cx="52" cy="12" r="6" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function SportIconsRow({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4 md:gap-8", className)}>
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
          <TableTennisIcon className="text-white" size={36} />
        </div>
        <span className="text-xs md:text-sm font-medium text-white/90 uppercase tracking-wider">Table Tennis</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
          <BadmintonIcon className="text-white" size={36} />
        </div>
        <span className="text-xs md:text-sm font-medium text-white/90 uppercase tracking-wider">Badminton</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
          <SquashIcon className="text-white" size={36} />
        </div>
        <span className="text-xs md:text-sm font-medium text-white/90 uppercase tracking-wider">Squash</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
          <TennisIcon className="text-white" size={36} />
        </div>
        <span className="text-xs md:text-sm font-medium text-white/90 uppercase tracking-wider">Tennis</span>
      </div>
    </div>
  );
}
