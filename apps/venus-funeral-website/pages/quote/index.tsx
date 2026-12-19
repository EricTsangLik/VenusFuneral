import { Container, PageLayout } from '@venus-funeral/ui'
import styled from 'styled-components'
import QuoteCalculator from '../../components/preplanning/quote'

const QuotePage = () => {
  return (
    <PageLayout
      title="殯葬報價"
      seoTitle="殯葬報價 | 喪禮費用初步試算 | 金星殯儀"
      description="金星殯儀提供莊重、清晰的殯葬報價試算。請按儀式、殯儀館及靈堂規模選擇所需項目，即時得出初步參考總額。實際收費須經顧問核實後確認。"
    >
      <Hero>
        <HeroInner>
          <HeroKicker>金星殯儀　殯葬報價</HeroKicker>
          <HeroTitle>以莊重態度，交代每一項費用</HeroTitle>
          <HeroLead>
            面對至親離世，家屬往往需在短時間內作出決定。我們將儀式、場地與靈堂規模分開列明，讓您先掌握費用範圍，再由顧問核實細節，避免倉促承諾或含糊報價。
          </HeroLead>
        </HeroInner>
      </Hero>
      <PageWrap>
        <Container>
          <QuoteCalculator
            eyebrow="費用試算"
            title="殯葬報價"
            intro="請按實際需要選擇儀式、地點及靈堂大小。下列金額為初步參考，並未包括靈車、花牌、龕位、額外法事或其他臨時項目。填妥聯絡資料後，查詢會經 WhatsApp 傳送給顧問，以便核實最終收費。"
          />
          <Notes>
            <NotesTitle>報價說明</NotesTitle>
            <NotesList>
              <li>此頁所列為參考價格，用以協助家屬理解費用結構，並非正式報價單或合約。</li>
              <li>實際收費視乎檔期、殯儀館規定、儀式細節、靈車路線及額外項目而定。</li>
              <li>醫院出殯於殮房或醫院進行，不另計殯儀館及靈堂費用。</li>
              <li>所有查詢均以保密方式處理。提交後會開啟 WhatsApp，顧問只會使用您提供的聯絡資料跟進。</li>
            </NotesList>
          </Notes>
        </Container>
      </PageWrap>
    </PageLayout>
  )
}

export default QuotePage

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
