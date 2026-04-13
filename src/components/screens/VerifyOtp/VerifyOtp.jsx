import { Fragment, useRef, useCallback, useState, useEffect } from "react";
import { selectAuthLoader } from "../../../selectors/selectors";
import { sendOtp } from "../../../pages/Login/redux/action";
import { handleError } from "../../../utils/handleError";
import { Card, Col, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Smloader from "../../common/smloader/smloader";

const VerifyOtp = ({ handleVerifyOtp, email }) => {
  const [timer, setTimer] = useState(60);
  const loader = useSelector(selectAuthLoader);
  const dispatch = useDispatch();

  const inputRefs = {
    one: useRef(null),
    two: useRef(null),
    three: useRef(null),
    four: useRef(null),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = `${inputRefs.one.current.value}${inputRefs.two.current.value}${inputRefs.three.current.value}${inputRefs.four.current.value}`;
    if (!otp) return;

    try {
      await dispatch(handleVerifyOtp(e, otp));
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    const timerInterval = setTimeout(() => {
      if (timer <= 0) {
        setTimer(-1);
        return;
      }
      return setTimer(timer - 1);
    }, 1000);

    return () => {
      clearTimeout(timerInterval);
    };
  }, [timer]);

  const handleInputChange = useCallback(
    (currentId, nextId) => {
      const currentInput = inputRefs[currentId].current;

      if (currentInput && currentInput.value.length === 1) {
        const nextInput = inputRefs[nextId] ? inputRefs[nextId].current : null;

        if (nextInput) {
          nextInput.focus();
        }
      }
    },
    [inputRefs]
  );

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
                      Verify Your Email
                    </h4>
                    <p className="text-muted" style={{ fontSize: '0.95rem' }}>
                      Enter the 4-digit code sent to
                    </p>
                    <p className="fw-semibold mb-0" style={{ color: '#3498db' }}>
                      {email}
                    </p>
                  </div>

                  <form onSubmit={(e) => handleSubmit(e)}>
                    <div className="mb-3">
                      <Form.Label
                        className="form-label fw-semibold mb-3 text-center d-block"
                        style={{ color: '#2c3e50', fontSize: '0.95rem' }}
                      >
                        <i className="ri-key-line me-2 text-primary"></i>
                        Enter Verification Code
                      </Form.Label>
                      <Row className="g-4 px-3 justify-content-center">
                        {['one', 'two', 'three', 'four'].map((fieldName, index) => (
                          <div className="col-3" key={fieldName}>
                            <Form.Control
                              type="text"
                              className="form-control-lg text-center fw-bold shadow-sm"
                              id={fieldName}
                              maxLength={1}
                              onChange={() => handleInputChange(fieldName, index < 3 ? ['two', 'three', 'four'][index] : "nextInputId")}
                              ref={inputRefs[fieldName]}
                              style={{
                                transition: 'all 0.3s ease',
                                borderRadius: '12px',
                                height: '40px',
                              }}
                              onFocus={(e) => {
                                e.target.style.borderColor = '#3498db';
                                e.target.style.boxShadow = '0 0 0 0.2rem rgba(52, 152, 219, 0.15)';
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = '#dee2e6';
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                        ))}
                      </Row>
                    </div>

                    <div
                      className="text-center p-1 rounded mb-3"
                      style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        border: '1px solid #dee2e6'
                      }}
                    >
                      <small className="text-muted">
                        <i className="ri-time-line me-1"></i>
                        Didn't receive the code?{" "}
                        {loader ? (
                          <span className="text-primary fw-semibold">
                            <Smloader size="spinner-border-sm" /> Sending...
                          </span>
                        ) : timer <= 0 ? (
                          <span
                            onClick={async () => {
                              await dispatch(
                                sendOtp({ email: email, method: "reset" })
                              );
                              setTimer(60);
                            }}
                            className="text-primary fw-semibold"
                            style={{ cursor: 'pointer', textDecoration: 'underline' }}
                            role="button"
                          >
                            Resend Code
                          </span>
                        ) : (
                          <span className="fw-bold" style={{ color: '#27ae60' }}>
                            Resend in {timer}s
                          </span>
                        )}
                      </small>
                    </div>

                    <div className="d-grid">
                      <button
                        type="submit"
                        disabled={loader}
                        className="btn btn-lg bg-secondary text-white border-0"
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
                            <span className="ms-2">Verifying...</span>
                          </>
                        ) : (
                          <>
                            <i className="ri-checkbox-circle-line me-2" style={{ fontSize: '1.2rem' }}></i>
                            Verify Code
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  <div
                    className="text-center mt-3 p-2 rounded"
                    style={{
                      background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%)',
                      border: '1px solid rgba(231, 76, 60, 0.2)'
                    }}
                  >
                    <small className="text-danger fw-semibold">
                      <i className="ri-shield-check-line me-2"></i>
                      Do not share this code with anyone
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

export default VerifyOtp;
