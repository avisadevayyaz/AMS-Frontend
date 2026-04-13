import React from "react";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import Pageheader from "../../../../../pageheader/pageheader";
import Smloader from "../../../../../common/smloader/smloader";

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const WorkingHoursScreen = ({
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

  const isFormChanged = Object.keys(initialValues).some((key) => {
    if (Array.isArray(values[key])) {
      return values[key].join(",") !== (initialValues[key] || []).join(",");
    }
    return values[key] !== initialValues[key];
  });

  return (
    <>
      <Pageheader
        title="Company Working Hours"
        heading="Working Hours"
        active="Company Working Hours"
      />

      <Card className="border-0 shadow-sm rounded-3">
        <Card.Header className="bg-white border-0">
          <h5 className="fw-bold d-flex align-items-center gap-2">
            <i className="ri-time-line text-primary fs-4"></i>
            Working Hours Information
          </h5>
        </Card.Header>

        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Label className="fw-semibold">Start Time</Form.Label>
                <Form.Control
                  type="time"
                  name="startTime"
                  value={values.startTime}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={!!errors.startTime && formik.touched.startTime}
                  className="bg-light border-0"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.startTime}
                </Form.Control.Feedback>
              </Col>

              <Col md={6}>
                <Form.Label className="fw-semibold">End Time</Form.Label>
                <Form.Control
                  type="time"
                  name="endTime"
                  value={values.endTime}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={!!errors.endTime && formik.touched.endTime}
                  className="bg-light border-0"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.endTime}
                </Form.Control.Feedback>
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Label className="fw-semibold">Lunch Break Start</Form.Label>
                <Form.Control
                  type="time"
                  name="lunchStart"
                  value={values.lunchStart}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={!!errors.lunchStart && formik.touched.lunchStart}
                  className="bg-light border-0"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.lunchStart}
                </Form.Control.Feedback>
              </Col>

              <Col md={6}>
                <Form.Label className="fw-semibold">Lunch Break End</Form.Label>
                <Form.Control
                  type="time"
                  name="lunchEnd"
                  value={values.lunchEnd}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={!!errors.lunchEnd && formik.touched.lunchEnd}
                  className="bg-light border-0"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.lunchEnd}
                </Form.Control.Feedback>
              </Col>
            </Row>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Working Days</Form.Label>

              <div
                className="d-grid"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                  gap: "12px",
                }}
              >
                {daysOfWeek.map((day) => {
                  const isSelected = values.workingDays.includes(day);

                  return (
                    <div
                      key={day}
                      onClick={() => {
                        if (isSelected) {
                          setFieldValue(
                            "workingDays",
                            values.workingDays.filter((d) => d !== day)
                          );
                        } else {
                          setFieldValue("workingDays", [...values.workingDays, day]);
                        }
                      }}
                      className={`shadow-sm rounded-3 p-3 text-center fw-semibold border 
            ${isSelected ? "bg-primary text-white" : "bg-white text-dark"} 
          `}
                      style={{
                        transition: "0.25s",
                        cursor: "pointer",
                        borderColor: isSelected ? "transparent" : "#ddd",
                      }}
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </div>
                  );
                })}
              </div>

              {errors.workingDays && formik.touched.workingDays && (
                <div className="text-danger mt-1">{errors.workingDays}</div>
              )}
            </Form.Group>

            <Row className="mt-3">
              <Col className="d-flex">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading || !isFormChanged} 
                  className="fw-semibold px-4"
                >
                  {loading ? <Smloader size="text-white spinner-border-sm" /> : <>
                    <i className="ri-save-line me-2"></i> Save Working Hours
                  </>}
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </>
  );
};

export default WorkingHoursScreen;
