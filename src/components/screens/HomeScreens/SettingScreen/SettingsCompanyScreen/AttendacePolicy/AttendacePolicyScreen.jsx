import React from "react";
import { Form, Row, Col, Button, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const AttendancePolicyScreen = ({
  formik,
  loading,
  values,
  errors,
  handleSubmit,
  handleChange,
  handleBlur,
  setFieldValue,
  initialValues = {}, 
}) => {

  const isFormChanged = Object.keys(initialValues).some(
    (key) => values[key] !== initialValues[key]
  );

  return (
    <>
      <Pageheader
        title="Company Attendance Policy"
        heading="Attendance Policy"
        active="Company Attendance Policy"
      />

      <Card className="border-0 shadow-sm rounded-3 p-4">
        <h4 className="mb-4 fw-bold d-flex align-items-center">
          <i className="ri-calendar-check-line text-primary me-2"></i>
          Attendance Policy
        </h4>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Late Threshold (minutes)</Form.Label>
              <Form.Control
                type="number"
                name="lateThreshold"
                value={values.lateThreshold}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.lateThreshold && errors.lateThreshold}
              />
              <Form.Control.Feedback type="invalid">{errors.lateThreshold}</Form.Control.Feedback>
            </Col>

            <Col md={6}>
              <Form.Label>Half Day Threshold (hours)</Form.Label>
              <Form.Control
                type="number"
                name="halfDayThreshold"
                value={values.halfDayThreshold}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.halfDayThreshold && errors.halfDayThreshold}
              />
              <Form.Control.Feedback type="invalid">{errors.halfDayThreshold}</Form.Control.Feedback>
            </Col>
          </Row>

          <Row className="mb-3 align-items-center">
            <Col md={6}>
              <Form.Label>Overtime Rate</Form.Label>
              <Form.Control
                type="number"
                name="overtimeRate"
                value={values.overtimeRate}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.overtimeRate && errors.overtimeRate}
              />
              <Form.Control.Feedback type="invalid">{errors.overtimeRate}</Form.Control.Feedback>
            </Col>

            <Col md={6} className="d-flex align-items-center">
              <Form.Check
                type="switch"
                id="overtimeEnabled"
                name="overtimeEnabled"
                label="Overtime Enabled"
                checked={values.overtimeEnabled}
                onChange={(e) => setFieldValue("overtimeEnabled", e.target.checked)}
              />
            </Col>
          </Row>

          <Row className="mt-3">
            <Col className="d-flex">
              <Button
                type="submit"
                variant="primary"
                disabled={loading || !isFormChanged} 
                className="fw-semibold px-4"
              >
                {loading ? <Smloader size="text-white spinner-border-sm" /> : <>
                  <i className="ri-save-line me-2"></i> Save Attendance Policy
                </>}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </>
  );
};

export default AttendancePolicyScreen;
