import { Text } from '@venus-funeral/ui'
import styled from 'styled-components'
import FeatureRow from './shared/FeatureRow'
import { SectionKicker } from './shared/styles'

const QUOTE_IMAGE =
  'https://res.cloudinary.com/djblau8at/image/upload/v1763100153/%E6%AE%AF%E5%84%80%E6%9C%8D%E5%8B%99%E6%94%B6%E8%B2%BB%E5%B0%81%E9%9D%A2_p1ubji.jpg'

const BIO_IMAGE =
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80'

const FunctionSection = () => (
  <Section>
    <SectionKicker>規劃工具</SectionKicker>
    <Text component="h2" fontSize="h3">
      兩項功能
    </Text>
    <FunctionIntro>
      請先了解服務內容，再進入該頁完成試算或編寫。兩者均屬預備步驟，正式安排仍須與顧問核實。
    </FunctionIntro>

    <FeatureRow
      imageSide="left"
      kicker="功能一"
      title="殯葬報價"
      body="按儀式、殯儀館及靈堂大小選擇所需項目，即時得出初步參考總額。適用於預期將於短期內離世、需盡早掌握費用範圍的安排。實際收費須經顧問核實後確認。"
      href="/quote"
      cta="前往報價"
      imageSrc={QUOTE_IMAGE}
      imageAlt="金星殯儀殯葬報價"
    />

    <FeatureRow
      imageSide="right"
      kicker="功能二"
      title="生平冊"
      body="只需寫下姓名與數句生平要點，即可編成一部給家人細讀的一生記事。系統會據要點寫成多章故事，適合本人預先留下，或由家屬代為整理，作為日後訃聞與追思文稿的底本。"
      href="/bio-book"
      cta="前往生平冊"
      imageSrc={BIO_IMAGE}
      imageAlt="編寫生平冊"
    />
  </Section>
)

export default FunctionSection

const Section = styled.section`
  padding: 24px 0 80px;

  h2 {
    margin: 0 0 16px;
    color: ${({ theme }) => theme.colors.default};
  }
`

const FunctionIntro = styled.p`
  margin: 0 0 40px;
  max-width: 40rem;
  line-height: 1.85;
  color: ${({ theme }) => theme.colors.default};
`
