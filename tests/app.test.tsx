import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '../src/App'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom does not implement the Clipboard API; stub it so copy works in tests.
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn().mockResolvedValue(undefined),
  },
})

describe('CloseLoop app flow', () => {
  it('shows the no-match state for unrecognized notes instead of a silent fallback', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('Meeting notes'), { target: { value: 'A record that matches no sample scenario.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Generate follow-up' }))
    expect(screen.getByText('No meeting recognized')).toBeInTheDocument()
  })

  it('generates, confirms, and copies a follow-up brief', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Customer pilot kickoff/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Generate follow-up' }))

    // Confirm all tasks, then copy the brief.
    fireEvent.click(screen.getByRole('button', { name: 'Confirm all' }))
    fireEvent.click(screen.getByRole('button', { name: 'Copy meeting follow-up' }))

    expect(navigator.clipboard.writeText).toHaveBeenCalledTimes(1)
    const brief = (navigator.clipboard.writeText as ReturnType<typeof vi.fn>).mock.calls[0][0] as string
    expect(brief).toContain('Meeting follow-up')
    expect(brief).toContain('Prepare the onboarding flow and welcome email')
  })

  it('lets a confirmed task be unconfirmed and edited again', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Customer pilot kickoff/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Generate follow-up' }))
    fireEvent.click(screen.getByRole('button', { name: 'Confirm all' }))

    // Unconfirm the first task, then edit its title.
    fireEvent.click(screen.getAllByRole('button', { name: 'Unconfirm' })[0])
    const titleInput = screen.getByDisplayValue('Prepare the onboarding flow and welcome email')
    fireEvent.change(titleInput, { target: { value: 'Prepare the onboarding flow (updated)' } })
    expect(screen.getByDisplayValue('Prepare the onboarding flow (updated)')).toBeInTheDocument()
  })

  it('persists notes and confirmed tasks across a remount', () => {
    const first = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Customer pilot kickoff/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Generate follow-up' }))
    fireEvent.click(screen.getByRole('button', { name: 'Confirm all' }))
    first.unmount()

    // A fresh mount should restore the confirmed tasks from localStorage.
    render(<App />)
    expect(screen.getByText('Prepare the onboarding flow and welcome email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy meeting follow-up' })).toBeInTheDocument()
  })

  it('keeps notes and review when switching language', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Customer pilot kickoff/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Generate follow-up' }))

    // Switch to Chinese; the notes and generated review should remain.
    fireEvent.click(screen.getByRole('button', { name: '中' }))
    expect((screen.getByLabelText('会议记录') as HTMLTextAreaElement).value).toContain('Product weekly')
    expect(screen.getByText('确认下一步')).toBeInTheDocument()
  })
})
