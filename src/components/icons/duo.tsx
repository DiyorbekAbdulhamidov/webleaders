import type { ReactNode } from 'react'

/**
 * Webleaders ikonkalari: 32x32 to'r, asosiy chiziq matn rangida,
 * mazmunni beradigan qismi yashil (globals.css: .wl-duo).
 */
export type DuoIcon = (props: { className?: string }) => ReactNode

const duo = (children: ReactNode): DuoIcon =>
  function Icon({ className = '' }) {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`wl-duo ${className}`}>
        {children}
      </svg>
    )
  }

export const WebIcon = duo(<>
  <path className="soft" d="M4 10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v2.5H4z" />
  <path d="M17 25H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v7M4 12.5h24M8 9.3h.01M11 9.3h.01" />
  <path className="solid" d="m18.2 17.2 9.3 3.5-4.2 1.7-1.7 4.2z" />
</>)

export const MobileIcon = duo(<>
  <rect className="soft" x="12" y="8.5" width="8" height="7" rx="2" />
  <rect x="8.5" y="3.5" width="15" height="25" rx="4" />
  <path className="accent" d="m14 12.2 1.5 1.4 2.6-2.8" />
  <path d="M12.5 19h7M12.5 22h4M15 25.5h2" />
</>)

export const SystemIcon = duo(<>
  <rect className="soft" x="8" y="9" width="7" height="6" rx="1.8" />
  <rect x="4" y="5" width="24" height="22" rx="4.5" />
  <path d="M19 10h5M19 13.5h3" />
  <path className="accent" d="m8.5 22.5 4-3.2 4 2.2 7-5" />
</>)

export const SearchIcon = duo(<>
  <circle className="soft" cx="14" cy="14" r="10" />
  <circle cx="14" cy="14" r="10" />
  <path d="m21.4 21.4 6.1 6.1" />
  <path className="accent" d="M10 17.5v-2.6M14 17.5v-5.4M18 17.5V9.6" />
</>)

export const ShopIcon = duo(<>
  <path className="soft" d="M6.3 18h19.4l.7 6.2a3 3 0 0 1-3 3.3H8.6a3 3 0 0 1-3-3.3z" />
  <path d="M7 11.5h18l1.4 12.7a3 3 0 0 1-3 3.3H8.6a3 3 0 0 1-3-3.3zM11.5 14.5V9a4.5 4.5 0 0 1 9 0v5.5" />
  <path className="accent" d="m12.4 20.9 2.5 2.4 4.8-4.8" />
</>)

export const SupportIcon = duo(<>
  <rect className="soft" x="4" y="16" width="5.5" height="8.5" rx="2.5" />
  <rect className="soft" x="22.5" y="16" width="5.5" height="8.5" rx="2.5" />
  <path d="M5.5 16.4V14a10.5 10.5 0 0 1 21 0v2.4" />
  <rect x="4" y="16" width="5.5" height="8.5" rx="2.5" />
  <rect x="22.5" y="16" width="5.5" height="8.5" rx="2.5" />
  <path className="accent" d="M25.3 24.5c0 2.2-1.8 3.5-4.3 3.5h-4" />
</>)

export const TeamIcon = duo(<>
  <path className="soft" d="M4 26.5c0-4.6 3.5-7.5 8-7.5s8 2.9 8 7.5z" />
  <circle cx="12" cy="10.5" r="4.7" />
  <path d="M4 26.5c0-4.6 3.5-7.5 8-7.5s8 2.9 8 7.5" />
  <path className="accent" d="M20.6 6.2a4.5 4.5 0 0 1 0 8.6M23.4 19.6c2.8 1 4.6 3.4 4.6 6.9" />
</>)

export const DevicesIcon = duo(<>
  <rect className="soft" x="18" y="11" width="10" height="17" rx="2.8" />
  <path d="M14 21H7a3.5 3.5 0 0 1-3.5-3.5v-9A3.5 3.5 0 0 1 7 5h14a3.5 3.5 0 0 1 3.4 2.6M9 26h5" />
  <rect className="accent" x="18" y="11" width="10" height="17" rx="2.8" />
  <path className="accent" d="M22 24.8h2" />
</>)

export const GrowthIcon = duo(<>
  <path className="soft" d="m5 22 7-6.5 5 4L27 10v14H5z" />
  <path d="M5 27.5h22M8.5 4.5v5M6 7h5" />
  <path className="accent" d="m5 22 7-6.5 5 4L27 9.5M20.5 9H27v6.5" />
</>)

export const SpeedIcon = duo(<>
  <path className="soft" d="M6 24a12 12 0 1 1 20 0z" />
  <path d="M6 24a12 12 0 1 1 20 0M16 8.7v.01M8 17.5h.01M24 17.5h.01M10.3 11.8h.01" />
  <path className="accent" d="m16.8 17.7 4.7-6" />
  <circle className="solid" cx="16" cy="19" r="2.3" />
</>)

export const ContractIcon = duo(<>
  <path className="soft" d="M19 4v4a2 2 0 0 0 2 2h4z" />
  <path d="M19 4H9a3.5 3.5 0 0 0-3.5 3.5v17A3.5 3.5 0 0 0 9 28h12.5a3.5 3.5 0 0 0 3.5-3.5V10zM19 4v4a2 2 0 0 0 2 2h4M10 13.5h6" />
  <path className="accent" d="M10 22.5c1.7-3.7 3.3-4 3.4-1.7.1 1.9 1.3 1.7 2.4 0 .8-1.2 1.7-.9 2.1.2.3.9 1.2 1 2.6 1" />
</>)

export const CareIcon = duo(<>
  <path className="soft" d="M16 4v23.7c-5.5-2.4-9.5-7-9.5-13V7.5z" />
  <path d="m16 4 9.5 3.5v7.2c0 6-4 10.6-9.5 13-5.5-2.4-9.5-7-9.5-13V7.5z" />
  <path className="accent" d="m11.7 15.9 3.1 3 5.7-6" />
</>)

export const BellIcon = duo(<>
  <path className="soft" d="M7 22.5c1.7-1.9 2.5-4 2.5-8.5a6.5 6.5 0 0 1 13 0c0 4.5.8 6.6 2.5 8.5z" />
  <path d="M7 22.5c1.7-1.9 2.5-4 2.5-8.5a6.5 6.5 0 0 1 13 0c0 4.5.8 6.6 2.5 8.5zM16 7.5V5" />
  <path className="accent" d="M13.2 25.7a3 3 0 0 0 5.6 0M26 5.5a9 9 0 0 1 2.5 5M6 5.5a9 9 0 0 0-2.5 5" />
</>)

export const WalletIcon = duo(<>
  <path className="soft" d="M4.5 12h20a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-17a3 3 0 0 1-3-3z" />
  <path d="M24.5 12V9a3 3 0 0 0-3-3h-14a3 3 0 0 0 0 6h17a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-17a3 3 0 0 1-3-3V9" />
  <path className="accent" d="M27.5 16.7h-5a2.8 2.8 0 0 0 0 5.6h5" />
</>)

export const ChatIcon = duo(<>
  <path className="soft" d="M8 5h16a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H14l-6 5v-5a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z" />
  <path d="M8 5h16a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H14l-6 5v-5a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z" />
  <path className="accent" d="m11.5 13.7 3 3 6-6.2" />
</>)
