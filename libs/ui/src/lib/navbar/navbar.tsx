import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Container from '../container/container';
import Logo from '../logo/logo';
import MobileMenu from '../mobile-menu/mobile-menu';

/* eslint-disable-next-line */
export interface NavbarProps { }

const StyledNavbar = styled.nav<{ showBorder?: boolean }>`
  background: white;
  border-bottom: ${({ showBorder }) => showBorder ? '1px solid #EBEBEB' : '1px solid white'};
  transition: 200ms ease;
  width: 100%;
  height: 96px;
  position: sticky;
  top: 0;
  margin-bottom: 24px;
  z-index: 500;
`;

const StyledContainer = styled(Container)`
  align-items: center;
  justify-content: space-between;
  display: flex;
  background: white;
  max-height: 95px;
`;

const LinksWrapper = styled.div`
  display: none;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: nowrap;
  gap: 10px;
  flex: 1;
  margin: 0 16px;

  ${({ theme }) => theme.breakPoints.tablet} {
    display: flex;
  }

  ${({ theme }) => theme.breakPoints.desktop} {
    gap: 18px;
  }
`;

const RightCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const QuoteCta = styled.a<{ active?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 14px;
  background: ${({ theme, active }) => (active ? theme.colors.gold : theme.colors.default)};
  color: #f4eee4;
  border: 1px solid ${({ theme }) => theme.colors.gold};
  letter-spacing: 0.16em;
  font-size: 0.75rem;
  white-space: nowrap;
  transition: 200ms ease;

  ${({ theme }) => theme.breakPoints.desktop} {
    height: 44px;
    padding: 0 20px;
    font-size: 0.8125rem;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.gold};
    color: #fff;
  }
`;

const StyledLink = styled.a<{ active?: boolean }>`
  color: ${({ theme, active }) => active ? theme.colors.gold : theme.colors.default};
  font-size: 0.8125rem;
  white-space: nowrap;
  position: relative;
  transition: 200ms ease;

  ${({ theme }) => theme.breakPoints.desktop} {
    font-size: ${({ theme }) => theme.fontSize.body2};
  }

  &:after {
    position: absolute;
    bottom: -5px;
    left: 0;
    right: 0;
    margin: auto;
    width: ${({ active }) => active ? 100 : 0}%;
    content: '.';
    color: transparent;
    background: #b48650;
    height: 3px;
    transition: 200ms ease;
    border-radius: 4px;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.gold};
    transition: 200ms ease;

    &:after {
      transition: 200ms ease;
      width: 100%;
    }
  }
  `

export const navItems = [
  { label: '關於我們', href: '/about' },
  { label: '服務概覽', href: '/services' },
  { label: '生前規劃', href: '/preplanning' },
  { label: '生平冊', href: '/bio-book' },
  { label: '兇宅/遺宅清潔', href: '/cleaning' },
  { label: '骨灰罈位買賣', href: '/columbarium' },
  { label: '服務流程', href: '/processes' },
  { label: '帛事花牌', href: '/flowers' },
  { label: '殯儀知識', href: '/knowledges' },
  { label: '聯絡我們', href: '/contact' },
];

export function Navbar(props: NavbarProps) {
  const router = useRouter()
  console.log(router.pathname)
  const [showBorder, setShowBorder] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      // console.log('window.scrollY', window.scrollY)
      if (window.scrollY > 10) {
        setShowBorder(true)
      } else {
        setShowBorder(false)
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll, { passive: true })
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])

  return (
    <StyledNavbar showBorder={showBorder}>
      <StyledContainer>
        <Link href="/">
          <a style={{ zIndex: 100 }} aria-label="金星殯儀首頁">
            <Logo />
          </a>
        </Link>
        <LinksWrapper>
          {navItems &&
            navItems.map(({ label, href }) => (
              <Link href={href} key={href} passHref>
                <StyledLink active={router.pathname === href}>{label}</StyledLink>
              </Link>
            ))}
        </LinksWrapper>
        <RightCluster>
          <Link href="/quote" passHref>
            <QuoteCta active={router.pathname === '/quote'} aria-label="殯葬報價">
              殯葬報價
            </QuoteCta>
          </Link>
          <MobileMenu />
        </RightCluster>
      </StyledContainer>
    </StyledNavbar>
  );
}

export default Navbar;
