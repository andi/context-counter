import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Ctx } from '../types'

const ctx = atom({ plugin: 'context-counter', key: 'ctx' } as const, null)

const k = (n: number) =>
  n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const { context } = await $.session.usage()
    const v: Ctx = { tokens: context.tokens, window: context.window, percent: context.percent }
    await update($, ctx, () => v)
    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    const { tokens, window, percent } = e.context
    const v: Ctx = { tokens, window, percent }
    await update($, ctx, () => v)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    // The terminal already shows the context usage in its status line.
    if (e.surface === 'terminal' || e.props.hasSurvey) return next(e)
    const c = await read($, ctx)

    const { Box, Text } = $.ui.resolve(e)
    const pct = c?.percent ?? 0
    const color = pct >= 80 ? 'error' : pct >= 60 ? 'warning' : 'success'
    const label = c ? `Context ${pct}% · ${k(c.tokens ?? 0)} / ${k(c.window)}` : 'Context –'
    const filled = Math.round(pct / 10)
    const bar = '▰'.repeat(filled) + '▱'.repeat(10 - filled)

    return (
      <Box flexDirection="row" gap="xs">
        <Text dimColor size="footnote">{label}</Text>
        <Text color={color} size="footnote">{bar}</Text>
      </Box>
    )
  })
}
