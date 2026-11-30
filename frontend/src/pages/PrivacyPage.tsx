import { useNavigate } from 'react-router'
import { useAuth } from '../auth'
import { themes, getCachedProfileTheme, getCustomThemeStyle } from '../constants/themes'
import { useColorScheme } from '../hooks/useColorScheme'
import { ArrowLeftIcon } from '../components/SocialIcons'
import { ColorSchemeToggle } from '../components/ColorSchemeToggle'
import type { ThemeId } from '../types/profile'

export function PrivacyPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { colorScheme, toggleColorScheme } = useColorScheme()

  const cached = isAuthenticated ? getCachedProfileTheme() : null
  const activeThemeId: ThemeId = cached ? cached.theme : colorScheme
  const activeTheme = themes[activeThemeId]
  const customThemeStyle = cached ? getCustomThemeStyle(cached) : undefined

  return (
    <main
      className={`relative min-h-screen px-4 py-8 transition-colors duration-300 ${activeTheme.bg}`}
      style={customThemeStyle}
      data-testid="privacy-page"
    >
      {!isAuthenticated && (
        <div className="absolute top-4 right-4">
          <ColorSchemeToggle
            colorScheme={colorScheme}
            onToggle={toggleColorScheme}
            className={activeTheme.textMuted}
          />
        </div>
      )}

      <div className={`mx-auto max-w-lg ${activeTheme.text}`}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className={`flex items-center gap-2 text-sm transition-opacity hover:opacity-80 ${activeTheme.textMuted}`}
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back
        </button>

        <h1 className="mt-6 text-2xl font-bold">Privacy Policy</h1>

        <div className={`mt-6 space-y-6 text-sm leading-relaxed ${activeTheme.textMuted}`}>
          <p>
            This policy explains what personal information the BadgeTag website at badgetag.me collects,
            why we collect it, how long we keep it, and what rights you have. It covers the BadgeTag web
            app only.
          </p>

          <section>
            <h2 className="text-lg font-semibold">1. Summary</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>You choose what goes on your public card. Your email address is the only required field.</li>
              <li>
                Your email address signs you in. Your public card shows your email address unless you turn
                that off.
              </li>
              <li>We send only transactional emails: sign-in codes and account-creation messages.</li>
              <li>We do not use advertising, tracking cookies, or third-party analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">2. Information we collect</h2>
            <ul className="mt-2 list-disc space-y-3 pl-5">
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Account.</span> Your email address, which
                is required. We use it to send one-time sign-in codes and account-creation messages, and to
                identify your account. If you register a passkey, Amazon Cognito stores its public key. We
                never see the private key.
              </li>
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Profile details you add.</span> All
                optional: display name, custom URL, pronouns, tagline, location, phone number, profile image,
                social and website links, theme choices, and your choice to show your email.
              </li>
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Connections you save.</span> When you save
                someone&apos;s card or add a contact by hand, we store the name, notes, event, photo link, and,
                if you saved from a public card, a reference to that card. See section 4.
              </li>
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Public card views.</span> We count how
                often your public card is viewed. Only you can see the count. We do not record who viewed it.
              </li>
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Technical logs.</span> Our servers keep
                request logs with the request time, request identifier, path, and any errors. Logs are kept for
                about two weeks.
              </li>
              <li>
                <span className={`font-medium ${activeTheme.text}`}>Performance and error telemetry.</span>{' '}
                We use Amazon CloudWatch RUM to collect page load timings and JavaScript and HTTP errors. Pages
                are recorded by route pattern, never by profile ID or custom URL. The telemetry sets no cookies.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">3. What other people can see</h2>
            <p className="mt-2">
              Anyone with your card link can see the information you choose to share on it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">4. Connections and other people&apos;s information</h2>
            <p className="mt-2">
              A connection holds information about another person. We do not contact that person with it. Only
              you can see your connections. To have a saved connection removed, delete it in the app or contact
              us.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">5. Emails</h2>
            <p className="mt-2">
              We send two kinds of email, both from noreply@badgetag.me: one-time sign-in codes and
              account-creation messages. We do not send marketing email or newsletters.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">6. Cookies and browser storage</h2>
            <p className="mt-2">
              We do not set cookies. The app uses your browser&apos;s local storage to keep you signed in, to
              cache your card theme, and to remember your light or dark preference. It uses session storage to
              hold the steps of a sign-in for the current tab only. These storage items are needed to run the
              service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">7. Who we share information with</h2>
            <p className="mt-2">
              We use Amazon Web Services to host and run BadgeTag. We do not sell your information. Social and
              website links lead to third-party sites, and those sites&apos; policies apply once you leave
              BadgeTag.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">8. Where information is stored</h2>
            <p className="mt-2">
              Our data is stored in the AWS region us-east-2. If that region is outside your country, transfers
              rely on AWS&apos;s standard contractual clauses.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">9. How long we keep information</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Profile details and connections: until you delete them or your account.</li>
              <li>View counts: deleted with your profile.</li>
              <li>Technical logs: about two weeks.</li>
              <li>
                Backups: AWS point-in-time recovery keeps backups for up to 35 days. Deleted data can remain in
                backups until they expire.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">10. Deleting your account</h2>
            <p className="mt-2">
              Deleting your account in the app removes all data related to your profile.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">11. Your rights</h2>
            <p className="mt-2">You have the right to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>access the personal information we hold about you;</li>
              <li>correct it, which you can do in the edit page;</li>
              <li>erase it, which you can do by deleting your account in the app;</li>
              <li>restrict or object to some of our processing;</li>
              <li>receive a copy in a portable format. Your card can be downloaded as a vCard from the app.</li>
            </ul>
            <p className="mt-2">
              To use any of these rights, email ryan@rdbatch.dev. We respond within one month.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">12. Security</h2>
            <p className="mt-2">
              All traffic uses HTTPS. Sign-in uses one-time codes, with optional passkeys. Data is encrypted in
              transit and at rest, and our storage buckets are not publicly accessible.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">13. Children</h2>
            <p className="mt-2">
              BadgeTag is not directed at children under 16, and we do not knowingly collect their information.
              If you believe a child has given us information, contact us and we will delete it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">14. Automated decisions</h2>
            <p className="mt-2">We do not make decisions about you using automated processing that has legal or similar effects.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">15. Changes to this policy</h2>
            <p className="mt-2">
              We will post changes to this page. If a change affects how we use
              existing information, we will say so on this page before it takes effect.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">16. Contact</h2>
            <p className="mt-2">ryan@rdbatch.dev</p>
          </section>
        </div>
      </div>
    </main>
  )
}
