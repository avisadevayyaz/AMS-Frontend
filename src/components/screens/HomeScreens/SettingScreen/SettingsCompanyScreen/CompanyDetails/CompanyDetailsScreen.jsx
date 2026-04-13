import { Card, Row, Col, Button, Form, InputGroup } from "react-bootstrap";
import Smloader from "../../../../../common/smloader/smloader";
import Pageheader from "../../../../../pageheader/pageheader";
import React from "react";

const CompanyDetailsScreen = ({
  formik,
  values,
  errors,
  handleSubmit,
  handleChange,
  handleBlur,
  setFieldValue,
  logoPreview,
  companyData,
  handleLogoChange,
  loading,
}) => {

console.log("companyData?.companyDetails",companyData?.companyDetails)
 const isFormChanged =
  values.companyName !== (companyData?.companyDetails?.companyName || "") ||
  values.defferedCut !== (companyData?.companyDetails?.defferedCut ?? 5) ||
  values.yearlyLeaves !== (companyData?.companyDetails?.yearlyLeaves ?? 5) ||
  values.DefferedDuration !== (companyData?.companyDetails?.DefferedDuration ?? 18) ||
  !!values.logo;


  return (
    <div>
      <Pageheader
        title="Company Details"
        heading="Company"
        active="Company Details"
      />

      <Form onSubmit={handleSubmit}>
        <Card className="shadow-sm mt-3 p-4">
          <Card.Header className="bg-white border-0 mb-3">
            <h5 className="fw-bold d-flex align-items-center gap-2">
              <i className="ri-building-line text-primary fs-4"></i>
              Company Information
            </h5>
          </Card.Header>

          <Card.Body className="p-4">

            <Row className="mb-3 align-items-center">
              <Col md={3} style={{ maxWidth: "170px" }}>
                <Form.Label className="fw-semibold mb-0">Company Logo</Form.Label>
              </Col>
              <Col md={9}>
                <div className="position-relative" style={{ width: "120px", height: "120px" }}>
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "100%",
                      height: "100%",
                      background: "rgba(0,0,0,0.05)",
                      overflow: "hidden",
                    }}
                  >
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Logo Preview"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : companyData?.companyDetails?.companyLogo ? (
                      <img
                        src={companyData?.companyDetails.companyLogo}
                        alt="Company Logo"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <i className="ri-building-2-line text-secondary" style={{ fontSize: "2.5rem" }}></i>
                    )}
                  </div>

                  <label
                    htmlFor="companyLogoInput"
                    className="position-absolute bottom-0 end-0 rounded-circle shadow bg-primary d-flex align-items-center justify-content-center"
                    style={{
                      width: "30px",
                      height: "30px",
                      cursor: "pointer",
                    }}
                  >
                    <i className="ri-pencil-line text-white"></i>
                  </label>
                  <input
                    id="companyLogoInput"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    style={{ display: "none" }}
                  />
                </div>
              </Col>
            </Row>

            <Row className="mb-5 align-items-center">
              <Col md={3} style={{ maxWidth: "170px" }}>
                <Form.Label className="fw-semibold mb-0">Company Name</Form.Label>
              </Col>
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text className="bg-light border-0">
                    <i className="ri-building-4-line text-primary"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    name="companyName"
                    placeholder="Enter company name"
                    className="bg-light border-0"
                    value={values.companyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    isInvalid={!!errors.companyName && formik.touched.companyName}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.companyName}
                  </Form.Control.Feedback>
                </InputGroup>
              </Col>
            </Row>

{/* Deferred Cut */}
<Row className="mb-4 align-items-center">
  <Col md={3} style={{ maxWidth: "170px" }}>
    <Form.Label className="fw-semibold mb-0">Deferred Cut (%)</Form.Label>
  </Col>
  <Col md={4}>
    <Form.Control
      type="number"
      name="defferedCut"
      value={values.defferedCut}
      onChange={handleChange}
      onBlur={handleBlur}
      min={0}
      className="bg-light border-0"
      isInvalid={!!errors.defferedCut && formik.touched.defferedCut}
    />
    <Form.Control.Feedback type="invalid">
      {errors.defferedCut}
    </Form.Control.Feedback>
  </Col>
</Row>

{/* Yearly Leaves */}
<Row className="mb-4 align-items-center">
  <Col md={3} style={{ maxWidth: "170px" }}>
    <Form.Label className="fw-semibold mb-0">Yearly Leaves</Form.Label>
  </Col>
  <Col md={4}>
    <Form.Control
      type="number"
      name="yearlyLeaves"
      value={values.yearlyLeaves}
      onChange={handleChange}
      onBlur={handleBlur}
      min={0}
      className="bg-light border-0"
      isInvalid={!!errors.yearlyLeaves && formik.touched.yearlyLeaves}
    />
    <Form.Control.Feedback type="invalid">
      {errors.yearlyLeaves}
    </Form.Control.Feedback>
  </Col>
</Row>

{/* Deferred Duration */}
<Row className="mb-5 align-items-center">
  <Col md={3} style={{ maxWidth: "170px" }}>
    <Form.Label className="fw-semibold mb-0">
      Deferred Duration (Months)
    </Form.Label>
  </Col>
  <Col md={4}>
    <Form.Control
      type="number"
      name="DefferedDuration"
      value={values.DefferedDuration}
      onChange={handleChange}
      onBlur={handleBlur}
      min={1}
      className="bg-light border-0"
      isInvalid={
        !!errors.DefferedDuration && formik.touched.DefferedDuration
      }
    />
    <Form.Control.Feedback type="invalid">
      {errors.DefferedDuration}
    </Form.Control.Feedback>
  </Col>
</Row>

            <Row>
              <Col className="d-flex ">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading || !isFormChanged}
                  className="fw-semibold px-4"
                >
                  {loading ? <Smloader size="text-white spinner-border-sm" /> : <>
                    <i className="ri-save-line me-2"></i> Save Company Details
                  </>}
                </Button>
              </Col>
            </Row>

          </Card.Body>
        </Card>
      </Form>
    </div>
  );
};

export default CompanyDetailsScreen;
