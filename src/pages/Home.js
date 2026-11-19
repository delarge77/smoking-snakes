import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaSpotify, FaApple, FaYoutube } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';

const HomeContainer = styled.div`
  min-height: 100vh;
  
  @media (max-width: 768px) {
    min-height: 50vh;
  }
  
  @media (max-width: 480px) {
    min-height: 40vh;
  }
`;



const Stage = styled.section`
  position: relative;
  display: flex;
  align-items: flex-start;
  overflow: hidden;
  background: #000000;
`;

const LiveBanner = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 78% center;
  opacity: 0.58;
`;

const StageShade = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.42) 38%, rgba(0, 0, 0, 0.12) 68%, rgba(0, 0, 0, 0.28) 100%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, transparent 16%, transparent 72%, #000000 100%);
`;

const AlbumBanner = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(320px, 520px) minmax(320px, 1fr);
  gap: 3.5rem;
  align-items: center;
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 2.5rem 3rem;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 1.25rem 1rem 2rem;
    justify-items: center;
  }
`;

const CoverImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);

  @media (max-width: 860px) {
    width: min(92vw, 520px);
  }
`;

const BannerCopy = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  text-align: left;

  @media (max-width: 860px) {
    align-items: center;
    text-align: center;
  }
`;

const BannerKicker = styled.p`
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-size: 1.05rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #f3f3f3;
  margin-bottom: 1.1rem;
`;

const BannerTitle = styled.h1`
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 900;
  font-size: clamp(2.6rem, 5vw, 4.2rem);
  letter-spacing: 0.14em;
  color: #ff1a1a;
  line-height: 1.05;
  margin-bottom: 1.4rem;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.85);
`;

const BannerLine = styled.p`
  font-family: 'Big Shoulders Display', 'Oswald', sans-serif;
  font-weight: 600;
  color: #ffffff;
  font-size: 1.45rem;
  max-width: 40rem;
  line-height: 1.75;
  margin-bottom: 0;
  text-shadow:
    0 0 2px #fff,
    0 0 8px rgba(255, 255, 255, 0.85),
    0 1px 2px rgba(0, 0, 0, 0.95),
    0 0 14px rgba(0, 0, 0, 0.9),
    0 0 28px rgba(0, 0, 0, 0.75);
  animation: quoteNeon 3.6s ease-in-out infinite;

  @keyframes quoteNeon {
    0%,
    100% {
      text-shadow:
        0 0 2px #fff,
        0 0 8px rgba(255, 255, 255, 0.85),
        0 1px 2px rgba(0, 0, 0, 0.95),
        0 0 14px rgba(0, 0, 0, 0.9),
        0 0 28px rgba(0, 0, 0, 0.75);
    }
    50% {
      text-shadow:
        0 0 3px #fff,
        0 0 12px rgba(255, 255, 255, 0.95),
        0 1px 2px rgba(0, 0, 0, 1),
        0 0 18px rgba(0, 0, 0, 0.95),
        0 0 36px rgba(0, 0, 0, 0.85);
    }
  }
`;

const HeroContent = styled(motion.div)`
  max-width: 800px;
  padding: 2rem;
  position: relative;
  z-index: 3;
`;

const HeroTitle = styled(motion.h1)`
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
  
  @media (max-width: 768px) {
    transform: scale(0.8);
  }
`;

const HeroLogo = styled.img`
  height: 360px;
  width: auto;
  max-width: 1200px;
  
  @media (max-width: 768px) {
    height: 240px;
    max-width: 800px;
  }
`;

const HeroSubtitle = styled(motion.h2)`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #cccccc;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const CTAButton = styled(motion.button)`
  background: linear-gradient(45deg, #ff0000, #cc0000);
  color: #ffffff;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  margin: 0 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(255, 0, 0, 0.3);
  }
  
  @media (max-width: 768px) {
    margin: 0.5rem;
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const SocialIcon = styled.a`
  color: #ffffff;
  font-size: 1.5rem;
  padding: 0.5rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    color: #ff0000;
    background: rgba(255, 0, 0, 0.2);
    transform: translateY(-2px);
  }
`;

const FeaturedSection = styled.section`
  padding: 2rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 0.5rem 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding: 0.25rem 1rem;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 1.7rem;
  text-align: center;
  margin-bottom: 2.5rem;
  color: #f4f4f4;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.28em;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 1rem;
    letter-spacing: 1.5px;
  }
  
  @media (max-width: 480px) {
    font-size: 1.75rem;
    margin-bottom: 0.75rem;
    letter-spacing: 1px;
  }
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
`;

const FeaturedCard = styled(motion.div)`
  background: #050505;
  border-radius: 0;
  padding: 2rem;
  text-align: center;
  border: 1px solid #1c1c1c;
  transition: border-color 0.3s ease;
  
  &:hover {
    border-color: #e10600;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding: 1.25rem;
  }
`;

const CardIcon = styled.div`
  font-size: 3rem;
  color: #ff0000;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 0.875rem;
  }
  
  @media (max-width: 480px) {
    font-size: 2.25rem;
    margin-bottom: 0.75rem;
  }
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
  
  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin-bottom: 0.875rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
  }
`;

const CardDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 0.95rem;
    line-height: 1.5;
  }
  
  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.4;
  }
