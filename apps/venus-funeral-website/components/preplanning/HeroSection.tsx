import styled from 'styled-components'

const HeroSection = () => (
  <Hero>
    <HeroInner>
      <HeroKicker>金星殯儀　生前規劃</HeroKicker>
      <HeroTitle>為最後一程，立下清晰而莊重的安排</HeroTitle>
      <HeroLead>
        死亡並非禁忌，而是人生必須面對的事實。生前規劃讓您在意識清明之時，親自決定告別的方式，減少家人日後在悲痛中倉促抉擇的負擔。
      </HeroLead>
    </HeroInner>
  </Hero>
)

export default HeroSection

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
  max-width: 100%;
  color: #f4eee4 !important;

  ${({ theme }) => theme.breakPoints.tablet} {
    font-size: 2.5rem;
    max-width: 14em;
  }
`

const HeroLead = styled.p`
  margin: 0;
  max-width: 38rem;
  line-height: 1.9;
  font-size: 1.0625rem;
  color: #d7d1c6 !important;
`
