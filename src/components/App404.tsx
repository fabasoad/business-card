import * as React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import BaseConstants from '../scripts/BaseConstants'
import { useTranslation } from 'react-i18next'

export default function App404() {
  const { i18n, t } = useTranslation()

  return (
    <Container as="main" className={`d-flex font-regular font-${i18n.language === 'jp' ? '' : 'non-'}jp`}>
      <Row>
        <Col><h1 className="fs-6 fw-normal">{t('404.text.1')}</h1></Col>
        <Col>
          <a href={BaseConstants.BASE_URL}>{t('404.text.2')}</a>
          <span className="blinker">_</span>
        </Col>
      </Row>
    </Container>
  )
}
