/** Loading the plugin manager and parsing specs do not start a package operation. */
import { expect, it, vi } from 'vitest'
import { parseInstallSpec } from '@deepseek-ai/dsh-plugin-manager'
import { readProfileRegistry } from '../src/operations.ts'

const loaded = vi.hoisted(() => vi.fn())
vi.mock('execa', () => {
  loaded()
  return { execa: async () => ({ exitCode: 0, stdout: 'https://registry.example.org/' }) }
})

it('loads the subprocess library on the first registry command', async () => {
  expect(parseInstallSpec('example').kind).toBe('registry')
  expect(loaded).not.toHaveBeenCalled()
  expect(await readProfileRegistry('.', { timeoutMs: 1000 })).toBe('https://registry.example.org/')
  expect(loaded).toHaveBeenCalledOnce()
})
