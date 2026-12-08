import * as React from 'react'
import { Dropdown } from 'react-bootstrap'
import { useTranslation } from 'react-i18next'
import {
  SUPPORTED_FONT_SIZES,
  useFontSizeContext
} from '../Contexts/FontSizeContext'

export default function FontSizeDropDown() {
  const { t } = useTranslation()
  const { fontSize, setFontSize } = useFontSizeContext()

  return (
    <Dropdown>
      <Dropdown.Toggle bsPrefix="nav-link dropdown-toggle" variant="">
        <i className="fa fa-solid fa-text-height"></i>
        {t(`font-sizes.${fontSize}`)}
      </Dropdown.Toggle>
      <Dropdown.Menu>
        {SUPPORTED_FONT_SIZES.filter(v => v !== fontSize).map(v => {
          return (
            <Dropdown.Item
              onClick={() => setFontSize(v)}
              bsPrefix="nav-link"
              eventKey={v}
              key={`dropdown-item-font-size-${v}`}
            >
              {t(`font-sizes.${v}`)}
            </Dropdown.Item>
          )
        })}
      </Dropdown.Menu>
    </Dropdown>
  )
}
