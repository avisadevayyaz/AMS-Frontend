import React from "react";
import { Form, Row, Col, Button, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const NotificationSettingsScreen = ({ formik, loading, values, handleSubmit, setFieldValue, initialValues = {} }) => {

  const handleCheckboxChange = (name) => {
    setFieldValue(name, !values[name]);
  };

  const isFormChanged = Object.keys(initialValues).some(
    (key) => values[key] !== initialValues[key]
  );

  return (
    <>
      <Pageheader
        title="Company Notification Settings"
        heading={<><i className="ri-notification-line me-2"></i>Notification Settings</>}
        active="Company Notification Settings"
      />

      <Card className="border-0 shadow-sm rounded-3 p-4">
        <h4 className="mb-4 fw-bold d-flex align-items-center">
          <i className="ri-notification-line text-primary me-2"></i>
          Notification Settings
        </h4>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Check
                type="switch"
                label="Email Notifications"
                checked={values.emailNotifications}
                onChange={() => handleCheckboxChange("emailNotifications")}
              />
            </Col>
            <Col md={4}>
              <Form.Check
                type="switch"
                label="Leave Request Notifications"
                checked={values.leaveRequestNotification}
                onChange={() => handleCheckboxChange("leaveRequestNotification")}
              />
            </Col>
            <Col md={4}>
              <Form.Check
                type="switch"
                label="Loan Request Notifications"
                checked={values.loanRequestNotification}
                onChange={() => handleCheckboxChange("loanRequestNotification")}
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={4}>
              <Form.Check
                type="switch"
                label="Attendance Reminder"
                checked={values.attendanceReminder}
                onChange={() => handleCheckboxChange("attendanceReminder")}
              />
            </Col>
            <Col md={4}>
              <Form.Check
                type="switch"
                label="Birthday Notification"
                checked={values.birthdayNotification}
                onChange={() => handleCheckboxChange("birthdayNotification")}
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
                  <i className="ri-save-line me-2"></i> Save Notification Settings
                </>}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </>
  );
};

export default NotificationSettingsScreen;
