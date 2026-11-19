import React, { useState } from 'react';
import styled from 'styled-components';
import { Helmet } from 'react-helmet-async';

const photos = [
  { src: '/photos/frontiers-live.jpg', alt: 'Smoking Snakes live' },
  { src: '/photos/band-1.jpg', alt: 'Smoking Snakes' },
  { src: '/photos/band-2.jpg', alt: 'Smoking Snakes' },
  { src: '/photos/band-3.jpg', alt: 'Smoking Snakes' },
  { src: '/photos/band-4.jpg', alt: 'Smoking Snakes' },
  { src: '/photos/brett.jpg', alt: 'Brett Martin' },
  { src: '/photos/andy.jpg', alt: 'Andy Delarge' },
  { src: '/photos/mackey.jpg', alt: 'Mackey Gee' },
  { src: '/photos/rob.jpg', alt: 'Rob Raw' },
];

const Page = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
`;

const Title = styled.h1`
  text-align: center;
  color: #ff1a1a;
  font-family: 'Cinzel', 'Times New Roman', serif;
  font-size: clamp(2rem, 5vw, 3rem);
  letter-spacing: 0.18em;
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.75rem;
`;

const Shot = styled.button`
  display: block;
  padding: 0;
  border: 1px solid #1c1c1c;
  background: #050505;
  cursor: pointer;
  aspect-ratio: 1;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
`;

const FullImage = styled.img`
  max-width: min(1100px, 100%);
  max-height: 90vh;
  object-fit: contain;
`;

const Close = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #ffffff;
  font-family: 'Oswald', 'Arial Narrow', sans-serif;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.9rem;
  cursor: pointer;
`;

const Photos = () => {
  const [open, setOpen] = useState(null);

  return (
    <>
      <Helmet>
        <title>Photos | Smoking Snakes</title>
        <meta name="description" content="Photos of Smoking Snakes, sleaze metal from Gothenburg." />
      </Helmet>
      <Page>
        <Title>Photos</Title>
        <Grid>
          {photos.map((photo) => (
            <Shot key={photo.src} type="button" onClick={() => setOpen(photo)} aria-label={photo.alt}>
              <img src={photo.src} alt={photo.alt} />
            </Shot>
          ))}
        </Grid>
      </Page>
      {open && (
        <Lightbox onClick={() => setOpen(null)}>
          <Close type="button" onClick={() => setOpen(null)}>Close</Close>
          <FullImage src={open.src} alt={open.alt} />
        </Lightbox>
      )}
    </>
  );
};

export default Photos;
