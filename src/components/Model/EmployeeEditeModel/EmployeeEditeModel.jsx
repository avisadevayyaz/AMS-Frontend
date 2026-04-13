import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Row, Col } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";

const EmployeeEditModal = ({
  show,
  handleClose,
  employee,
  onSave,
  updateLoader,
  profileFile,
  setProfileFile,
  departmentOptions = [],
}) => {
  const [isChanged, setIsChanged] = useState(false);

  const [formData, setFormData] = useState({
    id: employee?._id || "",
    name: employee?.name || "",
    email: employee?.email || "",
    gender: employee?.gender || "",
    phone: employee?.phone || "",
    departmentId: employee?.departmentId?._id || employee?.departmentId || "",
    address: employee?.address || "",
    country: employee?.country || "",
    status: employee?.status || "",
    dateOfBirth: employee?.dateOfBirth || "",
    hireDate: employee?.hireDate || "",
    remoteMarkattendance: employee?.remoteMarkattendance || false,
    defferedCut: employee?.defferedCut || false,
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        id: employee._id,
        name: employee.name || "",
        email: employee.email || "",
        gender: employee.gender || "",
        phone: employee.phone || "",
        departmentId: employee.departmentId?._id || employee.departmentId || "",
        address: employee.address || "",
        country: employee.country || "",
        status: employee.status || "",
        dateOfBirth: employee.dateOfBirth || "",
        hireDate: employee.hireDate || "",
        remoteMarkattendance: employee.remoteMarkattendance ?? false,
        defferedCut: employee.defferedCut ?? false,
      });
      setIsChanged(false);
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIsChanged(true);
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    onSave(formData);
  };

  if (!employee) return null;

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Edit Employee</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Profile Image</Form.Label>
                <Form.Control
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setIsChanged(true);
                    setProfileFile(file);
                    if (file) {
                      setFormData({
                        ...formData,
                        profileUrl: URL.createObjectURL(file),
                      });
                    }
                  }}
                />
              </Form.Group>
            </Col>
            <Col>
              {formData.profileUrl && (
                <img
                  src={formData.profileUrl}
                  alt="Profile Preview"
                  style={{ width: "80px", height: "80px", borderRadius: "50%" }}
                />
              )}
            </Col>
          </Row>

          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  value={formData.name || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender || ""}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  name="phone"
                  value={formData.phone || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Department</Form.Label>
                <Form.Select
                  name="departmentId"
                  value={formData.departmentId || ""}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  {departmentOptions.map((dept) => (
                    <option key={dept.value} value={dept.value}>
                      {dept.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status || ""}
                  onChange={handleChange}
                  className=""
                >
                  <option value="">Select Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Birthday</Form.Label>
                <Form.Control
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth?.slice(0, 10) || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Hiring Date</Form.Label>
                <Form.Control
                  type="date"
                  name="hireDate"
                  value={formData.hireDate?.slice(0, 10) || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-2">
            <Col>
              <Form.Group>
                <Form.Label>Address</Form.Label>
                <Form.Control
                  name="address"
                  value={formData.address || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Country</Form.Label>
                <Form.Control
                  name="country"
                  value={formData.country || ""}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-2">
            <Col>
              <Form.Group controlId="remoteMarkattendance">
                <Form.Check
                  type="checkbox"
                  label="Remote Mark Attendance"
                  name="remoteMarkattendance"
                  checked={formData.remoteMarkattendance || false}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      remoteMarkattendance: e.target.checked,
                    });
                    setIsChanged(true);
                  }}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-2">
            <Col>
              <Form.Group controlId="defferedCut">
                <Form.Check
                  type="checkbox"
                  label="Bonus Pool"
                  name="defferedCut"
                  checked={formData.defferedCut || false}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      defferedCut: e.target.checked,
                    });
                    setIsChanged(true);
                  }}
                />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={!isChanged || updateLoader}
        >
          {updateLoader && (
            <Smloader size={"text-white spinner-border-sm me-2"} />
          )}
          Save Changes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EmployeeEditModal;
