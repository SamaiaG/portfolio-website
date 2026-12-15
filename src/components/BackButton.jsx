import { useNavigate } from 'react-router-dom'
import { useT, useLocalePath } from '../i18n'
import './back-button.css'

/* "← Back": returns to the previous page of this site.
   If the visitor landed directly on this page, it goes to the home page. */
export default function BackButton({ className = '' }) {
  const t = useT()
  const lp = useLocalePath()
  const navigate = useNavigate()
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate(lp('/')))
  return (
    <button type="button" className={`back-btn ${className}`.trim()} onClick={goBack}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M5 12l6-6M5 12l6 6" />
      </svg>
      {t('common.back')}
    </button>
  )
}
