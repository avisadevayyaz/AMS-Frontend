import { Button, Card, Col, Form, InputGroup } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";
import { Link, useNavigate } from "react-router-dom";
import { Fragment } from "react";

const SendOtp = ({
  handleSendEmail,
  handleChange,
  handleValue,
  error,
  touched,
  loader,
}) => {
  const navigate = useNavigate();

  return (
    <Fragment>
      <div 
        className="bg-primary"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(10px)'
        }}></div>

        <div className="px-3 px-sm-0" style={{ width: '100%', zIndex: 1 }}>
          <div className="d-flex justify-content-center align-items-center authentication authentication-basic">
            <Col xxl={4} xl={5} lg={5} md={6} sm={8} className="col-12">
            
              <Card 
                className="border-0 shadow-lg"
                style={{ borderRadius: '16px', overflow: 'hidden' }}
              >
                <Card.Body className="p-4">
                  <div className="text-center">
                    <h4 className="fw-bold mb-2" style={{ color: '#2c3e50' }}>
                      Forgot Password?
                    </h4>
                    <p className="text-muted" style={{ fontSize: '0.95rem' }}>
                      No worries! Enter your email and get otp to verify
                    </p>
                  </div>

                  <form onSubmit={handleSendEmail}>
                    <Form.Group className="mb-4">
                      <Form.Label
                        className="form-label fw-semibold mb-2"
                        style={{ color: '#2c3e50', fontSize: '0.95rem' }}
                      >
                        <i className="ri-mail-line me-2 text-primary"></i>
                        Email Address
                      </Form.Label>
                      <InputGroup className="shadow-sm border">
                        <InputGroup.Text 
                          className="bg-secondary border-0"
                          style={{ 
                            borderRadius: '10px 0 0 10px',
                          }}
                        >
                          <i className="ri-mail-line text-white" style={{ fontSize: '1.2rem' }}></i>
                        </InputGroup.Text>
                        <Form.Control
                          type="email"
                          className="form-control-lg border-0"
                          placeholder="your.email@company.com"
                          onChange={handleChange}
                          name="email"
                          value={handleValue?.email}
                          style={{ 
                            borderRadius: '0 10px 10px 0',
                            fontSize: '0.95rem',
                            padding: '0.75rem 1rem'
                          }}
                        />
                      </InputGroup>
                      {error.email && touched.email && (
                        <div 
                          className="mt-2 p-3 rounded-3"
                          style={{ 
                            background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%)',
                            border: '1px solid rgba(231, 76, 60, 0.3)'
                          }}
                        >
                          <small className="text-danger fw-semibold">
                            <i className="ri-error-warning-line me-2"></i>
                            {error.email}
                          </small>
                        </div>
                      )}
                    </Form.Group>

                    <div className="d-grid">
                      <Button
                        disabled={loader}
                        type="submit"
                        variant=""
                        className="btn btn-lg bg-secondary g-primary-gradient text-white border-0"
                        style={{
                          borderRadius: '12px',
                          fontWeight: '700',
                          fontSize: '1.05rem',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                        }}
                        onMouseEnter={(e) => {
                          if (!loader) {
                            e.target.style.transform = 'translateY(-3px)';
                            e.target.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                        }}
                      >
                        {loader ? (
                          <>
                            <Smloader size="text-white spinner-border-sm" />
                            <span className="ms-2">Sending...</span>
                          </>
                        ) : (
                          <>
                            <i className="ri-send-plane-line me-2" style={{ fontSize: '1.2rem' }}></i>
                            Continue
                          </>
                        )}
                      </Button>
                    </div>
                  </form>

                  <div className="text-center mt-4 pt-3 border-top">
                    <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                      Remember your password?{" "}
                      <Link 
                        onClick={() => navigate(-1)} 
                        className="text-primary text-decoration-none fw-semibold"
                      >
                        <i className="ri-login-circle-line me-1"></i>
                        Sign In
                      </Link>
                    </p>
                  </div>
                </Card.Body>
              </Card>

            </Col>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default SendOtp;