import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaFacebook, FaInstagram, FaTiktok, FaYoutube, FaSpotify, FaApple, FaPatreon } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: #000000;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid #161616;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.45rem 1.25rem;
  min-height: 96px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  text-decoration: none;
  line-height: 0;

  &:hover {
    opacity: 0.88;
  }
`;

const LogoImage = styled.img`
  height: 84px;
  width: auto;
  display: block;

  @media (max-width: 980px) {
    height: 70px;
  }
`;

const NavCluster = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 0.35rem;
  margin-left: auto;

  @media (max-width: 980px) {
    display: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1.15rem;
`;

const NavLink = styled(Link)`
  color: ${props => props.$active ? '#e10600' : '#f2f2f2'};
  text-decoration: none;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 0.35rem 0;
  border-bottom: 1px solid ${props => props.$active ? '#e10600' : 'transparent'};

  &:hover {
    color: #e10600;
  }
`;

const PressKitLink = styled.a`
  color: #f2f2f2;
  text-decoration: none;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-left: 0.45rem;
  display: flex;
  align-items: center;

  &:hover {
    color: #e10600;
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.55rem;
`;

const SocialIcon = styled.a`
  color: #f2f2f2;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  min-height: 28px;

  &:hover {
    color: #e10600;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #ffffff;
  font-size: 1.35rem;
  cursor: pointer;
  margin-left: auto;
  min-width: 44px;
  min-height: 44px;

  @media (max-width: 980px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: #000000;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  padding: 5rem 1.75rem 2rem;
  overflow-y: auto;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 0.85rem;
  right: 0.85rem;
  background: none;
  border: none;
  color: #ffffff;
  font-size: 1.4rem;
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
`;

const MobileNavLink = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  font-size: 1.35rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  padding: 0.85rem 0;
  border-bottom: 1px solid #1c1c1c;
`;

const MobilePressKitLink = styled.a`
  color: #ffffff;
  text-decoration: none;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  font-size: 0.95rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  margin-left: 0.35rem;

  &:hover {
    color: #e10600;
  }
`;

const MobileSocials = styled.div`
  display: flex;
  gap: 1.1rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #1c1c1c;
`;

const socialLinks = [
  { href: 'https://facebook.com/smokingsnakesofsweden', label: 'Facebook', icon: <FaFacebook /> },
  { href: 'https://instagram.com/smokingsnakesofsweden', label: 'Instagram', icon: <FaInstagram /> },
  { href: 'https://tiktok.com/@smokingsnakesofsweden', label: 'TikTok', icon: <FaTiktok /> },
  { href: 'https://youtube.com/@smokingsnakesofsweden', label: 'YouTube', icon: <FaYoutube /> },
  { href: 'https://open.spotify.com/artist/4QanEE5Wrkq1JhWMpWKz4f', label: 'Spotify', icon: <FaSpotify /> },
  { href: 'https://music.apple.com/us/artist/smoking-snakes/1618982403', label: 'Apple Music', icon: <FaApple /> },
  { href: 'https://www.patreon.com/SmokingSnakes', label: 'Patreon', icon: <FaPatreon /> },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/videos', label: 'Videos' },
    { path: '/merchandise', label: 'Merch' },
    { path: '/discography', label: 'Music' },
    { path: '/tour', label: 'Live' },
    { path: '/about', label: 'Band' },
    { path: '/photos', label: 'Photos' },
    { path: '/contact', label: 'Contact' },
  ];

  const pressKitUrl = '/Smoking-Snakes-Press-Kit.html';

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">
          <LogoImage src="/logo-header.png" alt="Smoking Snakes" />
        </Logo>

        <NavCluster>
          <SocialRow>
            {socialLinks.map((item) => (
              <SocialIcon key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                {item.icon}
              </SocialIcon>
            ))}
            <PressKitLink href={pressKitUrl} target="_blank" rel="noopener noreferrer">
              Press
            </PressKitLink>
          </SocialRow>
          <NavLinks>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                $active={location.pathname === item.path}
              >
                {item.label}
              </NavLink>
            ))}
          </NavLinks>
        </NavCluster>

        <MobileMenuButton onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu">
          <FaBars />
        </MobileMenuButton>
      </Nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CloseButton onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
              <FaTimes />
            </CloseButton>
            <MobileSocials>
              {socialLinks.map((item) => (
                <SocialIcon key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                  {item.icon}
                </SocialIcon>
              ))}
              <MobilePressKitLink href={pressKitUrl} target="_blank" rel="noopener noreferrer">
                Press
              </MobilePressKitLink>
            </MobileSocials>
            {navItems.map((item) => (
              <MobileNavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </MobileNavLink>
            ))}
          </MobileMenu>
        )}
      </AnimatePresence>
    </HeaderContainer>
  );
};

export default Header;
