export type BioForm = {
  fullName: string
  years: string
  birthPlace: string
  opening: string
  family: string
  career: string
  milestones: string
  character: string
  message: string
  wishes: string
  closing: string
}

export type BioMinimumInput = {
  fullName: string
  years: string
  notes: string
}

export const EMPTY_BIO_MINIMUM: BioMinimumInput = {
  fullName: '',
  years: '',
  notes: '',
}

export const EMPTY_BIO_FORM: BioForm = {
  fullName: '',
  years: '',
  birthPlace: '',
  opening: '',
  family: '',
  career: '',
  milestones: '',
  character: '',
  message: '',
  wishes: '',
  closing: '',
}
