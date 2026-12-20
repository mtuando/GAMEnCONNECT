'use client';

import Link from 'next/link';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';

/** The sign in page. */
const SignIn = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      setError('Invalid email or password.');
      return;
    }

    router.push('/profile');
    router.refresh();
  };

  return (
    <main>
      <Container>
        <Row className="justify-content-center ">
          <Col xs={5}>
            <h1 className="text-center mt-5 mb-2">Sign In</h1>
            <Card className="custom-card-body">
              <Card.Body>
                {error && <Alert variant="danger">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group controlId="formBasicEmail">
                    <Form.Label>Email</Form.Label>
                    <input name="email" type="email" required className="form-control" />
                  </Form.Group>

                  <Form.Group>
                    <Form.Label className="pt-2">Password</Form.Label>
                    <input name="password" type="password" required className="form-control" />
                  </Form.Group>
                  <Button type="submit" className="mt-3">
                    Sign in
                  </Button>
                </Form>
              </Card.Body>

              <Card.Footer>
                Don&apos;t have an account? <Link href="/auth/signup">Sign up</Link>
              </Card.Footer>
              
              {/* For Future Use

              <Card.Footer>
                Forgot Password? <Link href="/auth/forgot-password">Click here</Link>
              </Card.Footer> */}
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default SignIn;
