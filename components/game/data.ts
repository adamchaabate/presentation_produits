import type { ComponentType } from 'react'
import {
  BarrierIcon,
  BrokenChainIcon,
  CoinsIcon,
  CrowdIcon,
  CrowdedMarketIcon,
  FlatLineIcon,
  GemIcon,
  GiftBoxIcon,
  PriceCutIcon,
  RocketLineIcon,
  TruckIcon,
  VaultCoinIcon,
} from './illustrations'

export type IconComponent = ComponentType<{ className?: string }>
export type ChallengeId = 'demand' | 'competition' | 'margin' | 'trend' | 'supply'

export type Choice = {
  id: string
  letter: string
  label: string
  caption: string
  color: string
  Icon: IconComponent
}

export type Challenge = {
  id: ChallengeId
  number: string
  criterion: string
  highlights: string[]
  accent: string
  question: string
  choices: Choice[]
  correct: string
  reveal: string
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'demand',
    number: '01',
    criterion: 'DEMAND',
    highlights: ['DEMAND'],
    accent: '#3ddc84',
    question: 'Quelle est la première chose à vérifier avant de choisir un produit ?',
    choices: [
      { id: 'a', letter: 'A', label: 'Un beau packaging', caption: 'Le contenant', color: '#9b7bff', Icon: GiftBoxIcon },
      { id: 'b', letter: 'B', label: 'Une demande réelle', caption: 'Le marché', color: '#3ddc84', Icon: CrowdIcon },
      { id: 'c', letter: 'C', label: 'Un prix élevé', caption: 'Le prix', color: '#ffb627', Icon: CoinsIcon },
    ],
    correct: 'b',
    reveal:
      'La DEMAND est le critère n°1. Sans demande, pas de ventes. Besoin ≠ désir : le besoin est réel, le désir est émotionnel. Un produit winner répond à un besoin réel avec une demande mesurable.',
  },
  {
    id: 'competition',
    number: '02',
    criterion: 'COMPETITION',
    highlights: ['COMPETITION'],
    accent: '#ff3b5c',
    question: 'Un produit est très demandé… mais 500 vendeurs le proposent déjà. Bon choix ?',
    choices: [
      { id: 'oui', letter: 'A', label: 'Oui', caption: 'Se lancer', color: '#ff3b5c', Icon: CrowdedMarketIcon },
      { id: 'non', letter: 'B', label: 'Non', caption: "S'abstenir", color: '#ffd3c9', Icon: BarrierIcon },
    ],
    correct: 'non',
    reveal:
      "C'est le piège ! La demande seule ne suffit pas. Si la COMPETITION est trop forte, vous vous battez sur le prix et les marges disparaissent. Un produit winner = demande réelle MAIS concurrence maîtrisable.",
  },
  {
    id: 'margin',
    number: '03',
    criterion: 'MARGIN',
    highlights: ['MARGE', 'Prix de vente – Coût – Frais = Profit'],
    accent: '#ffc21a',
    question: 'Pour vendre plus, faut-il toujours baisser le prix ?',
    choices: [
      { id: 'oui', letter: 'A', label: 'Oui', caption: 'Baisser', color: '#ffc21a', Icon: PriceCutIcon },
      { id: 'non', letter: 'B', label: 'Non', caption: 'Maintenir', color: '#ff8f4d', Icon: VaultCoinIcon },
    ],
    correct: 'non',
    reveal:
      'Non ! Baisser le prix tue la MARGE. Un produit winner doit avoir une marge saine : Prix de vente – Coût – Frais = Profit. Si la marge est trop faible, même avec beaucoup de ventes, vous perdez.',
  },
  {
    id: 'trend',
    number: '04',
    criterion: 'TREND',
    highlights: ['TREND'],
    accent: '#3ad1ff',
    question: "Deux produits : l'un stable depuis 5 ans, l'autre explose depuis 3 mois. Lequel choisir ?",
    choices: [
      { id: 'a', letter: 'A', label: 'Produit A — stable', caption: 'Depuis 5 ans', color: '#b8c4cf', Icon: FlatLineIcon },
      { id: 'b', letter: 'B', label: 'Produit B — explose', caption: 'Depuis 3 mois', color: '#3ad1ff', Icon: RocketLineIcon },
    ],
    correct: 'b',
    reveal:
      "Le TREND ! Un produit stable = sûr mais peu de croissance. Un produit en tendance = opportunité mais risque. Un produit winner est souvent en tendance montante, mais pas encore saturée. Lisez le trend avant qu'il ne soit trop tard.",
  },
  {
    id: 'supply',
    number: '05',
    criterion: 'SUPPLY',
    highlights: ['SUPPLY'],
    accent: '#ff7a1a',
    question: 'Le produit parfait existe… mais impossible à fabriquer ou à livrer. Winner ?',
    choices: [
      { id: 'oui', letter: 'A', label: 'Oui', caption: 'Lancer quand même', color: '#f2e6cf', Icon: GemIcon },
      { id: 'non', letter: 'B', label: 'Non', caption: 'Renoncer', color: '#ff7a1a', Icon: BrokenChainIcon },
    ],
    correct: 'non',
    reveal:
      "Non ! La SUPPLY est le dernier critère. Si vous ne pouvez pas produire, acheter ou livrer facilement, ce n'est pas un winner. Vérifiez la disponibilité, le coût d'approvisionnement et la logistique. Un produit winner doit être faisable.",
  },
]

export type ScoreItem = { name: string; color: string; def: string; Icon: IconComponent }

export const SCORE_ITEMS: ScoreItem[] = [
  { name: 'DEMAND', color: '#3ddc84', def: 'Un besoin réel, une demande mesurable.', Icon: CrowdIcon },
  { name: 'COMPETITION', color: '#ff3b5c', def: 'Une concurrence que vous pouvez affronter.', Icon: CrowdedMarketIcon },
  { name: 'MARGIN', color: '#ffc21a', def: 'Prix – Coût – Frais = un profit sain.', Icon: VaultCoinIcon },
  { name: 'TREND', color: '#3ad1ff', def: 'Une tendance montante, pas encore saturée.', Icon: RocketLineIcon },
  { name: 'SUPPLY', color: '#ff7a1a', def: "Produire, acheter, livrer : c'est faisable.", Icon: TruckIcon },
]

export const HOOK_ACCENT = '#10b981'
export const SCORECARD_ACCENT = '#f2ede4'

export const SCREEN_ACCENTS = [
  HOOK_ACCENT,
  ...CHALLENGES.map((c) => c.accent),
  SCORECARD_ACCENT,
  HOOK_ACCENT,
  '#10b981',
]

export const SCREEN_LABELS = [
  'Briefing',
  ...CHALLENGES.map((c) => `Challenge ${c.number}`),
  'Débrief — Les 5 critères',
  'Fin de mission',
  'Clôture',
]

export const TOTAL_SCREENS = SCREEN_ACCENTS.length
