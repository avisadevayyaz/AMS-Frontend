import { formatCurrency, formatDateFromMonthYear, getRelativeTimeFromMonthYear } from '../../../../../utils/utils'
import emptyUserImage from '../../../../../assets/images/brand-logos/user.png'
import { Col, Row, Card, Table, Badge } from 'react-bootstrap'
import Smloader from '../../../../common/smloader/smloader'
import Pageheader from '../../../../pageheader/pageheader'
import { Link, useNavigate } from 'react-router-dom'
import React from 'react'

const BonusPoolDetailsScreen = ({ userBonusPool, loader, bonusPercentage }) => {
    const navigate = useNavigate();



    return (
        <>
            <Row className="mb-3">
                <Col md={1} className="pt-2">
                    <Link onClick={() => navigate(-1)} style={{ cursor: 'pointer' }}>
                        <i
                            style={{ fontSize: "30px" }}
                            className="bi text-primary bi-arrow-left-circle text-xl"
                        ></i>
                    </Link>
                </Col>
                <Col md={11}>
                    <Pageheader
                        title="Bonus Pool Details"
                        heading="Bonus Pool"
                        active="Bonus Pool Details"
                    />
                </Col>
            </Row>

            {loader ? (
                <Row>
                    <Col>
                        <Card className="custom-card">
                            <Card.Body style={{ minHeight: "400px" }}>
                                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "400px" }}>
                                    <div className="text-center">
                                        <Smloader size={"text-primary spinner-border-md"} />
                                        <p className="mt-3 text-muted">Loading bonus pool details...</p>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            ) : userBonusPool ? (
                <>

                    <Row className="">
                        <Col>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <img
                                                className="object-fit-cover rounded-circle shadow-sm"
                                                src={userBonusPool?.profileUrl || emptyUserImage}
                                                alt="profile"
                                                height={80}
                                                width={80}
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <h4 className="mb-1 fw-semibold text-dark">
                                                {userBonusPool?.name || "N/A"}
                                            </h4>
                                            <p className="mb-0 text-muted">
                                                <i className="ri-mail-line me-2"></i>
                                                {userBonusPool?.email || "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row className="">
                        <Col md={6} className="mb-3 mb-md-0">
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center">
                                        <div className="me-3">
                                            <span className="avatar avatar-md bg-success-transparent rounded-circle d-flex align-items-center justify-content-center">
                                                <i className="ri-money-dollar-circle-line fs-4 text-success"></i>
                                            </span>
                                        </div>
                                        <div className="flex-grow-1">
                                            <p className="mb-1 text-muted">Total Saving ({`${(bonusPercentage?.deductedPercentage)}%`})</p>
                                            <h3 className="mb-0 fw-bold text-success">
                                                {formatCurrency(userBonusPool?.totalSaving5)}

                                            </h3>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6}>
                            <Card className="custom-card">
                                <Card.Body>
                                    <div className="d-flex align-items-center">
                                        <div className="me-3">
                                            <span className="avatar avatar-md bg-primary-transparent rounded-circle d-flex align-items-center justify-content-center">
                                                <i className="ri-gift-line fs-4 text-primary"></i>
                                            </span>
                                        </div>
                                        <div className="flex-grow-1">
                                            <p className="mb-1 text-muted">Total Bonus ({`${(bonusPercentage?.incrementedPercentage)}%`})</p>
                                            <h3 className="mb-0 fw-bold text-primary">
                                                {formatCurrency(userBonusPool?.totalBonus10)}
                                            </h3>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Card className="custom-card">
                                <Card.Header className="py-3 bg-primary-gradient">
                                    <Card.Title
                                        className="mb-0"
                                        style={{
                                            fontSize: "1.3rem",
                                            fontWeight: "600",
                                            color: "white",
                                        }}
                                    >
                                        <i className="ri-history-line me-2"></i>
                                        Bonus Pool History :  <span className="text-white fw-bold"> {userBonusPool?.totalMonths} Months</span>
                                    </Card.Title>
                                </Card.Header>
                                <Card.Body>
                                    {userBonusPool?.history && userBonusPool.history.length > 0 ? (
                                        <div className="table-responsive">
                                            <Table bordered className="table text-nowrap border">
                                                <thead>
                                                    <tr>
                                                        <th className="user-select-none" scope="col">
                                                            <div className="d-flex align-items-center gap-1">
                                                                <i className="ri-calendar-line text-secondary"></i>
                                                                Period
                                                            </div>
                                                        </th>
                                                        <th className="user-select-none" scope="col">
                                                            <div className="d-flex align-items-center gap-1">
                                                                <i className="ri-money-dollar-circle-line text-secondary"></i>
                                                                Amount Deducted
                                                            </div>
                                                        </th>
                                                        <th className="user-select-none" scope="col">
                                                            <div className="d-flex align-items-center gap-1">
                                                                <i className="ri-gift-line text-secondary"></i>
                                                                Bonus {`${(bonusPercentage?.deductedPercentage)}%`}
                                                            </div>
                                                        </th>
                                                        <th className="user-select-none" scope="col">
                                                            <div className="d-flex align-items-center gap-1">
                                                                <i className="ri-gift-2-line text-secondary"></i>
                                                                Bonus {`${(bonusPercentage?.incrementedPercentage)}%`}
                                                            </div>
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {userBonusPool.history.map((item, index) => (
                                                        <tr key={index}>
                                                            <td
                                                                className="border-0"
                                                                style={{ padding: "1rem 0.75rem" }}
                                                            >
                                                                <div className="d-flex align-items-center gap-2">
                                                                    <i className="ri-calendar-line text-primary"></i>
                                                                    <div>
                                                                        <div
                                                                            style={{
                                                                                fontSize: "0.9rem",
                                                                                fontWeight: "500",
                                                                            }}
                                                                        >
                                                                            {formatDateFromMonthYear(item?.month, item?.year)}
                                                                        </div>
                                                                        <small
                                                                            className="text-muted"
                                                                            style={{ fontSize: "0.75rem" }}
                                                                        >
                                                                            {getRelativeTimeFromMonthYear(item?.month, item?.year)}
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td
                                                                className="border-0"
                                                                style={{ padding: "1rem 0.75rem" }}
                                                            >
                                                                <Badge
                                                                    className="bg-danger-transparent text-danger"
                                                                    style={{
                                                                        padding: "0.4rem 0.8rem",
                                                                        borderRadius: "6px",
                                                                        fontSize: "0.85rem",
                                                                        fontWeight: "600",
                                                                    }}
                                                                >
                                                                    <i className="ri-subtract-line me-1"></i>
                                                                    {formatCurrency(item?.amountDeducted)}
                                                                </Badge>
                                                            </td>
                                                            <td
                                                                className="border-0"
                                                                style={{ padding: "1rem 0.75rem" }}
                                                            >
                                                                <Badge
                                                                    className="bg-success-transparent text-success"
                                                                    style={{
                                                                        padding: "0.4rem 0.8rem",
                                                                        borderRadius: "6px",
                                                                        fontSize: "0.85rem",
                                                                        fontWeight: "600",
                                                                    }}
                                                                >
                                                                    <i className="ri-add-line me-1"></i>
                                                                    {formatCurrency(item?.totalBonus5 || item?.totalBonus10 / 2)}
                                                                </Badge>
                                                            </td>
                                                            <td
                                                                className="border-0"
                                                                style={{ padding: "1rem 0.75rem" }}
                                                            >
                                                                <Badge
                                                                    className="bg-primary-transparent text-primary"
                                                                    style={{
                                                                        padding: "0.4rem 0.8rem",
                                                                        borderRadius: "6px",
                                                                        fontSize: "0.85rem",
                                                                        fontWeight: "600",
                                                                    }}
                                                                >
                                                                    <i className="ri-add-line me-1"></i>
                                                                    {formatCurrency(item?.totalBonus10)}
                                                                </Badge>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </div>
                                    ) : (
                                        <div className="text-center py-5">
                                            <i
                                                className="ri-history-line text-muted"
                                                style={{
                                                    fontSize: "3rem",
                                                    marginBottom: "1rem",
                                                }}
                                            ></i>
                                            <h5 className="mb-2 fw-semibold">No History Found</h5>
                                            <p className="text-muted mb-0">
                                                Bonus pool history will appear here once transactions are recorded.
                                            </p>
                                        </div>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </>
            ) : (
                <Row>
                    <Col>
                        <Card className="custom-card">
                            <Card.Body>
                                <div className="text-center py-5">
                                    <i
                                        className="ri-inbox-line text-muted"
                                        style={{
                                            fontSize: "3rem",
                                            marginBottom: "1rem",
                                        }}
                                    ></i>
                                    <h5 className="mb-2 fw-semibold">No Data Available</h5>
                                    <p className="text-muted mb-0">
                                        Unable to load bonus pool details.
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </>
    )
}

export default BonusPoolDetailsScreen