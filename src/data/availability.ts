export type AvailabilityStatus = 'open' | 'selective' | 'busy'

export type Localized = { sk: string; en: string }

export const availability = {
  status: 'selective' as AvailabilityStatus,
  headline: {
    sk: 'Aktuálne nie som dostupný okamžite — otvorený zaujímavým rolám',
    en: 'Not available immediately — open to the right roles',
  } satisfies Localized,
  workMode: {
    sk: 'Hybrid · Praha / remote · relokácia OK',
    en: 'Hybrid · Prague / remote · relocation OK',
  } satisfies Localized,
  detail: {
    sk: 'IBA.CZ a side projekty majú prioritu. Napíš, ak máš silnú full-stack / React príležitosť — ozvem sa podľa kapacity.',
    en: 'IBA.CZ and side projects come first. Reach out for a strong full-stack / React opportunity — I’ll respond as capacity allows.',
  } satisfies Localized,
}

export const availabilityTone: Record<AvailabilityStatus, { label: Localized }> = {
  open: {
    label: { sk: 'Dostupný', en: 'Available' },
  },
  selective: {
    label: { sk: 'Selektivne', en: 'Selective' },
  },
  busy: {
    label: { sk: 'Obsadený', en: 'Busy' },
  },
}
