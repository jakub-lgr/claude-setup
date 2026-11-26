import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Neon sunset over the bay: violet dusk, hot pink, burnt orange. Dark mode only.
const { theme, problems } = makeColors({
  label: 'Vice Sunset',
  only: 'dark',
  roles: { accent: '#ff4fa8', danger: '#ff4d5e', success: '#2fe0a0', warning: '#ffa53d', pro: '#a66bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c0d2e',
        'surface-1': '#241238',
        'surface-2': '#2c1742',
        'surface-3': '#2f1845',
        'text-primary': '#fdf2ff',
        'text-secondary': '#e4cff0',
        'text-muted': '#bea6cf',
      },
    },
  },
})

// Still sunset: violet top-left, magenta middle, orange glow bottom-right.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a0b4a"/>
      <stop offset="0.4" stop-color="#5a1670"/>
      <stop offset="0.72" stop-color="#9c2e6c"/>
      <stop offset="1" stop-color="#d4643a"/>
    </linearGradient>
    <radialGradient id="glow" cx="1" cy="1" r="0.6">
      <stop offset="0" stop-color="#ff9a4a" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  <rect width="1600" height="1000" fill="url(#glow)"/>
</svg>`

// Violet top-left, magenta through the middle, orange glow bottom-right.
const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: {
    scene: 'sunset',
    // Frost the panels (composer, sidebars) instead of painting them solid.
    glass: { blur: 18, tint: '#1c0d2e', opacity: 0.4 },
  },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    UserMessage: {
      color: '#ffffff',
      backgroundColor: '#b8336f',
      fill: { gradient: { angle: 90, stops: ['#c2307a', '#d2523f'] } },
      radius: 14,
      shadow: { y: 4, blur: 14, color: '#ff4fa833' },
    },
    ToolUse: { color: '#e4cff0', backgroundColor: '#1c0d2ee6', radius: 8, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A still neon sunset gradient" />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })
}
