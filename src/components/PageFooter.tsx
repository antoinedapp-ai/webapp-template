import { APP_VERSION } from '../version.ts'
import { CONTACT_EMAIL } from '../data/appInfo.ts'

export default function PageFooter() {
  return (
    <footer className="page-footer">
      <span>Questions or feedback: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
      <span className="app-version-footer">v{APP_VERSION}</span>
    </footer>
  )
}
