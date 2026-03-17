'use client';

import { useState } from 'react';
import IntroAnimation from './IntroAnimation';
import NavBar from './NavBar';
import ScoreboardTicker from './ScoreboardTicker';
import HeroSection from './HeroSection';
import Countdown from './Countdown';
import OurStory from './OurStory';
import WeddingDetails from './WeddingDetails';
import PhotoAlbum from './PhotoAlbum';
import PlayerPass from './PlayerPass';
import DinkGame from './DinkGame';
import Guestbook from './Guestbook';
import Footer from './Footer';
import BackgroundMusic from './BackgroundMusic';
import CustomCursor from './CustomCursor';

interface MainContentProps {
  guestName?: string;
}

export default function MainContent({ guestName }: MainContentProps) {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      <CustomCursor />
      <IntroAnimation onComplete={() => setIntroComplete(true)} guestName={guestName} />

      {introComplete && (
        <>
          <BackgroundMusic />
          <NavBar />
          <main>
            <ScoreboardTicker />
            <HeroSection guestName={guestName} />
            <Countdown />
            <OurStory />
            <WeddingDetails />
            <PhotoAlbum />
            <PlayerPass />
            <DinkGame />
            <Guestbook />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
