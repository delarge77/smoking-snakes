import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaFacebook, FaTiktok, FaInstagram, FaYoutube, FaSpotify, FaApple, FaPatreon } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const FooterContainer = styled.footer`
  background: #000000;
  border-top: 1px solid #161616;
  padding: 2.5rem 1.5rem 1.75rem;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    padding: 2rem 1.5rem 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding: 1.5rem 1rem 1rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    margin-bottom: 2rem;
  }
  
  @media (max-width: 480px) {
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterTitle = styled.h3`
  color: #ff0000;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.1rem;
    margin-bottom: 0.875rem;
  }
`;



const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 480px) {
    gap: 0.75rem;
  }
`;

const SocialIcon = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f2f2f2;
  font-size: 1.15rem;
  text-decoration: none;
  transition: color 0.2s ease;
  min-width: 36px;
  min-height: 36px;
  
  &:hover {
    background: transparent;
    color: #e10600;
    transform: none;
  }
  
  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  
  @media (max-width: 480px) {
    gap: 0.6rem;
  }
`;

const FooterLink = styled(Link)`
  color: #cccccc;
  text-decoration: none;
  transition: all 0.3s ease;
  padding: 0.5rem 0;
  min-height: 44px;
  display: flex;
  align-items: center;
  
  &:hover {
    color: #ff0000;
    transform: translateX(5px);
  }
  
  @media (max-width: 480px) {
    padding: 0.375rem 0;
    min-height: 44px;
  }
`;



const NewsletterSection = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

const NewsletterTitle = styled.h4`
  color: #f4f4f4;
  font-size: 1rem;
  margin-bottom: 1rem;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
    letter-spacing: 1.5px;
  }
  
  @media (max-width: 480px) {
    font-size: 1rem;
    letter-spacing: 1px;
    margin-bottom: 0.875rem;
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-direction: column;
    max-width: 350px;
  }
  
  @media (max-width: 480px) {
    max-width: 300px;
    gap: 0.75rem;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 0.8rem 1rem;
  border: 1px solid #2a2a2a;
  border-radius: 0;
  background: #050505;
  color: #ffffff;
  font-size: 1rem;
  min-height: 44px;
  
  &::placeholder {
    color: #cccccc;
  }
  
  &:focus {
    outline: none;
    border-color: #e10600;
  }
  
  @media (max-width: 480px) {
    padding: 0.75rem 0.875rem;
    font-size: 0.95rem;
    min-height: 44px;
  }
`;

const NewsletterButton = styled.button`
  background: transparent;
  color: #ffffff;
  border: 1px solid #e10600;
  padding: 0.8rem 1.5rem;
  font-size: 0.85rem;
  font-weight: 500;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-radius: 0;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 44px;
  min-width: 44px;
  
  &:hover:not(:disabled) {
    background: #e10600;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  @media (max-width: 480px) {
    padding: 0.75rem 1.25rem;
    font-size: 0.95rem;
    min-height: 44px;
    min-width: 44px;
  }
`;

const NewsletterMessage = styled.div`
  margin-top: 1rem;
  padding: 0.8rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  
  ${props => props.children && props.children.includes('Thank you') 
    ? `
      background: rgba(0, 255, 0, 0.1);
      color: #00ff00;
      border: 1px solid rgba(0, 255, 0, 0.3);
    `
    : `
      background: rgba(255, 0, 0, 0.1);
      color: #ff6666;
      border: 1px solid rgba(255, 0, 0, 0.3);
    `
  }
  
  @media (max-width: 480px) {
    margin-top: 0.75rem;
    padding: 0.75rem;
    font-size: 0.9rem;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 2rem;
  text-align: center;
  
  @media (max-width: 768px) {
    padding-top: 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding-top: 1rem;
  }
`;

const Copyright = styled.p`
  color: #cccccc;
  margin-bottom: 0.75rem;

  a {
    color: #f2f2f2;
    text-decoration: none;
    font-family: 'Oswald', 'Arial Narrow', sans-serif;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-size: 0.82rem;
  }

  a:hover {
    color: #e10600;
  }
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
  
  @media (max-width: 480px) {
    font-size: 0.85rem;
    margin-bottom: 0.75rem;
  }
`;

const FooterSocials = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.35rem;
  margin-bottom: 1.25rem;
`;

const MadeWithLove = styled.p`
  color: #8a8a8a;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  
  @media (max-width: 480px) {
    font-size: 0.8rem;
    gap: 0.375rem;
  }
`;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubscribing(true);
    setSubscriptionMessage('');

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        'service_o0ohszi', // Your EmailJS service ID
        'template_c38ldnn', // Your EmailJS template ID
        {
          from_email: email,
          subject: 'Newsletter Subscription - Smoking Snakes',
          message: `New newsletter subscription from: ${email}`,
          to_email: 'smokingsnakesofsweden@gmail.com'
        },
        'rLVO5BE9VAQhDdDtl' // Your EmailJS public key
      );
      
      console.log('Newsletter subscription email sent successfully:', result);
      setEmail('');
      setSubscriptionMessage('Thank you for subscribing! Welcome to the Smoking Snakes family! 🎸');
    } catch (error) {
      console.error('Newsletter subscription failed:', error);
      setSubscriptionMessage('Sorry, there was an error. Please try again or contact us directly.');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <FooterContainer>
      <FooterContent>
        <FooterTop>



        </FooterTop>

        <NewsletterSection>
          <NewsletterTitle>Stay Updated</NewsletterTitle>
          <NewsletterForm onSubmit={handleNewsletterSubmit}>
            <NewsletterInput
              type="email"
              placeholder="Enter your email for updates"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <NewsletterButton type="submit" disabled={isSubscribing}>
              {isSubscribing ? 'Subscribing...' : 'Subscribe'}
            </NewsletterButton>
          </NewsletterForm>
          {subscriptionMessage && (
            <NewsletterMessage>
              {subscriptionMessage}
            </NewsletterMessage>
          )}
        </NewsletterSection>

        <FooterBottom>
          <FooterSocials>
            <SocialIcon href="https://facebook.com/smokingsnakesofsweden" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></SocialIcon>
            <SocialIcon href="https://instagram.com/smokingsnakesofsweden" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></SocialIcon>
            <SocialIcon href="https://tiktok.com/@smokingsnakesofsweden" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><FaTiktok /></SocialIcon>
            <SocialIcon href="https://youtube.com/@smokingsnakesofsweden" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></SocialIcon>
            <SocialIcon href="https://open.spotify.com/artist/4QanEE5Wrkq1JhWMpWKz4f" target="_blank" rel="noopener noreferrer" aria-label="Spotify"><FaSpotify /></SocialIcon>
            <SocialIcon href="https://music.apple.com/us/artist/smoking-snakes/1618982403" target="_blank" rel="noopener noreferrer" aria-label="Apple Music"><FaApple /></SocialIcon>
            <SocialIcon href="https://www.patreon.com/SmokingSnakes" target="_blank" rel="noopener noreferrer" aria-label="Patreon"><FaPatreon /></SocialIcon>
          </FooterSocials>
          <Copyright>
            <Link to="/contact">Contact & bookings</Link>
          </Copyright>
          <MadeWithLove>
            Smoking Snakes 2026
          </MadeWithLove>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
