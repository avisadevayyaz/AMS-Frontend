import React from "react";
import { Button, Card, Col, Form, InputGroup } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";
import { Link } from "react-router-dom";

const SingUpScreen = ({
  setpasswordshow1,
  passwordshow1,
  handleSubmit,
  handleChange,
  handleValue,
  touched,
  errors,
  loader,
}) => {
  return (
    <>
      <div
        className="bg-primary"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-50px",
            right: "-50px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        ></div>
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}
        ></div>

        <div className="px-3 px-sm-0" style={{ width: "100%", zIndex: 1 }}>
          <div className="d-flex justify-content-center align-items-center authentication authentication-basic">
            <Col xxl={4} xl={5} lg={5} md={6} sm={8} className="col-12">
              <div className="text-center mb-0">
                <h1
                  className="mb-0"
                  style={{
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: "2.5rem",
                    textShadow: "0 2px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  AMS
                </h1>
                <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1rem" }}>
                  Attendance Management System
                </p>
              </div>

              <Card
                className="custom-card border-0 shadow-lg"
                style={{ borderRadius: "16px", overflow: "hidden" }}
              >
                <Card.Body className="p-4">
                  <div className="text-center mb-4">
                    <h4 className="fw-bold mb-2" style={{ color: "#2c3e50" }}>
                      Welcome to AMS!
                    </h4>
                    <p className="text-muted">
                      Sign up to continue to your account
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <div className="row gy-3">
                      <Col xl={12} className="mb-3">
                        <Form.Label
                          className="form-label fw-semibold"
                          style={{ color: "#2c3e50" }}
                        >
                          <i className="ri-user-line me-2 text-primary"></i>
                          Full Name
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text
                            className="bg-secondary border-end-0"
                            style={{ borderRadius: "8px 0 0 8px" }}
                          >
                            <i className="ri-user-line text-white"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            className="form-control-lg border-start-0 shadow-sm"
                            placeholder="Enter your full name"
                            onChange={handleChange}
                            value={handleValue?.name}
                            name="name"
                            autoComplete="off"
                            style={{
                              borderRadius: "0 8px 8px 0",
                              borderLeft: "none",
                            }}
                          />
                        </InputGroup>
                        {errors?.name && touched?.name && (
                          <div
                            className="mt-2 p-2 rounded"
                            style={{
                              background: "rgba(231, 76, 60, 0.1)",
                              border: "1px solid rgba(231, 76, 60, 0.3)",
                            }}
                          >
                            <small className="text-danger">
                              <i className="ri-error-warning-line me-1"></i>
                              {errors?.name}
                            </small>
                          </div>
                        )}
                      </Col>

                      <Col xl={12} className="mb-3">
                        <Form.Label
                          className="form-label fw-semibold"
                          style={{ color: "#2c3e50" }}
                        >
                          <i className="ri-mail-line me-2 text-primary"></i>
                          Email Address
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text
                            className="bg-secondary border-end-0"
                            style={{ borderRadius: "8px 0 0 8px" }}
                          >
                            <i className="ri-mail-line text-white"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="email"
                            className="form-control-lg border-start-0 shadow-sm"
                            placeholder="Enter your email"
                            onChange={handleChange}
                            value={handleValue?.email}
                            name="email"
                            autoComplete="off"
                            style={{
                              borderRadius: "0 8px 8px 0",
                              borderLeft: "none",
                            }}
                          />
                        </InputGroup>
                        {errors?.email && touched?.email && (
                          <div
                            className="mt-2 p-2 rounded"
                            style={{
                              background: "rgba(231, 76, 60, 0.1)",
                              border: "1px solid rgba(231, 76, 60, 0.3)",
                            }}
                          >
                            <small className="text-danger">
                              <i className="ri-error-warning-line me-1"></i>
                              {errors?.email}
                            </small>
                          </div>
                        )}
                      </Col>

                      <Col xl={12} className="mb-2">
                        <Form.Label
                          htmlFor="signin-password"
                          className="form-label fw-semibold d-block"
                          style={{ color: "#2c3e50" }}
                        >
                          <i className="ri-lock-line me-2 text-primary"></i>
                          Password
                          {/* <Link
                            to={`/forget-password`}
                            className="text-primary float-end text-decoration-none"
                            style={{
                              fontWeight: "500",
                              fontSize: "0.85rem",
                            }}
                          >
                            <i className="ri-lock-unlock-line me-1"></i>
                            Forgot Password?
                          </Link> */}
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text
                            className="bg-secondary border-end-0"
                            style={{ borderRadius: "8px 0 0 8px" }}
                          >
                            <i className="ri-lock-line text-white"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type={passwordshow1 ? "text" : "password"}
                            className="form-control-lg border-start-0 border-end-0 shadow-sm"
                            id="password"
                            placeholder="Enter your password"
                            onChange={handleChange}
                            value={handleValue?.password}
                            name="password"
                            autoComplete="off"
                            style={{ borderLeft: "none", borderRight: "none" }}
                          />
                          <Button
                            variant=""
                            className="btn bg-secondary border-start-0"
                            onClick={() => setpasswordshow1(!passwordshow1)}
                            style={{
                              borderRadius: "0 8px 8px 0",
                              borderLeft: "none",
                            }}
                          >
                            <i
                              className={`${passwordshow1
                                  ? "ri-eye-line"
                                  : "ri-eye-off-line"
                                } text-white`}
                              style={{ fontSize: "1.1rem" }}
                            ></i>
                          </Button>
                        </InputGroup>
                        {errors?.password && touched?.password && (
                          <div
                            className="mt-2 p-2 rounded"
                            style={{
                              background: "rgba(231, 76, 60, 0.1)",
                              border: "1px solid rgba(231, 76, 60, 0.3)",
                            }}
                          >
                            <small className="text-danger">
                              <i className="ri-error-warning-line me-1"></i>
                              {errors?.password}
                            </small>
                          </div>
                        )}

                        <div className="mt-3">
                          <div className="form-check">
                            <Form.Check
                              style={{ transform: "scale(1.1)" }}
                              value={handleValue?.remember}
                              onChange={handleChange}
                              id="defaultCheck1"
                              className="px-4"
                              name="remember"
                              type="checkbox"
                            />
                            <Form.Label
                              className="form-check-label text-muted fw-normal"
                              htmlFor="defaultCheck1"
                              style={{ marginLeft: "0.5rem" }}
                            >
                              Remember me
                            </Form.Label>
                          </div>
                        </div>
                      </Col>

                      <Col xl={12} className="d-grid mt-">
                        <button
                          type="submit"
                          disabled={loader}
                          className="btn btn-lg bg-secondary text-white border-0 shadow-sm"
                          style={{
                            borderRadius: "10px",
                            padding: "0.9rem",
                            fontWeight: "600",
                            fontSize: "1rem",
                            transition: "all 0.3s ease",
                          }}
                          onMouseEnter={(e) => {
                            if (!loader) {
                              e.target.style.transform = "translateY(-2px)";
                              e.target.style.boxShadow =
                                "0 8px 24px rgba(0,0,0,0.2)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.boxShadow =
                              "0 4px 12px rgba(0,0,0,0.1)";
                          }}
                        >
                          {loader ? (
                            <>
                              <Smloader size="text-white spinner-border-sm" />
                              <span className="ms-2">Signing in...</span>
                            </>
                          ) : (
                            <>
                              <i className="ri-login-circle-line me-2 align-middle"></i>
                              Sign In to Account
                            </>
                          )}
                        </button>
                      </Col>
                    </div>
                  </Form>

                  <div className="text-center mt-4 pt-3 border-top">
                    <p
                      className="text-muted mb-0"
                      style={{ fontSize: "0.85rem" }}
                    >
                      <i className="ri-lock-line me-1"></i>
                      Your information is secure and encrypted
                    </p>
                  </div>
                </Card.Body>
              </Card>

              <div className="text-center text-secondary mt-4">
                <p
                  style={{ color: "rgb(255,255,255,0.7)", fontSize: "0.85rem" }}
                >
                  &copy; {new Date().getFullYear()} AMS. All rights reserved.
                </p>
              </div>
            </Col>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingUpScreen;
