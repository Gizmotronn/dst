export default function Logo() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="20" cy="20" r="20" fill="#E60005" opacity="0.1" />

      {/* Main geometric shape - stylized "DT" */}
      {/* Left vertical bar */}
      <rect x="8" y="10" width="4" height="20" fill="#E60005" rx="2" />

      {/* Right vertical bar */}
      <rect x="28" y="10" width="4" height="20" fill="#E60005" rx="2" />

      {/* Horizontal connecting bar */}
      <rect x="8" y="17" width="24" height="3" fill="#E60005" rx="1.5" />

      {/* Accent dot - science/node indicator */}
      <circle cx="20" cy="25" r="2.5" fill="#E60005" />

      {/* Top accent lines - representing growth/network */}
      <line x1="12" y1="8" x2="16" y2="8" stroke="#E60005" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="24" y1="8" x2="28" y2="8" stroke="#E60005" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
