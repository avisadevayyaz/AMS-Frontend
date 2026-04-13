import { Table, Card, Row, Col, Button, Badge } from "react-bootstrap";
import Smloader from "../../../../../common/smloader/smloader";
import Pageheader from "../../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import React from "react";

const IncrementDetailsScreen = ({ Increment, loader }) => {
  const navigate = useNavigate();
  console.log("Increment Data:", Increment);
  const increments = Array.isArray(Increment)
    ? Increment
    : Increment?.data && Array.isArray(Increment.data)
      ? Increment.data
      : Increment?.increments
        ? Increment.increments
        : Increment?._id
          ? [Increment]
          : [];

  if (loader) {
    return (
      <div className="text-center py-5">
        <Smloader size="text-primary spinner-border-md" />
        <p className="mt-2 text-muted">Loading increment details...</p>
      </div>
    );
  }

  return (
    <>
      <Pageheader
        title="Increment Details"
        heading="User Increment"
        active="Increment History"
      />

      <Row className="mt-4">
        <Col>
          <Card className="custom-card">
            <Card.Header className="py-3 bg-primary-gradient d-flex justify-content-between align-items-center">
              <Card.Title className="text-white fw-bold" style={{ fontSize: "1.3rem" }}>
                <i className="ri-bar-chart-line me-2 text-white"></i>
                Increment Details
              </Card.Title>

              <Button
                className="btn btn-md bg-white text-secondary border-0 shadow-sm no-hover"
                style={{ borderRadius: "8px", fontWeight: "600" }}
                onClick={() => navigate(-1)}
              >
                <i className="ri-arrow-left-line me-2"></i>Back
              </Button>
            </Card.Header>

            <Card.Body>


              <div className="table-responsive">
                <Table bordered hover className="text-center align-middle">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th>#</th>
                      <th><i className="ri-calendar-line me-1 text-primary"></i>Month/Year</th>
                      <th><i className="ri-arrow-left-line me-1  text-primary"></i>Old Salary</th>
                      <th><i className="ri-increase-line me-1  text-primary"></i>Increment Amount</th>
                      <th><i className="ri-arrow-right-line me-1  text-primary"></i>New Salary</th>
                      <th><i className="ri-percent-line me-1  text-primary"></i>Percentage Increase</th>
                      <th><i className="ri-time-line me-1  text-primary"></i>Date Created</th>
                    </tr>
                  </thead>

                  <tbody>
                    {increments.length > 0 ? (
                      increments.map((inc, index) => (
                        <tr key={inc._id}>
                          <td>
                            <Badge className="bg-secondary-gradient">#{index + 1}</Badge>
                          </td>
                          <td>{`${inc.effectiveMonth}-${inc.effectiveYear}`}</td>
                          <td>{inc.oldSalaryWithAllowances?.toFixed(2) || "-"}</td>
                          <td>{inc.amount?.toFixed(2) || "-"}</td>
                          <td>{inc.newSalaryWithAllowances?.toFixed(2) || "-"}</td>
                          <td>{inc.percentage || "-"}</td>
                          <td>{new Date(inc.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="text-center py-5">
                          <i className="ri-file-info-line text-muted" style={{ fontSize: "3rem" }}></i>
                          <h5 className="mt-2">No increment records found</h5>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default IncrementDetailsScreen;
