import * as React from 'react'
import { Button } from 'react-bootstrap'
import imgPortrait from '../assets/images/portrait.png'
import { Trans, useTranslation } from 'react-i18next'

export default function Header() {
  const { t } = useTranslation()
  return (
    <header id="header" className="header row d-flex align-items-center">
      <div className="col-md-7 col-lg-7 pt-1">
        <h1><Trans t={t} values={{ authorGivenName: t('author.given-name') }}>header.title</Trans></h1>
        <h2 className="h5">{t('header.occupation')}</h2>
        <div>
          <Button variant="primary" size="lg" href="#about-me">
            {t('about-me.title')}
          </Button>
          <Button variant="primary" size="lg" href="#experience">
            {t('experience.title')}
          </Button>
        </div>
      </div>
      <div className="header__img-container col-md-5 col-lg-5">
        <img
          src={imgPortrait}
          className="mx-lg-auto img-fluid"
          alt={t('author.full-name')}
          loading="lazy"
        />
      </div>
    </header>
  )
}
