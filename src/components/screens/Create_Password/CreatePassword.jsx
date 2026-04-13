import { Button, Card, Col, Form, InputGroup } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";
import { Fragment, useState } from "react";

const CreatePassword = ({
  handleCreatePassword,
  handleChange,
  handleValue,
  touched,
  loader,
  error,
}) => {
  const [passwordshow1, setpasswordshow1] = useState(false);
  const [passwordshow2, setpasswordshow2] = useState(false);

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
                  <div className="text-center mb-4">
                    <h4 className="fw-bold mb-2" style={{ color: '#2c3e50' }}>
                      Create New Password
                    </h4>
                  </div>

                  <div className="row gy-4">
                    <Col xl={12}>
                      <Form.Label
                        className="form-label fw-semibold mb-2"
                        style={{ color: '#2c3e50', fontSize: '0.95rem' }}
                      >
                        <i className="ri-lock-line me-2 text-primary"></i>
                        New Password
                      </Form.Label>
                      <InputGroup className="shadow-sm border">
                        <InputGroup.Text 
                          className="bg-secondary border-0"
                          style={{ borderRadius: '10px 0 0 10px' }}
                        >
                          <i className="ri-lock-line text-white" style={{ fontSize: '1.2rem' }}></i>
                        </InputGroup.Text>
                        <Form.Control
                          type={passwordshow1 ? "text" : "password"}
                          className="form-control-lg border-0"
                          id="create-password"
                          name="password"
                          onChange={handleChange}
                          value={handleValue.password}
                          placeholder="Enter new password"
                          style={{
                            fontSize: '0.95rem',
                            padding: '0.75rem 1rem'
                          }}
                        />
                        <Button
                          variant=""
                          className="btn bg-secondary border-0"
                          type="button"
                          onClick={() => setpasswordshow1(!passwordshow1)}
                          style={{ borderRadius: '0 10px 10px 0' }}
                        >
                          <i
                            className={`${passwordshow1 ? "ri-eye-line" : "ri-eye-off-line"} text-white`}
                            style={{ fontSize: '1.2rem' }}
                          ></i>
                        </Button>
                      </InputGroup>
                      {error.password && touched.password && (
                        <div 
                          className="mt-2 p-3 rounded-3"
                          style={{ 
                            background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%)',
                            border: '1px solid rgba(231, 76, 60, 0.3)'
                          }}
                        >
                          <small className="text-danger fw-semibold">
                            <i className="ri-error-warning-line me-2"></i>
                            {error.password}
                          </small>
                        </div>
                      )}
                    </Col>

                    <Col xl={12}>
                      <Form.Label
                        className="form-label fw-semibold mb-2"
                        style={{ color: '#2c3e50', fontSize: '0.95rem' }}
                      >
                        <i className="ri-lock-2-line me-2 text-primary"></i>
                        Confirm Password
                      </Form.Label>
                      <InputGroup className="shadow-sm border">
                        <InputGroup.Text 
                          className="bg-secondary border-0"
                          style={{ borderRadius: '10px 0 0 10px' }}
                        >
                          <i className="ri-lock-2-line text-white" style={{ fontSize: '1.2rem' }}></i>
                        </InputGroup.Text>
                        <Form.Control
                          type={passwordshow2 ? "text" : "password"}
                          value={handleValue.confirmPassword}
                          onChange={handleChange}
                          className="form-control-lg border-0"
                          id="create-confirmpassword"
                          name="confirmPassword"
                          placeholder="Confirm your password"
                          style={{
                            fontSize: '0.95rem',
                            padding: '0.75rem 1rem'
                          }}
                        />
                        <Button
                          variant=""
                          className="btn bg-secondary border-0"
                          type="button"
                          onClick={() => setpasswordshow2(!passwordshow2)}
                          style={{ borderRadius: '0 10px 10px 0' }}
                        >
                          <i
                            className={`${passwordshow2 ? "ri-eye-line" : "ri-eye-off-line"} text-white`}
                            style={{ fontSize: '1.2rem' }}
                          ></i>
                        </Button>
                      </InputGroup>
                      {error.confirmPassword && touched.confirmPassword && (
                        <div 
                          className="mt-2 p-3 rounded-3"
                          style={{ 
                            background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%)',
                            border: '1px solid rgba(231, 76, 60, 0.3)'
                          }}
                        >
                          <small className="text-danger fw-semibold">
                            <i className="ri-error-warning-line me-2"></i>
                            {error.confirmPassword}
                          </small>
                        </div>
                      )}
                    </Col>

                    <Col xl={12} className="d-grid mt-4">
                      <Button
                        onClick={() => handleCreatePassword()}
                        variant=""
                        className="btn btn-lg bg-secondary text-white border-0"
                        disabled={loader}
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
                            <span className="ms-2">Updating...</span>
                          </>
                        ) : (
                          <>
                            <i className="ri-check-line me-2" style={{ fontSize: '1.2rem' }}></i>
                            Reset Password
                          </>
                        )}
                      </Button>
                    </Col>
                  </div>

                  <div 
                    className="mt-3 p-3 rounded"
                    style={{
                      background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
                      border: '1px solid rgba(52, 152, 219, 0.2)'
                    }}
                  >
                    <small className="text-muted">
                      <i className="ri-information-line me-2 text-info"></i>
                      <strong>For strong password must contain:</strong>
                      <ul className="mb-0 mt-2" style={{ paddingLeft: '1.5rem' }}>
                        <li>At least 8 characters</li>
                        <li>One uppercase & lowercase letter</li>
                        <li>One number</li>
                      </ul>
                    </small>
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

export default CreatePassword;