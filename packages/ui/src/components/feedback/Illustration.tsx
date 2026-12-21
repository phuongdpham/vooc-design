import type { SVGProps } from 'react';
import { cn } from '../../lib/cn.js';

export type IllustrationName = 'empty-data' | 'no-results' | 'error-404' | 'error-500' | 'offline';

export interface IllustrationProps extends SVGProps<SVGSVGElement> {
  name: IllustrationName;
}

// Token-reactive vector illustrations styled with Vooc's chestnut-rust accent & semantic neutrals.
export function Illustration({ name, className, ...props }: IllustrationProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 140"
      fill="none"
      aria-hidden="true"
      className={cn('h-auto w-44 text-text-primary', className)}
      {...props}
    >
      {name === 'empty-data' ? (
        <>
          <rect
            x="24"
            y="22"
            width="152"
            height="96"
            rx="14"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <rect x="44" y="42" width="76" height="10" rx="5" fill="currentColor" fillOpacity="0.14" />
          <rect x="44" y="62" width="112" height="8" rx="4" fill="currentColor" fillOpacity="0.08" />
          <rect x="44" y="78" width="90" height="8" rx="4" fill="currentColor" fillOpacity="0.08" />
          <circle
            cx="150"
            cy="94"
            r="18"
            fill="var(--vooc-action-primary-soft-bg)"
            stroke="var(--vooc-text-accent)"
            strokeWidth="1.75"
          />
          <path
            d="M150 87v14M143 94h14"
            stroke="var(--vooc-text-accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {name === 'no-results' ? (
        <>
          <circle
            cx="92"
            cy="64"
            r="34"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.75"
          />
          <path d="M117 89l22 22" stroke="var(--vooc-text-accent)" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M82 54l20 20M102 54L82 74"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {name === 'error-404' ? (
        <>
          <rect
            x="28"
            y="24"
            width="144"
            height="92"
            rx="14"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d="M68 58v24M68 70h16v-12M84 70v12"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="102" cy="70" r="11" stroke="var(--vooc-text-accent)" strokeWidth="2" />
          <path
            d="M120 58v24M120 70h16v-12M136 70v12"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {name === 'error-500' ? (
        <>
          <rect
            x="40"
            y="26"
            width="120"
            height="38"
            rx="10"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <rect
            x="40"
            y="76"
            width="120"
            height="38"
            rx="10"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="var(--vooc-border-danger)"
            strokeWidth="1.5"
          />
          <circle cx="58" cy="45" r="4" fill="var(--vooc-text-success)" />
          <rect x="70" y="42" width="52" height="6" rx="3" fill="currentColor" fillOpacity="0.16" />
          <circle cx="58" cy="95" r="4" fill="var(--vooc-text-danger)" />
          <rect x="70" y="92" width="66" height="6" rx="3" fill="currentColor" fillOpacity="0.16" />
        </>
      ) : null}

      {name === 'offline' ? (
        <>
          <path
            d="M56 64c24-22 64-22 88 0"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M72 80c16-14 40-14 56 0"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="100" cy="98" r="5" fill="var(--vooc-text-accent)" />
          <path d="M62 42l76 64" stroke="var(--vooc-text-danger)" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}
