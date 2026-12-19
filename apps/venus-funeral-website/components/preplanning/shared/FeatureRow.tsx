/* eslint-disable @next/next/no-img-element */
import { Button } from '@venus-funeral/ui'
import styled from 'styled-components'
import { Eyebrow } from './styles'

type FeatureRowProps = {
  kicker: string
  title: string
  body: string
  href?: string
  cta?: string
  imageSrc: string
  imageAlt: string
  imageSide: 'left' | 'right'
}

const ImageWrap = styled.div`
  width: 100%;
  height: 240px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  ${({ theme }) => theme.breakPoints.tablet} {
    height: 100%;
    min-height: 360px;
  }
`

const Copy = styled.div`
  padding: 28px 24px 36px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 48px 40px;
  }
`

const Row = styled.article<{ imageSide: 'left' | 'right' }>`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  align-items: stretch;
  background: #f8f6f2;
  border: 1px solid #d9cbb8;
  overflow: hidden;
  margin-bottom: 32px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: 1fr 1fr;
    min-height: 360px;

    ${ImageWrap} {
      order: ${({ imageSide }) => (imageSide === 'left' ? 1 : 2)};
    }

    ${Copy} {
      order: ${({ imageSide }) => (imageSide === 'left' ? 2 : 1)};
    }
  }
`

const Title = styled.h3`
  margin: 8px 0 16px;
  font-size: 1.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.default};
`

const Body = styled.p`
  margin: 0 0 28px;
  line-height: 1.9;
  color: ${({ theme }) => theme.colors.default};
  font-size: 1.0625rem;
`

const FeatureRow = ({
  kicker,
  title,
  body,
  href,
  cta,
  imageSrc,
  imageAlt,
  imageSide,
}: FeatureRowProps) => (
  <Row imageSide={imageSide}>
    <ImageWrap>
      <img src={imageSrc} alt={imageAlt} />
    </ImageWrap>
    <Copy>
      <Eyebrow>{kicker}</Eyebrow>
      <Title>{title}</Title>
      <Body>{body}</Body>
      {href && cta ? (
        <Button href={href} variant="contained">
          {cta}
        </Button>
      ) : null}
    </Copy>
  </Row>
)

export default FeatureRow
