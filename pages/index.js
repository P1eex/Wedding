import Head from 'next/head';
import { Box, Container } from '@mui/material';

import Hero from '../components/Hero';
import Countdown from '../components/Countdown';
import Details from '../components/Details';
import Timeline from '../components/Timeline';
import DressCode from '../components/DressCode';
import RsvpForm from '../components/RsvpForm';
import Footer from '../components/Footer';
import BackgroundLayer from '../components/BackgroundLayer';
import BackgroundSwitcher from '../components/BackgroundSwitcher';
import { readDressCodeImages } from '../lib/dressCodeImages';
import { readBackgroundImages } from '../lib/backgroundImages';

export async function getStaticProps() {
  return {
    props: {
      dressImages: readDressCodeImages(),
      backgrounds: readBackgroundImages(),
    },
  };
}

export default function HomePage({ dressImages }) {
  return (
    <>
      <Head>
        <title>Приглашение на свадьбу</title>
        <meta name="description" content="Свадебное приглашение" />
      </Head>

      <Box
        sx={{
          minHeight: '100vh',
          position: 'relative',
          overflowX: 'hidden',
        }}
      >
        <BackgroundLayer />

        <Container
          maxWidth="md"
          sx={{
            position: 'relative',
            zIndex: 1,
            py: { xs: 4, md: 8 },
          }}
        >
          <Hero />

          <Box id="countdown" sx={{ scrollMarginTop: 24 }}>
            <Countdown />
          </Box>

          <Box id="details" sx={{ scrollMarginTop: 24 }}>
            <Details />
          </Box>

          <Box id="timeline" sx={{ scrollMarginTop: 24 }}>
            <Timeline />
          </Box>

          <Box id="dresscode" sx={{ scrollMarginTop: 24 }}>
            <DressCode images={dressImages} />
          </Box>

          <Box id="rsvp" sx={{ scrollMarginTop: 24 }}>
            <RsvpForm />
          </Box>

          <Footer />
        </Container>

        <BackgroundSwitcher />
      </Box>
    </>
  );
}