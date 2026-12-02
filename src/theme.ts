// CONSTANTS
export const XMB_COLOR_OPTIONS: XmbColorOption[] = [
  { id: 'carbon', label: 'Carbón', swatch: '#a1a1aa', wavePrimary: '#e4e4e7', waveSecondary: '#71717a' },
  { id: 'emerald', label: 'Esmeralda', swatch: '#34d399', wavePrimary: '#34d399', waveSecondary: '#059669' },
  { id: 'crimson', label: 'Carmesí', swatch: '#f43f5e', wavePrimary: '#fb7185', waveSecondary: '#e11d48' },
  { id: 'amber', label: 'Ámbar', swatch: '#f59e0b', wavePrimary: '#fbbf24', waveSecondary: '#d97706' },
]

export const DEFAULT_XMB_COLOR: XmbColorId = 'carbon' // Default classic PS3 carbon tone

// TYPES
export type XmbColorId = 'carbon' | 'emerald' | 'crimson' | 'amber'

export type XmbColorOption = {
  id: XmbColorId // Theme identifier applied to data-xmb
  label: string // Accessible display name for the color
  swatch: string // Preview dot color in the selector
  wavePrimary: string // Primary color for the upper wave ribbon
  waveSecondary: string // Secondary color for the lower wave ribbon
}
