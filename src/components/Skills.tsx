/// <reference path='./Skills.d.ts' />
import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import type { Technology } from '../scripts/technologies/types'
import Section from './Controls/Section'
import TechnologyStorage from '../scripts/technologies/TechnologyStorage'
import { Col, Row } from 'react-bootstrap'
import ThemeImage from './Controls/ThemeImage'
import LoadingSpinner from './LoadingSpinner'

export default function Skills() {
  const technologyStorage = new TechnologyStorage()
  const { data, isLoading } = useQuery({
    queryKey: ['TechnologyStorage'],
    queryFn: () => technologyStorage.findBySkill(true)
  })
  if (isLoading || data === undefined) {
    return <LoadingSpinner />
  }
  return (
    <Section id="skills">
      <Row>
        <React.Suspense fallback={<LoadingSpinner />}>
          <Col className="skills-list text-center">
            <ul className="list-unstyled">
              {
                data.map((t: Technology) => (
                  <li key={`skill-${t.name}`} className="d-inline-block">
                    <ThemeImage
                      className="m-4"
                      imgLight={t.imgLight}
                      imgDark={t.imgDark}
                      alt={t.name}
                      title={t.title}
                    />
                  </li>
                ))
              }
            </ul>
          </Col>
        </React.Suspense>
      </Row>
    </Section>
  )
}
