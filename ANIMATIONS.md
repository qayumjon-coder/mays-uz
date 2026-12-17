# Mays-UZ — Animatsiya va Scroll Kodlari Ro'yxati

Ushbu hujjat loyihadagi barcha animatsiyalar, scroll-driven effektlar va mikro-interaksiyalarni **fayllar kesimida** tekshirish uchun jamlangan.

---

## 1. `src/main.tsx` — Lenis CSS ulanishi
**Qator:** `3`

```tsx
import 'lenis/dist/lenis.css'
```

- Lenis smooth scroll kutubxonasining tayanch uslublarini (`.lenis`, `height: auto`, `overscroll-behavior` va h.k.) global CSS dan oldin yuklaydi.

---

## 2. `src/App.tsx` — Global Smooth Scroll (Lenis) va Sahifa O'tishi
**Qatorlar:** `30–78`, `88–99`

### 2.1. Lenis sozlamasi (`useEffect`)
```tsx
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      anchors: true,
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[route]
    document.documentElement.lang = 'en'
    lenisRef.current?.resize()
  }, [route])
```

### 2.2. Marshrut o'zgarishi va Anchor/Bo'limga silliq scroll
```tsx
  function handleNavigate(nextRoute: PageRoute) {
    if (nextRoute !== route) {
      window.history.pushState(null, '', nextRoute)
      setRoute(nextRoute)
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  function handleScrollToTarget(selector: string) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1 })
      return
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }
```

### 2.3. Sahifa almashishida Fade animatsiyasi (`page-transition`)
```tsx
      <main
        key={route}
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col page-transition"
      >
```

---

## 3. `src/index.css` — CSS Hover, Entrance, Reveal va Sparkle Parallax
**Qatorlar:** `190–335`

### 3.1. Kartochka va Qadam Hover Mikro-interaksiyasi (`.anim-card`, `.anim-step`, `.anim-btn`)
```css
/* Smooth GPU-composited card hover */
.anim-card {
  transition: border-color 220ms ease;
}

@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .anim-card {
    transition:
      transform 260ms cubic-bezier(0.16, 1, 0.3, 1),
      border-color 220ms ease;
  }

  .anim-card:hover {
    transform: translate3d(0, -4px, 0);
    border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  }
}

/* Process step micro-interaction */
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .anim-step {
    transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease;
  }

  .anim-step:hover {
    transform: translate3d(0, -3px, 0);
  }
}

/* Tactile button and link interactions */
@media (prefers-reduced-motion: no-preference) {
  .anim-btn {
    transition:
      transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
      border-color 200ms ease,
      color 200ms ease,
      opacity 200ms ease;
  }

  .anim-btn:hover {
    transform: translate3d(0, -1px, 0);
  }

  .anim-btn:active {
    transform: scale(0.975);
  }
}
```

### 3.2. Hero Stagger Entrance (`.hero-enter`, `.hero-delay-1..3`)
```css
/* Hero Stagger Entrance */
@keyframes hero-enter-up {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-enter {
    animation: hero-enter-up 560ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .hero-delay-1 {
    animation-delay: 60ms;
  }

  .hero-delay-2 {
    animation-delay: 120ms;
  }

  .hero-delay-3 {
    animation-delay: 180ms;
  }
}
```

### 3.3. Scroll Reveal (`.reveal-item`)
```css
/* Below-the-fold Scroll Reveal */
.reveal-item {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: no-preference) {
  .reveal-item[data-reveal="pending"] {
    opacity: 0;
    transform: translate3d(0, 22px, 0);
  }

  .reveal-item[data-reveal="visible"] {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition:
      transform 620ms cubic-bezier(0.16, 1, 0.3, 1),
      opacity 540ms ease;
  }
}
```

### 3.4. Sahifa Almashish Fade (`.page-transition`)
```css
/* Page Navigation Fade */
@keyframes page-fade-in {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .page-transition {
    animation: page-fade-in 340ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
}
```

### 3.5. CSS Scroll-Driven Sparkle Parallax (`.sparkle-parallax-left`, `.sparkle-parallax-right`)
```css
/* Scroll-Driven Sparkle Parallax */
@keyframes sparkle-float-left {
  from {
    transform: translate(-50%, -8%) rotate(-24deg);
  }
  to {
    transform: translate(-50%, -22%) rotate(-10deg);
  }
}

@keyframes sparkle-float-right {
  from {
    transform: translate(50%, 22%) rotate(8deg);
  }
  to {
    transform: translate(50%, 6%) rotate(22deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .sparkle-parallax-left {
      animation: sparkle-float-left linear both;
      animation-timeline: view();
      animation-range: entry 0% exit 100%;
    }

    .sparkle-parallax-right {
      animation: sparkle-float-right linear both;
      animation-timeline: view();
      animation-range: entry 0% exit 100%;
    }
  }
}
```

---

## 4. `src/components/Reveal.tsx` — IntersectionObserver Scroll Reveal
**Qatorlar:** `9–56`

