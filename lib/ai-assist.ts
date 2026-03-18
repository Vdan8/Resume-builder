export async function rewriteBullet(
  bullet: string,
  role: string,
  company: string
): Promise<string> {
  const res = await fetch('/api/ai/rewrite-bullet', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bullet, role, company }),
  })
  if (!res.ok) {
    const data = await res.json()
    if (data.error === 'pro_required') throw new Error('pro_required')
    throw new Error('AI unavailable')
  }
  const data = await res.json()
  return data.result
}

export async function generateSummary(params: {
  country: string
  latestRole: string
  latestCompany: string
  yearsExp: number
  topSkills: string[]
  careerSummary: string
}): Promise<string> {
  const res = await fetch('/api/ai/generate-summary', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  if (!res.ok) {
    const data = await res.json()
    if (data.error === 'pro_required') throw new Error('pro_required')
    throw new Error('AI unavailable')
  }
  const data = await res.json()
  return data.result
}

export async function suggestSkills(params: {
  roles: string[]
  existingSkills: string[]
}): Promise<string[]> {
  const res = await fetch('/api/ai/suggest-skills', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  if (!res.ok) {
    const data = await res.json()
    if (data.error === 'pro_required') throw new Error('pro_required')
    throw new Error('AI unavailable')
  }
  const data = await res.json()
  return data.result
}
