import { Phone, Send } from 'lucide-react'
import type { Dict } from '@/i18n'
import { SITE } from '@/lib/site'

/** Telefonda doim qo'l ostida: qo'ng'iroq va Telegram. */
export default function MobileBar({ t }: { t: Dict['nav'] }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <a href={`tel:${SITE.phone}`} className="btn btn-green !min-h-12 !px-3 !py-2">
        <Phone size={19} /> {t.call}
      </a>
      <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ink !min-h-12 !px-3 !py-2">
        <Send size={19} /> {t.telegram}
      </a>
    </div>
  )
}