```tsx
export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'static' | 'pending' | 'visible'>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return 'static'
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'static'
      : 'pending'
  })

  useEffect(() => {
    if (state !== 'pending') return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setState('visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible')
            observer.disconnect()
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [state])

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={
        state === 'visible' && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  )
}
```

---

## 5. `src/components/SparkleSection.tsx` — Yulduzli Bo'lim Parallaksi
**Qatorlar:** `17–59`

```tsx
const PLACEMENT_CLASSES: Record<SparklePlacement, string> = {
  'top-left-filled':
    'top-0 left-0 [transform:translate(-50%,-15%)_rotate(-18deg)] sparkle-parallax-left',
  'bottom-right-outline':
    'bottom-0 right-0 [transform:translate(50%,15%)_rotate(14deg)] sparkle-parallax-right',
  'top-right-filled':
    'top-0 right-0 [transform:translate(50%,-15%)_rotate(20deg)] sparkle-parallax-right',
  'bottom-left-outline':
    'bottom-0 left-0 [transform:translate(-50%,15%)_rotate(-12deg)] sparkle-parallax-left',
}
```

- `index.css` dagi `animation-timeline: view()` bilan bog'langan holda bo'lim ko'rinish doirasidan o'tayotganda yulduzlarni sekin suzdirib aylantiradi.

---

## 6. `src/components/HeroFocusSection.tsx` — Asosiy Hero Focus & Morph Animatsiyasi
**Qatorlar:** `33–45`, `158–361`, `433–711`

### 6.1. Yordamchi Matematik Funksiyalar (`lines 33–45`)
```tsx
function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
```

### 6.2. O'lchamlarni Aniqlash (`measureAnchor`, `lines 168–203`)
```tsx
    function measureAnchor() {
      const stickyEl = stickyRef.current
      const anchorEl = anchorRef.current
      const trackEl = innerTrackRef.current
      if (!stickyEl || !anchorEl) return
      const s = stickyEl.getBoundingClientRect()
      const a = anchorEl.getBoundingClientRect()
      baseInsetsRef.current = {
        top: Math.max(0, a.top - s.top),
        right: Math.max(0, s.right - a.right),
        bottom: Math.max(0, s.bottom - a.bottom),
        left: Math.max(0, a.left - s.left),
      }
      if (trackEl) {
        const vh = stickyEl.offsetHeight || window.innerHeight
        const trackH = trackEl.offsetHeight
        trackTravelRef.current = {
          startY: Math.round(vh * 0.62),
          endY: Math.round(Math.min(-220, vh * 0.72 - trackH)),
        }
      }
      if (sparkleRef.current) {
        const vw = stickyEl.offsetWidth || window.innerWidth
        const vh = stickyEl.offsetHeight || window.innerHeight
        const baseSize = sparkleRef.current.clientWidth || 300
        const isDesktop = vw >= 640
        sparkleMetricsRef.current = {
          baseSize,
          viewportW: vw,
          viewportH: vh,
          targetScale: isDesktop ? 2.1 : 1.65,
          targetX: isDesktop ? vw * 0.78 : vw * 0.68,
          targetY: isDesktop ? vh * 0.38 : vh * 0.44,
        }
      }
    }
```

### 6.3. Scroll Progress Asosida Animatsiya (`applyProgress`, `lines 205–314`)
Quyidagi 4 bosqichni `0 -> 1` progress oralig'ida boshqaradi:
1. **Ramka kengayishi (`clip-path: inset(...)`):** `0 -> 0.16` da `anchorRef` o'rnidan `100vw × 100svh` ga ochiladi; `0.86 -> 1.0` da silliq qaytib chiqadi.
2. **Hero matni va pastki tasma:** `0.01 -> 0.12` da Hero matni yuqoriga (`-28px`), `What we make` tasmasi pastga (`+20px`) fade-out bo'ladi.
3. **Yulduz morph va siljishi:** `0.01 -> 0.26` da chap yuqoridan kadr o'ng tomoniga (`targetX`, `targetY`) siljiydi, `1 -> 2.1` (mobileda `1.65`) ga kattalashadi, `-18deg -> +16deg -> +36deg` aylanadi hamda `fill` (`0.02 -> 0.16`) o'chib `outline` (`0.04 -> 0.22`) yonadi.
4. **Full-screen ichki boblar va progress bar:** `0.16 -> 0.86` da `innerTrackRef` pastdan yuqoriga siljiydi (`translate3d`), `progressFillRef` esa `scaleX` orqali to'ladi.

