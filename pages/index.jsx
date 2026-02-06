import { Fragment } from 'react';
import Head from 'next/head';
import PageProgress from 'components/PageProgress';
import Hero from 'components/Hero';
import About from 'components/About';
import CardCarousal from 'components/CardCarousal';

import { homeCardSlider, hero } from '../src/data';

const Home = () => {
  return (
    <Fragment>
      {/* Page loading progress bar */}
      <PageProgress />

      {/* SEO and metadata */}
      <Head>
        <title>Digital Visitor Pass Mobile App</title>
        <meta
          name="description"
          content="Deliver a touchless visitor check-in experience with QR code passes, pre-registration, and compliance-ready reporting."
        />
        <link rel="canonical" href="https://digital-visitor-pass.com/" />
      </Head>

      {/* Main content wrapper */}
      <main className="content-wrapper overflow-hidden">
        {/* Hero section */}
        <Hero arr={hero} />

        {/* About section - Automation Solutions Provider */}
        <section className="wrapper">
          <div className="container py-12 py-md-14">
            <About
              headingH1="Simplify Visitor Check-In"
              para="Deliver a modern lobby experience with a mobile-first visitor pass platform. Pre-register guests, capture IDs, and send QR code passes before arrival. Hosts receive instant notifications while security teams stay compliant with real-time visitor logs and analytics."
              imgPosition="left"
              src="/img/home/automation-solutions-provider.webp"
            />
          </div>
        </section>

        {/* Product carousel section */}
        <section className="wrapper bg-gray">
          <div className="container py-12 py-md-14">
            <div className="row mb-4">
              <div className="d-flex flex-column align-items-start justify-content-center">
                <h2 className="fs-46 text-center">Explore Key Visitor Pass Features</h2>
              </div>
            </div>
            <hr className="m-0 text-muted" />
            <hr className="m-0 mt-1 mb-md-12 mb-6 text-muted" />
            <CardCarousal arr={homeCardSlider} />
          </div>
        </section>
      </main>
    </Fragment>
  );
};

export default Home;
