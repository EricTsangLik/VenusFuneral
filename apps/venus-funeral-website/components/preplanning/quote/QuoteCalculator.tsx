import { Button, Text } from '@venus-funeral/ui'
import { useMemo, useState } from 'react'
import styled from 'styled-components'
import { MdOutlineCheckCircle } from 'react-icons/md'
import { Eyebrow, Intro, Panel, PanelHeader } from '../shared/styles'
import {
  CEREMONIES,
  HALLS,
  HOSPITAL_HALL,
  VENUES,
  buildWhatsAppQuoteUrl,
  formatCurrency,
} from './options'

type QuoteCalculatorProps = {
  eyebrow?: string
  title?: string
  intro?: string
}

const QuoteCalculator = ({
  eyebrow = '功能一',
  title = '初步報價試算',
  intro = '適用於預期將於短期內離世、需盡早掌握費用範圍的安排。請選擇儀式、地點及靈堂大小，系統會即時顯示初步參考總額。實際收費須經顧問核實後確認。',
}: QuoteCalculatorProps) => {
  const [ceremonyId, setCeremonyId] = useState('buddhist')
  const [venueId, setVenueId] = useState('diamond')
  const [hallId, setHallId] = useState('medium')
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const ceremony = CEREMONIES.find((item) => item.id === ceremonyId) || CEREMONIES[0]
  const isHospital = ceremony.id === 'hospital'
  const venue = isHospital
    ? VENUES[0]
    : VENUES.find((item) => item.id === venueId) || VENUES[1]
  const hall = isHospital
    ? HOSPITAL_HALL
    : HALLS.find((item) => item.id === hallId) || HALLS[1]

  const total = useMemo(
    () => ceremony.price + venue.price + hall.price,
    [ceremony, venue, hall]
  )

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const contactNo = (form.elements.namedItem('contactNo') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value

    const message = [
      '金星殯儀　殯葬報價查詢',
      '',
      `您的姓名：${name}`,
      `聯絡電話：${contactNo}`,
      `電郵地址：${email}`,
      '',
      `儀式：${ceremony.label}`,
      `地點：${venue.label}`,
      `靈堂：${hall.label}`,
      `初步參考總額：${formatCurrency(total)}`,
    ].join('\n')

    const url = buildWhatsAppQuoteUrl(message)
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <Panel>
      <PanelHeader>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Text component="h3" fontSize="h4">
          {title}
        </Text>
        <Intro>{intro}</Intro>
      </PanelHeader>

      <Fieldset>
        <Legend>儀式</Legend>
        <OptionGrid>
          {CEREMONIES.map((item) => (
            <OptionCard
              key={item.id}
              type="button"
              selected={ceremonyId === item.id}
              onClick={() => {
                setCeremonyId(item.id)
                if (item.id === 'hospital') {
                  setVenueId('hospital')
                } else if (venueId === 'hospital') {
                  setVenueId('diamond')
                }
              }}
            >
              <OptionLabel>{item.label}</OptionLabel>
              <OptionHint>{item.hint}</OptionHint>
              <OptionPrice>{formatCurrency(item.price)}</OptionPrice>
            </OptionCard>
          ))}
        </OptionGrid>
      </Fieldset>

      <Fieldset>
        <Legend>地點</Legend>
        {isHospital ? (
          <LockedNote>醫院出殯將於醫院／殮房進行，無需另行選擇殯儀館。</LockedNote>
        ) : (
          <OptionGrid>
            {VENUES.filter((item) => item.id !== 'hospital').map((item) => (
              <OptionCard
                key={item.id}
                type="button"
                selected={venueId === item.id}
                onClick={() => setVenueId(item.id)}
              >
                <OptionLabel>{item.label}</OptionLabel>
                <OptionHint>{item.hint}</OptionHint>
                <OptionPrice>
                  {item.price === 0 ? '已包含' : `+ ${formatCurrency(item.price)}`}
                </OptionPrice>
              </OptionCard>
            ))}
          </OptionGrid>
        )}
      </Fieldset>

      <Fieldset>
        <Legend>靈堂大小</Legend>
        {isHospital ? (
          <LockedNote>院出儀式不設靈堂，此項不計算費用。</LockedNote>
        ) : (
          <HallRow>
            {HALLS.map((item) => (
              <OptionCard
                key={item.id}
                type="button"
                selected={hallId === item.id}
                onClick={() => setHallId(item.id)}
              >
                <OptionLabel>{item.label}堂</OptionLabel>
                <OptionHint>{item.hint}</OptionHint>
                <OptionPrice>
                  {item.price === 0 ? '基礎' : `+ ${formatCurrency(item.price)}`}
                </OptionPrice>
              </OptionCard>
            ))}
          </HallRow>
        )}
      </Fieldset>

      <TotalBar>
        <div>
          <TotalCaption>初步參考總額</TotalCaption>
          <Breakdown>
            {ceremony.label}　{venue.label}　{hall.label}
          </Breakdown>
        </div>
        <TotalAmount>{formatCurrency(total)}</TotalAmount>
      </TotalBar>

      {submitted ? (
        <Thanks>
          <MdOutlineCheckCircle aria-hidden="true" />
          <ThanksCopy>
            <Text component="p" fontSize="body1">
              已為您開啟 WhatsApp。請確認訊息後送出，顧問將以莊重保密的方式與您聯絡，核實報價及後續安排。
            </Text>
            {whatsappUrl ? (
              <WhatsAppFallback href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                若 WhatsApp 未自動開啟，請按此傳送查詢
              </WhatsAppFallback>
            ) : null}
          </ThanksCopy>
        </Thanks>
      ) : (
        <StyledForm name="preplanning-quote" onSubmit={handleSubmit}>
          <FormTitle>留下聯絡資料，並以 WhatsApp 傳送此報價</FormTitle>
          <FormGrid>
            <StyledInput name="name" type="text" placeholder="您的姓名" required />
            <StyledInput name="contactNo" type="tel" placeholder="聯絡電話" required />
            <StyledInput name="email" type="email" placeholder="電郵地址" required />
          </FormGrid>
          <Button type="submit" isButton href="" variant="contained">
            以 WhatsApp 提交報價查詢
          </Button>
        </StyledForm>
      )}
    </Panel>
  )
}

