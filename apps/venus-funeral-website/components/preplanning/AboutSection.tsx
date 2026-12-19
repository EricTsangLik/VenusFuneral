import { Text } from '@venus-funeral/ui'
import styled from 'styled-components'
import { SectionKicker } from './shared/styles'

const AboutSection = () => (
  <Section>
    <SectionKicker>關於生前規劃</SectionKicker>
    <Text component="h2" fontSize="h3">
      在安穩之時，交代後事
    </Text>
    <AboutGrid>
      <AboutCopy>
        <p>
          金星殯儀的生前規劃，面向希望預先交代身後事的人士，尤其是健康轉差、或自知時日無多、希望在有生之年把儀式、費用與生平記錄妥當的長者及其家人。
        </p>
        <p>
          我們以嚴肅、保密的態度處理每一項意願：不鼓吹鋪張，不迴避費用，亦不把生死說成輕巧的消費。顧問會按您的信仰、家族習慣與實際預算，寫下可執行的安排。
        </p>
        <p>
          本頁可通往兩項獨立工具：殯葬報價試算，以及生平冊編寫。兩者均屬預備步驟，正式契約與最終收費仍須與顧問當面核實。
        </p>
      </AboutCopy>
      <AboutPoints>
        <Point>
          <PointTitle>自主交代</PointTitle>
          <p>儀式形式、地點與規模，由本人在清醒時選定，避免家人日後猜測與爭執。</p>
        </Point>
        <Point>
          <PointTitle>費用先見</PointTitle>
          <p>先掌握參考範圍，再由顧問核實細節，減少緊急治喪時的倉促開支。</p>
        </Point>
        <Point>
          <PointTitle>生平可傳</PointTitle>
          <p>以數句要點編成可供家人細讀的一生記事，亦可作為日後追思文稿。</p>
        </Point>
      </AboutPoints>
    </AboutGrid>
  </Section>
)

export default AboutSection

const Section = styled.section`
  padding: 72px 0 40px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 96px 0 56px;
  }

  h2 {
    margin: 0 0 36px;
    color: ${({ theme }) => theme.colors.default};
  }
`

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 56px;
    align-items: start;
  }
`

const AboutCopy = styled.div`
  p {
    margin: 0 0 20px;
    line-height: 1.95;
    color: ${({ theme }) => theme.colors.default};
    font-size: 1.0625rem;
  }
`

const AboutPoints = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  border-top: 1px solid #d9cbb8;
`

const Point = styled.div`
  padding: 22px 0;
  border-bottom: 1px solid #d9cbb8;

  p {
    margin: 8px 0 0;
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.default};
  }
`

const PointTitle = styled.h3`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.default};
`
