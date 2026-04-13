import { Card, Row, Col, Table, Badge, Button } from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";
import React from "react";
import { Link,useNavigate } from "react-router-dom";

const PayrollDetailsScreen = ({ payroll, loader }) => {
    if (loader) {
        return (
            <div className="text-center py-5">
                <Smloader size="spinner-border-md" />
                <p className="mt-2 text-muted">Loading payroll details...</p>
            </div>
        );
    }

    if (!payroll) {
        return (
            <div className="text-center py-5 text-muted">
                <h5>No payroll details found</h5>
            </div>
        );
    }

    const {
        userId,
        bankInfo,
        basicSalary,
        netSalary,
        grossSalary,
        status,
        month,
        year,
        perDaySalary
    } = payroll;

    const getStatusColor = (status) => {
        switch (status) {
            case "approved":
                return "success";
            case "rejected":
                return "danger";
            case "pending":
                return "warning";
            default:
                return "secondary";
        }
    };
    const navigate = useNavigate();

    return (
        <>
            <Row className="">
        <Col md={1} className="pt-2">
          <Link onClick={() => navigate(-1)}>
            <i
              style={{ fontSize: "30px" }}
              className="bi text-primary bi-arrow-left-circle text-xl"
            ></i>
          </Link>
        </Col>
        <Col md={11}>
           <Pageheader
                title="Payroll Details"
                heading="Payroll"
                active={`Payroll Details - ${userId?.name}`}
            />
        </Col>
      </Row>
                 
            <Row className="mb-4">
                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-0 pb-0">
                            <div className="d-flex align-items-center gap-2">
                                <div
                                    className="bg-info-gradient rounded-circle d-flex justify-content-center align-items-center"
                                    style={{ width: 40, height: 40 }}
                                >
                                    <i className="ri-user-line text-white fs-5"></i>
                                </div>
                                <h5 className="fw-bold text-dark mb-0">User Information</h5>
                            </div>
                        </Card.Header>

                        <Card.Body>
                            <Row className="g-3">
                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Name:</strong> {userId?.name}
                                    </div>
                                </Col>

                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Email:</strong> {userId?.email}
                                    </div>
                                </Col>


                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Month / Year:</strong> {month} / {year}
                                    </div>
                                </Col>

                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Status:</strong>{" "}
                                        <Badge
                                            bg={getStatusColor(status)}
                                            className="px-3 py-2 text-capitalize"
                                        >
                                            {status}
                                        </Badge>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-0 pb-0">
                            <div className="d-flex align-items-center gap-2">
                                <div
                                    className="bg-success-gradient rounded-circle d-flex justify-content-center align-items-center"
                                    style={{ width: 40, height: 40 }}
                                >
                                    <i className="ri-bank-line text-white fs-5"></i>
                                </div>
                                <h5 className="fw-bold text-dark mb-0">Bank Information</h5>
                            </div>
                        </Card.Header>

                        <Card.Body>
                            <Row className="g-3">
                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Bank Name:</strong> {bankInfo?.bankName || "-"}
                                    </div>
                                </Col>

                                <Col xs={12}>
                                    <div className="p-3 rounded" style={{ background: "#f8f9fa" }}>
                                        <strong>Account Number:</strong> {bankInfo?.accountNumber || "-"}
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mb-4">

                {/* LEFT: Salary Details */}
                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-0 pb-0">
                            <div className="d-flex align-items-center gap-2">
                                <div
                                    className="bg-warning-gradient rounded-circle d-flex justify-content-center align-items-center"
                                    style={{ width: 40, height: 40 }}
                                >
                                    <i className="ri-calculator-line text-white fs-5"></i>
                                </div>
                                <h5 className="fw-bold text-dark mb-0">Salary Details</h5>
                            </div>
                        </Card.Header>

                        <Card.Body>
                            <Table bordered responsive hover>
                                <tbody>
                                     <tr>
                                        <td><strong>Per Day Salary</strong></td>
                                        <td>{perDaySalary?.toFixed(2)}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Basic Salary</strong></td>
                                        <td>{basicSalary?.toFixed(2)}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Gross Salary</strong></td>
                                        <td>{grossSalary?.toFixed(2)}</td>
                                    </tr>
                                     <tr className="table-danger">
                                        <td><strong>Total Deduction</strong></td>
                                        <td className="">
                                            {payroll?.deductions?.total?.toFixed(2)}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>Net Salary</strong></td>
                                        <td>{netSalary?.toFixed(2)}</td>
                                    </tr>
                                   
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                {/* RIGHT: Deduction Details */}
                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-0 pb-0">
                            <div className="d-flex align-items-center gap-2">
                                <div
                                    className="bg-danger-gradient rounded-circle d-flex justify-content-center align-items-center"
                                    style={{ width: 40, height: 40 }}
                                >
                                    <i className="ri-subtract-line text-white fs-5"></i>
                                </div>
                                <h5 className="fw-bold text-dark mb-0">Deduction Details</h5>
                            </div>
                        </Card.Header>

                        <Card.Body>
                            <Table bordered responsive hover>
                                <tbody>
                                    <tr>
                                        <td><strong>Absent Deduction</strong></td>
                                        <td>{payroll?.deductions?.absentDeduction?.toFixed(2)}</td>
                                    </tr>

                                    <tr>
                                        <td><strong>Half Day Deduction</strong></td>
                                        <td>{payroll?.deductions?.halfDayDeduction?.toFixed(2)}</td>
                                    </tr>

                                    <tr>
                                        <td><strong>Late Deduction</strong></td>
                                        <td>{payroll?.deductions?.lateDeduction?.toFixed(2)}</td>
                                    </tr>

                                    <tr>
                                        <td><strong>Deferred Cut</strong></td>
                                        <td>{payroll?.deductions?.deferredCut?.toFixed(2)}</td>
                                    </tr>

                                    <tr className="table-danger">
                                        <td><strong>Total Deduction</strong></td>
                                        <td className="fw-bold text-danger">
                                            {payroll?.deductions?.total?.toFixed(2)}
                                        </td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </>
    );
};

export default PayrollDetailsScreen;
