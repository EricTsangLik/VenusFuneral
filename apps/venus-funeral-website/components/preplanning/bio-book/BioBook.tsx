import { Button, Text } from '@venus-funeral/ui'
import { ChangeEvent, useState } from 'react'
import { MdOutlineCheckCircle } from 'react-icons/md'
import styled from 'styled-components'
import { Eyebrow, Intro, Panel, PanelHeader, fieldStyles } from '../shared/styles'
import { buildBookHtml, printBookHtml } from './buildBookHtml'
import { generateBioContent, hasMinimumBioInput } from './generateBioContent'
import {
  BioForm,
  BioMinimumInput,
  EMPTY_BIO_FORM,
  EMPTY_BIO_MINIMUM,
} from './types'
import { buildBioBookWhatsAppMessage, buildBioBookWhatsAppUrl } from './whatsapp'

type BioBookProps = {
  eyebrow?: string
  title?: string
  intro?: string
}

const CHAPTERS: Array<{ key: keyof BioForm; label: string; rows: number }> = [
  { key: 'opening', label: '寫給家人', rows: 10 },
  { key: 'family', label: '家', rows: 10 },
  { key: 'career', label: '立身', rows: 10 },
  { key: 'milestones', label: '路上', rows: 10 },
  { key: 'character', label: '性情', rows: 10 },
  { key: 'message', label: '留下來的話', rows: 10 },
  { key: 'wishes', label: '交代', rows: 10 },
  { key: 'closing', label: '讀後', rows: 8 },
]

