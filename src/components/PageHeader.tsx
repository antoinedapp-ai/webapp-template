import { APP_VERSION } from '../version.ts'
import { APP_TITLE } from '../data/appInfo.ts'

export default function PageHeader() {
  return (
    <header className="page-header">
      <div className="header-top">
        <div className="header-left">
          <h1>{APP_TITLE}</h1>
        </div>
        <span className="app-version">v{APP_VERSION}</span>
      </div>
    </header>
  )
}
