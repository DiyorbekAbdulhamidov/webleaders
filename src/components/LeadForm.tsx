'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import type { Dict } from '@/i18n'
import { formatPhone, isPhoneComplete, PHONE_MAX_LENGTH, PHONE_PREFIX } from '@/lib/phone'
import { SITE } from '@/lib/site'

type Status = 'idle' | 'sending' | 'ok' | 'error'

export interface LeadFormProps {
  t: Dict['contact']
  options: { id: string; label: string }[]
  /** Oldindan tanlangan yo'nalish */
  selected?: string
  /** Tarif nomlari: ?plan=growth havolasi izohga yozib qo'yiladi */
  plans?: { id: string; name: string }[]
  /** Qo'shimcha maydon (masalan, o'quv markazi nomi) */
  extraLabel?: string
  needLabel?: string
}

export default function LeadForm({ t, options, selected, plans, extraLabel, needLabel }: LeadFormProps) {
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({})

  // Tarif yoki loyiha sahifasidan kelgan bo'lsa, formani to'ldirib beramiz
  useEffect(() => {
    const el = form.current
    if (!el) return
    const query = new URLSearchParams(window.location.search)
    const need = el.elements.namedItem('need') as HTMLSelectElement
    const message = el.elements.namedItem('message') as HTMLTextAreaElement
    const plan = query.get('plan')
    const service = query.get('service')
    const ref = query.get('ref')

    if (options.some(o => o.id === (service ?? plan))) need.value = (service ?? plan)!
    const planName = plans?.find(p => p.id === plan)?.name
    if (planName) message.value = `${t.planPrefix}: ${planName}. `
    else if (ref) message.value = `${t.refPrefix}: ${ref.slice(0, 80)}. `
  }, [options, plans, t])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const el = e.currentTarget
    const data = new FormData(el)
    const get = (key: string) => String(data.get(key) ?? '').trim()

    const next = { name: get('name').length < 2, phone: !isPhoneComplete(get('phone')) }
    setErrors(next)
    if (next.name || next.phone) {
      ;(el.elements.namedItem(next.name ? 'name' : 'phone') as HTMLInputElement).focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'),
          phone: get('phone'),
          plan: options.find(o => o.id === get('need'))?.label ?? t.unsure,
          message: [extraLabel && get('extra') ? `${extraLabel}: ${get('extra')}` : '', get('message')].filter(Boolean).join('\n'),
          page: window.location.pathname,
          website: get('website')
        })
      })
      setStatus(res.ok ? 'ok' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div role="status" className="rounded-xl bg-white p-8 text-ink md:p-12">
        <Check size={56} strokeWidth={3} className="text-[#12a85a]" />
        <h3 className="h-md mt-6">{t.ok}</h3>
        <p className="mt-4">{t.okText}</p>
        <a href={`tel:${SITE.phone}`} className="mt-2 inline-block text-xl font-bold underline underline-offset-4">{SITE.phoneLabel}</a>
      </div>
    )
  }

  const label = 'mb-2 block font-bold'

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="rounded-xl bg-white p-6 text-ink md:p-10">
      <div className="grid gap-5">
        <div>
          <label htmlFor="lead-name" className={label}>{t.name}</label>
          <input id="lead-name" name="name" autoComplete="name" maxLength={100} className="field" aria-invalid={errors.name || undefined} aria-describedby={errors.name ? 'lead-name-error' : undefined} />
          {errors.name && <p id="lead-name-error" className="mt-1.5 font-semibold text-[#b01722]">{t.errName}</p>}
        </div>

        <div>
          <label htmlFor="lead-phone" className={label}>{t.phone}</label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            defaultValue={`${PHONE_PREFIX} `}
            maxLength={PHONE_MAX_LENGTH}
            onInput={e => { e.currentTarget.value = formatPhone(e.currentTarget.value) }}
            className="field tabular-nums"
            aria-invalid={errors.phone || undefined}
            aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
          />
          {errors.phone && <p id="lead-phone-error" className="mt-1.5 font-semibold text-[#b01722]">{t.errPhone}</p>}
        </div>

        {extraLabel && (
          <div>
            <label htmlFor="lead-extra" className={label}>{extraLabel}</label>
            <input id="lead-extra" name="extra" maxLength={100} className="field" />
          </div>
        )}

        <div>
          <label htmlFor="lead-need" className={label}>{needLabel ?? t.need}</label>
          <select id="lead-need" name="need" defaultValue={selected ?? ''} className="field">
            <option value="">{t.unsure}</option>
            {options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="lead-message" className={label}>{t.message} <span className="font-normal text-mute">({t.optional})</span></label>
          <textarea id="lead-message" name="message" rows={3} maxLength={800} className="field resize-y" />
        </div>

        {/* Spam-botlar uchun tuzoq: odam bu maydonni ko'rmaydi */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" disabled={status === 'sending'} className="btn btn-ink w-full disabled:opacity-60">
          {status === 'sending' && <Loader2 size={20} className="animate-spin" />}
          {status === 'sending' ? t.sending : t.send}
        </button>

        {status === 'error' && (
          <p role="alert" className="font-semibold text-[#b01722]">
            {t.err} <a href={`tel:${SITE.phone}`} className="underline">{SITE.phoneLabel}</a>
          </p>
        )}
      </div>
    </form>
  )
}
