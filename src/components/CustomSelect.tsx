import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

interface CustomSelectProps {
  id: string
  name: string
  value: string
  options: string[]
  onChange: (value: string) => void
}

export function CustomSelect({
  id,
  name,
  value,
  options,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(0, options.indexOf(value))
  )
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listboxId = useId()

  const activeIndex = Math.max(0, options.indexOf(value))

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  function openMenu(startIndex = activeIndex) {
    setHighlightedIndex(startIndex)
    setOpen(true)
  }

  function selectOption(option: string) {
    onChange(option)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) {
        openMenu(activeIndex)
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length)
      }
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        openMenu(activeIndex)
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length
        )
      }
      return
    }

    if (event.key === 'Home' && open) {
      event.preventDefault()
      setHighlightedIndex(0)
      return
    }

    if (event.key === 'End' && open) {
      event.preventDefault()
      setHighlightedIndex(options.length - 1)
      return
    }

    if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault()
      const chosen = options[highlightedIndex]
      if (chosen !== undefined) {
        selectOption(chosen)
      }
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? setOpen(false) : openMenu(activeIndex))}
        onKeyDown={handleTriggerKeyDown}
        className={`field-input tap-target w-full box-border flex items-center justify-between gap-3 bg-[var(--bg)] border rounded-[12px] px-[14px] py-3 text-left text-[var(--text)] font-[inherit] text-[16px] cursor-pointer transition-colors ${
          open
            ? 'border-[var(--accent)]'
            : 'border-[var(--border-strong)] hover:border-[var(--accent)]'
        }`}
      >
        <span className="truncate">{value}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`flex-none text-[var(--text-muted)] transition-transform duration-200 ${
            open ? 'rotate-180 text-[var(--accent-text)]' : ''
          }`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={id}
          style={{ boxShadow: 'var(--menu-shadow)' }}
          className="custom-select-menu absolute left-0 right-0 top-[calc(100%+6px)] z-40 m-0 p-1.5 list-none rounded-[16px] border border-[var(--border-strong)] bg-[var(--surface)] max-h-[340px] overflow-y-auto box-border"
        >
          {options.map((option, idx) => {
            const isSelected = option === value
            const isHighlighted = idx === highlightedIndex
            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  selectOption(option)
                }}
                className={`cursor-pointer flex items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-[15px] transition-colors ${
                  isSelected
                    ? 'bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-[var(--accent-text)] font-medium'
                    : isHighlighted
                      ? 'bg-[var(--bg-band)] text-[var(--text)]'
                      : 'text-[var(--text)]'
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="flex-none text-[var(--accent-text)]"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
