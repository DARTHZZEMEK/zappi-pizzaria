import { useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'react-qr-code'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  CreditCard,
  CupSoda,
  Download,
  ExternalLink,
  Flame,
  Info,
  MapPin,
  MessageCircle,
  Minus,
  PencilLine,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  Wand2,
  X,
  Zap,
} from 'lucide-react'
import {
  BUSINESS,
  CATEGORIES,
  CROSS_SELL_DRINK_IDS,
  FEATURED_IDS,
  ITEMS,
  formatBRL,
  isOpenNow,
} from './data.js'

const CART_STORAGE_KEY = BUSINESS.storageKey || 'cardapio_cart_v1'

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function getInitialTableFromUrl() {
  if (typeof window === 'undefined') return ''
  try {
    const mesa = new URLSearchParams(window.location.search).get('mesa')
    return mesa ? mesa.trim().slice(0, 10) : ''
  } catch {
    return ''
  }
}

export default function App() {
  const initialTable = useMemo(() => getInitialTableFromUrl(), [])
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState(CATEGORIES[0].id)
  const [cart, setCart] = useState(loadSavedCart)
  const [customizing, setCustomizing] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [tutorialOpen, setTutorialOpen] = useState(false)
  const [toast, setToast] = useState('')
  const navRef = useRef(null)

  const open = isOpenNow()

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // ignora bloqueio de storage
    }
  }, [cart])

  const anyOverlayOpen = Boolean(customizing || cartOpen || qrOpen || tutorialOpen)
  useEffect(() => {
    if (!anyOverlayOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [anyOverlayOpen])

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CATEGORIES.map((c) => ({
      ...c,
      items: ITEMS.filter(
        (i) =>
          i.category === c.id &&
          (!q ||
            i.name.toLowerCase().includes(q) ||
            i.desc.toLowerCase().includes(q) ||
            (i.tag && i.tag.toLowerCase().includes(q))),
      ),
    })).filter((s) => s.items.length > 0)
  }, [query])

  const featuredItems = useMemo(
    () => FEATURED_IDS.map((id) => ITEMS.find((i) => i.id === id)).filter(Boolean),
    [],
  )

  const upgradeItem = useMemo(() => (BUSINESS.upgradeOffer ? ITEMS.find((i) => i.id === BUSINESS.upgradeOffer.targetItemId) : null), [])

  // Scroll-spy automático para acompanhar a categoria durante a rolagem
  useEffect(() => {
    if (!sections.length) return
    const ids = sections.map((s) => s.id)
    const onScroll = () => {
      const threshold = 165
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }
      setActiveCat(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const btn = nav.querySelector(`[data-cat-tab="${activeCat}"]`)
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [activeCat])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2400)
  }

  const addToCart = (item, qty = 1, details = [], unitPrice = item.price) => {
    const key = `${item.id}|${unitPrice}|${details.join('|')}`
    setCart((prev) => {
      const idx = prev.findIndex((l) => l.key === key)
      if (idx >= 0) {
        return prev.map((l, i) => (i === idx ? { ...l, qty: l.qty + qty } : l))
      }
      return [
        ...prev,
        {
          key,
          id: item.id,
          category: item.category,
          name: item.name,
          image: item.image,
          price: unitPrice,
          qty,
          details,
        },
      ]
    })
    showToast(`Adicionado: ${item.name}`)
  }

  const qtyByItemId = useMemo(() => {
    const map = {}
    for (const line of cart) {
      map[line.id] = (map[line.id] || 0) + line.qty
    }
    return map
  }, [cart])

  const setQty = (key, q) => {
    setCart((prev) =>
      q <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: q } : l)),
    )
  }

  const count = cart.reduce((s, l) => s + l.qty, 0)
  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0)

  const goCategory = (id) => {
    setActiveCat(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-dvh bg-(--c-bg) text-(--c-text)">
      {/* BARRA SUPERIOR */}
      <div className="border-b border-(--c-border) bg-black/35 text-xs text-(--c-muted)">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden truncate sm:inline">{BUSINESS.neighborhood}</span>
            <span className="truncate font-semibold text-(--c-gold) sm:hidden">{BUSINESS.shortName}</span>
            {initialTable ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                Mesa {initialTable}
              </span>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setTutorialOpen(true)}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-(--c-gold)/40 bg-(--c-gold)/10 px-3 py-1 font-semibold text-(--c-gold) transition-colors hover:border-(--c-gold) hover:bg-(--c-gold)/20"
            >
              <Compass className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Como funciona (Demo)</span>
              <span className="sm:hidden">Demo</span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface) px-3 py-1 font-semibold text-(--c-text) transition-colors hover:border-(--c-accent)"
            >
              <QrCode className="size-3.5 text-(--c-accent)" aria-hidden="true" />
              <span>QR da mesa</span>
            </button>
          </div>
        </div>
      </div>

      {/* HERO COMPACTO NO MOBILE + FOTO APETITOSA VISÍVEL */}
      <header className="relative overflow-hidden border-b border-(--c-border)">
        <img
          src={BUSINESS.heroImage}
          alt={BUSINESS.heroAlt || BUSINESS.name}
          className="absolute inset-0 size-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0" style={{ background: (BUSINESS.heroOverlay || "linear-gradient(100deg,rgba(19,15,12,0.93) 0%,rgba(19,15,12,0.74) 52%,rgba(19,15,12,0.45) 100%)").replace(/_/g, " ") }} />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-(--c-bg) to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 py-6 sm:py-12">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold sm:text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface)/90 px-2.5 py-1 backdrop-blur-sm">
              <span
                className={`size-2 rounded-full ${open ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400'}`}
                aria-hidden="true"
              />
              {open ? (BUSINESS.openLabel || 'Aberto agora') : (BUSINESS.closedLabel || 'Fechado')} · {BUSINESS.hoursText}
            </span>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-(--c-border) bg-(--c-surface)/90 px-2.5 py-1 text-(--c-gold) backdrop-blur-sm transition-colors hover:border-(--c-gold)"
            >
              <Star className="size-3.5 fill-current" aria-hidden="true" />
              {BUSINESS.ratingLabel || `${BUSINESS.rating} no Google · Suzano`}
            </a>
          </div>

          <h1 className="font-display mt-3 max-w-2xl text-3xl font-semibold leading-[1.06] tracking-tight sm:mt-4 sm:text-5xl">
            {BUSINESS.name}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-(--c-text)/85 sm:mt-3 sm:text-base">
            {BUSINESS.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6">
            <button
              type="button"
              onClick={() => goCategory(BUSINESS.primaryCta?.categoryId || CATEGORIES[0].id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-(--c-accent) px-4 text-xs font-bold text-(--c-accent-text) shadow-lg transition-colors hover:bg-(--c-accent-hover) sm:px-5 sm:text-sm"
            >
              <Flame className="size-4" aria-hidden="true" />
              {BUSINESS.primaryCta?.label || CATEGORIES[0].name}
            </button>
            <button
              type="button"
              onClick={() => goCategory(BUSINESS.secondaryCta?.categoryId || CATEGORIES[Math.min(1, CATEGORIES.length - 1)].id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-(--c-surface)/85 px-4 text-xs font-semibold text-(--c-text) backdrop-blur-sm transition-colors hover:border-(--c-gold) sm:px-5 sm:text-sm"
            >
              {BUSINESS.secondaryCta?.label || CATEGORIES[Math.min(1, CATEGORIES.length - 1)].name}
            </button>
          </div>

          {/* Info secundária compacta (visível no desktop para manter 1ª dobra mobile enxuta) */}
          <div className="mt-5 hidden flex-wrap items-center gap-2.5 text-xs text-(--c-muted) sm:flex">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface)/85 px-3.5 py-1.5 transition-colors hover:border-(--c-accent) hover:text-(--c-text)"
            >
              <MapPin className="size-3.5 shrink-0 text-(--c-accent)" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
              <ExternalLink className="size-3 shrink-0 opacity-70" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface)/85 px-3.5 py-1.5">
              <CreditCard className="size-3.5 shrink-0 text-(--c-accent)" aria-hidden="true" />
              {BUSINESS.paymentSummary || BUSINESS.payments.join(", ")}
            </span>
          </div>
        </div>
      </header>

      {/* BUSCA + CATEGORIAS STICKY COM FADE LATERAL */}
      <div className="sticky top-0 z-30 border-b border-(--c-border) bg-(--c-bg)/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 pt-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-(--c-muted)"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={BUSINESS.searchPlaceholder || "Buscar no cardápio..."}
              aria-label="Buscar no cardápio"
              className="h-11 w-full rounded-xl border border-(--c-border) bg-(--c-surface) pl-10 pr-10 text-base text-(--c-text) placeholder:text-(--c-muted)/80 focus:border-(--c-accent) focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-(--c-muted) hover:bg-white/10 hover:text-(--c-text)"
                aria-label="Limpar busca"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="relative -mx-4">
            <nav
              ref={navRef}
              aria-label="Categorias do cardápio"
              className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pr-12 pt-1.5"
            >
              {sections.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-cat-tab={s.id}
                  onClick={() => goCategory(s.id)}
                  className={`min-h-11 shrink-0 whitespace-nowrap border-b-2 px-3 text-sm font-semibold transition-colors ${
                    activeCat === s.id
                      ? 'border-(--c-accent) text-(--c-text)'
                      : 'border-transparent text-(--c-muted) hover:text-(--c-text)'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </nav>
            {/* Fade visual para sinalizar rolagem horizontal das abas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-(--c-bg) via-(--c-bg)/80 to-transparent sm:hidden"
            />
          </div>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="mx-auto max-w-6xl px-4 py-6 pb-32 sm:py-9 sm:pb-32">
        {/* DESTAQUES DA CASA (somente sem busca ativa) */}
        {!query.trim() ? (
          <section aria-labelledby="destaques-heading" className="mb-10 sm:mb-12">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-(--c-gold)">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Campeões de pedidos
                </p>
                <h2 id="destaques-heading" className="font-display mt-0.5 text-2xl font-semibold sm:text-3xl">
                  Destaques da Casa
                </h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredItems.map((item) => {
                const inCart = qtyByItemId[item.id] || 0
                return (
                  <article
                    key={item.id}
                    onClick={() => setCustomizing(item)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-(--c-border) bg-(--c-surface) transition-all hover:-translate-y-0.5 hover:border-(--c-accent)/60 hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-(--c-surface-2)">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.tag ? (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-(--c-gold) backdrop-blur-sm">
                          {item.tag}
                        </span>
                      ) : null}
                      {inCart > 0 ? (
                        <span className="absolute right-2.5 top-2.5 rounded-full bg-(--c-accent) px-2.5 py-0.5 text-[11px] font-bold text-(--c-accent-text) shadow">
                          {inCart} na comanda
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-lg font-semibold leading-snug">{item.name}</h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--c-muted)">{item.desc}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
                        <span className="font-display text-xl font-bold tabular-nums text-(--c-gold)">
                          {formatBRL(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCustomizing(item)
                          }}
                          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-(--c-accent) px-4 text-xs font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          Pedir
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ) : null}

        {/* ESTADO VAZIO DA BUSCA */}
        {sections.length === 0 ? (
          <div className="rounded-3xl border border-(--c-border) bg-(--c-surface) py-14 text-center">
            <p className="font-display text-2xl">Nenhum prato encontrado para &ldquo;{query}&rdquo;</p>
            <p className="mt-2 text-sm text-(--c-muted)">
              {BUSINESS.emptySearchHint || "Tente buscar outro prato ou bebida."}
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-5 min-h-11 rounded-full bg-(--c-accent) px-5 text-sm font-bold text-(--c-accent-text)"
            >
              Ver todo o cardápio
            </button>
          </div>
        ) : null}

        {/* SEÇÕES DO CARDÁPIO */}
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mb-12 scroll-mt-32">
            <div className="mb-5">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">{section.name}</h2>
                <span className="h-px flex-1 bg-(--c-border)" aria-hidden="true" />
                <Flame className="size-4 text-(--c-accent)" aria-hidden="true" />
              </div>
              {section.subtitle ? <p className="mt-1 text-xs text-(--c-muted) sm:text-sm">{section.subtitle}</p> : null}
            </div>

            {/* Banner horizontal full-width quando a categoria tiver apenas 1 destaque (ex.: Jantinha Completa) */}
            {section.items.length === 1 ? (
              <SingleFeatureCard
                item={section.items[0]}
                inCart={qtyByItemId[section.items[0].id] || 0}
                onSelect={() => setCustomizing(section.items[0])}
              />
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => {
                  const inCart = qtyByItemId[item.id] || 0
                  return (
                    <li
                      key={item.id}
                      onClick={() => setCustomizing(item)}
                      className="group flex cursor-pointer gap-3.5 overflow-hidden rounded-2xl border border-(--c-border) bg-(--c-surface) p-3.5 transition-all hover:border-(--c-accent)/60 hover:bg-(--c-surface-2)/60"
                    >
                      <div className="relative size-26 shrink-0 overflow-hidden rounded-xl bg-(--c-surface-2) sm:size-28">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {inCart > 0 ? (
                          <span className="absolute right-1.5 top-1.5 grid min-w-6 place-items-center rounded-full bg-(--c-accent) px-1.5 py-0.5 text-[11px] font-bold text-(--c-accent-text) shadow">
                            {inCart}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <h3 className="font-semibold leading-snug text-(--c-text)">{item.name}</h3>

                        {item.tag ? (
                          <span className="mt-1 self-start rounded-full bg-(--c-accent)/15 px-2 py-0.5 text-[10px] font-bold text-(--c-gold)">
                            {item.tag}
                          </span>
                        ) : null}

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--c-muted)">{item.desc}</p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
                          <span className="font-display whitespace-nowrap text-lg font-bold tabular-nums text-(--c-gold)">
                            {formatBRL(item.price)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setCustomizing(item)
                            }}
                            aria-label={`Escolher ${item.name}`}
                            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-(--c-accent) px-4 text-xs font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                            Escolher
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        ))}

        {/* BLOCO INFORMATIVO DO ESTABELECIMENTO */}
        <section
          aria-label="Informações do estabelecimento"
          className="mt-10 grid gap-5 rounded-3xl border border-(--c-border) bg-(--c-surface) p-6 sm:grid-cols-3"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--c-gold)">
              <Award className="size-4" aria-hidden="true" />
              Sobre a casa
            </p>
            <p className="font-display mt-1.5 text-lg font-semibold">{BUSINESS.name}</p>
            <ul className="mt-2 space-y-1.5 text-xs text-(--c-muted)">
              {BUSINESS.highlights.map((h) => (
                <li key={h} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-(--c-accent)" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--c-gold)">
              <MapPin className="size-4" aria-hidden="true" />
              Endereço &amp; Horário
            </p>
            <p className="mt-1.5 text-sm font-medium">{BUSINESS.address}</p>
            <p className="mt-1 text-xs text-(--c-muted)">{BUSINESS.hoursText}</p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface-2) px-4 text-xs font-semibold text-(--c-text) hover:border-(--c-accent)"
            >
              Abrir rota no Google Maps
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--c-gold)">
              <CreditCard className="size-4" aria-hidden="true" />
              Formas de pagamento
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {BUSINESS.payments.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-(--c-border) bg-(--c-surface-2) px-3 py-1 text-xs text-(--c-muted)"
                >
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-(--c-muted)">
              {BUSINESS.footerSubtext || "Atendimento no local, retirada e entrega."}
            </p>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-(--c-border) bg-black/35 px-4 py-10 pb-28 text-center text-xs text-(--c-muted)">
        <p className="font-display text-lg text-(--c-text)">{BUSINESS.name}</p>
        <p className="mt-1.5">
          {BUSINESS.address} · {BUSINESS.hoursText}
        </p>
        <p className="mt-2 opacity-75">
          Cardápio digital demonstrativo personalizado · pedidos de teste direcionados ao WhatsApp de demonstração.
        </p>
      </footer>

      {/* BARRA FLUTUANTE DA COMANDA */}
      {count > 0 && !cartOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-(--c-bg) via-(--c-bg)/95 to-transparent px-4 pb-3 pt-4">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="mx-auto flex min-h-13 w-full max-w-lg items-center justify-between rounded-full bg-(--c-accent) px-6 font-bold text-(--c-accent-text) shadow-2xl transition-colors hover:bg-(--c-accent-hover)"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="size-5" aria-hidden="true" />
              Ver comanda · {count} {count === 1 ? 'item' : 'itens'}
            </span>
            <span className="tabular-nums">{formatBRL(subtotal)}</span>
          </button>
        </div>
      ) : null}

      {/* TOAST */}
      {toast && !cartOpen ? (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4"
        >
          <p className="rounded-full bg-(--c-gold) px-4 py-2 text-xs font-bold text-black shadow-lg">{toast}</p>
        </div>
      ) : null}

      {customizing ? (
        <OptionsModal
          key={customizing.id}
          item={customizing}
          upgradeItem={upgradeItem}
          onSwitchToUpgrade={() => upgradeItem && setCustomizing(upgradeItem)}
          onClose={() => setCustomizing(null)}
          onAdd={(qty, details, unitPrice) => {
            addToCart(customizing, qty, details, unitPrice)
            setCustomizing(null)
          }}
        />
      ) : null}

      {cartOpen ? (
        <CartDrawer
          cart={cart}
          subtotal={subtotal}
          initialTable={initialTable}
          onQuickAddDrink={(drink) => addToCart(drink, 1, drink.quickDetail ? [drink.quickDetail] : [], drink.price)}
          onSetQty={setQty}
          onClear={() => setCart([])}
          onClose={() => setCartOpen(false)}
        />
      ) : null}

      {qrOpen ? <QrModal onClose={() => setQrOpen(false)} /> : null}
      {tutorialOpen ? <TutorialModal onClose={() => setTutorialOpen(false)} /> : null}
    </div>
  )
}

function SingleFeatureCard({ item, inCart, onSelect }) {
  return (
    <article
      onClick={onSelect}
      className="group grid cursor-pointer overflow-hidden rounded-3xl border border-(--c-border) bg-(--c-surface) transition-all hover:border-(--c-accent)/60 sm:grid-cols-12"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-(--c-surface-2) sm:col-span-5 sm:aspect-auto">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {item.tag ? (
          <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-(--c-gold) backdrop-blur-sm">
            {item.tag}
          </span>
        ) : null}
        {inCart > 0 ? (
          <span className="absolute right-3 top-3 rounded-full bg-(--c-accent) px-2.5 py-0.5 text-xs font-bold text-(--c-accent-text) shadow">
            {inCart} na comanda
          </span>
        ) : null}
      </div>

      <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-(--c-accent)">
            {item.featureEyebrow || "Destaque especial da casa"}
          </p>
          <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">{item.name}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-(--c-muted)">{item.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-(--c-muted)">
            <span className="rounded-full border border-(--c-border) bg-(--c-surface-2) px-3 py-1">
              {item.featureTags?.[0] || "Preparado na hora"}
            </span>
            <span className="rounded-full border border-(--c-border) bg-(--c-surface-2) px-3 py-1">
              {item.featureTags?.[1] || "Porção caprichada"}
            </span>
            <span className="rounded-full border border-(--c-border) bg-(--c-surface-2) px-3 py-1">
              {item.featureTags?.[2] || "Personalizável"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-(--c-border) pt-5">
          <div>
            <span className="block text-xs text-(--c-muted)">A partir de</span>
            <span className="font-display text-3xl font-bold tabular-nums text-(--c-gold)">
              {formatBRL(item.price)}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--c-accent) px-6 text-sm font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
          >
            <Plus className="size-4" aria-hidden="true" />
            {item.featureCta || "Montar pedido"}
          </button>
        </div>
      </div>
    </article>
  )
}

function useEscapeKey(onClose) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])
}

function OptionsModal({ item, upgradeItem, onSwitchToUpgrade, onClose, onAdd }) {
  useEscapeKey(onClose)

  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [picked, setPicked] = useState(() =>
    Object.fromEntries((item.options ?? []).map((g) => [g.id, g.defaults ?? []])),
  )

  const toggle = (g, idx) => {
    setPicked((prev) => {
      const cur = prev[g.id] ?? []
      if (g.type === 'single') return { ...prev, [g.id]: [idx] }
      return { ...prev, [g.id]: cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx] }
    })
  }

  const extrasDelta = useMemo(() => {
    let sum = 0
    for (const g of item.options ?? []) {
      for (const idx of picked[g.id] ?? []) {
        const choice = g.choices[idx]
        if (choice && typeof choice === 'object' && choice.delta) {
          sum += choice.delta
        }
      }
    }
    return sum
  }, [item.options, picked])

  const unitPrice = item.price + extrasDelta

  const handleConfirm = () => {
    const details = (item.options ?? []).flatMap((g) => {
      const labels = (picked[g.id] ?? []).map((i) => {
        const c = g.choices[i]
        if (typeof c === 'string') return c
        const prefix = c.label.startsWith('+') ? c.label : `+ ${c.label}`
        return c.delta ? `${prefix} (+${formatBRL(c.delta)})` : c.label
      })
      return labels.length ? [labels.join(', ')] : []
    })
    if (note.trim()) details.push(`Obs: ${note.trim()}`)
    onAdd(qty, details, unitPrice)
  }

  const showUpgrade = Boolean(BUSINESS.upgradeOffer && item.category === BUSINESS.upgradeOffer.fromCategory && upgradeItem && item.id !== upgradeItem.id)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="options-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-(--c-border) bg-(--c-surface) sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Foto do item */}
        <div className="relative aspect-[16/9] w-full shrink-0 bg-(--c-surface-2)">
          <img src={item.image} alt={item.name} className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-(--c-surface) via-transparent to-black/40" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
            aria-label="Fechar"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {item.tag ? (
            <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-(--c-gold) backdrop-blur-sm">
              {item.tag}
            </span>
          ) : null}
        </div>

        {/* Corpo rolável */}
        <div className="flex-1 overflow-y-auto px-5 pb-4 pt-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 id="options-modal-title" className="font-display text-2xl font-semibold">
              {item.name}
            </h3>
            <span className="font-display shrink-0 text-xl font-bold tabular-nums text-(--c-gold)">
              {formatBRL(item.price)}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-(--c-muted)">{item.desc}</p>

          {/* Upgrade inteligente Espeto -> Jantinha Completa */}
          {showUpgrade ? (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-(--c-gold)/35 bg-(--c-gold)/10 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-bold text-(--c-gold)">{BUSINESS.upgradeOffer.title}</p>
                <p className="text-[11px] text-(--c-muted)">
                  {BUSINESS.upgradeOffer.subtitlePrefix} ({formatBRL(upgradeItem.price)})
                </p>
              </div>
              <button
                type="button"
                onClick={onSwitchToUpgrade}
                className="min-h-9 shrink-0 rounded-full border border-(--c-gold) px-3 text-xs font-bold text-(--c-gold) transition-colors hover:bg-(--c-gold) hover:text-black"
              >
                {BUSINESS.upgradeOffer.ctaLabel}
              </button>
            </div>
          ) : null}

          <div className="mt-4 space-y-4">
            {(item.options ?? []).map((g) => (
              <div key={g.id}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-(--c-text)">{g.label}</p>
                  {g.hint ? (
                    <span className="rounded-full border border-(--c-border) bg-(--c-surface-2) px-2 py-0.5 text-[10px] font-semibold text-(--c-muted)">
                      {g.hint}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.choices.map((rawChoice, idx) => {
                    const label = typeof rawChoice === 'string' ? rawChoice : rawChoice.label
                    const delta = typeof rawChoice === 'object' ? rawChoice.delta : 0
                    const on = (picked[g.id] ?? []).includes(idx)
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => toggle(g, idx)}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          on
                            ? 'border-(--c-accent) bg-(--c-accent) text-(--c-accent-text)'
                            : 'border-(--c-border) bg-(--c-surface-2) text-(--c-text) hover:border-(--c-accent)/50'
                        }`}
                      >
                        {on ? <Check className="size-3.5 shrink-0" aria-hidden="true" /> : null}
                        <span>{label}</span>
                        {delta > 0 ? (
                          <span className={`font-bold tabular-nums ${on ? 'text-(--c-accent-text)' : 'text-(--c-gold)'}`}>
                            +{formatBRL(delta)}
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-(--c-muted)">
                Observação (opcional)
              </span>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex.: Sem cebola, caprichar na farofa..."
                className="h-11 w-full rounded-xl border border-(--c-border) bg-(--c-surface-2) px-3.5 text-sm text-(--c-text) placeholder:text-(--c-muted)/70 focus:border-(--c-accent) focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Rodapé fixo do modal */}
        <div className="flex items-center gap-3 border-t border-(--c-border) bg-(--c-surface) px-5 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid size-11 place-items-center rounded-full border border-(--c-border) hover:border-(--c-accent)"
              aria-label="Diminuir quantidade"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-6 text-center font-bold tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="grid size-11 place-items-center rounded-full border border-(--c-border) hover:border-(--c-accent)"
              aria-label="Aumentar quantidade"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex min-h-11 flex-1 items-center justify-between rounded-full bg-(--c-accent) px-5 text-sm font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
          >
            <span>Adicionar</span>
            <span className="tabular-nums">{formatBRL(unitPrice * qty)}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function CartDrawer({ cart, subtotal, initialTable, onQuickAddDrink, onSetQty, onClear, onClose }) {
  useEscapeKey(onClose)

  const [name, setName] = useState('')
  const [orderType, setOrderType] = useState('mesa')
  const [table, setTable] = useState(initialTable || '')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState(BUSINESS.payments[0])
  const [changeFor, setChangeFor] = useState('')
  const [notes, setNotes] = useState('')
  const [errorField, setErrorField] = useState('')
  const [error, setError] = useState('')

  const hasDrinkInCart = useMemo(() => cart.some((l) => l.category === 'bebidas'), [cart])
  const crossSellDrinks = useMemo(
    () => CROSS_SELL_DRINK_IDS.map((id) => ITEMS.find((i) => i.id === id)).filter(Boolean),
    [],
  )

  const fillTest = () => {
    setName('Cliente Teste')
    setOrderType('mesa')
    setTable(initialTable || '05')
    setPayment('Pix')
    setError('')
    setErrorField('')
  }

  const lines = [
    `*NOVO PEDIDO - ${BUSINESS.name.toUpperCase()}*`,
    '--------------------------------',
    name.trim() ? `*Cliente:* ${name.trim()}` : null,
    `*Modalidade:* ${BUSINESS.orderTypes.find((t) => t.id === orderType)?.label}`,
    orderType === 'mesa' && table.trim() ? `*Mesa:* ${table.trim()}` : null,
    orderType === 'delivery' && address.trim() ? `*Endereço:* ${address.trim()}` : null,
    '--------------------------------',
    '*ITENS:*',
    ...cart.flatMap((l) => [
      `- ${l.qty}x ${l.name} (${formatBRL(l.price * l.qty)})`,
      ...l.details.map((d) => `   > ${d}`),
    ]),
    '--------------------------------',
    `*Total:* ${formatBRL(subtotal)}`,
    `*Pagamento:* ${payment}`,
    payment === 'Dinheiro' && changeFor.trim() ? `*Troco para:* ${changeFor.trim()}` : null,
    notes.trim() ? `*Obs:* ${notes.trim()}` : null,
  ].filter(Boolean)

  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`

  const handleSendClick = (e) => {
    if (!cart.length) {
      e.preventDefault()
      setError('Adicione pelo menos 1 item antes de enviar o pedido.')
      setErrorField('')
      return
    }
    if (!name.trim()) {
      e.preventDefault()
      setError('Informe seu nome para identificar o pedido.')
      setErrorField('name')
      return
    }
    if (orderType === 'mesa' && !table.trim()) {
      e.preventDefault()
      setError('Informe o número da sua mesa.')
      setErrorField('table')
      return
    }
    if (orderType === 'delivery' && !address.trim()) {
      e.preventDefault()
      setError('Informe o endereço completo de entrega em Suzano.')
      setErrorField('address')
      return
    }
    setError('')
    setErrorField('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      onClick={onClose}
    >
      <div
        className="animate-drawer flex h-dvh w-full max-w-md flex-col border-l border-(--c-border) bg-(--c-surface)"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-(--c-border) px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 id="cart-drawer-title" className="font-display text-2xl font-semibold">
              Sua comanda
            </h2>
            {initialTable ? (
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                Mesa {initialTable}
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full hover:bg-white/10"
            aria-label="Fechar comanda"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-xl">Sua comanda está vazia</p>
              <p className="mt-1 text-xs text-(--c-muted)">Adicione espetinhos, pratos ou bebidas para fazer seu pedido.</p>
            </div>
          ) : (
            <ul className="divide-y divide-(--c-border)">
              {cart.map((l) => (
                <li key={l.key} className="flex items-start justify-between gap-3 py-3">
                  {l.image ? (
                    <img src={l.image} alt={l.name} className="mt-0.5 size-14 shrink-0 rounded-xl object-cover" />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">{l.name}</p>
                    {l.details.length ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-(--c-muted)">{l.details.join(' · ')}</p>
                    ) : null}
                    <p className="mt-1 text-sm font-bold tabular-nums text-(--c-gold)">{formatBRL(l.price * l.qty)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSetQty(l.key, l.qty - 1)}
                      className="grid size-9 place-items-center rounded-full border border-(--c-border) hover:border-(--c-accent)"
                      aria-label="Diminuir item"
                    >
                      {l.qty === 1 ? (
                        <Trash2 className="size-3.5 text-red-400" aria-hidden="true" />
                      ) : (
                        <Minus className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <span className="w-6 text-center text-sm font-bold tabular-nums">{l.qty}</span>
                    <button
                      type="button"
                      onClick={() => onSetQty(l.key, l.qty + 1)}
                      className="grid size-9 place-items-center rounded-full border border-(--c-border) hover:border-(--c-accent)"
                      aria-label="Aumentar item"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* CROSS-SELL DE BEBIDAS GELADAS */}
          {cart.length > 0 && !hasDrinkInCart ? (
            <div className="rounded-2xl border border-(--c-border) bg-(--c-surface-2)/75 p-3.5">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-(--c-gold)">
                <CupSoda className="size-4 text-(--c-accent)" aria-hidden="true" />
                Complete com uma bebida gelada
              </p>
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                {crossSellDrinks.map((drink) => (
                  <div
                    key={drink.id}
                    className="flex w-36 shrink-0 flex-col rounded-xl border border-(--c-border) bg-(--c-surface) p-2"
                  >
                    <div className="flex items-center gap-2">
                      <img src={drink.image} alt={drink.name} className="size-10 shrink-0 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{drink.name}</p>
                        <p className="text-xs font-bold tabular-nums text-(--c-gold)">{formatBRL(drink.price)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAddDrink(drink)}
                      className="mt-2 inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg bg-(--c-accent)/15 text-[11px] font-bold text-(--c-accent) transition-colors hover:bg-(--c-accent) hover:text-(--c-accent-text)"
                    >
                      <Plus className="size-3" aria-hidden="true" />
                      Adicionar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--c-muted)">Modalidade</p>
            <div className="grid grid-cols-3 gap-2">
              {BUSINESS.orderTypes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setOrderType(t.id)
                    setError('')
                    setErrorField('')
                  }}
                  className={`min-h-11 rounded-xl border text-xs font-bold transition-colors ${
                    orderType === t.id
                      ? 'border-(--c-accent) bg-(--c-accent) text-(--c-accent-text)'
                      : 'border-(--c-border) bg-(--c-surface-2)'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errorField === 'name') {
                setError('')
                setErrorField('')
              }
            }}
            placeholder="Seu nome *"
            aria-label="Seu nome"
            className={`h-11 w-full rounded-xl border bg-(--c-surface-2) px-3.5 text-sm focus:border-(--c-accent) focus:outline-none ${
              errorField === 'name' ? 'border-amber-400 ring-1 ring-amber-400/60' : 'border-(--c-border)'
            }`}
          />

          {orderType === 'mesa' ? (
            <input
              value={table}
              onChange={(e) => {
                setTable(e.target.value)
                if (errorField === 'table') {
                  setError('')
                  setErrorField('')
                }
              }}
              placeholder="Número da mesa *"
              aria-label="Número da mesa"
              className={`h-11 w-full rounded-xl border bg-(--c-surface-2) px-3.5 text-sm focus:border-(--c-accent) focus:outline-none ${
                errorField === 'table' ? 'border-amber-400 ring-1 ring-amber-400/60' : 'border-(--c-border)'
              }`}
            />
          ) : null}

          {orderType === 'delivery' ? (
            <div className="space-y-2">
              <input
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  if (errorField === 'address') {
                    setError('')
                    setErrorField('')
                  }
                }}
                placeholder="Endereço em Suzano (rua, número, bairro) *"
                aria-label="Endereço de entrega"
                className={`h-11 w-full rounded-xl border bg-(--c-surface-2) px-3.5 text-sm focus:border-(--c-accent) focus:outline-none ${
                  errorField === 'address' ? 'border-amber-400 ring-1 ring-amber-400/60' : 'border-(--c-border)'
                }`}
              />
              <p className="flex items-start gap-1.5 text-[11px] text-(--c-muted)">
                <Info className="mt-0.5 size-3.5 shrink-0 text-(--c-gold)" aria-hidden="true" />
                Taxa e tempo estimado de entrega confirmados no WhatsApp conforme o bairro em Suzano.
              </p>
            </div>
          ) : null}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--c-muted)">Pagamento</p>
            <div className="flex flex-wrap gap-2">
              {BUSINESS.payments.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPayment(p)}
                  className={`min-h-10 flex-1 basis-[calc(33%-0.5rem)] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                    payment === p
                      ? 'border-(--c-accent) bg-(--c-accent) text-(--c-accent-text)'
                      : 'border-(--c-border) bg-(--c-surface-2)'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {payment === 'Pix' ? (
              <p className="mt-2 flex items-start gap-1.5 text-[11px] text-(--c-muted)">
                <Info className="mt-0.5 size-3.5 shrink-0 text-(--c-gold)" aria-hidden="true" />
                Chave Pix enviada pelo WhatsApp logo após a confirmação do pedido.
              </p>
            ) : null}
          </div>

          {payment === 'Dinheiro' ? (
            <input
              value={changeFor}
              onChange={(e) => setChangeFor(e.target.value)}
              placeholder="Precisa de troco para quanto? (Ex.: R$ 50,00)"
              aria-label="Troco para quanto"
              className="h-11 w-full rounded-xl border border-(--c-border) bg-(--c-surface-2) px-3.5 text-sm focus:border-(--c-accent) focus:outline-none"
            />
          ) : null}

          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Observações gerais do pedido (opcional)"
            aria-label="Observações gerais"
            className="h-11 w-full rounded-xl border border-(--c-border) bg-(--c-surface-2) px-3.5 text-sm focus:border-(--c-accent) focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-(--c-border) pt-3">
            <button
              type="button"
              onClick={fillTest}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-(--c-border) px-3 py-1.5 text-[11px] text-(--c-muted) transition-colors hover:border-(--c-gold) hover:text-(--c-gold)"
            >
              <Wand2 className="size-3.5" aria-hidden="true" />
              Modo demo: preencher teste
            </button>

            {cart.length > 0 ? (
              <button
                type="button"
                onClick={onClear}
                className="text-xs text-(--c-muted) underline hover:text-(--c-text)"
              >
                Esvaziar comanda
              </button>
            ) : null}
          </div>
        </div>

        <footer className="border-t border-(--c-border) px-5 py-4">
          {error ? (
            <div
              role="alert"
              className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-sm text-(--c-muted)">Total</span>
            <strong className="font-display text-2xl font-bold tabular-nums text-(--c-gold)">
              {formatBRL(subtotal)}
            </strong>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSendClick}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-(--c-accent) px-5 text-sm font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Enviar pedido pelo WhatsApp
          </a>
        </footer>
      </div>
    </div>
  )
}

function QrModal({ onClose }) {
  useEscapeKey(onClose)

  const [mesaNum, setMesaNum] = useState('')
  const wrapRef = useRef(null)

  const qrUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const base = `${window.location.origin}${window.location.pathname}`
    const clean = mesaNum.trim()
    return clean ? `${base}?mesa=${encodeURIComponent(clean)}` : base
  }, [mesaNum])

  const handleDownload = () => {
    const svg = wrapRef.current?.querySelector('svg')
    if (!svg) return
    const xml = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    const suffix = mesaNum.trim() ? `-mesa-${mesaNum.trim().replace(/\s+/g, '-')}` : '-geral'
    a.download = `qrcode-${BUSINESS.slug}${suffix}.svg`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal w-full max-w-sm rounded-3xl border border-(--c-border) bg-(--c-surface) p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 id="qr-modal-title" className="font-display text-xl font-semibold">
            QR Code inteligente
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full hover:bg-white/10"
            aria-label="Fechar"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-(--c-muted)">
          Informe o número da mesa para gerar um QR exclusivo: quando o cliente escanear, a mesa já vem preenchida na comanda.
        </p>

        <div className="mt-3 flex items-center gap-2">
          <input
            value={mesaNum}
            onChange={(e) => setMesaNum(e.target.value.slice(0, 10))}
            placeholder="Nº da mesa (opcional · ex.: 05)"
            aria-label="Número da mesa para o QR Code"
            className="h-10 w-full rounded-xl border border-(--c-border) bg-(--c-surface-2) px-3 text-center text-sm focus:border-(--c-accent) focus:outline-none"
          />
        </div>

        <div ref={wrapRef} className="mx-auto mt-4 inline-flex flex-col items-center rounded-2xl bg-white p-4 text-black shadow-lg">
          <QRCode value={qrUrl || `https://${BUSINESS.slug}.pages.dev`} size={172} />
          <p className="mt-2 text-xs font-bold">{BUSINESS.name}</p>
          <p className="text-[11px] font-semibold text-neutral-700">
            {mesaNum.trim() ? `Mesa ${mesaNum.trim()} · Escaneie para pedir` : 'Cardápio Digital · Escaneie para pedir'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-(--c-accent) px-5 text-sm font-bold text-(--c-accent-text) transition-colors hover:bg-(--c-accent-hover)"
        >
          <Download className="size-4" aria-hidden="true" />
          Baixar QR Code {mesaNum.trim() ? `(Mesa ${mesaNum.trim()})` : '(SVG)'}
        </button>
      </div>
    </div>
  )
}

const TUTORIAL_ICONS = {
  smartphone: Smartphone,
  trending: TrendingUp,
  message: MessageCircle,
  zap: Zap,
}

const TUTORIAL_STEPS = (BUSINESS.tutorialSteps || []).map((s) => ({
  ...s,
  icon: TUTORIAL_ICONS[s.iconName] || Sparkles,
}))

function TutorialModal({ onClose }) {
  useEscapeKey(onClose)
  const [step, setStep] = useState(0)
  const cur = TUTORIAL_STEPS[step]
  const Icon = cur.icon
  const isLast = step === TUTORIAL_STEPS.length - 1

  const activateUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    `Olá! Vi a demonstração personalizada do ${BUSINESS.name} e quero ativar este cardápio digital.`,
  )}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-(--c-border) bg-(--c-surface) sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3 border-b border-(--c-border) px-5 py-4">
          <div>
            <h3 id="tutorial-modal-title" className="font-display text-xl font-semibold sm:text-2xl">
              {BUSINESS.tutorialTitle || `Como este cardápio faz ${BUSINESS.shortName} vender mais`}
            </h3>
            <p className="mt-0.5 text-xs text-(--c-muted)">
              Passo {step + 1} de {TUTORIAL_STEPS.length} · Apresentação comercial (Modo Demo)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-white/10"
            aria-label="Fechar apresentação"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="flex gap-1.5" role="tablist" aria-label="Passos da apresentação">
            {TUTORIAL_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === step}
                aria-label={`Passo ${idx + 1}`}
                onClick={() => setStep(idx)}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  idx === step ? 'bg-(--c-accent)' : idx < step ? 'bg-(--c-accent)/45' : 'bg-(--c-border)'
                }`}
              />
            ))}
          </div>

          <div className="rounded-2xl border border-(--c-border) bg-(--c-surface-2) p-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface) px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-(--c-gold)">
              <Icon className="size-3.5 text-(--c-accent)" aria-hidden="true" />
              {cur.badge}
            </span>

            <h4 className="font-display mt-3 text-xl font-semibold leading-snug">{cur.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-(--c-muted)">{cur.desc}</p>

            {cur.tip ? (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-(--c-border) bg-(--c-surface) p-3 text-xs text-(--c-text)">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-(--c-accent)" aria-hidden="true" />
                <span>{cur.tip}</span>
              </div>
            ) : null}

            {cur.sample ? (
              <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-(--c-border) bg-[#110d0a] p-3.5 font-mono text-[11px] leading-relaxed text-(--c-text)">
                {cur.sample}
              </pre>
            ) : null}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-(--c-border) bg-(--c-surface-2)/60 px-3.5 py-2.5 text-xs text-(--c-muted)">
            <PencilLine className="size-4 shrink-0 text-(--c-gold)" aria-hidden="true" />
            <span>Ativação completa com WhatsApp oficial, preços atualizados e QR Codes prontos para impressão.</span>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-(--c-border) px-5 py-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-(--c-border) bg-(--c-surface-2) px-4 text-xs font-semibold text-(--c-text) disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Anterior
          </button>

          {isLast ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center rounded-full border border-(--c-border) px-4 text-xs font-semibold"
              >
                Testar cardápio
              </button>
              <a
                href={activateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--c-accent) px-4 text-xs font-bold text-(--c-accent-text)"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Quero ativar
              </a>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(TUTORIAL_STEPS.length - 1, s + 1))}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-(--c-accent) px-5 text-xs font-bold text-(--c-accent-text)"
            >
              Próximo
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}
