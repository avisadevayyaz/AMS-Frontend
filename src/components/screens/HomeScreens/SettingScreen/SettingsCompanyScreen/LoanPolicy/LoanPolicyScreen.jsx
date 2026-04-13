import React from "react";
import { Form, Row, Col, Button, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const LoanPolicyScreen = ({ formik, loading, values, errors, handleSubmit, handleChange, handleBlur,initialValues = {},  }) => {
 
  const isFormChanged = Object.keys(initialValues).some(
    (key) => values[key] !== initialValues[key]
  );

  return (
    <>
      <Pageheader
        title="Company Loan Policy"
        heading="Loan Policy"
        active="Company Loan Policy"
      />

      <Card className="border-0 shadow-sm rounded-3 p-4">
        <h4 className="mb-4 fw-bold d-flex align-items-center">
         <i className="ri-money-dollar-box-line text-primary me-2"></i>
          Loan Policy
        </h4>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Max Loan Amount</Form.Label>
              <Form.Control
                type="number"
                name="maxLoanAmount"
                value={values.maxLoanAmount}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.maxLoanAmount && errors.maxLoanAmount}
              />
              <Form.Control.Feedback type="invalid">{errors.maxLoanAmount}</Form.Control.Feedback>
            </Col>

            <Col md={6}>
              <Form.Label>Max Repayment Period (Months)</Form.Label>
              <Form.Control
                type="number"
                name="maxRepaymentPeriod"
                value={values.maxRepaymentPeriod}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.maxRepaymentPeriod && errors.maxRepaymentPeriod}
              />
              <Form.Control.Feedback type="invalid">{errors.maxRepaymentPeriod}</Form.Control.Feedback>
            </Col>

            <Col md={6}>
              <Form.Label>Interest Rate (%)</Form.Label>
              <Form.Control
                type="number"
                name="interestRate"
                value={values.interestRate}
                onChange={handleChange}
                onBlur={handleBlur}
                isInvalid={formik.touched.interestRate && errors.interestRate}
              />
              <Form.Control.Feedback type="invalid">{errors.interestRate}</Form.Control.Feedback>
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
                  <i className="ri-save-line me-2"></i> Save Loan Policy
                </>}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </>
  );
};

export default LoanPolicyScreen;
