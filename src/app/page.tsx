'use client';

import Image from 'next/image';
import { useSession } from 'next-auth/react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { redirect } from 'next/navigation';
import Link from 'next/link';

const games = [
  '/games/apex-legends.jpg',
  '/games/counter-strike-2.png',
  '/games/fortnite.png',
  '/games/genshin-impact.png',
  '/games/league-of-legends.png',
  '/games/minecraft.png',
  '/games/overwatch-2.jpg',
  '/games/rocket-league.png',
  '/games/stardew-valley.png',
  '/games/super-smash-bros.png',
  '/games/valorant.png',
];

const scrollingGames = [...games, ...games];

const Home = () => {
  const { data: session, status } = useSession();

  if (session?.user.role === 'ADMIN') {
    redirect('/admin/manage');
  }
  
  const communityHref = session ? '/community' : '/auth/signin';
  const communityLabel = session ? 'Find' : 'Join';
  const libraryHref = session ? '/gamelibrary' : '/auth/signin';
  const LibraryLabel = 'View';
  const findPlayersHref = session ? '/findplayers' : '/auth/signin';
  const findPlayersLabel = 'Search';

  return (
    <main>
      <Container className="py-1 mt-5">
        <h1>
          Welcome to
          <br />
          GAMEnCONNECT
        </h1>

        <hr className="shortline mb-3 border-2" style={{ width: '120px' }} />

        <p>
          A continuation of UH GameLink, GAMEnCONNECT is a web application designed to help University of Hawai&apos;i students
          connect with other students through video games. Many students play games casually or
          competitively, but it can be difficult to find other UH students with similar interests,
          schedules, or favorite games. This project aims to make it easier for students to meet new
          people, discover gaming communities, and build connections through shared games.
        </p>

        <p>
          Explore the site&apos;s library, find players, and connect with the community!
        </p>

        <div className="game-belt">
          <div className="game-track">
            {scrollingGames.map((src, index) => (
              <div className="game-item" key={`${src}-${index}`}>
                <Image
                  src={src}
                  alt={`Game cover ${index + 1}`}
                  width={180}
                  height={240}
                  className="game-image"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <Row className="mb-2 mt-4">
            <Col className="text-center">
              <h3>Directory</h3>
              <hr className="shortline mx-auto" style={{ width: '120px' }} />
            </Col>
          </Row>

          <Row className="g-4 pb-5 pt-1 justify-content-center">
            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  See our game library to view what we play and add your favorites.
                </p>

                <Link
                  href={libraryHref}
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : LibraryLabel}
                </Link>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  Visit our community page to see UH&apos;s Discord game servers.
                </p>

                <Link
                  href={communityHref}
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : communityLabel}
                </Link>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  Learn more about the developers behind UH GameLink.
                </p>

                <Link
                  href="/about"
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : 'About'}

                </Link>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  Search for and connect with other players.
                </p>

                <Link
                  href={findPlayersHref}
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : findPlayersLabel}
                </Link>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  See other users&apos; experiences and feedback about UH GameLink.
                </p>

                <Link
                  href="/reviews"
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : 'Reviews'}
                </Link>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                <p>
                  Check out our upcoming events and tournaments.
                </p>

                <Link
                  href="/events"
                  passHref
                  className="btn custom-home-btn border-0 w-50 mx-auto mt-auto"
                >
                  {status === 'loading' ? 'Loading...' : 'Events'}
                </Link>
              </Card>
            </Col>
            
            {session && (  
              <Col xs={12} md={12} lg={8}>
                <Row className="g-4">
                  <Col xs={12} sm={6}>
                    <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                      <p className="w-85 text-center mx-auto">
                        Help us foster a supportive gaming community on campus, and report any instances of harassment or misconduct.
                      </p>

                      <Link
                        href="/report"
                        passHref
                        className="btn custom-home-btn border-0 w-75 mx-auto mt-auto"
                      >
                        Report
                      </Link> 
                    </Card>
                  </Col>

                  <Col xs={12} sm={6}>
                    <Card className="h-100 shadow-sm custom-card-body px-3 py-5 text-center d-flex flex-column">
                      <p className="w-85 text-center mx-auto">
                        Organize a gaming event or tournament? Add your event to our calendar and let the community know!
                      </p>

                      <Link
                        href="/organizeEvent"
                        passHref
                        className="btn custom-home-btn border-0 w-75 mx-auto mt-auto"
                      >
                        Add event
                      </Link>
                    </Card>
                  </Col>
                </Row>
              </Col>
              )}
          </Row>
        </div>
        <Row className="mt-5 mb-5">
          <Col className="text-center">
            <Card className="custom-card-body px-4 py-5 shadow-sm mx-auto" style={{ maxWidth: '40rem' }}>
              <h3>Need Help?</h3>
              <p className="mt-0 transparent-line">_______</p>
              <p className="mb-1 w-85 text-center mx-auto">
                For player-related issues, please head over to the <Link href="/report" passHref className="text-decoration-underline">Report Player</Link> page.
              </p>

              {/**
                Will implement to send email directly from clicking the email in the near future.
               */
               }
              <p className="mb-2 text-center mx-auto">
                For any concerns or technical issues, contact our administrator by email at:{' '}
                <Link href="mailto:admin@uhgamelink.com" className="text-decoration-none link-underline-opacity-100-hover text-reset">
                  <strong className="border-b border-transparent hover:border-current cursor-pointer">
                    admin@uhgamelink.com
                  </strong>
                </Link>
              </p>


            </Card>
          </Col>
        </Row>

        <Row className="mt-5 mb-5">
          <Col className="text-center">
            <Card className="custom-card-body px-4 py-5 shadow-sm mx-auto" style={{ maxWidth: '40rem' }}>
              <h3>Q&A</h3>
              <p className="mt-0 transparent-line">_______</p>
              <p className="mb-1 text-center mx-auto">
                To be added in near future. Looking forward to hear from you! <br /><br />
                For now, please leave your comments in our <Link href="/reviews" passHref className="text-decoration-underline">Reviews</Link> page.
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default Home;