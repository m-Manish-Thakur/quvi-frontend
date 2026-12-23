const SECTION_RULES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /^\/$/, label: 'Overview' },
  { pattern: /^\/agents\/[^/]+\/documents\/?$/, label: 'Knowledge base' },
  { pattern: /^\/agents\/[^/]+\/playground\/?$/, label: 'Playground' },
  { pattern: /^\/agents\/[^/]+\/conversations\/?$/, label: 'Conversations' },
  { pattern: /^\/agents\/[^/]+\/install\/?$/, label: 'Install' },
  { pattern: /^\/agents\/[^/]+\/?$/, label: 'Agent settings' },
  { pattern: /^\/agents\/?$/, label: 'Agents' },
  { pattern: /^\/overview\/?$/, label: 'Overview' },
  { pattern: /^\/settings\/?$/, label: 'Settings' },
]

export function getSectionLabel(pathname: string): string {
  return SECTION_RULES.find((rule) => rule.pattern.test(pathname))?.label ?? 'Overview'
}

export function getDocumentTitle(pathname: string): string {
  return `${getSectionLabel(pathname)} · Quvi`
}
