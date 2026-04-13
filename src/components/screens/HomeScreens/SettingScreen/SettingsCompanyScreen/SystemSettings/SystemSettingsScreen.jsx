import React from "react";
import { Form, Row, Col, Button, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const SystemSettingsScreen = ({
  formik,
  loading,
  values,
  handleSubmit,
  setFieldValue,
  initialValues = {},
}) => {

  const handleCheckboxChange = (name) => {
    setFieldValue(name, !values[name]);
  };

  const isFormChanged = Object.keys(initialValues).some(
    (key) => values[key] !== initialValues[key]
  );

  return (
    <>
      <Pageheader
        title="Company System Settings"
        heading="System Settings"
        active="Company System Settings"
      />

      <Card className="border-0 shadow-sm rounded-3 p-4">
        <h4 className="mb-4 d-flex align-items-center fw-bold ">
          <i className="ri-settings-3-line text-primary me-2"></i>
          System Settings
        </h4>

        <Form onSubmit={handleSubmit}>

          <Row className="mb-3 align-items-end">
            <Col md={6}>
              <Form.Label>Auto Mark Time</Form.Label>
              <Form.Control
                type="time"
                value={values.autoMarkTime}
                onChange={(e) => setFieldValue("autoMarkTime", e.target.value)}
              />
            </Col>
            <Col md={6}>
              <Form.Label>Max Backdated Days</Form.Label>
              <Form.Control
                type="number"
                value={values.maxBackdatedDays}
                onChange={(e) => setFieldValue("maxBackdatedDays", Number(e.target.value))}
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={3}>
              <Form.Check
                type="switch"
                label="Auto Mark Absent"
                checked={values.autoMarkAbsent}
                onChange={() => handleCheckboxChange("autoMarkAbsent")}
              />
            </Col>
            <Col md={3}>
              <Form.Check
                type="switch"
                label="Allow Backdated Attendance"
                checked={values.allowBackdatedAttendance}
                onChange={() => handleCheckboxChange("allowBackdatedAttendance")}
              />
            </Col>
            <Col md={3}>
              <Form.Check
                type="switch"
                label="Allow Future Attendance"
                checked={values.allowFutureAttendance}
                onChange={() => handleCheckboxChange("allowFutureAttendance")}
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
                  <i className="ri-save-line me-2"></i> Save System Settings
                </>}
              </Button>
            </Col>
          </Row>

        </Form>
      </Card>
    </>
  );
};

export default SystemSettingsScreen;
