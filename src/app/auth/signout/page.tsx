'use client';

import { signOut } from 'next-auth/react'; // v5 compatible
import { Button, Col, Row } from 'react-bootstrap';

/** After the user clicks the "SignOut" link in the NavBar, log them out and display this page. */
const SignOut = () => (
  <div className="container align-items-center d-flex" style={{ minHeight: '65vh' }}>
    <Col id="signout-page" className="text-center">
      <h2 className="fs-1 mb-2">Do you want to sign out?</h2>
      <Row className="d-flex justify-content-center">
        <Col xs="auto" className="py-3">
          <Button variant="secondary" className="custom-home-button"
                  style={{ fontSize: 'clamp(0.7rem, 1vw, 1rem)',
                           padding: '0.5em 1em',
                        }}
                  onClick={() => signOut({ callbackUrl: '/'})}>
            Sign Out
          </Button>
        </Col>
        <Col xs="auto" className="py-3">
          <Button variant="danger" style={{ fontSize: 'clamp(0.7rem, 1vw, 1rem)',
                           padding: '0.5em 1em',
                        }}
                  className="btn-danger" href="/">
            Cancel
          </Button>
        </Col>
      </Row>
    </Col>
  </div>
);

export default SignOut;
