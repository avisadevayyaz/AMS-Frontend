import { formatDateFromMonthYear, getRelativeTimeFromMonthYear } from "../../../../../utils/utils";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import emptyUserImage from "../../../../../assets/images/brand-logos/user.png";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import React from "react";
import {
    InputGroup,
    Button,
    Table,
    Badge,
    Form,
    Card,
    Col,
    Row,
} from "react-bootstrap";

const BonusPoolManageScreen = ({
    handleClearFilters,
    setSearchUsers,
    searchUsers,
    setCurrentPage,
    onGeneratePool,
    currentPage,
    bonusPool,
    loader,
    limit,
}) => {

    const totalbonusPool = bonusPool?.totalUsers;
    const navigate = useNavigate();

    return (
        <>
            <Pageheader
                title="Bonus Pool Manage Screen"
                heading="Bonus Pool"
                active="Bonus Pool List"
            />

            <Row>
                <Col>
                    <Card className="custom-card table-responsive">
                        <Card.Header className="py-3 justify-content-between bg-primary-gradient">
                            <div>
                                <Card.Title
                                    className=""
                                    style={{
                                        fontSize: "1.3rem",
                                        fontWeight: "600",
                                        color: "white",
                                    }}
                                >
                                    <i className="ri-team-line me-2"></i>
                                    Total Employees : <strong>{totalbonusPool}</strong>
                                </Card.Title>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <div>
                                    <InputGroup>
                                        <InputGroup.Text className="bg-white">
                                            <i className="ri-search-line text-primary fs-10"></i>
                                        </InputGroup.Text>
                                        <Form.Control
                                            onChange={(e) => setSearchUsers(e.target.value)}
                                            value={searchUsers === "all" ? "" : searchUsers}
                                            className="form-control form-control-sm"
                                            placeholder="Search Employees"
                                            type="text"
                                        />
                                    </InputGroup>
                                </div>
                                <Button
                                    onClick={handleClearFilters}
                                    className={`btn btn-sm  border `}
                                    disabled={!searchUsers}
                                >
                                    <i className="ri-close-circle-line me-2"></i>
                                    Clear Filters
                                </Button>
                            </div>
                        </Card.Header>

                        <Card.Body>

                            <div className="table-responsive">
                                <Table bordered className="table text-nowrap border">
                                    <thead>
                                        <tr>
                                            <th className="user-select-none" scope="col">
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-hashtag text-secondary"></i>
                                                    ID
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                style={{ cursor: "pointer" }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-user-line text-secondary"></i>
                                                    User
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                style={{ cursor: "pointer" }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-time-line text-secondary"></i>
                                                    Start Date
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                style={{ cursor: "pointer" }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-time-line text-secondary"></i>
                                                    End Date
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                style={{ cursor: "pointer" }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-money-dollar-circle-line text-secondary"></i>
                                                    Saving  {bonusPool?.percentages?.deductedPercentage}%
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                style={{ cursor: "pointer" }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-money-dollar-circle-line text-secondary"></i>
                                                    Saving {bonusPool?.percentages?.incrementedPercentage}%
                                                </div>
                                            </th>



                                            <th scope="col">
                                                <div className="d-flex align-items-start justify-content-start gap-1">
                                                    <i className="ri-settings-3-line text-secondary"></i>
                                                    Action
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loader ? (
                                            <>
                                                <tr style={{ height: "200px" }}>
                                                    <td colSpan={12}>
                                                        <center>
                                                            <Smloader
                                                                size={"text-primary spinner-border-md"}
                                                            />
                                                            <p className="mt-2 text-muted">
                                                                Loading bonus pool...
                                                            </p>
                                                        </center>
                                                    </td>
                                                </tr>
                                            </>
                                        ) : bonusPool?.users?.length > 0 ? (
                                            bonusPool?.users?.map((user, index) => {
                                               
                                                return (
                                                    <tr key={index} className="">
                                                        <td
                                                            className="border-0"
                                                            style={{ padding: "1rem 0.75rem" }}
                                                        >
                                                            <Badge
                                                                className="bg-secondary"
                                                                style={{
                                                                    padding: "0.3rem 0.5rem",
                                                                    borderRadius: "20px",
                                                                    fontSize: "0.7rem",
                                                                    fontWeight: "600",
                                                                }}
                                                            >
                                                                #
                                                                {currentPage === 1
                                                                    ? totalbonusPool - index
                                                                    : ((parseInt(currentPage) - 1) * limit +
                                                                        index -
                                                                        totalbonusPool) *
                                                                    -1}
                                                            </Badge>
                                                        </td>

                                                        <td className="py-2">
                                                            <div className="d-flex align-items-center gap-2">
                                                                <div className="position-relative">
                                                                    <img
                                                                        className="object-fit-cover rounded-circle shadow-sm"
                                                                        src={user?.profileUrl || emptyUserImage}
                                                                        alt="profile"
                                                                        height={40}
                                                                        width={40}
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <div className="fw-semibold text-dark">
                                                                        {user?.name || "N/A"}
                                                                    </div>
                                                                    <div className="text-muted fs-11">
                                                                        {user?.email || "N/A"}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>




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
                                                                        {formatDateFromMonthYear(user?.startMonth, user?.startYear)}
                                                                    </div>
                                                                    <small
                                                                        className="text-muted"
                                                                        style={{ fontSize: "0.75rem" }}
                                                                    >
                                                                        {getRelativeTimeFromMonthYear(user?.startMonth, user?.startYear)}
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>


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
                                                                        {formatDateFromMonthYear(user?.endMonth, user?.endYear)}
                                                                    </div>
                                                                    <small
                                                                        className="text-muted"
                                                                        style={{ fontSize: "0.75rem" }}
                                                                    >
                                                                        {getRelativeTimeFromMonthYear(user?.endMonth, user?.endYear)}
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td
                                                            className="border-0"
                                                            style={{ padding: "1rem 0.75rem" }}
                                                        >
                                                            <i className="ri-money-dollar-circle-line text-primary px-1"></i>
                                                            {user?.totalSaving5}
                                                        </td>

                                                        <td
                                                            className="border-0"
                                                            style={{ padding: "1rem 0.75rem" }}
                                                        >
                                                            <i className="ri-money-dollar-circle-line text-primary px-1"></i>
                                                            {user?.totalBonus10}
                                                        </td>

                                                        <td >
                                                            <Button
                                                                aria-label="anchor"
                                                                onClick={() =>
                                                                    navigate(`/bonus/details/${user?._id}`)
                                                                }
                                                                className="btn btn-sm btn-primary-gradient me-2"
                                                            >
                                                                View 
                                                            </Button>
                                                            <Button
                                                                aria-label="anchor"
                                                                className="btn btn-sm btn-primary-gradient"
                                                                onClick={() => onGeneratePool(user?._id)}
                                                            >
                                                                Generate 
                                                            </Button>

                                                        </td>

                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={12}
                                                    className="text-center border-0"
                                                    style={{ padding: "3rem" }}
                                                >
                                                    <div className="text-center">
                                                        <i
                                                            className="ri-team-line text-muted"
                                                            style={{
                                                                marginBottom: "1rem",
                                                                fontSize: "3rem",
                                                            }}
                                                        ></i>
                                                        <h5
                                                            style={{
                                                                marginBottom: "0.5rem",
                                                                fontWeight: "600",
                                                            }}
                                                        >
                                                            No bonus pool User found
                                                        </h5>
                                                        <p
                                                            className="text-muted"
                                                            style={{ fontWeight: "500" }}
                                                        >
                                                            {searchUsers
                                                                ? "Try adjusting your search criteria"
                                                                : "Add employees to the bonus pool"}
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </div>
                        </Card.Body>

                        {bonusPool?.page > 0 && (
                            <div className="text-end d-flex justify-content-end ">
                                <nav
                                    aria-label="Page navigation"
                                    className="pagination-style-1 mx-4"
                                >
                                    <PaginationComponent
                                        buttonBgColor="bg-primary-gradient"
                                        totalCount={bonusPool?.totalPages}
                                        setPageNumber={setCurrentPage}
                                        pageNumber={currentPage}
                                    />
                                </nav>
                            </div>
                        )}
                    </Card>
                </Col>

            </Row>
        </>
    );
};

export default BonusPoolManageScreen;
