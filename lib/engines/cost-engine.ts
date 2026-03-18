import { City, LifestyleTier, FamilySize, MonthlyCosts } from '@/types'

const LIFESTYLE_TIERS = {
  frugal: { groceriesMultiplier: 0.8, transportMultiplier: 1.0, diningMultiplier: 4 },
  comfortable: { groceriesMultiplier: 1.0, transportMultiplier: 1.0, diningMultiplier: 10 },
  premium: { groceriesMultiplier: 1.3, transportMultiplier: 1.5, diningMultiplier: 20 },
}

const FAMILY_MULTIPLIERS = {
  single: { groceries: 1.0, utilities: 1.0, healthcare: 1.0, dining: 1.0 },
  couple: { groceries: 1.7, utilities: 1.2, healthcare: 2.0, dining: 2.0 },
  family: { groceries: 2.8, utilities: 1.5, healthcare: 3.5, dining: 2.5 },
}

const DISCRETIONARY_BASE = {
  frugal: 0.05,      // 5% of rent as discretionary
  comfortable: 0.15,
  premium: 0.30,
}

function calculateDiscretionary(
  city: City,
  lifestyle: LifestyleTier,
  familySize: FamilySize
): number {
  const tier = LIFESTYLE_TIERS[lifestyle]
  const multiplier = FAMILY_MULTIPLIERS[familySize]
  const rent =
    familySize === 'single' || familySize === 'couple'
      ? (lifestyle === 'premium'
          ? city.costs.rentOneBed.center
          : city.costs.rentOneBed.outside)
      : (lifestyle === 'premium'
          ? city.costs.rentTwoBed.center
          : city.costs.rentTwoBed.outside)

  const baseDiscretionary =
    (city.costs.diningOut * tier.diningMultiplier * multiplier.dining) * DISCRETIONARY_BASE[lifestyle]

  return Math.max(rent * DISCRETIONARY_BASE[lifestyle], baseDiscretionary)
}

export function calculateMonthlyCosts(
  city: City,
  lifestyle: LifestyleTier,
  familySize: FamilySize
): MonthlyCosts {
  const multiplier = FAMILY_MULTIPLIERS[familySize]
  const tier = LIFESTYLE_TIERS[lifestyle]

  const rent =
    familySize === 'single' || familySize === 'couple'
      ? (lifestyle === 'premium'
          ? city.costs.rentOneBed.center
          : city.costs.rentOneBed.outside)
      : (lifestyle === 'premium'
          ? city.costs.rentTwoBed.center
          : city.costs.rentTwoBed.outside)

  const groceries = city.costs.groceries * multiplier.groceries * tier.groceriesMultiplier
  const transport = city.costs.transport * tier.transportMultiplier
  const utilities = city.costs.utilities * multiplier.utilities
  const internet = city.costs.internet
  const diningOut = city.costs.diningOut * tier.diningMultiplier * multiplier.dining
  const healthcare = city.publicHealthcare ? 0 : city.costs.healthcare * multiplier.healthcare
  const gym = lifestyle === 'frugal' ? 0 : city.costs.gym
  const discretionary = calculateDiscretionary(city, lifestyle, familySize)

  const total =
    rent +
    groceries +
    transport +
    utilities +
    internet +
    diningOut +
    healthcare +
    gym +
    discretionary

  return {
    rent,
    groceries,
    transport,
    utilities,
    internet,
    diningOut,
    healthcare,
    gym,
    discretionary,
    total,
  }
}
