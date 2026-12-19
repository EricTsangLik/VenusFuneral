/* eslint-disable jsx-a11y/anchor-is-valid */
import styled from 'styled-components'
import Container from '../container/container'
import Link from 'next/link'
import Logo from '../logo/logo'
import CtaBanner from '../cta-banner/cta-banner'
import { MdOutlineEmail, MdOutlineFacebook, MdOutlinePhoneAndroid } from 'react-icons/md'
import { FaWhatsapp } from 'react-icons/fa'
import { attributes } from '../../../../../content/contactus.md'

const { facebookLink, phoneNumber, email, whatsapp } = attributes

const whatsappNumber = String(whatsapp || '93810003')
const whatsappDisplay =
  whatsappNumber.length === 8
    ? `${whatsappNumber.slice(0, 4)} ${whatsappNumber.slice(4)}`
    : whatsappNumber

const serviceLinks = [
  { label: '服務概覽', href: '/services' },
  { label: '服務流程', href: '/processes' },
  { label: '兇宅/遺宅清潔', href: '/cleaning' },
  { label: '骨灰罈位買賣', href: '/columbarium' },
  { label: '帛事花牌', href: '/flowers' },
]

const moreLinks = [
  { label: '關於我們', href: '/about' },
  { label: '生前規劃', href: '/preplanning' },
  { label: '殯葬報價', href: '/quote' },
  { label: '生平冊', href: '/bio-book' },
  { label: '殯儀知識', href: '/knowledges' },
  { label: '聯絡我們', href: '/contact' },
]

/* eslint-disable-next-line */
export interface FooterProps {
  disableCta?: boolean
}

const StyledFooter = styled.footer<FooterProps>`
  background: ${({ theme }) => theme.colors.default};
  width: 100%;
  margin-top: ${({ disableCta }) => (disableCta ? 80 : 0)}px;
  padding: 56px 0 72px;
  border-top: 3px solid ${({ theme }) => theme.colors.gold};

  ${({ theme }) => theme.breakPoints.tablet} {
    padding-bottom: 0;
  }

  &&,
  && div,
  && span,
  && a,
  && p,
  && h2,
  && h3,
  && li {
    color: #f4eee4;
  }
`

const StyledContainer = styled(Container)`
  display: flex;
  flex-direction: column;
`

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 40px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-template-columns: 1fr 1fr;
    gap: 40px 32px;
  }

  ${({ theme }) => theme.breakPoints.desktop} {
    grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
    gap: 48px;
  }
`

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  ${({ theme }) => theme.breakPoints.tablet} {
    grid-column: 1 / -1;
  }

  ${({ theme }) => theme.breakPoints.desktop} {
    grid-column: auto;
  }
`

const FooterLogo = styled(Logo)`
  width: auto;
  height: auto;

  svg {
    height: 52px;
  }

  ${({ theme }) => theme.breakPoints.tablet} {
    width: auto;
  }
`

const Tagline = styled.p`
  margin: 0;
  max-width: 22rem;
  line-height: 1.8;
  font-size: ${({ theme }) => theme.fontSize.body2};
  color: #d9d0c4 !important;
`

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
`

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(180, 134, 80, 0.55);
  color: ${({ theme }) => theme.colors.gold} !important;
  transition: 200ms ease;

  svg {
    font-size: 20px;
    color: ${({ theme }) => theme.colors.gold};
    fill: ${({ theme }) => theme.colors.gold};
  }

  &:hover {
    background: ${({ theme }) => theme.colors.gold};
    border-color: ${({ theme }) => theme.colors.gold};

    svg {
      color: #fff;
      fill: #fff;
    }
  }
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`

const ColumnTitle = styled.h2`
  margin: 0 0 18px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  color: ${({ theme }) => theme.colors.gold} !important;
`

const LinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const FooterLink = styled.a`
  display: inline-block;
  font-size: ${({ theme }) => theme.fontSize.body2};
  line-height: 1.4;
  white-space: nowrap;
  color: #f4eee4 !important;
  transition: color 200ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.gold} !important;
  }
`

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`

const ContactItem = styled.a`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: #f4eee4 !important;
  transition: color 200ms ease;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    font-size: 18px;
    color: ${({ theme }) => theme.colors.gold};
    fill: ${({ theme }) => theme.colors.gold};
  }

  &:hover,
  &:hover span {
    color: ${({ theme }) => theme.colors.gold} !important;
  }
`

const ContactText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const ContactLabel = styled.span`
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: #cbbba6 !important;
`

const ContactValue = styled.span`
  font-size: ${({ theme }) => theme.fontSize.body2};
  line-height: 1.5;
  word-break: break-word;
  color: #f4eee4 !important;
`

const BottomBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 0 8px;

  ${({ theme }) => theme.breakPoints.tablet} {
    padding-bottom: 24px;
  }
  border-top: 1px solid rgba(244, 238, 228, 0.12);

  ${({ theme }) => theme.breakPoints.tablet} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`

const Copyright = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: #cbbba6 !important;
`

const BottomNote = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: #cbbba6 !important;
`

export function Footer({ disableCta }: FooterProps) {
  return (
    <>
      {!disableCta && <CtaBanner />}
      <StyledFooter disableCta={disableCta}>
        <StyledContainer>
          <TopGrid>
            <BrandColumn>
              <Link href="/">
                <a aria-label="金星殯儀首頁">
                  <FooterLogo />
                </a>
              </Link>
              <Tagline>
                香港一站式殯儀服務，陪伴家屬處理喪禮安排、文件代辦及後續支援。
              </Tagline>
              <SocialRow>
                <SocialLink
                  href={facebookLink}
                  aria-label="金星殯儀 Facebook 專頁"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MdOutlineFacebook aria-hidden="true" />
                </SocialLink>
                <SocialLink
                  href={`https://wa.me/852${whatsappNumber}`}
                  aria-label="WhatsApp 查詢金星殯儀"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" />
                </SocialLink>
              </SocialRow>
            </BrandColumn>

            <Column>
              <ColumnTitle>服務項目</ColumnTitle>
              <LinkList>
                {serviceLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} passHref>
                      <FooterLink>{label}</FooterLink>
                    </Link>
                  </li>
                ))}
              </LinkList>
            </Column>

            <Column>
              <ColumnTitle>了解更多</ColumnTitle>
              <LinkList>
                {moreLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} passHref>
                      <FooterLink>{label}</FooterLink>
                    </Link>
                  </li>
                ))}
              </LinkList>
            </Column>

            <Column>
              <ColumnTitle>聯絡我們</ColumnTitle>
              <ContactList>
                <ContactItem href={`tel:${phoneNumber.replace(/\s+/g, '')}`}>
                  <MdOutlinePhoneAndroid aria-hidden="true" />
                  <ContactText>
                    <ContactLabel>24小時服務熱線</ContactLabel>
                    <ContactValue>{phoneNumber}</ContactValue>
                  </ContactText>
                </ContactItem>
                <ContactItem
                  href={`https://wa.me/852${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" />
                  <ContactText>
                    <ContactLabel>WhatsApp 查詢</ContactLabel>
                    <ContactValue>{whatsappDisplay}</ContactValue>
                  </ContactText>
                </ContactItem>
                <ContactItem href={`mailto:${email}`}>
                  <MdOutlineEmail aria-hidden="true" />
                  <ContactText>
                    <ContactLabel>電郵地址</ContactLabel>
                    <ContactValue>{email}</ContactValue>
                  </ContactText>
                </ContactItem>
              </ContactList>
            </Column>
          </TopGrid>

          <BottomBar>
            <Copyright>© 2026 金星殯儀 版權所有</Copyright>
            <BottomNote>全日 24 小時專業諮詢</BottomNote>
          </BottomBar>
        </StyledContainer>
      </StyledFooter>
    </>
  )
}

export default Footer
