// Hand-drawn monoline icon set — intentionally not an icon-library import.
// Every icon shares the same stroke weight and corner logic so the set reads as one family.

const base = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function MarkIcon(props) {
  // The TaskFlow mark: a nib (pen tip) resolving into a checked line — grounds the
  // brand in "writing down and finishing tasks" rather than a generic star/sparkle.
  return (
    <svg {...base} {...props}>
      <path d="M4 20 L13 11 L17 15 L8 20 Z" />
      <path d="M13 11 L18 6 L20 4 L18 6 L20 8" />
    </svg>
  );
}

export function PlusIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M19 19l-4.3-4.3" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function AlertIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l9 16h-18z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="17.2" r="0.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MoreIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EditIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19z" />
      <path d="M13.5 6.9l3.6 3.6" />
    </svg>
  );
}

export function CycleIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 10a8 8 0 0113.6-5.3M20 14a8 8 0 01-13.6 5.3" />
      <path d="M17.6 4.7v3.6h-3.6M6.4 19.3v-3.6H10" />
    </svg>
  );
}

export function TrashIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}

export function EmptyIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h7l4 4v12H7z" />
      <path d="M14 4v4h4" />
      <path d="M9.5 14h5M9.5 17h3.2" />
    </svg>
  );
}

export function CrownIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 17l-1.4-8.3L7 11l5-6 5 6 4.4-2.3L20 17z" />
      <path d="M4.7 19.5h14.6" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function ReceiptIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3.5h12v17l-2.2-1.4L13.6 20.5 11.4 19.1 9.2 20.5 7 19.1 4.8 20.5V5z M6 3.5 L6 20.5" opacity="0" />
      <path d="M6 3.5v17l2.2-1.4 2.2 1.4 2.2-1.4 2.2 1.4 2.2-1.4V3.5z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </svg>
  );
}

export function BackIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M19 12H6M11 6l-6 6 6 6" />
    </svg>
  );
}

export function CameraIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" />
      <circle cx="12" cy="13.5" r="3.3" />
    </svg>
  );
}

export function LogoutIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4H6a2 2 0 00-2 2v12a2 2 0 002 2h3" />
      <path d="M15 16l4-4-4-4M19 12H9" />
    </svg>
  );
}

export function SparkIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M8.4 15.6l-2.1 2.1" />
    </svg>
  );
}