`;

const CardLink = styled.a`
  color: #ff0000;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
  display: inline-block;
  transition: all 0.3s ease;
  padding: 0.5rem 0;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #cc0000;
    transform: translateX(5px);
  }
  
  @media (max-width: 480px) {
    margin-top: 0.875rem;
    padding: 0.375rem 0;
    min-height: 44px;
  }
`;

const AlbumPress = styled.section`
  padding: 3.5rem 1.5rem 1rem;
  background: #000000;
  text-align: center;
`;

const PressKicker = styled.p`
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #ff1a1a;
  font-size: 0.85rem;
  margin-bottom: 0.6rem;
`;

const PressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 980px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const PressCard = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.4rem 1.1rem 1.2rem;
  border: 1px solid #1c1c1c;
  background: #050505;
  color: inherit;
  text-decoration: none;
  min-height: 100%;

  &:hover {
    border-color: #e10600;
  }
`;

const PressSource = styled.p`
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffffff;
  font-size: 0.95rem;
`;

const PressScore = styled.p`
  font-family: 'Cinzel', 'Times New Roman', serif;
  color: #ff1a1a;
  font-size: 1.35rem;
  font-weight: 700;
`;

const PressQuote = styled.p`
  color: #d8d8d8;
  font-size: 0.98rem;
  line-height: 1.55;
`;

const LatestRelease = styled.section`
  padding: 4rem 1.25rem 3rem;
  background: #000000;
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 0 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding: 0 1rem;
  }
`;

const AlbumCover = styled(motion.div)`
  width: 280px;
  height: 280px;
  margin: 0 auto 2rem;
  background: #111;
  border-radius: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: #ffffff;
  cursor: pointer;
  border: 1px solid #1c1c1c;
  
  @media (max-width: 768px) {
    width: 250px;
    height: 250px;
    font-size: 3rem;
    margin-bottom: 1.5rem;
  }
  
  @media (max-width: 480px) {
    width: 220px;
    height: 220px;
    font-size: 2.5rem;
    margin-bottom: 1.25rem;
  }
`;

const AlbumTitle = styled.h3`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #ffffff;
  
  @media (max-width: 768px) {
    font-size: 1.75rem;
    margin-bottom: 0.875rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
  }
`;

const AlbumDescription = styled.p`
  color: #cccccc;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 1.25rem;
    font-size: 0.9rem;
  }
`;

const StreamingButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 0.75rem;
  }
  
  @media (max-width: 480px) {
    gap: 0.5rem;
    flex-direction: column;
    align-items: center;
  }
`;

const StreamingButton = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #000000;
  color: #ffffff;
  text-decoration: none;
  padding: 0.8rem 1.5rem;
  border-radius: 0;
  border: 1px solid #2a2a2a;
  transition: all 0.3s ease;
  min-height: 44px;
  min-width: 44px;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  
  &:hover {
    background: #e10600;
    border-color: #e10600;
    color: #ffffff;
  }
  
  @media (max-width: 768px) {
    padding: 0.75rem 1.25rem;
    min-height: 44px;
    min-width: 44px;
  }
  
  @media (max-width: 480px) {
    padding: 0.7rem 1.1rem;
    min-height: 48px;
    min-width: 48px;
    width: 100%;
    max-width: 280px;
    justify-content: center;
  }
`;

const BuyAlbumSection = styled.div`
  text-align: center;
  margin: 3rem 0;
  
  @media (max-width: 768px) {
    margin: 2rem 0;
  }
  
  @media (max-width: 480px) {
    margin: 1.5rem 0;
  }
`;

const BuyAlbumButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  background: transparent;
  color: #ffffff;
  text-decoration: none;
  padding: 1rem 1.6rem;
  border-radius: 0;
  border: 1px solid #e10600;
  font-size: 1rem;
  font-weight: 500;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  transition: all 0.3s ease;
  min-height: 44px;
  min-width: 44px;
  
  &:hover {
    background: #e10600;
  }
  
  @media (max-width: 768px) {
    padding: 1rem 1.75rem;
    font-size: 1.1rem;
    min-height: 44px;
    min-width: 44px;
  }
  
  @media (max-width: 480px) {
    padding: 0.9rem 1.5rem;
    font-size: 1rem;
    min-height: 48px;
    min-width: 48px;
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
`;

const FrontiersLogo = styled.img`
  height: 40px;
  width: auto;
  display: block;
  max-width: 120px;
  object-fit: contain;
  
  @media (max-width: 480px) {
    height: 35px;
    max-width: 100px;
  }
`;

const AwardsSection = styled.div`
  text-align: center;
  margin: 3rem 0;
  padding: 2rem 1.5rem;
  background: #050505;
  border-radius: 0;
  border-top: 1px solid #1c1c1c;
  border-bottom: 1px solid #1c1c1c;
  
  @media (max-width: 768px) {
    margin: 2rem 0;
    padding: 1.5rem;
  }
  
  @media (max-width: 480px) {
    margin: 1.5rem 0;
    padding: 1.25rem;
  }
`;

const AwardsText = styled.p`
  color: #ffffff;
  font-size: 1.3rem;
  line-height: 1.7;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const SpotifyPlayer = styled.section`
  padding: 3rem 1.25rem;
  background: #000000;
  border-radius: 0;
  border: none;
  margin: 0 auto;
  max-width: 1180px;
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 1rem 1rem;
    margin: 0.25rem 1rem;
  }
  
  @media (max-width: 480px) {
    padding: 0.75rem 1rem;
    margin: 0.25rem 0.75rem;
  }
`;

const SpotifyPlayerTitle = styled.h2`
  font-size: 1.7rem;
  margin-bottom: 2rem;
  color: #f4f4f4;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.28em;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SpotifyEmbedContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  border-radius: 0;
  overflow: hidden;
  border: 1px solid #1c1c1c;
`;

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Smoking Snakes - Official Website | Sleaze Metal from Gothenburg - Sweden</title>
        <meta name="description" content="Official home of Smoking Snakes – Sleaze Metal from Gothenburg, Sweden. Music, merch, tour dates, and news." />

      </Helmet>
      <HomeContainer>
        <Stage>
          <LiveBanner src="/photos/frontiers-live.jpg" alt="" />
          <StageShade />
          <AlbumBanner>
            <CoverImage src="/all-lights-on-album-cover.jpg" alt="Smoking Snakes — All Lights On album cover" />
            <BannerCopy>
              <BannerKicker>New Album</BannerKicker>
              <BannerTitle>All Lights On</BannerTitle>
              <BannerLine>“NOTHING STAYS HIDDEN WHEN THE LIGHTS COME ON. The shadows run, secrets surface, and every flaw, fear, and fire inside us is exposed. This album is a raw flash of truth, like the blinding light in a horror flick when the killer is revealed, or the stage lights right before the first scream of feedback. There's no place to hide. No mask to wear. No safe darkness. All Lights On is where neon nightmares meet rock 'n' roll redemption. Electric, intense, and unfiltered, just the way it's meant to be.”</BannerLine>
            </BannerCopy>
          </AlbumBanner>
        </Stage>

        <AlbumPress>
          <PressKicker>All Lights On</PressKicker>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Reviews
          </SectionTitle>
          <PressGrid>
            <PressCard href="https://blabbermouth.net/reviews/all-lights-on" target="_blank" rel="noreferrer">
              <PressSource>Blabbermouth</PressSource>
              <PressScore>Dom Lawson</PressScore>
              <PressQuote>“All Lights On is an absurdly entertaining rock ’n’ roll triumph.”</PressQuote>
            </PressCard>
            <PressCard href="https://cgcmrockradio.com/smoking-snakes-all-lights-on-album-review/" target="_blank" rel="noreferrer">
              <PressSource>CGCM Rock Radio</PressSource>
              <PressScore>MetalMike71</PressScore>
              <PressQuote>“The sound is raw, unfiltered and it almost feels like a live show.”</PressQuote>
            </PressCard>
            <PressCard href="https://maximumvolumemusic.com/review-smoking-snakes-all-lights-on-2026/" target="_blank" rel="noreferrer">
              <PressSource>Maximum Volume Music</PressSource>
              <PressScore>Andy Thorley</PressScore>
              <PressQuote>“This record shines into all the dark corners.”</PressQuote>
            </PressCard>
            <PressCard href="https://www.woodysrockreviews.co.uk/home/album-reviews/smoking-snakes-all-lights-on" target="_blank" rel="noreferrer">
              <PressSource>Woody’s Rock Reviews</PressSource>
              <PressScore>Woody</PressScore>
              <PressQuote>“One of the year’s most entertaining melodic rock releases.”</PressQuote>
            </PressCard>
          </PressGrid>
        </AlbumPress>

        <LatestRelease>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Debut Album
          </SectionTitle>
          <AlbumCover
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              backgroundImage: 'url(/danger-zone-album-cover.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
            aria-label="Smoking Snakes Danger Zone album cover"
          />
          <AlbumTitle>"Danger Zone"</AlbumTitle>
          <AlbumDescription>
            "Danger Zone," the debut album from Swedish band Smoking Snakes, is a high-energy sleaze metal record that pays homage to 80s hard rock and metal, particularly bands like W.A.S.P., RATT, and Dokken. Reviews praise the album's catchy, anthemic choruses, driving rhythms, and electrifying guitar riffs, noting the band's youthful energy and strong musicianship. Available on all digital platforms.
          </AlbumDescription>
          <StreamingButtons>
            <StreamingButton href="https://open.spotify.com/artist/4QanEE5Wrkq1JhWMpWKz4f?si=tYmQ49OiQT-KxGhyFoTEmA" target="_blank">
              <FaSpotify />
              Spotify
            </StreamingButton>
            <StreamingButton href="https://music.apple.com/us/artist/smoking-snakes/1618982403" target="_blank">
              <FaApple />
              Apple Music
            </StreamingButton>
            <StreamingButton href="https://youtube.com/@smokingsnakesofsweden" target="_blank">
              <FaYoutube />
              YouTube
            </StreamingButton>
          </StreamingButtons>
          
          <BuyAlbumSection>
            <BuyAlbumButton 
              href="https://www.frontiers.it/artist/2192" 
              target="_blank"
              rel="noopener noreferrer"
            >
              <FrontiersLogo src="/frontiers.png" alt="Frontiers Records" />
              <span>Buy the Album</span>
            </BuyAlbumButton>
          </BuyAlbumSection>
        </LatestRelease>

        <SpotifyPlayer>
          <SpotifyPlayerTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Spotify
          </SpotifyPlayerTitle>
          <SpotifyEmbedContainer
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <iframe
              style={{ borderRadius: 0 }}
              src="https://open.spotify.com/embed/artist/4QanEE5Wrkq1JhWMpWKz4f?utm_source=generator"
              width="100%"
              height="352"
              frameBorder="0"
              allowFullScreen=""
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </SpotifyEmbedContainer>
        </SpotifyPlayer>

        <FeaturedSection>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Reviews
          </SectionTitle>
          <FeaturedGrid>
            <FeaturedCard
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <CardIcon>
                <img src="/metal-temple.svg" alt="Metal Temple" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </CardIcon>
              <CardTitle>Metal Temple - 10/10 Masterpiece</CardTitle>
              <CardDescription>
                "Danger Zone" receives a perfect score! Metal Temple praises our high-energy sleaze metal sound, 
                calling it "a sleaze metal masterpiece" with "electrifying" performances.
              </CardDescription>
              <CardLink href="https://metal-temple.com/review/smoking-snakes-danger-zone/" target="_blank">
                Read Full Review →
              </CardLink>
            </FeaturedCard>
            <FeaturedCard
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <CardIcon>
                <img src="/meta-forces.jpeg" alt="Metal Forces Magazine" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </CardIcon>
              <CardTitle>Metal Forces Magazine - 8/10</CardTitle>
              <CardDescription>
                "Strong debut full-length of driving heavy rock" with "swaggering metal that attracts the girls, 
                kicks down doors and revs engines." Neil Arnold calls us "my new favourite band."
              </CardDescription>
              <CardLink href="https://www.metalforcesmagazine.com/site/album-review-smoking-snakes-danger-zone/" target="_blank">
                Read Full Review →
              </CardLink>
            </FeaturedCard>
            <FeaturedCard
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <CardIcon>
                <img src="/metal-roos.png" alt="Metal-Roos" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </CardIcon>
              <CardTitle>Metal-Roos - Album of the Year Contender</CardTitle>
              <CardDescription>
                "A breathtaking debut" with "Album Of The Year aura" that "knocks listeners into the next fucking week...and beyond!" 
                Iron Mathew calls it "superb album of highly head-banging and immensely infectious heavy metal."
              </CardDescription>
              <CardLink href="https://metal-roos.com.au/smoking-snakes-danger-zone-album-review/" target="_blank">
                Read Full Review →
              </CardLink>
            </FeaturedCard>

          </FeaturedGrid>
          
          <AwardsSection>
            <AwardsText>
              Danger Zone was double-nominated at Rocknyttpriset 2024 — Album of the Year and Breakthrough of the Year. These nods cemented Smoking Snakes as one of Sweden's fastest-rising rock acts.
            </AwardsText>
          </AwardsSection>
        </FeaturedSection>
      </HomeContainer>
    </>
  );
};

export default Home;
