import { TaxConfig, CountryCode } from '@/types'

export const TAX_CONFIGS: Record<CountryCode, TaxConfig> = {
  // ─── INDIA ────────────────────────────────────────────────────────────────
  // New Tax Regime 2025-26; standard deduction ₹75,000 modelled as personalAllowance
  IN: {
    year: 2025,
    currency: 'INR',
    personalAllowance: 75000,
    brackets: [
      { min: 0,       max: 300000,            rate: 0,    label: 'Nil' },
      { min: 300001,  max: 700000,            rate: 0.05, label: '5%' },
      { min: 700001,  max: 1000000,           rate: 0.10, label: '10%' },
      { min: 1000001, max: 1200000,           rate: 0.15, label: '15%' },
      { min: 1200001, max: 1500000,           rate: 0.20, label: '20%' },
      { min: 1500001, max: Number.MAX_SAFE_INTEGER, rate: 0.30, label: '30%' },
    ],
  },

  // ─── UNITED KINGDOM ───────────────────────────────────────────────────────
  // 2025/2026 tax year
  UK: {
    year: 2025,
    currency: 'GBP',
    personalAllowance: 12570,
    brackets: [
      { min: 0,      max: 12570,             rate: 0,    label: 'Personal Allowance' },
      { min: 12571,  max: 50270,             rate: 0.20, label: 'Basic Rate' },
      { min: 50271,  max: 125140,            rate: 0.40, label: 'Higher Rate' },
      { min: 125141, max: Number.MAX_SAFE_INTEGER, rate: 0.45, label: 'Additional Rate' },
    ],
    socialSecurity: {
      name: 'National Insurance Class 1',
      threshold: 12570,
      rate: 0.08,
      upperThreshold: 50270,
      upperRate: 0.02,
    },
  },

  // ─── UNITED STATES ────────────────────────────────────────────────────────
  // 2025, Single filer; personalAllowance = standard deduction ($14,600)
  // Brackets apply to taxable income (gross − allowance)
  US: {
    year: 2025,
    currency: 'USD',
    personalAllowance: 14600,
    brackets: [
      { min: 0,      max: 11925,             rate: 0.10, label: '10%' },
      { min: 11926,  max: 48475,             rate: 0.12, label: '12%' },
      { min: 48476,  max: 103350,            rate: 0.22, label: '22%' },
      { min: 103351, max: 197300,            rate: 0.24, label: '24%' },
      { min: 197301, max: 250525,            rate: 0.32, label: '32%' },
      { min: 250526, max: 626350,            rate: 0.35, label: '35%' },
      { min: 626351, max: Number.MAX_SAFE_INTEGER, rate: 0.37, label: '37%' },
    ],
  },

  // ─── CANADA ───────────────────────────────────────────────────────────────
  // 2025 Federal + Ontario provincial; BPA $15,705
  CA: {
    year: 2025,
    currency: 'CAD',
    personalAllowance: 15705,
    brackets: [
      // Combined federal + Ontario rates (additive)
      { min: 0,      max: 51446,             rate: 0.2005, label: 'Federal 15% + ON 5.05%' },
      { min: 51447,  max: 57375,             rate: 0.2415, label: 'Federal 15% + ON 9.15%' },
      { min: 57376,  max: 102894,            rate: 0.2615, label: 'Federal 20.5% + ON 9.15%' },
      { min: 102895, max: 114750,            rate: 0.3716, label: 'Federal 20.5% + ON 11.16%' },
      { min: 114751, max: 150000,            rate: 0.3716, label: 'Federal 26% + ON 11.16%' },
      { min: 150001, max: 158519,            rate: 0.3816, label: 'Federal 26% + ON 12.16%' },
      { min: 158520, max: 220000,            rate: 0.4116, label: 'Federal 29% + ON 12.16%' },
      { min: 220001, max: Number.MAX_SAFE_INTEGER, rate: 0.4616, label: 'Federal 33% + ON 13.16%' },
    ],
    socialSecurity: {
      name: 'CPP (Canada Pension Plan)',
      threshold: 3500,
      rate: 0.0595,
      upperThreshold: 68500,
    },
  },

  // ─── AUSTRALIA ────────────────────────────────────────────────────────────
  // 2024-25 / 2025 income year (Stage 3 cuts in effect)
  AU: {
    year: 2025,
    currency: 'AUD',
    personalAllowance: 18200,
    brackets: [
      { min: 0,      max: 18200,             rate: 0,     label: 'Tax Free Threshold' },
      { min: 18201,  max: 45000,             rate: 0.19,  label: '19%' },
      { min: 45001,  max: 120000,            rate: 0.325, label: '32.5%' },
      { min: 120001, max: 180000,            rate: 0.37,  label: '37%' },
      { min: 180001, max: Number.MAX_SAFE_INTEGER, rate: 0.45, label: '45%' },
    ],
    additionalLevies: [
      { name: 'Medicare Levy', rate: 0.02, threshold: 26000 },
    ],
  },

  // ─── GERMANY ──────────────────────────────────────────────────────────────
  // 2025; progressive "zone" formula approximated as stepped brackets
  DE: {
    year: 2025,
    currency: 'EUR',
    personalAllowance: 11784,
    brackets: [
      { min: 0,      max: 11784,             rate: 0,    label: 'Grundfreibetrag' },
      { min: 11785,  max: 17005,             rate: 0.14, label: 'Zone 1 (14%)' },
      { min: 17006,  max: 66760,             rate: 0.32, label: 'Zone 2 (mid ~32%)' },
      { min: 66761,  max: 277825,            rate: 0.42, label: 'Zone 3 (42%)' },
      { min: 277826, max: Number.MAX_SAFE_INTEGER, rate: 0.45, label: 'Zone 4 (45% Reichensteuer)' },
    ],
    socialSecurity: {
      name: 'Social Insurance (employee share)',
      threshold: 0,
      rate: 0.202,
      upperThreshold: 96600,
      upperRate: 0,
    },
    additionalLevies: [
      { name: 'Solidarity Surcharge (Soli)', rate: 0.015 },
    ],
  },

  // ─── NETHERLANDS ──────────────────────────────────────────────────────────
  // 2025 Box 1 (work & home); social premiums included in brackets
  NL: {
    year: 2025,
    currency: 'EUR',
    personalAllowance: 0,
    brackets: [
      { min: 0,      max: 76816,             rate: 0.3697, label: 'Box 1 lower rate (incl. social premiums)' },
      { min: 76817,  max: Number.MAX_SAFE_INTEGER, rate: 0.495, label: 'Box 1 upper rate' },
    ],
  },

  // ─── IRELAND ──────────────────────────────────────────────────────────────
  // 2025; tax credits handled outside allowance model
  IE: {
    year: 2025,
    currency: 'EUR',
    personalAllowance: 0,
    brackets: [
      { min: 0,     max: 44000,             rate: 0.20, label: 'Standard Rate' },
      { min: 44001, max: Number.MAX_SAFE_INTEGER, rate: 0.40, label: 'Higher Rate' },
    ],
    socialSecurity: {
      name: 'PRSI (Pay Related Social Insurance)',
      threshold: 0,
      rate: 0.04,
    },
    additionalLevies: [
      { name: 'USC (Universal Social Charge)', rate: 0.04 },
    ],
  },

  // ─── FRANCE ───────────────────────────────────────────────────────────────
  // 2025 income tax scale (barème)
  FR: {
    year: 2025,
    currency: 'EUR',
    personalAllowance: 10777,
    brackets: [
      { min: 0,      max: 10777,             rate: 0,    label: 'Tranche 0%' },
      { min: 10778,  max: 27478,             rate: 0.11, label: 'Tranche 11%' },
      { min: 27479,  max: 78570,             rate: 0.30, label: 'Tranche 30%' },
      { min: 78571,  max: 168994,            rate: 0.41, label: 'Tranche 41%' },
      { min: 168995, max: Number.MAX_SAFE_INTEGER, rate: 0.45, label: 'Tranche 45%' },
    ],
    socialSecurity: {
      name: 'Cotisations salariales (employee social charges)',
      threshold: 0,
      rate: 0.22,
    },
  },

  // ─── SWEDEN ───────────────────────────────────────────────────────────────
  // 2025; municipal (kommunalskatt) ~32% + state (statlig) 20% above threshold
  SE: {
    year: 2025,
    currency: 'SEK',
    personalAllowance: 0,
    brackets: [
      { min: 0,      max: 614000,            rate: 0.32, label: 'Municipal Tax' },
      { min: 614001, max: Number.MAX_SAFE_INTEGER, rate: 0.52, label: 'Municipal + State Tax' },
    ],
    socialSecurity: {
      name: 'Employee Pension Contribution',
      threshold: 0,
      rate: 0.07,
    },
  },

  // ─── SWITZERLAND ──────────────────────────────────────────────────────────
  // 2025 federal + Zurich canton combined approximate rates
  CH: {
    year: 2025,
    currency: 'CHF',
    personalAllowance: 0,
    brackets: [
      { min: 0,       max: 14500,            rate: 0,    label: '0%' },
      { min: 14501,   max: 31600,            rate: 0.05, label: '5%' },
      { min: 31601,   max: 41400,            rate: 0.08, label: '8%' },
      { min: 41401,   max: 55200,            rate: 0.10, label: '10%' },
      { min: 55201,   max: 72500,            rate: 0.13, label: '13%' },
      { min: 72501,   max: 79000,            rate: 0.16, label: '16%' },
      { min: 79001,   max: 103600,           rate: 0.22, label: '22%' },
      { min: 103601,  max: 134600,           rate: 0.25, label: '25%' },
      { min: 134601,  max: Number.MAX_SAFE_INTEGER, rate: 0.28, label: '28%' },
    ],
    socialSecurity: {
      name: 'AHV/IV/EO (employee share)',
      threshold: 0,
      rate: 0.065,
    },
  },

  // ─── UNITED ARAB EMIRATES ─────────────────────────────────────────────────
  // No personal income tax
  AE: {
    year: 2025,
    currency: 'AED',
    personalAllowance: 0,
    brackets: [
      { min: 0, max: Number.MAX_SAFE_INTEGER, rate: 0, label: 'No Income Tax' },
    ],
  },

  // ─── SINGAPORE ────────────────────────────────────────────────────────────
  // YA 2025 (income year 2024); resident rates
  SG: {
    year: 2025,
    currency: 'SGD',
    personalAllowance: 0,
    brackets: [
      { min: 0,      max: 20000,             rate: 0,     label: '0%' },
      { min: 20001,  max: 30000,             rate: 0.02,  label: '2%' },
      { min: 30001,  max: 40000,             rate: 0.035, label: '3.5%' },
      { min: 40001,  max: 80000,             rate: 0.07,  label: '7%' },
      { min: 80001,  max: 120000,            rate: 0.115, label: '11.5%' },
      { min: 120001, max: 160000,            rate: 0.15,  label: '15%' },
      { min: 160001, max: 200000,            rate: 0.18,  label: '18%' },
      { min: 200001, max: 240000,            rate: 0.19,  label: '19%' },
      { min: 240001, max: 280000,            rate: 0.195, label: '19.5%' },
      { min: 280001, max: 320000,            rate: 0.20,  label: '20%' },
      { min: 320001, max: Number.MAX_SAFE_INTEGER, rate: 0.22, label: '22%' },
    ],
    socialSecurity: {
      name: 'CPF (Central Provident Fund) – employee',
      threshold: 0,
      rate: 0.20,
      upperThreshold: 102000,
    },
  },

  // ─── NIGERIA ──────────────────────────────────────────────────────────────
  // 2025 PAYE; personal relief ₦200,000 + 20% of gross (capped) — modelled as flat allowance
  NG: {
    year: 2025,
    currency: 'NGN',
    personalAllowance: 200000,
    brackets: [
      { min: 0,       max: 300000,           rate: 0.07, label: '7%' },
      { min: 300001,  max: 600000,           rate: 0.11, label: '11%' },
      { min: 600001,  max: 1100000,          rate: 0.15, label: '15%' },
      { min: 1100001, max: 1600000,          rate: 0.19, label: '19%' },
      { min: 1600001, max: 3200000,          rate: 0.21, label: '21%' },
      { min: 3200001, max: Number.MAX_SAFE_INTEGER, rate: 0.24, label: '24%' },
    ],
    socialSecurity: {
      name: 'Pension (employee)',
      threshold: 0,
      rate: 0.08,
    },
  },

  // ─── KENYA ────────────────────────────────────────────────────────────────
  // 2025 PAYE
  KE: {
    year: 2025,
    currency: 'KES',
    personalAllowance: 0,
    brackets: [
      { min: 0,      max: 288000,            rate: 0.10, label: '10%' },
      { min: 288001, max: 388000,            rate: 0.25, label: '25%' },
      { min: 388001, max: Number.MAX_SAFE_INTEGER, rate: 0.30, label: '30%' },
    ],
    socialSecurity: {
      name: 'NSSF (National Social Security Fund)',
      threshold: 0,
      rate: 0.06,
      upperThreshold: 36000,
    },
    additionalLevies: [
      { name: 'NHIF / Health Levy', rate: 0.0275, threshold: 0 },
    ],
  },

  // ─── PHILIPPINES ──────────────────────────────────────────────────────────
  // 2025 TRAIN Law annual brackets
  PH: {
    year: 2025,
    currency: 'PHP',
    personalAllowance: 0,
    brackets: [
      { min: 0,        max: 250000,          rate: 0,    label: '0%' },
      { min: 250001,   max: 400000,          rate: 0.15, label: '15%' },
      { min: 400001,   max: 800000,          rate: 0.20, label: '20%' },
      { min: 800001,   max: 2000000,         rate: 0.25, label: '25%' },
      { min: 2000001,  max: 8000000,         rate: 0.30, label: '30%' },
      { min: 8000001,  max: Number.MAX_SAFE_INTEGER, rate: 0.35, label: '35%' },
    ],
    socialSecurity: {
      name: 'SSS (Social Security System) – employee',
      threshold: 0,
      rate: 0.045,
      upperThreshold: 420000, // ₱35,000/mo × 12
    },
  },

  // ─── BRAZIL ───────────────────────────────────────────────────────────────
  // 2025 IRPF (annual brackets); INSS modelled as flat rate
  BR: {
    year: 2025,
    currency: 'BRL',
    personalAllowance: 28559.70,
    brackets: [
      { min: 0,         max: 28559.70,       rate: 0,     label: 'Isento' },
      { min: 28559.71,  max: 42750,          rate: 0.075, label: '7.5%' },
      { min: 42750.01,  max: 57022.80,       rate: 0.15,  label: '15%' },
      { min: 57022.81,  max: 85530,          rate: 0.225, label: '22.5%' },
      { min: 85530.01,  max: Number.MAX_SAFE_INTEGER, rate: 0.275, label: '27.5%' },
    ],
    socialSecurity: {
      name: 'INSS (employee)',
      threshold: 0,
      rate: 0.09,
      upperThreshold: 90853,
    },
  },

  // ─── COLOMBIA ─────────────────────────────────────────────────────────────
  // 2025; 1 UVT = COP 49,799; brackets converted to COP
  CO: {
    year: 2025,
    currency: 'COP',
    personalAllowance: 54280910, // 1,090 UVT exempt threshold
    brackets: [
      { min: 0,           max: 54280910,     rate: 0,    label: '0% (up to 1,090 UVT)' },
      { min: 54280911,    max: 84658300,     rate: 0.19, label: '19% (1,090–1,700 UVT)' },
      { min: 84658301,    max: 204176900,    rate: 0.28, label: '28% (1,700–4,100 UVT)' },
      { min: 204176901,   max: 431853330,    rate: 0.33, label: '33% (4,100–8,670 UVT)' },
      { min: 431853331,   max: 944876300,    rate: 0.35, label: '35% (8,670–18,970 UVT)' },
      { min: 944876301,   max: Number.MAX_SAFE_INTEGER, rate: 0.39, label: '39% (18,970+ UVT)' },
    ],
    socialSecurity: {
      name: 'Salud + Pensión (employee)',
      threshold: 0,
      rate: 0.08, // 4% health + 4% pension
    },
  },

  // ─── ROMANIA ──────────────────────────────────────────────────────────────
  // 2025; flat 10% PIT; CAS 25% + CASS 10% employee contributions
  RO: {
    year: 2025,
    currency: 'RON',
    personalAllowance: 0,
    brackets: [
      { min: 0, max: Number.MAX_SAFE_INTEGER, rate: 0.10, label: 'Flat 10%' },
    ],
    socialSecurity: {
      name: 'CAS + CASS (employee)',
      threshold: 0,
      rate: 0.35, // CAS 25% + CASS 10%
    },
  },

  // ─── POLAND ───────────────────────────────────────────────────────────────
  // 2025 Polish Deal; kwota wolna PLN 30,000
  PL: {
    year: 2025,
    currency: 'PLN',
    personalAllowance: 30000,
    brackets: [
      { min: 0,      max: 120000,            rate: 0.12, label: '12%' },
      { min: 120001, max: Number.MAX_SAFE_INTEGER, rate: 0.32, label: '32%' },
    ],
    socialSecurity: {
      name: 'ZUS (employee social contributions)',
      threshold: 0,
      rate: 0.1371,
    },
    additionalLevies: [
      { name: 'Health Contribution (składka zdrowotna)', rate: 0.09 },
    ],
  },

  // ─── PAKISTAN ─────────────────────────────────────────────────────────────
  // FY 2024-25 salaried individual brackets
  PK: {
    year: 2025,
    currency: 'PKR',
    personalAllowance: 600000,
    brackets: [
      { min: 0,       max: 600000,           rate: 0,    label: '0%' },
      { min: 600001,  max: 1200000,          rate: 0.05, label: '5%' },
      { min: 1200001, max: 2200000,          rate: 0.15, label: '15%' },
      { min: 2200001, max: 3200000,          rate: 0.25, label: '25%' },
      { min: 3200001, max: 4100000,          rate: 0.30, label: '30%' },
      { min: 4100001, max: Number.MAX_SAFE_INTEGER, rate: 0.35, label: '35%' },
    ],
  },

  // ─── BANGLADESH ───────────────────────────────────────────────────────────
  // FY 2024-25; basic exemption BDT 350,000 (single individual)
  BD: {
    year: 2025,
    currency: 'BDT',
    personalAllowance: 350000,
    brackets: [
      { min: 0,       max: 350000,           rate: 0,    label: '0%' },
      { min: 350001,  max: 450000,           rate: 0.05, label: '5%' },
      { min: 450001,  max: 750000,           rate: 0.10, label: '10%' },
      { min: 750001,  max: 1150000,          rate: 0.15, label: '15%' },
      { min: 1150001, max: 1650000,          rate: 0.20, label: '20%' },
      { min: 1650001, max: Number.MAX_SAFE_INTEGER, rate: 0.25, label: '25%' },
    ],
  },

  // ─── EGYPT ────────────────────────────────────────────────────────────────
  // 2025 income tax; personal exemption EGP 20,000
  EG: {
    year: 2025,
    currency: 'EGP',
    personalAllowance: 20000,
    brackets: [
      { min: 0,      max: 40000,             rate: 0,     label: '0%' },
      { min: 40001,  max: 55000,             rate: 0.10,  label: '10%' },
      { min: 55001,  max: 70000,             rate: 0.15,  label: '15%' },
      { min: 70001,  max: 200000,            rate: 0.20,  label: '20%' },
      { min: 200001, max: 400000,            rate: 0.225, label: '22.5%' },
      { min: 400001, max: Number.MAX_SAFE_INTEGER, rate: 0.25, label: '25%' },
    ],
    socialSecurity: {
      name: 'Social Insurance (employee)',
      threshold: 0,
      rate: 0.11,
    },
  },

  // ─── INDONESIA ────────────────────────────────────────────────────────────
  // 2025 PPh 21; PTKP (non-taxable income threshold) IDR 54,000,000 for single
  ID: {
    year: 2025,
    currency: 'IDR',
    personalAllowance: 54000000,
    brackets: [
      { min: 0,            max: 60000000,    rate: 0.05, label: '5%' },
      { min: 60000001,     max: 250000000,   rate: 0.15, label: '15%' },
      { min: 250000001,    max: 500000000,   rate: 0.25, label: '25%' },
      { min: 500000001,    max: 5000000000,  rate: 0.30, label: '30%' },
      { min: 5000000001,   max: Number.MAX_SAFE_INTEGER, rate: 0.35, label: '35%' },
    ],
    socialSecurity: {
      name: 'BPJS Ketenagakerjaan + BPJS Kesehatan (employee)',
      threshold: 0,
      rate: 0.02,
    },
  },
}