export default QuoteCalculator

const Fieldset = styled.fieldset`
  border: 0;
  margin: 0 0 32px;
  padding: 0;
`

const Legend = styled.legend`
  font-size: ${({ theme }) => theme.fontSize.h6};
  color: ${({ theme }) => theme.colors.default};
  margin-bottom: 16px;
  padding: 0;
  font-weight: 600;
`

const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: repeat(3, 1fr);
  }
`

const HallRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: repeat(3, 1fr);
  }
`

const OptionCard = styled.button<{ selected?: boolean }>`
  text-align: left;
  background: ${({ selected, theme }) => (selected ? theme.colors.khaki : '#fff')};
  color: ${({ theme }) => theme.colors.default};
  border: 1px solid ${({ selected, theme }) => (selected ? theme.colors.gold : '#d9cbb8')};
  padding: 18px 16px;
  cursor: pointer;
  min-height: 108px;
  transition: 180ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`

const OptionLabel = styled.div`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: inherit;
`

const OptionHint = styled.div`
  font-size: 0.8125rem;
  opacity: 0.78;
  margin-bottom: 12px;
  color: inherit;
`

const OptionPrice = styled.div`
  font-size: 0.875rem;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.colors.gold};
`

const LockedNote = styled.p`
  margin: 0;
  padding: 16px 18px;
  background: #efe8dc;
  color: ${({ theme }) => theme.colors.default};
  line-height: 1.7;
`

const TotalBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: ${({ theme }) => theme.colors.default};
  color: #fff;
  padding: 24px 20px;
  margin-bottom: 32px;

  ${({ theme }) => theme.breakPoints.tablet} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 28px 32px;
  }
`

const TotalCaption = styled.div`
  letter-spacing: 0.18em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.khaki};
  margin-bottom: 8px;
`

const Breakdown = styled.div`
  font-size: 0.9375rem;
  opacity: 0.88;
`

const TotalAmount = styled.div`
  font-size: 2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.lightgold};
  letter-spacing: 0.04em;
`

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const FormTitle = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.default};
`

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: 1fr 1fr;
  }
`

const StyledInput = styled.input`
  color: ${({ theme }) => theme.colors.default};
  border: 1px solid #c4b49a;
  background: #fff;
  padding: 0 14px;
  height: 48px;
  font-size: ${({ theme }) => theme.fontSize.body1};
  outline-color: ${({ theme }) => theme.colors.gold};
  width: 100%;
`

const Thanks = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  background: #efe8dc;
  color: ${({ theme }) => theme.colors.default};

  svg {
    font-size: 28px;
    color: ${({ theme }) => theme.colors.gold};
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const ThanksCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const WhatsAppFallback = styled.a`
  color: ${({ theme }) => theme.colors.gold};
  text-decoration: underline;
`
