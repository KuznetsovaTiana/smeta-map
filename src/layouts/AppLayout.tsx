import { getRegion } from '../utils/routing'
import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Header } from '../components/Header/Header'

export function AppLayout() {
  const [params] = useSearchParams()
  const location = useLocation()
  const region = getRegion(params)
  const previousPage = useRef(`${location.pathname}:${region}`)
  useEffect(() => {
    const currentPage = `${location.pathname}:${region}`
    if (previousPage.current !== currentPage) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      previousPage.current = currentPage
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, region])
  return <div className="app-layout" data-region={getRegion(params)}>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>Перейти к содержимому</a>
    <Header />
    <main id="main-content" className="main-content" tabIndex={-1}><Outlet /></main>
    <footer className="footer">
      <div className="footer-legal">
        <p>© 2025 ООО «ТАСМЕТА»</p>
        <p>Обращаем Ваше внимание, что информация, указанная выше, носит исключительно ознакомительный характер и ни при каких условиях не является публичной офертой.</p>
        <p>Пользователь вправе использовать информацию с сайта только в информационных целях при условии обязательного указания источника (КИЛЬДЕЕВА ТАТЬЯНА ИГОРЕВНА: ООО «ТАСМЕТА», URL: <a href="https://smetnoe-delo.website.yandexcloud.net" target="_blank" rel="noopener noreferrer">https://smetnoe-delo.website.yandexcloud.net</a>) и соблюдения иных условий, по договоренности с ООО «ТАСМЕТА».</p>
      </div>
    </footer>
  </div>
}
