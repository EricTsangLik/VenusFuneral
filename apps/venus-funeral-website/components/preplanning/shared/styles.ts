import styled from 'styled-components'

export const Panel = styled.article`
  background: #f8f6f2;
  border: 1px solid #d9cbb8;
  padding: 32px 24px;
  margin-bottom: 40px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding: 48px 40px;
  }
`

export const PanelHeader = styled.div`
  margin-bottom: 36px;
  padding-bottom: 24px;
  border-bottom: 1px solid #d9cbb8;
`

export const Eyebrow = styled.p`
  margin: 0 0 8px;
  letter-spacing: 0.28em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gold};
`

export const Intro = styled.p`
  margin: 16px 0 0;
  line-height: 1.85;
  color: ${({ theme }) => theme.colors.default};
  max-width: 46rem;
`

export const SectionKicker = styled.p`
  margin: 0 0 12px;
  letter-spacing: 0.32em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gold};
`

export const fieldStyles = `
  color: #1B3643;
  border: 1px solid #c4b49a;
  background: #fff;
  padding: 0 14px;
  font-size: 1rem;
  outline-color: #b48650;
  width: 100%;
`
