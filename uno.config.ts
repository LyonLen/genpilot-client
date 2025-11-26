import { defineConfig, presetAttributify, presetUno, presetIcons } from 'unocss'
import presetRemToPx from '@unocss/preset-rem-to-px'

export default defineConfig({
  presets: [
    presetUno(), 
    presetAttributify(), 
    presetIcons({ scale: 1.2, warn: true }),
    presetRemToPx({
      baseFontSize: 4,
    })
  ],
  shortcuts: [
    ['wh-full', 'w-full h-full'],
    ['f-c-c', 'flex justify-center items-center'],
    ['flex-col', 'flex flex-col'],
    ['text-ellipsis', 'truncate'],
  ],

  rules: [
    [/^b-(.+)$/, ([, color]) => ({ 'border': `1px solid ${color}` })],
    [/^br-(.+)$/, ([, color]) => ({ 'border-right': `1px solid ${color}` })],
    [/^bl-(.+)$/, ([, color]) => ({ 'border-left': `1px solid ${color}` })],
    [/^bt-(.+)$/, ([, color]) => ({ 'border-top': `1px solid ${color}` })],
    [/^bb-(.+)$/, ([, color]) => ({ 'border-bottom': `1px solid ${color}` })],
    [/^bx-(.+)$/, ([, color]) => ({ 'border-left': `1px solid ${color}`, 'border-right': `1px solid ${color}` })],
    [/^by-(.+)$/, ([, color]) => ({ 'border-top': `1px solid ${color}`, 'border-bottom': `1px solid ${color}` })],
    [/^max-line-(.+)$/, ([, num]) => ({
      'overflow': 'hidden',
      'text-overflow': 'ellipsis',
      'display': '-webkit-box',
      '-webkit-box-orient': 'vertical',
      '-webkit-line-clamp': num
    })],
    ['card-shadow', { 'box-shadow': '0 1px 2px -2px #00000029, 0 3px 6px #0000001f, 0 5px 12px 4px #00000017' }],
    ['fw-bold', { 'font-weight': 'bold' }]
  ],
  theme: {
    colors: {
      primary: 'var(--el-color-primary)',
    },
  },
})

