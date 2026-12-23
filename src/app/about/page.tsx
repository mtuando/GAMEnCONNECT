import { redirect } from 'next/navigation';
import { Container } from 'react-bootstrap';
import type { Metadata } from 'next';
import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About',
};

const AboutPage = async () => {
  const session = await auth();

  if (session?.user?.role === 'ADMIN') {
    redirect('/admin/manage');
  }

  return (
    <main>
      <Container className="py-1 mt-5">
        <h1>
          About
          <br />
          GAMEnCONNECT
        </h1>

        <div className="shortline pb-4">____________________________</div>

        <p className="mb-2 p-5 text-align-center">
          <small>
          To Ella, John, Mason, and Peyton, thank you for the countless hours of hard work, dedication, and collaboration that you put into this project. 
          Your commitment to excellence and your passion for creating a platform that connects students through gaming is truly inspiring. 
          It has been an honor to work alongside such talented individuals, and I am grateful for the opportunity to learn from each of you. 
          Your contributions have made this project a success, and I am proud to have been a part of this journey with you.
          </small>
        </p>

        <p>
          Continuing where <a href="https://uh-gamelink.vercel.app/" target="_blank" rel="noopener noreferrer">UH GameLink</a> left off, GAMEnCONNECT aims to provide a platform where students can discover new games, find teammates,
          and build friendships through gaming. Whether you enjoy competitive shooters, casual
          sandbox games, or anything in between, GAMEnCONNECT helps bring players of all sorts together.
        </p>

        <br />

        <p>
          This project was built using Next.js, Prisma, and React Bootstrap as part of a
          collaborative software development course.
        </p>
      </Container>
    </main>
  );
};

export default AboutPage;