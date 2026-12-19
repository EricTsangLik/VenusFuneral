import { Text } from '@venus-funeral/ui'
import styled from 'styled-components'
import { SectionKicker } from '../shared/styles'

const AboutSection = () => (
  <Section>
    <SectionKicker>關於生平冊</SectionKicker>
    <Text component="h2" fontSize="h3">
      把一生寫成可傳的文本
    </Text>
    <AboutGrid>
      <AboutCopy>
        <p>
          金星殯儀的生平冊服務，協助本人或家屬把一生寫成可供親人細讀的記事。您只需寫下姓名與數句要點，系統會編成多章故事，涵蓋來處、家庭、立身、經歷、性情，以及想對家人說的話與後事意願。
        </p>
        <p>
          許多人在離世前未及交代自己的故事，家屬其後只能憑記憶拼湊訃聞，甚至因細節不清而爭執。生前寫下生平，是把事實與心意交給後人，而不是把決定留給倉促的治喪時刻。
        </p>
        <p>
          本服務面向希望預先整理生平的長者、自知時日無多而仍能清楚表述的人士，以及受託為親人整理生平的家屬。編成的冊頁可供本人審閱、交給家人保存，亦可作為日後訃聞、禮堂講述或追思文稿的底本。
        </p>
        <p>
          生平冊並非正式訃聞、法律遺囑或禮堂程序。顧問可應要求協助潤飾文稿、核對稱謂與年代，惟最終用字仍以您本人或家屬確認為準。故事草稿可在本頁審閱；索取 PDF 前，須以 WhatsApp 傳送姓名與生平要點。
        </p>
      </AboutCopy>
      <AboutPoints>
        <Point>
          <PointTitle>為誰而設</PointTitle>
          <p>本人預先記述，或家屬代為整理先人／長輩一生，避免重要經歷在匆忙中被省略。</p>
        </Point>
        <Point>
          <PointTitle>冊頁用途</PointTitle>
          <p>供家人保存與細讀；日後撰寫訃聞、禮堂講述、追思會講稿時，可直接據此核對。</p>
        </Point>
        <Point>
          <PointTitle>編排方式</PointTitle>
          <p>先寫姓名與數句要點，系統寫成多章故事後可供修改。封面為姓名與年代；其後依次為寫給家人、家、立身、路上、性情、留下來的話、交代與讀後。</p>
        </Point>
        <Point>
          <PointTitle>保密與限度</PointTitle>
          <p>索取 PDF 前須以 WhatsApp 傳送資料。此冊不是法律文件；涉及遺產、監護或醫療決定，請另循正式途徑辦理。</p>
        </Point>
      </AboutPoints>
    </AboutGrid>
  </Section>
)

export default AboutSection

const Section = styled.section`
  padding: 0 0 48px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 0 0 64px;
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
