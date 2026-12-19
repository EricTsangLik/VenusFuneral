export type PricedOption = {
  id: string
  label: string
  hint: string
  price: number
}

export const CEREMONIES: PricedOption[] = [
  { id: 'hospital', label: '醫院出殯', hint: '殮房／院出簡約告別', price: 8800 },
  { id: 'secular', label: '維新教／無宗教', hint: '莊重簡約追思', price: 12800 },
  { id: 'christian', label: '基督教喪禮', hint: '安息禮拜', price: 15800 },
  { id: 'catholic', label: '天主教喪禮', hint: '殯葬彌撒', price: 15800 },
  { id: 'buddhist', label: '佛教喪禮', hint: '誦經與告別禮', price: 18800 },
  { id: 'taoist', label: '道教喪禮', hint: '喃嘸法事', price: 22800 },
]

export const VENUES: PricedOption[] = [
  { id: 'hospital', label: '醫院／殮房', hint: '院出適用', price: 0 },
  { id: 'diamond', label: '鑽石山殯儀館', hint: '九龍', price: 6800 },
  { id: 'hunghom', label: '紅磡世界殯儀館', hint: '九龍', price: 8800 },
  { id: 'wohop', label: '和合石殯儀館', hint: '新界', price: 5800 },
  { id: 'po-fook', label: '沙田寶福紀念館', hint: '新界', price: 9800 },
]

export const HALLS: PricedOption[] = [
  { id: 'small', label: '小', hint: '至親送別', price: 0 },
  { id: 'medium', label: '中', hint: '家族聚會', price: 3500 },
  { id: 'large', label: '大', hint: '親友較多', price: 7800 },
]

export const HOSPITAL_HALL: PricedOption = {
  id: 'na',
  label: '不適用',
  hint: '院出無需靈堂',
  price: 0,
}

export const WHATSAPP_NUMBER = '85293810003'

export const formatCurrency = (n: number) => `HK$ ${n.toLocaleString('en-HK')}`

export const buildWhatsAppQuoteUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
