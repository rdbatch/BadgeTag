import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { AuthProvider } from '../auth'
import { PrivacyPage } from './PrivacyPage'

function renderPrivacyPage(initialEntries: string[], initialIndex: number) {
  const router = createMemoryRouter(
    [
      { path: '/', element: <div>Landing page</div> },
      { path: '/edit', element: <div>Edit page</div> },
      { path: '/privacy', element: <PrivacyPage /> },
    ],
    { initialEntries, initialIndex },
  )
  return render(
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>,
  )
}

describe('PrivacyPage', () => {
  afterEach(() => {
    localStorage.clear()
    vi.unstubAllGlobals()
  })

  it('renders the policy with its rights section', () => {
    renderPrivacyPage(['/privacy'], 0)
    expect(screen.getByTestId('privacy-page')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '11. Your rights' })).toBeInTheDocument()
  })

  it('states that only transactional email is sent', () => {
    renderPrivacyPage(['/privacy'], 0)
    expect(screen.getByText(/We do not send marketing email or newsletters/)).toBeInTheDocument()
  })

  it('navigates back to the previous page in history when Back is clicked', async () => {
    renderPrivacyPage(['/edit', '/privacy'], 1)

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    await waitFor(() => {
      expect(screen.getByText('Edit page')).toBeInTheDocument()
    })
  })
})
