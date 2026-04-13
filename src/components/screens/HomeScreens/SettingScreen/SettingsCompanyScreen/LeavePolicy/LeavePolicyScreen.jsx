import React from "react";
import { Form, Row, Col, Button, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const LeavePolicyScreen = ({
  formik,
  loading,
  values,
  errors,
  handleSubmit,
  handleChange,
  handleBlur,
  initialValues = {}, 
}) => {

  const isFormChanged = Object.keys(initialValues).some(
    (key) => values[key] !== initialValues[key]
  );

  return (
    <>
      <Pageheader
        title="Company Leave Policy"
        heading={<><i className="ri-calendar-line me-2"></i>Leave Policy</>}
        active="Company Leave Policy"
      />

      <Card className="border-0 shadow-sm rounded-3 p-4">
        <h4 className="mb-4 fw-bold d-flex align-items-center">
          <i className="ri-calendar-line text-primary me-2"></i>
          Leave Policy
        </h4>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
           

            <Col md={6}>
              <Form.Label>Sick Leave</Form.Label>
              <Form.Control
                type="number"
                name="sickLeave"
                value={values.sickLeave}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.sickLeave && errors.sickLeave}
              />
              <Form.Control.Feedback type="invalid">{errors.sickLeave}</Form.Control.Feedback>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Casual Leave</Form.Label>
              <Form.Control
                type="number"
                name="casualLeave"
                value={values.casualLeave}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.casualLeave && errors.casualLeave}
              />
              <Form.Control.Feedback type="invalid">{errors.casualLeave}</Form.Control.Feedback>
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
                  <i className="ri-save-line me-2"></i> Save Leave Policy
                </>}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </>
  );
};

export default LeavePolicyScreen;
