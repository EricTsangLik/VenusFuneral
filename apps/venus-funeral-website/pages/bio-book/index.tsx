import { Container, PageLayout } from '@venus-funeral/ui'
import styled from 'styled-components'
import BioBook, { BioBookAboutSection } from '../../components/preplanning/bio-book'

const BioBookPage = () => {
  return (
    <PageLayout
      title="生平冊"
      seoTitle="生平冊 | 一生記事與追思文稿 | 金星殯儀"
      description="金星殯儀協助您以數句生平要點編成可供家人細讀的一生記事。系統會據要點寫成多章故事，供本人預先審閱，亦可作為日後訃聞與追思文稿的底本。"
    >
      <Hero>
        <HeroInner>
          <HeroKicker>金星殯儀　生平冊</HeroKicker>
          <HeroTitle>把一生寫成家人可讀的故事</HeroTitle>
          <HeroLead>
            只需寫下姓名與數句生平要點，即可編成一部給親人細讀的一生記事。系統會據要點寫成家、立身、經歷、性情與留下來的話，適合本人在意識清明時預先留下。
          </HeroLead>
        </HeroInner>
      </Hero>
      <PageWrap>
        <Container>
          <BioBookAboutSection />
          <BioBook
            eyebrow="編寫生平"
            title="一生記事"
            intro="請填寫姓名，並用數句話寫下生平要點。系統會把要點寫成多章故事，供家人細讀，並可審閱修改。索取 PDF 前，請先以 WhatsApp 傳送資料；送出後再於列印對話框選擇「儲存為 PDF」。"
          />
          <Notes>
            <NotesTitle>使用說明</NotesTitle>
            <NotesList>
              <li>生平冊為預備文本，供本人或家屬審閱，並非正式訃聞、禮堂程序或法律文件。</li>
              <li>最少只需姓名與數句生平要點。系統會據此寫成多章故事；年代、籍貫若寫在要點中，亦會一併整理。未寫明的人名與細節不會擅自增添。</li>
              <li>產生後請先審閱修改。索取 PDF 前，須以 WhatsApp 傳送姓名與生平要點；送出後才可選擇「儲存為 PDF」。若瀏覽器攔截彈出視窗，頁面下方仍會顯示全文預覽。</li>
              <li>故事草稿在本機編成。WhatsApp 訊息會把姓名與要點傳送給顧問，以便跟進生平冊 PDF。若需協助整理文稿，亦可經聯絡表格查詢。</li>
            </NotesList>
          </Notes>
        </Container>
      </PageWrap>
    </PageLayout>
  )
}

export default BioBookPage

const Hero = styled.section`
  background: #13242d;
  color: #f4eee4;
  margin: -24px 0 0;
  padding: 72px 20px 80px;
  border-bottom: 3px solid ${({ theme }) => theme.colors.gold};

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 110px 24px 120px;
  }
`

const HeroInner = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
`

const HeroKicker = styled.p`
  margin: 0 0 20px;
  letter-spacing: 0.28em;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.lightgold} !important;
`

const HeroTitle = styled.h1`
  margin: 0 0 28px;
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1.45;
  letter-spacing: 0.02em;
  color: #f4eee4 !important;

  ${({ theme }) => theme.breakPoints.tablet} {
    font-size: 2.5rem;
    max-width: 14em;
  }
`

const HeroLead = styled.p`
  margin: 0;
  max-width: 40rem;
  line-height: 1.9;
  font-size: 1.0625rem;
  color: #d7d1c6 !important;
`

const PageWrap = styled.div`
  background: #fbfaf7;
  padding: 48px 0 80px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 64px 0 96px;
  }
`

const Notes = styled.aside`
  border-top: 1px solid #d9cbb8;
  padding-top: 32px;
  color: ${({ theme }) => theme.colors.default};
`

const NotesTitle = styled.h2`
  margin: 0 0 16px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.18em;
`

const NotesList = styled.ul`
  margin: 0;
  padding: 0 0 0 1.15em;
  max-width: 46rem;
  line-height: 1.85;

  li + li {
    margin-top: 10px;
  }
`
