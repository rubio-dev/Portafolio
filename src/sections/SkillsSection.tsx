import { useCallback, useLayoutEffect, useRef, useState } from 'react' // Section refs, dialog lifecycle, and selection state
import type { CSSProperties } from 'react' // Typing for inline CSS custom properties

import { animateDialogIn, animateDialogOut, useEnterAnimation } from '../animations.ts' // Section entrance and modal motion
import { localize, useLanguage } from '../i18n/language.ts' // Active language and localized names
import { GENERAL_SKILLS, PRACTICAL_SKILLS } from '../skills.ts' // Skill groups shown in each bento card
import type { SkillItem } from '../skills.ts' // Skill card data shape

// TYPES
type SelectedSkill = {
  skill: SkillItem // Technology shown in the dialog
  groupTitle: string // Group the technology belongs to, shown as a badge
}

// FUNCTIONS
// Logo path and tints travel as CSS variables consumed by the .logo-mark rules
function getLogoStyle(skill: SkillItem): CSSProperties {
  return {
    '--logo-url': `url(${skill.image})`,
    '--logo-tint': skill.color ?? 'var(--accent)',
  } as CSSProperties
}

// COMPONENTS
// Button card with a monochrome XMB-style logo; opens the technology details on click
function SkillCard({ skill, onSelect }: { skill: SkillItem; onSelect: () => void }) {
  const { language } = useLanguage()

  return (
    <button
      type="button"
      data-enter-item
      aria-haspopup="dialog"
      onClick={onSelect}
      className="logo-card flex cursor-pointer flex-col items-center justify-between gap-3 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-2 py-4 transition sm:px-3 sm:py-5-[translate,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      style={getLogoStyle(skill)}
    >
      <span className="flex h-10 w-10 items-center justify-center">
        <span aria-hidden="true" className="logo-mark h-9 w-9" />
      </span>
      <span className="logo-caption text-center text-xs leading-snug font-semibold text-balance text-[var(--text-secondary)] transition-colors duration-300 ease-smooth sm:text-sm">
        {localize(skill.name, language)}
      </span>
    </button>
  )
}

// Animated modal explaining one technology; closes with the X button, Escape, or a click outside the panel
function SkillDialog({ selected, onClosed }: { selected: SelectedSkill; onClosed: () => void }) {
  const { language, messages } = useLanguage()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosingRef = useRef(false)
  const { skill, groupTitle } = selected

  // Open as a modal before the first paint so the entrance starts from its hidden state
  useLayoutEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    // Guard against double opening when React re-runs effects in development
    if (!dialog.open) {
      dialog.showModal()
    }

    animateDialogIn(dialog)

    return () => {
      if (dialog.open) {
        dialog.close()
      }
    }
  }, [])

  // Play the exit, then close natively (focus returns to the card) and unmount
  const requestClose = useCallback(async () => {
    const dialog = dialogRef.current

    if (!dialog || isClosingRef.current) {
      return
    }

    isClosingRef.current = true
    await animateDialogOut(dialog)
    dialog.close()
    onClosed()
  }, [onClosed])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="skill-dialog-title"
      aria-describedby="skill-dialog-description"
      onCancel={(event) => {
        // Escape: run the exit animation instead of closing instantly
        event.preventDefault()
        void requestClose()
      }}
      className="skill-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0"
    >
      <div
        data-dialog-overlay
        aria-hidden="true"
        onClick={() => void requestClose()}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="pointer-events-none relative flex h-full items-center justify-center p-4">
        <div
          data-dialog-panel
          className="pointer-events-auto relative w-full max-w-md space-y-4 rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
          style={{
            ...getLogoStyle(skill),
            '--logo-color': skill.color ?? 'var(--accent)',
            backgroundColor: 'var(--bg-rail)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          } as CSSProperties}
        >
          <button
            type="button"
            aria-label={messages.skills.closeDetails}
            onClick={() => void requestClose()}
            className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors duration-300 ease-smooth hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <span data-dialog-item aria-hidden="true" className="logo-mark h-14 w-14" />

          <span
            data-dialog-item
            className="inline-block rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display text-xs font-semibold text-[var(--accent)]"
          >
            {groupTitle}
          </span>

          <h3 data-dialog-item id="skill-dialog-title" className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {localize(skill.name, language)}
          </h3>

          <p data-dialog-item id="skill-dialog-description" className="leading-relaxed text-[var(--text-secondary)]">
            {localize(skill.description, language)}
          </p>
        </div>
      </div>
    </dialog>
  )
}

// Bento container for a skill group with an item count badge
function SkillGroup({
  title,
  skills,
  onSelect,
}: {
  title: string
  skills: SkillItem[]
  onSelect: (selected: SelectedSkill) => void
}) {
  return (
    <div
      data-enter
      className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-main)] pb-4">
        <h3 className="text-xl font-bold text-[var(--text-primary)]">{title}</h3>
        <span className="rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display text-xs font-semibold text-[var(--accent)]">
          {skills.length}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 md:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard
            key={localize(skill.name, 'es')}
            skill={skill}
            onSelect={() => onSelect({ skill, groupTitle: title })}
          />
        ))}
      </div>
    </div>
  )
}

// ENTRY POINT
// Technical skills view grouped by proficiency level, with a details dialog per technology
export function SkillsSection() {
  const { messages } = useLanguage()
  const [selected, setSelected] = useState<SelectedSkill | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  const closeDialog = useCallback(() => setSelected(null), [])

  return (
    <section ref={sectionRef} id="skills" className="space-y-6">
      <div
        data-enter
        className="space-y-2 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {messages.skills.title}
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          {messages.skills.description}
        </p>
        <p className="text-sm text-[var(--text-muted)]">{messages.skills.hint}</p>
      </div>

      <SkillGroup title={messages.skills.practicalTitle} skills={PRACTICAL_SKILLS} onSelect={setSelected} />
      <SkillGroup title={messages.skills.generalTitle} skills={GENERAL_SKILLS} onSelect={setSelected} />

      {selected && <SkillDialog selected={selected} onClosed={closeDialog} />}
    </section>
  )
}