```tsx
    function applyProgress(progress: number) {
      const base = baseInsetsRef.current

      // Phase 1: Frame expands fast from Hero 4/3 slot -> 100vw x 100svh (0 -> 0.16)
      const expandT = smoothstep(0, 0.16, progress)
      // Phase 3: Graceful exit frame pull-in at end of runway (0.86 -> 1.0)
      const exitT = smoothstep(0.86, 1, progress)

      const topInset =
        lerp(base.top, 0, expandT) + lerp(0, 20, exitT)
      const rightInset =
        lerp(base.right, 0, expandT) + lerp(0, 28, exitT)
      const bottomInset =
        lerp(base.bottom, 0, expandT) + lerp(0, 20, exitT)
      const leftInset =
        lerp(base.left, 0, expandT) + lerp(0, 28, exitT)
      const radius = lerp(28, 0, expandT) + lerp(0, 28, exitT)

      if (frameRef.current) {
        frameRef.current.style.clipPath = `inset(${topInset.toFixed(1)}px ${rightInset.toFixed(1)}px ${bottomInset.toFixed(1)}px ${leftInset.toFixed(1)}px round ${radius.toFixed(1)}px)`
      }

      // Hero text fades and lifts out as frame claims full screen
      const textFade = 1 - smoothstep(0.01, 0.12, progress)
      const textLift = -28 * smoothstep(0, 0.14, progress)
      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = String(textFade)
        heroTextRef.current.style.transform = `translate3d(0, ${textLift.toFixed(1)}px, 0)`
        heroTextRef.current.style.pointerEvents =
          textFade < 0.15 ? 'none' : 'auto'
      }

      if (bottomBandRef.current) {
        const bandDrop = 20 * smoothstep(0, 0.14, progress)
        bottomBandRef.current.style.opacity = String(textFade)
        bottomBandRef.current.style.transform = `translate3d(0, ${bandDrop.toFixed(1)}px, 0)`
      }

      if (sparkleRef.current) {
        const m = sparkleMetricsRef.current
        const moveT = smoothstep(0.01, 0.26, progress)
        const driftT = clamp((progress - 0.26) / (0.86 - 0.26), 0, 1)

        const startCx = 0
        const startCy = m.baseSize * 0.35
        const cx = lerp(startCx, m.targetX, moveT)
        const cy = lerp(startCy, m.targetY, moveT) + driftT * (m.viewportH * 0.14)

        const tx = cx - m.baseSize * 0.5
        const ty = cy - m.baseSize * 0.5
        const deg = lerp(-18, 16, moveT) + driftT * 20
        const scale =
          lerp(1, m.targetScale, moveT) * lerp(1, 0.85, exitT)

        sparkleRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scale(${scale.toFixed(3)})`
        sparkleRef.current.style.opacity = String(1 - exitT)

        const fillFade = 1 - smoothstep(0.02, 0.16, progress)
        const outlineIn = smoothstep(0.04, 0.22, progress)
        if (sparkleFillRef.current) {
          sparkleFillRef.current.style.opacity = String(fillFade)
        }
        if (sparkleOutlineRef.current) {
          sparkleOutlineRef.current.style.opacity = String(outlineIn)
        }
      }

      if (anchorRef.current) {
        const borderFade = 1 - smoothstep(0, 0.05, progress)
        anchorRef.current.style.opacity = String(borderFade)
      }

      // Phase 2: Prolonged full-screen scrim & scrolling inner chapters (0.16 -> 0.86)
      const scrimIn = smoothstep(0.14, 0.24, progress)
      const scrimOut = 1 - smoothstep(0.86, 0.98, progress)
      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(scrimIn * scrimOut)
      }

      const contentIn = smoothstep(0.16, 0.25, progress)
      const contentOut = smoothstep(0.81, 0.9, progress)
      const contentAlpha = contentIn * (1 - contentOut)

      if (contentRef.current) {
        contentRef.current.style.opacity = String(contentAlpha)
        contentRef.current.style.pointerEvents =
          contentAlpha > 0.2 ? 'auto' : 'none'
      }

      const trackT = clamp((progress - 0.16) / (0.86 - 0.16), 0, 1)
      const { startY, endY } = trackTravelRef.current
      const trackY = lerp(startY, endY, trackT)
      if (innerTrackRef.current) {
        innerTrackRef.current.style.transform = `translate3d(0, ${trackY.toFixed(1)}px, 0)`
      }

      if (progressBarWrapRef.current) {
        progressBarWrapRef.current.style.opacity = String(contentAlpha)
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${trackT.toFixed(3)})`
      }

      const nextInFocus = progress >= 0.14 && progress <= 0.9
      if (nextInFocus !== inFocusRef.current) {
        inFocusRef.current = nextInFocus
        setInFocus(nextInFocus)
      }
    }
```

### 6.4. `requestAnimationFrame` Scroll Tinglovchisi (`lines 316–361`)
```tsx
    function readRawProgress() {
      const runway = runwayRef.current
      const sticky = stickyRef.current
      if (!runway || !sticky) return 0
      const rect = runway.getBoundingClientRect()
      const maxTravel = Math.max(1, runway.offsetHeight - sticky.offsetHeight)
      return rect.top >= 0 ? 0 : clamp(-rect.top / maxTravel, 0, 1)
    }

    measureAnchor()
    applyProgress(readRawProgress())

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        applyProgress(readRawProgress())
      })
    }
```