const BioBook = ({
  eyebrow = '生平冊',
  title = '一生記事',
  intro = '只需寫下姓名與數句生平要點，系統會把要點鋪成可供家人細讀的一生故事。產生後可再修改。索取 PDF 前，請先以 WhatsApp 傳送資料。',
}: BioBookProps) => {
  const [minimum, setMinimum] = useState<BioMinimumInput>(EMPTY_BIO_MINIMUM)
  const [form, setForm] = useState<BioForm>(EMPTY_BIO_FORM)
  const [generated, setGenerated] = useState(false)
  const [preview, setPreview] = useState(false)
  const [whatsappOpened, setWhatsappOpened] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const updateMinimum = (key: keyof BioMinimumInput) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setMinimum((prev) => ({ ...prev, [key]: e.target.value }))
    setPreview(false)
  }

  const updateForm = (key: keyof BioForm) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    setPreview(false)
  }

  const fillFromNotes = () => {
    if (!minimum.fullName.trim()) {
      window.alert('請先填寫姓名，以便產生生平冊封面。')
      return null
    }
    if (!hasMinimumBioInput(minimum)) {
      window.alert('請用數句話寫下生平要點，例如籍貫、家人、工作或想對家人說的話。')
      return null
    }

    const next = generateBioContent(minimum, {
      years: minimum.years,
    })
    const merged = {
      ...next,
      fullName: minimum.fullName.trim(),
      years: minimum.years.trim() || next.years,
    }
    setForm(merged)
    setMinimum((prev) => ({
      ...prev,
      years: prev.years.trim() || merged.years,
    }))
    setGenerated(true)
    return merged
  }

  const generateDraft = () => {
    fillFromNotes()
  }

  const resolveBookSource = () => {
    const source = generated
      ? {
          ...form,
          fullName: minimum.fullName.trim() || form.fullName,
          years: minimum.years.trim() || form.years,
        }
      : fillFromNotes()
    if (!source) {
      return null
    }
    if (!source.fullName.trim()) {
      window.alert('請先填寫姓名，以便產生生平冊封面。')
      return null
    }
    return source
  }

  const requestPdfViaWhatsApp = () => {
    const source = resolveBookSource()
    if (!source) {
      return
    }
    setForm(source)
    const url = buildBioBookWhatsAppUrl(buildBioBookWhatsAppMessage(minimum, source))
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setWhatsappOpened(true)
  }

  const generatePdf = () => {
    if (!whatsappOpened) {
      window.alert('請先以 WhatsApp 傳送生平冊資料，然後才可產生 PDF。')
      return
    }
    const source = resolveBookSource()
    if (!source) {
      return
    }
    setForm(source)
    setPreview(true)
    printBookHtml(buildBookHtml(source))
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

      <FormGrid>
        <Field>
          <Label htmlFor="fullName">姓名</Label>
          <StyledInput
            id="fullName"
            value={minimum.fullName}
            onChange={updateMinimum('fullName')}
            placeholder="封面將使用此姓名"
          />
        </Field>
        <Field>
          <Label htmlFor="years">生卒／年代（可略）</Label>
          <StyledInput
            id="years"
            value={minimum.years}
            onChange={updateMinimum('years')}
            placeholder="例如：1952年 —"
          />
        </Field>
        <Field className="wide">
          <Label htmlFor="notes">生平要點</Label>
          <StyledTextarea
            id="notes"
            rows={7}
            value={minimum.notes}
            onChange={updateMinimum('notes')}
            placeholder="用數句話即可。例如：1952年生於廣東中山，長於香港。與妻子育有一子一女。曾任裁縫，後開小店。為人節儉，重視家庭。希望儀式從簡。想對家人說：互相照顧。"
          />
          <FieldHint>
            寫下記得的事實即可。系統會把要點寫成多章故事，供家人細讀。索取 PDF 時，姓名與要點會經 WhatsApp 傳送給顧問。
          </FieldHint>
        </Field>
      </FormGrid>

      <Actions>
        <ButtonRow>
          <Button type="button" isButton href="" variant="contained" onClick={generateDraft}>
            產生一生故事
          </Button>
          {whatsappOpened ? (
            <Button type="button" isButton href="" variant="outlined" onClick={generatePdf}>
              產生生平冊 PDF
            </Button>
          ) : (
            <Button type="button" isButton href="" variant="outlined" onClick={requestPdfViaWhatsApp}>
              以 WhatsApp 索取 PDF
            </Button>
          )}
        </ButtonRow>
        {whatsappOpened ? (
          <WhatsAppNotice>
            <MdOutlineCheckCircle aria-hidden="true" />
            <WhatsAppNoticeCopy>
              <span>
                已為您開啟 WhatsApp。請確認訊息後送出，然後即可產生生平冊 PDF。顧問會以莊重保密的方式跟進。
              </span>
              {whatsappUrl ? (
                <WhatsAppFallback href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  若 WhatsApp 未自動開啟，請按此傳送資料
                </WhatsAppFallback>
              ) : null}
            </WhatsAppNoticeCopy>
          </WhatsAppNotice>
        ) : (
          <Hint>
            先產生故事並審閱。索取 PDF 前須以 WhatsApp 傳送姓名與生平要點；送出後才可於列印對話框選擇「儲存為 PDF」。若已改過下方篇章，再次按「產生一生故事」會按要點重寫各章。
          </Hint>
        )}
      </Actions>

      {generated && (
        <>
          <DraftHeader>
            <Text component="h3" fontSize="h4">
              請審閱並修改
            </Text>
            <Intro>
              以下篇章已按您的要點寫成，可供家人從頭讀到尾。可直接改字。確認後請先以 WhatsApp 傳送資料，再產生 PDF。
            </Intro>
          </DraftHeader>
          <FormGrid>
            <Field className="wide">
              <Label htmlFor="birthPlace">出生地／籍貫</Label>
              <StyledInput
                id="birthPlace"
                value={form.birthPlace}
                onChange={updateForm('birthPlace')}
              />
            </Field>
            {CHAPTERS.map((chapter) => (
              <Field className="wide" key={chapter.key}>
                <Label htmlFor={chapter.key}>{chapter.label}</Label>
                <StyledTextarea
                  id={chapter.key}
                  rows={chapter.rows}
                  value={form[chapter.key]}
                  onChange={updateForm(chapter.key)}
                />
              </Field>
            ))}
          </FormGrid>
        </>
      )}

      {preview && (
        <>
          <PreviewNote>
            已按審閱後的內容編成封面與各章故事。請於列印對話框選擇「儲存為 PDF」。若彈出視窗被攔截，可於下方從頭閱讀。
          </PreviewNote>
          <NovelPreview>
            <MiniPage>
              <MiniKicker>一生記事</MiniKicker>
              <MiniName>{form.fullName || minimum.fullName}</MiniName>
              <MiniMeta>{form.years || minimum.years || '年代待補'}</MiniMeta>
            </MiniPage>
            <StoryPage>
              <MiniHeading>寫給家人</MiniHeading>
              <StoryBody>{form.opening}</StoryBody>
              <MiniHeading>家</MiniHeading>
              <StoryBody>{form.family}</StoryBody>
              <MiniHeading>立身</MiniHeading>
              <StoryBody>{form.career}</StoryBody>
              <MiniHeading>路上</MiniHeading>
              <StoryBody>{form.milestones}</StoryBody>
              <MiniHeading>性情</MiniHeading>
              <StoryBody>{form.character}</StoryBody>
              <MiniHeading>留下來的話</MiniHeading>
              <StoryBody>{form.message}</StoryBody>
              <MiniHeading>交代</MiniHeading>
              <StoryBody>{form.wishes}</StoryBody>
              <MiniHeading>讀後</MiniHeading>
              <StoryBody>{form.closing}</StoryBody>
            </StoryPage>
          </NovelPreview>
        </>
      )}
    </Panel>
  )
}

