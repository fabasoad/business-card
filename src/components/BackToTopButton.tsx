import * as React from 'react'
import { useTranslation } from 'react-i18next'

export default function BackToTopButton() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = React.useState<boolean>(false)

  window.addEventListener(
    'scroll',
    () => setIsVisible(window.scrollY > 300),
    { passive: true }
  )

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }

  return (
    <a href="#header" aria-label={t('back-to-top')} onClick={handleClick} className={(isVisible ? 'show ' : '') + 'back-to-top'}></a>
  )
}
