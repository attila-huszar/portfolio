import { useMemo, useState, useContext } from 'react'
import { blurhashAsGradients } from 'blurhash-gradients'
import { ThemeContext } from '../../context/ThemeProvider'
import { Box, Button } from '@mui/material'
import ChromeIcon from '../../assets/svg/chrome.svg?react'
import CodeIcon from '../../assets/svg/code.svg?react'
import style from './PortfolioBlock.module.css'

export function PortfolioBlock({
  image,
  deploy,
  code,
  title,
  blurHash,
  width,
  height,
}) {
  const { theme } = useContext(ThemeContext)
  const [imgLoaded, setImgLoaded] = useState(false)
  const cssBlurhash = useMemo(() => blurhashAsGradients(blurHash), [blurHash])

  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <a
        href={deploy || code}
        className={style.link}
        target="_blank"
        rel="noopener noreferrer">
        <Box className={`${style.wrap} ${style[theme]}`}>
          <Box
            style={{
              width,
              height,
              gridRow: 1,
              gridColumn: 1,
              borderRadius: '25px',
              overflow: 'hidden',
              zIndex: -1,
            }}>
            <Box sx={{ width, height }} style={cssBlurhash}></Box>
            <Box
              component="img"
              src={image}
              alt={`Screenshot of ${title}`}
              onLoad={() => setImgLoaded(true)}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                opacity: imgLoaded ? 1 : 0,
                width,
                height,
                gridRow: 1,
                gridColumn: 1,
                borderRadius: '25px',
                objectFit: 'cover',
                transition: 'opacity 0.4s ease',
              }}
            />
          </Box>
          <p
            style={{
              padding: '0.75rem',
              fontSize: '1.25rem',
              textAlign: 'center',
            }}>
            {title}
          </p>
        </Box>
      </a>
      <Box sx={{ display: 'flex', gap: '2.5rem' }}>
        {deploy && (
          <Button
            href={deploy}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="inherit"
            style={{ borderRadius: '25px' }}
            startIcon={<ChromeIcon />}>
            Site
          </Button>
        )}

        {code && (
          <Button
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="inherit"
            style={{ borderRadius: '25px' }}
            startIcon={<CodeIcon />}>
            Code
          </Button>
        )}
      </Box>
    </Box>
  )
}
