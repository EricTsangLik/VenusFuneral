import { Text } from '@venus-funeral/ui'
import styled from 'styled-components'
import { SectionKicker } from './shared/styles'

const FacingSection = () => (
  <Section>
    <SectionKicker>面對死亡</SectionKicker>
    <Text component="h2" fontSize="h3">
      死亡其實並不可怕
    </Text>
    <Copy>
      <p>
        死亡其實並不可怕。它是人生必經的一程，並非需要迴避的禁忌。真正令人不安的，往往是突如其來、無人交代，以及家人在悲痛中不知如何是好。
      </p>
      <p>
        當儀式、費用與想對家人說的話都已寫下，告別便可按本人的意願安穩進行。生前規劃讓人在仍能清楚說話的時候，把最後一程安排妥當；明白自己將如何被送行，恐懼便會減退，留下的是對家人的體貼。
      </p>
    </Copy>
    <Points>
      <Point>
        <PointTitle>未知才令人不安</PointTitle>
        <p>恐懼多半來自未說出口的意願與未看清的安排。把後事寫清楚，死亡便不再是一片空白。</p>
      </Point>
      <Point>
        <PointTitle>清醒時交代</PointTitle>
        <p>在意識清明之時親自選定告別方式，既是對自己的尊重，也是減輕家人日後倉促抉擇的負擔。</p>
      </Point>
      <Point>
        <PointTitle>告別可以莊重</PointTitle>
        <p>預先規劃不是催促人去想死亡，而是讓最後一程按本人意願進行，留下平靜與尊嚴。</p>
      </Point>
    </Points>
  </Section>
)

export default FacingSection

const Section = styled.section`
  padding: 8px 0 48px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 16px 0 64px;
  }

  h2 {
    margin: 0 0 28px;
    color: ${({ theme }) => theme.colors.default};
  }
`

const Copy = styled.div`
  max-width: 42rem;
  margin-bottom: 36px;

  p {
    margin: 0 0 20px;
    line-height: 1.95;
    color: ${({ theme }) => theme.colors.default};
    font-size: 1.0625rem;
  }

  p:last-child {
    margin-bottom: 0;
  }
`

const Points = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid #d9cbb8;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
    border-top: none;
  }
`

const Point = styled.div`
  padding: 22px 0;
  border-bottom: 1px solid #d9cbb8;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 24px 0 0;
    border-bottom: none;
    border-top: 1px solid #d9cbb8;
  }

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
