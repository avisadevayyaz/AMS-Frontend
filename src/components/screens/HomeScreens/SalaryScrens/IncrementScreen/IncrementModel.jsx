import { Modal, Button, Form, InputGroup } from "react-bootstrap";
import React, { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";

const IncrementSalaryModal = ({
  showModal,
  handleCloseModal,
  handleSubmit,
  users,
  loader,
}) => {
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const validationSchema = Yup.object().shape({
    user: Yup.string().required("User is required"),
    percentage: Yup.number()
      .typeError("Percentage must be a number")
      .min(1, "Minimum 1%")
      .max(100, "Maximum 100%")
      .required("Percentage is required"),
    effectiveMonth: Yup.number().min(1).max(12),
    effectiveYear: Yup.number()
      .min(2000, "Year cannot be before 2000")
      .max(currentYear, `Year cannot be after ${currentYear}`),
  });

  return (
    <Modal show={showModal} onHide={handleCloseModal} centered>
      <Modal.Header
        closeButton
        closeVariant="white"
        className="bg-primary-gradient border-0"
      >
        <Modal.Title className="text-white d-flex align-items-center gap-2">
          <i className="bi bi-cash-stack text-white"></i> Increment Salary
        </Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={{
          user: "",
          percentage: "",
          effectiveMonth: currentMonth,
          effectiveYear: currentYear,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          const selectedUser = users.find((u) => u._id === values.user);
          if (!selectedUser?.salary?._id) {
            alert("Error: No salary ID available for selected user");
            return;
          }

          handleSubmit({
            salaryId: selectedUser.salary._id,
            percentage: Number(values.percentage),
            effectiveMonth: values.effectiveMonth,
            effectiveYear: values.effectiveYear,
          });
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleSubmit,
          setFieldValue,
        }) => {
          const selectedUser =
            users.find((u) => u._id === values.user) || null;
          const filteredUsers = users.filter(
            (u) =>
              u.name.toLowerCase().includes(search.toLowerCase()) ||
              u.email.toLowerCase().includes(search.toLowerCase())
          );

          const handleSelectUser = (id) => {
            setFieldValue("user", id);
            setShowDropdown(false);
            setSearch("");
          };

          let incrementAmount = 0;
          if (selectedUser && selectedUser.salary && values.percentage) {
            const basic = Number(selectedUser.salary.basicSalary || 0);
            const allowancesRaw = selectedUser.salary.allowances;
            let allowancesTotal = 0;

            if (Array.isArray(allowancesRaw)) {
              allowancesTotal = allowancesRaw.reduce((sum, a) => {
                const v = a == null ? 0 : a.amount ?? a.value ?? a;
                return sum + Number(v || 0);
              }, 0);
            } else if (allowancesRaw && typeof allowancesRaw === "object") {
              allowancesTotal = Object.values(allowancesRaw).reduce(
                (sum, v) => {
                  if (v == null) return sum;
                  if (typeof v === "object") {
                    const inner = v.amount ?? v.value ?? 0;
                    return sum + Number(inner || 0);
                  }
                  return sum + Number(v || 0);
                },
                0
              );
            } else {
              allowancesTotal = Number(allowancesRaw || 0);
            }

            const totalSalary = basic + allowancesTotal;
            incrementAmount = (totalSalary * Number(values.percentage)) / 100;
          }

          return (
            <Form onSubmit={handleSubmit}>
              <Modal.Body style={{ padding: "2rem" }}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold text-dark">
                    <i className="ri-user-line me-2 text-secondary"></i>
                    User <span className="text-danger">*</span>
                  </Form.Label>

                  {values.user && selectedUser ? (
                    <div
                      className="d-flex align-items-center justify-content-between p-3 rounded shadow-sm mb-2"
                      style={{
                        background:
                          "linear-gradient(135deg,#e3f2fd 0%,#f3e5f5 100%)",
                      }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle bg-primary d-flex justify-content-center align-items-center text-white fw-bold"
                          style={{ width: 40, height: 40 }}
                        >
                          {selectedUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-semibold">{selectedUser.name}</div>
                          <small className="text-muted">{selectedUser.email}</small>
                          {!selectedUser.salary?._id && (
                            <small className="text-danger d-block">
                              No salary ID available
                            </small>
                          )}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => setFieldValue("user", "")}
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
                          placeholder="Search user..."
                          onChange={(e) => setSearch(e.target.value)}
                          onFocus={() => setShowDropdown(true)}
                          className="border-0 shadow-sm"
                        />
                      </InputGroup>

                      {showDropdown && search && (
                        <div
                          className="border rounded mt-2 shadow-sm"
                          style={{
                            maxHeight: 200,
                            overflowY: "auto",
                            background: "white",
                          }}
                        >
                          {filteredUsers.map((u) => (
                            <div
                              key={u._id}
                              className="p-3 border-bottom"
                              style={{ cursor: "pointer" }}
                              onClick={() => handleSelectUser(u._id)}
                            >
                              <div className="fw-semibold">{u.name}</div>
                              <small className="text-muted">{u.email}</small>
                              {!u.salary?._id && (
                                <small className="text-danger d-block">
                                  No salary ID available
                                </small>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {touched.user && errors.user && (
                    <small className="text-danger">{errors.user}</small>
                  )}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>
                    <i className="ri-percent-line me-2 text-secondary"></i>
                    Percentage <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    name="percentage"
                    type="number"
                    placeholder="Enter increment percentage"
                    value={values.percentage}
                    onChange={handleChange}
                  />
                  {touched.percentage && errors.percentage && (
                    <small className="text-danger">{errors.percentage}</small>
                  )}

                  {selectedUser && selectedUser.salary && values.percentage && (
                    <div className="mt-3 p-3 rounded bg-light shadow-sm">
                      <strong>
                        {Number(values.percentage)}% = Rs{" "}
                        {incrementAmount.toFixed(2)}
                      </strong>
                    </div>
                  )}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>
                    <i className="ri-calendar-line me-2 text-secondary"></i>
                    Effective Month & Year
                  </Form.Label>
                  <div className="d-flex gap-3">
                    <Form.Select
                      name="effectiveMonth"
                      value={values.effectiveMonth}
                      onChange={handleChange}
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {new Date(0, i).toLocaleString("default", {
                            month: "long",
                          })}
                        </option>
                      ))}
                    </Form.Select>

                    <Form.Control
                      type="number"
                      name="effectiveYear"
                      value={values.effectiveYear}
                      onChange={handleChange}
                      min={2000}
                      max={currentYear}
                    />
                    {touched.effectiveYear && errors.effectiveYear && (
                      <small className="text-danger">{errors.effectiveYear}</small>
                    )}

                  </div>

                </Form.Group>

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
                        Submitting...
                      </>
                    ) : (
                      <>
                        <i className="ri-check-line me-2"></i>
                        Submit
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

export default IncrementSalaryModal;
