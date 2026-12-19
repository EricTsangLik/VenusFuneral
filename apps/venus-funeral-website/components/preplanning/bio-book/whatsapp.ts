import { attributes } from '../../../../../content/contactus.md'
import { BioForm, BioMinimumInput } from './types'

const whatsappNumber = String(attributes.whatsapp || '93810003').replace(/\D/g, '')

export const WHATSAPP_NUMBER = `852${whatsappNumber}`

const clip = (value: string, max: number) => {
  const text = value.trim()
  if (text.length <= max) {
    return text
  }
  return `${text.slice(0, max)}…`
}

export const buildBioBookWhatsAppMessage = (
  minimum: BioMinimumInput,
  form?: BioForm
) => {
  const name = (form?.fullName || minimum.fullName).trim()
  const years = (form?.years || minimum.years).trim()
  const notes = clip(minimum.notes, 700)
  const lines = [
    '金星殯儀　生平冊 PDF 索取',
    '',
    `姓名：${name}`,
  ]

  if (years) {
    lines.push(`年代：${years}`)
  }

  lines.push('', '生平要點：', notes, '', '請協助提供生平冊 PDF。')
  return lines.join('\n')
}

export const buildBioBookWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
