import { Container, PageLayout } from '@venus-funeral/ui'
import styled from 'styled-components'
import {
  AboutSection,
  FacingSection,
  FunctionSection,
  HeroSection,
} from '../../components/preplanning'

const PreplanningPage = () => {
  return (
    <PageLayout
      title="生前規劃"
      seoTitle="生前規劃 | 身後事預先安排與生平冊 | 金星殯儀"
      description="金星殯儀提供莊重的生前規劃服務，協助您預先交代後事意願，並通往殯葬報價試算與生平冊編寫。"
    >
      <HeroSection />
      <PageWrap>
        <Container>
          <AboutSection />
          <FacingSection />
          <FunctionSection />
        </Container>
      </PageWrap>
    </PageLayout>
  )
}

export default PreplanningPage

const PageWrap = styled.div`
  background: #fbfaf7;
`
