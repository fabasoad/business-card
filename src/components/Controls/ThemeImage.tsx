import * as React from 'react'
import { useThemeContext } from '../Contexts/ThemeContext'

export type ThemeImageProps = {
  className?: string,
  imgLight: any,
  imgDark?: any,
  alt: string,
  title: string
}

export default function ThemeImage({ className, imgLight, imgDark, alt, title }: ThemeImageProps) {
  const { theme } = useThemeContext()

  return (
    <img
      className={className}
      src={theme === 'light' ? imgLight : (imgDark ?? imgLight)}
      alt={alt}
      title={title}
      loading="lazy"
    />
  )
}
