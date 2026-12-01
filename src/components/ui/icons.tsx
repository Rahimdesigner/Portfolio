import type { SVGProps } from "react";
import type { IconName } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

/** Shared wrapper: 24px outline icons that inherit `currentColor`. */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Svg>
);
export const PinIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);
export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Svg>
);
export const LinkedinIcon = (p: IconProps) => (
  <Svg {...p} fill="currentColor" stroke="none">
    <path d="M5.1 8.600h3.200V19H5.100V8.600ZM6.7 4a1.9 1.9 0 1 1 0 3.800A1.9 1.9 0 0 1 6.7 4ZM10.3 8.600h3v1.400h.1c.5-.9 1.6-1.7 3.2-1.7 3.3 0 3.9 2.1 3.9 4.900V19h-3.200v-5.200c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V19h-3.200V8.600Z" />
  </Svg>
);
export const ExternalIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14 4h6v6" />
    <path d="M20 4 11 13" />
    <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
  </Svg>
);
export const DownloadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4v11" />
    <path d="m7.5 11 4.500 4.500L16.500 11" />
    <path d="M5 20h14" />
  </Svg>
);
export const SendIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M21 3 10 14" />
    <path d="m21 3-7 18-4-7-7-4 18-7Z" />
  </Svg>
);
export const QuoteIcon = (p: IconProps) => (
  <Svg {...p} fill="currentColor" stroke="none">
    <path d="M4 13c0-4.200 2.300-7 6-8l.6 1.500C8.700 7.300 8 8.700 8 10.500h2.500V18H4v-5Zm9 0c0-4.200 2.300-7 6-8l.6 1.500c-1.900.8-2.600 2.200-2.600 4H20V18h-7v-5Z" />
  </Svg>
);
export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);
export const AlertIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.500v5.500" />
    <circle cx="12" cy="16.500" r="0.7" fill="currentColor" />
  </Svg>
);
export const CheckCircleIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.500 2.800 2.800L16 9.500" />
  </Svg>
);
export const SpinnerIcon = (p: IconProps) => (
  <Svg {...p} className={`animate-spin ${p.className ?? ""}`}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </Svg>
);
export const ArrowDownIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </Svg>
);
export const ArrowUpIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </Svg>
);
export const ExpandIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </Svg>
);

/* Industry icons */
export const BlockchainIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m12 3 9 9-9 9-9-9 9-9Z" />
    <path d="m12 8 4 4-4 4-4-4 4-4Z" />
  </Svg>
);
export const FintechIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="12" width="4" height="8" rx="0.5" />
    <rect x="10" y="8" width="4" height="12" rx="0.5" />
    <rect x="16" y="4" width="4" height="16" rx="0.5" />
  </Svg>
);
export const AppsIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </Svg>
);
export const CloudIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 18a4 4 0 0 1-.6-7.900A5.500 5.500 0 0 1 17 9a4.500 4.500 0 0 1 .5 9H7Z" />
  </Svg>
);

const byName: Record<IconName, (p: IconProps) => React.JSX.Element> = {
  blockchain: BlockchainIcon,
  fintech: FintechIcon,
  apps: AppsIcon,
  cloud: CloudIcon,
};

/** Look an icon up by the name stored in the content data. */
export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = byName[name];
  return <Component {...props} />;
}
