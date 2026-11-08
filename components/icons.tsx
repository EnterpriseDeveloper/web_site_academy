export function CompassIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="rgb(91,184,232)" strokeWidth="2" />
      <path
        d="M16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88z"
        fill="rgb(91,184,232)"
      />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 6A2.5 2.5 0 0 1 6.5 3.5h11A2.5 2.5 0 0 1 20 6v6.5a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V15A2.5 2.5 0 0 1 4 12.5z"
        stroke="rgb(91,184,232)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="9.2" r="1.4" fill="rgb(91,184,232)" />
      <circle cx="12" cy="9.2" r="1.4" fill="rgb(91,184,232)" />
      <circle cx="15.5" cy="9.2" r="1.4" fill="rgb(91,184,232)" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 22s7-7.58 7-13A7 7 0 1 0 5 9c0 5.42 7 13 7 13Z"
        stroke="rgb(91,184,232)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9" r="2.5" fill="rgb(91,184,232)" />
    </svg>
  );
}

export function EmailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.5 8.5H14C13.4477 8.5 13 8.94772 13 9.5V11.5H15.5L15.1 14H13V21H10.5V14H9V11.5H10.5V9.2C10.5 7.06 11.86 6 13.76 6C14.5 6 15.16 6.06 15.36 6.09V8.4L15.5 8.5Z"
        fill="white"
      />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="white" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.6" stroke="white" strokeWidth="1.6" />
      <circle cx="16.6" cy="7.4" r="1" fill="white" />
    </svg>
  );
}

export function NavIcon({ name }: { name: "compass" | "chat" | "pin" }) {
  if (name === "compass") return <CompassIcon />;
  if (name === "chat") return <ChatIcon />;
  return <PinIcon />;
}
