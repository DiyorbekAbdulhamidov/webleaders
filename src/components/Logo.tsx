export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1134 1008" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 8h157c75 0 117 42 128 110l87 520 183-478 93 262-219 578H220z" />
      <path d="M1126 8 912 1000H697l-91-242 87-255 48 135L843 118C856 50 905 8 970 8z" />
    </svg>
  )
}

export default function Logo({ markClass = 'text-[#12a85a]' }: { markClass?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-display text-[1.75rem] font-extrabold uppercase leading-none tracking-[0.01em]">
      <Mark className={`h-[1.55rem] w-auto ${markClass}`} />
      Webleaders
    </span>
  )
}