export default BioBook

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: 1fr 1fr;

    .wide {
      grid-column: 1 / -1;
    }
  }
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Label = styled.label`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.default};
  font-weight: 600;
`

const StyledInput = styled.input`
  ${fieldStyles}
  height: 48px;
`

const StyledTextarea = styled.textarea`
  ${fieldStyles}
  padding-top: 12px;
  padding-bottom: 12px;
  resize: vertical;
  line-height: 1.7;
`

const FieldHint = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: #5a6d76;
  line-height: 1.6;
`

const Actions = styled.div`
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
`

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

const Hint = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #5a6d76;
  line-height: 1.6;
`

const WhatsAppNotice = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 16px 18px;
  background: #efe8dc;
  color: ${({ theme }) => theme.colors.default};

  svg {
    font-size: 24px;
    color: ${({ theme }) => theme.colors.gold};
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const WhatsAppNoticeCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  line-height: 1.7;
  font-size: 0.875rem;
`

const WhatsAppFallback = styled.a`
  color: ${({ theme }) => theme.colors.gold};
  text-decoration: underline;
`

const DraftHeader = styled.div`
  margin: 36px 0 24px;
  padding-top: 28px;
  border-top: 1px solid #d9cbb8;

  h3 {
    margin: 0;
    color: ${({ theme }) => theme.colors.default};
  }
`

const PreviewNote = styled.p`
  margin: 24px 0 0;
  padding: 16px 18px;
  background: #efe8dc;
  color: ${({ theme }) => theme.colors.default};
  line-height: 1.7;
`

const NovelPreview = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 20px;
`

const MiniPage = styled.div`
  min-height: 240px;
  border: 1px solid #d9cbb8;
  background: #fffdf8;
  padding: 24px 20px;
  font-family: "Songti SC", "PMingLiU", serif;
`

const StoryPage = styled(MiniPage)`
  max-height: 640px;
  overflow: auto;
`

const MiniKicker = styled.div`
  letter-spacing: 0.4em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gold};
  text-align: center;
  margin-bottom: 28px;
`

const MiniName = styled.div`
  text-align: center;
  font-size: 1.5rem;
  letter-spacing: 0.2em;
  margin-bottom: 12px;
  color: ${({ theme }) => theme.colors.default};
`

const MiniMeta = styled.div`
  text-align: center;
  color: #5a6d76;
  font-size: 0.875rem;
`

const MiniHeading = styled.div`
  letter-spacing: 0.24em;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gold};
  margin: 20px 0 8px;

  &:first-child {
    margin-top: 0;
  }
`

const StoryBody = styled.p`
  margin: 0 0 16px;
  font-size: 0.9375rem;
  line-height: 1.9;
  color: ${({ theme }) => theme.colors.default};
  white-space: pre-wrap;
`
