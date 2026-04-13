import { Modal, Button, Form, InputGroup } from "react-bootstrap";
import React, { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";

const AddPayrollModal = ({
  showModal,
  handleCloseModal,
  handleSubmit,
  employees,
  loader,
}) => {
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const validationSchema = Yup.object().shape({
    employee: Yup.string().required("Employee is required"),
    month: Yup.number()
      .typeError("Month is required")
      .min(1)
      .max(12)
      .required("Month is required"),
    year: Yup.number()
      .typeError("Year is required")
      .required("Year is required"),
    grossSalary: Yup.number()
      .typeError("Gross Salary must be a number")
      .nullable(), // optional
  });

  const months = [
    { label: "January", value: 1 },
    { label: "February", value: 2 },
    { label: "March", value: 3 },
    { label: "April", value: 4 },
    { label: "May", value: 5 },
    { label: "June", value: 6 },
    { label: "July", value: 7 },
    { label: "August", value: 8 },
    { label: "September", value: 9 },
    { label: "October", value: 10 },
    { label: "November", value: 11 },
    { label: "December", value: 12 },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2025 + 1 }, (_, i) => 2025 + i);

  return (
    <Modal show={showModal} onHide={handleCloseModal} centered>
      <Modal.Header
        closeButton
        closeVariant="white"
        className="bg-primary-gradient border-0"
      >
        <Modal.Title className="text-white d-flex align-items-center gap-2">
          <i className="bi bi-cash-stack text-white"></i>
          Generate Payroll
        </Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={{
          employee: "",
          month: "",
          year: currentYear,
          grossSalary: "", // optional
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ values, errors, touched, handleSubmit, setFieldValue }) => {
          const selectedEmp = employees.find((u) => u._id === values.employee) || null;

          const filteredEmployees = employees.filter(
            (u) =>
              u.name.toLowerCase().includes(search.toLowerCase()) ||
              u.email.toLowerCase().includes(search.toLowerCase())
          );

          return (
            <Form onSubmit={handleSubmit}>
              <Modal.Body style={{ padding: "2rem" }}>
                {/* Employee Selection */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold text-dark">
                    <i className="ri-user-line me-2 text-secondary"></i>
                    Employee <span className="text-danger">*</span>
                  </Form.Label>

                  {values.employee && selectedEmp ? (
                    <div
                      className="d-flex align-items-center justify-content-between p-3 rounded shadow-sm mb-2"
                      style={{
                        background: "linear-gradient(135deg,#e3f2fd 0%,#f3e5f5 100%)",
                      }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle bg-primary d-flex justify-content-center align-items-center text-white fw-bold"
                          style={{ width: 40, height: 40 }}
                        >
                          {selectedEmp.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-semibold">{selectedEmp.name}</div>
                          <small className="text-muted">{selectedEmp.email}</small>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => setFieldValue("employee", "")}
                        className="btn-close-white bg-danger rounded-circle"
                        style={{ width: 28, height: 28 }}
                      >
                        <i className="ri-close-line text-white"></i>
                      </Button>
                    </div>
                  ) : (
                    <>
                      <InputGroup>
                        <InputGroup.Text className="bg-light border-0">
                          <i className="ri-search-line text-secondary"></i>
                        </InputGroup.Text>
                        <Form.Control
                          value={search}
                          placeholder="Search employee..."
                          onChange={(e) => setSearch(e.target.value)}
                          onFocus={() => setShowDropdown(true)}
                          className="border-0 shadow-sm"
                        />
                      </InputGroup>

                      {showDropdown && search && (
                        <div
                          className="border rounded mt-2 shadow-sm"
                          style={{ maxHeight: 200, overflowY: "auto", background: "white" }}
                        >
                          {filteredEmployees.map((u) => (
                            <div
                              key={u._id}
                              className="p-3 border-bottom"
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                setFieldValue("employee", u._id);
                                setShowDropdown(false);
                                setSearch("");
                              }}
                            >
                              <div className="fw-semibold">{u.name}</div>
                              <small className="text-muted">{u.email}</small>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {touched.employee && errors.employee && (
                    <small className="text-danger">{errors.employee}</small>
                  )}
                </Form.Group>

                {/* Month Selection */}
                <Form.Group className="mb-4">
                  <Form.Label>
                    <i className="ri-calendar-line me-2 text-secondary"></i>
                    Month <span className="text-danger">*</span>
                  </Form.Label>

                  <Form.Select
                    value={values.month}
                    onChange={(e) => setFieldValue("month", Number(e.target.value))}
                    className="shadow-sm"
                  >
                    <option value="">Select Month</option>
                    {months.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </Form.Select>

                  {touched.month && errors.month && (
                    <small className="text-danger">{errors.month}</small>
                  )}
                </Form.Group>

                {/* Year Selection */}
                <Form.Group className="mb-4">
                  <Form.Label>
                    <i className="ri-calendar-event-line me-2 text-secondary"></i>
                    Year <span className="text-danger">*</span>
                  </Form.Label>

                  <Form.Select
                    value={values.year}
                    onChange={(e) => setFieldValue("year", Number(e.target.value))}
                    className="shadow-sm"
                  >
                    <option value="">Select Year</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </Form.Select>

                  {touched.year && errors.year && (
                    <small className="text-danger">{errors.year}</small>
                  )}
                </Form.Group>

                {/* Gross Salary (Optional) */}
                <Form.Group className="mb-4">
                  <Form.Label>
                    <i className="ri-money-dollar-circle-line me-2 text-secondary"></i>
                    Gross Salary (Optional)
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="grossSalary"
                    value={values.grossSalary}
                    onChange={(e) => setFieldValue("grossSalary", e.target.value)}
                    placeholder="Enter gross salary"
                    className="shadow-sm"
                  />
                  {touched.grossSalary && errors.grossSalary && (
                    <small className="text-danger">{errors.grossSalary}</small>
                  )}
                </Form.Group>

                {/* Buttons */}
                <div className="d-flex gap-3">
                  <Button
                    type="button"
                    className="flex-fill btn-danger-gradient"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    className="flex-fill bg-primary-gradient text-white"
                    disabled={loader}
                  >
                    {loader ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <i className="ri-check-line me-2"></i>
                        Generate Payroll
                      </>
                    )}
                  </Button>
                </div>
              </Modal.Body>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
};

export default AddPayrollModal;
