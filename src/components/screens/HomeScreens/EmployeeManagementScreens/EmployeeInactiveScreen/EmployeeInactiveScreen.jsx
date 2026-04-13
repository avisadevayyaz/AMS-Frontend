import { Badge, Button, Card, Col, Dropdown, Row, Table, Form, InputGroup } from 'react-bootstrap';
import PaginationComponent from '../../../../common/PaginationComponent/PaginationComponent';
import emptyUserImage from "../../../../../assets/images/brand-logos/user.png"
import FilterBanModal from '../../../../Model/BanModel/FilterBanModel';
import { getSortIndicator } from '../../../../../utils/utils';
import Smloader from '../../../../common/smloader/smloader';
import Pageheader from '../../../../pageheader/pageheader'
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import React from 'react'

const EmployeeInactiveScreen = ({

    handleCloseBanModel,
    handleShowBanModel,
    getFieldSortState,
    handleBanChange,
    setCurrentPage,
    setSearchUsers,
    showBanModel,
    clearSorting,
    searchUsers,
    currentPage,
    handleSort,
    sortFields,
    setBan,
    loader,
    users,
    limit,
    ban,
    ind,
}) => {

    const totalUsers = users?.total;
    const navigate = useNavigate();

    return (
        <>
            <Pageheader title="Suspended Employees" heading="Employees" active="Suspended Employees List" />

            <Row>
                <Col>
                    <Card className="custom-card table-responsive"
                    >
                        <Card.Header className="py-3 justify-content-between bg-primary-gradient"
                        >
                            <div>
                                <Card.Title
                                    className=""
                                    style={{
                                        fontSize: '1.3rem',
                                        fontWeight: '600',
                                        color: 'white'
                                    }}
                                >
                                    <i className="ri-user-unfollow-line me-2"></i>
                                    Suspended Employees  : <strong>{totalUsers}</strong>
                                </Card.Title>


                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <div>
                                    <InputGroup >
                                        <InputGroup.Text className="bg-white">
                                            <i className="ri-search-line text-primary fs-10"></i>
                                        </InputGroup.Text>
                                        <Form.Control
                                            onChange={(e) => setSearchUsers(e.target.value)}
                                            value={searchUsers === 'all' ? '' : searchUsers}
                                            className="form-control form-control-sm"
                                            placeholder="Search Employees"
                                            type="text"
                                        />
                                    </InputGroup>
                                </div>

                            </div>


                        </Card.Header>

                        <div className="alert alert-primary border-0 rounded-0 mb-0" role="alert">
                            <div className="d-flex align-items-center gap-2">
                                <i className="ri-alert-line fs-5"></i>
                                <div>
                                    <strong>Suspended Employee List</strong> -
                                    These employees are temporarily suspended and can be reactivated anytime.
                                </div>
                            </div>
                        </div>


                        <Card.Body>
                            {sortFields.length > 0 && (
                                <div className="mb-3 p-2 bg-light rounded">
                                    <small className="text-muted">
                                        <i className="ri-sort-asc me-1"></i>
                                        Sorted by: {sortFields.map((sort, index) => (
                                            <span key={index}>
                                                <strong>{sort.sortField}</strong> ({sort.sortingOrder === 'asc' ? 'Ascending' : 'Descending'})
                                                {index < sortFields.length - 1 ? ', ' : ''}
                                            </span>
                                        ))}
                                        <Button
                                            className="ms-2 px-2 text-decoration-none text-white bg-primary-gradient border-0"
                                            onClick={clearSorting}
                                            variant=""
                                            size="sm"
                                        >
                                            Clear sorting
                                        </Button>
                                    </small>
                                </div>
                            )}

                            <div className="table-responsive">
                                <Table bordered className="table text-nowrap border"
                                >
                                    <thead>
                                        <tr>
                                            <th
                                                className="user-select-none"
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-hashtag text-secondary"></i>
                                                    ID
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('name')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-user-line text-secondary"></i>
                                                    User
                                                    <i className={getSortIndicator(getFieldSortState('name'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('email')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-mail-line text-secondary"></i>
                                                    Email
                                                    <i className={getSortIndicator(getFieldSortState('email'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('gender')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-men-line text-secondary"></i>
                                                    Gender
                                                    <i className={getSortIndicator(getFieldSortState('gender'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('phone')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-record-mail-line text-secondary"></i>
                                                    Phone
                                                    <i className={getSortIndicator(getFieldSortState('phone'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('departmentId')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="bi bi-building text-secondary"></i>
                                                    Department
                                                    <i className={getSortIndicator(getFieldSortState('departmentId'))}></i>
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('country')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-map-pin-line text-secondary"></i>
                                                    Address
                                                    <i className={getSortIndicator(getFieldSortState('country'))}></i>
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('dateOfBirth')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-cake-2-fill text-secondary"></i>
                                                    Birthday
                                                    <i className={getSortIndicator(getFieldSortState('dateOfBirth'))}></i>
                                                </div>
                                            </th>

                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('hireDate')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-calendar-line text-secondary"></i>
                                                    Hiring Date
                                                    <i className={getSortIndicator(getFieldSortState('hireDate'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('updatedAt')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center gap-1">
                                                    <i className="ri-user-unfollow-line me-1"></i>
                                                    Suspended Date
                                                    <i className={getSortIndicator(getFieldSortState('updatedAt'))}></i>
                                                </div>
                                            </th>
                                            <th
                                                className="user-select-none sortable-header"
                                                onClick={() => handleSort('status')}
                                                style={{ cursor: 'pointer' }}
                                                scope="col"
                                            >
                                                <div className="d-flex align-items-center justify-content-center gap-1">
                                                    <i className="ri-shield-check-line text-secondary"></i>
                                                    Status
                                                    <i className={getSortIndicator(getFieldSortState('status'))}></i>
                                                </div>
                                            </th>

                                            <th scope="col">
                                                <div className="d-flex align-items-center justify-content-center gap-1">
                                                    <i className="ri-settings-3-line text-secondary"></i>
                                                    Actions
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
                                                            <p className="mt-2 text-muted">Loading employees...</p>
                                                        </center>
                                                    </td>
                                                </tr>
                                            </>
                                        ) : users?.users?.length > 0 ? (
                                            users?.users?.map((user, index) => {
                                                return (
                                                    <tr key={index} className=''>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <Badge
                                                                className='bg-secondary'
                                                                style={{
                                                                    padding: '0.3rem 0.5rem',
                                                                    borderRadius: '20px',
                                                                    fontSize: '0.7rem',
                                                                    fontWeight: '600'
                                                                }}
                                                            >
                                                                #{currentPage === 1
                                                                    ? totalUsers - index
                                                                    : ((parseInt(currentPage) - 1) * limit + index - totalUsers) * -1}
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
                                                                    <div className="fw-semibold text-dark">{user?.name || 'N/A'}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className="ri-mail-line text-info" ></i>
                                                                <span
                                                                    className="text-truncate text-dark"
                                                                    style={{
                                                                        fontSize: '0.9rem',
                                                                        maxWidth: '200px',
                                                                    }}
                                                                >
                                                                    {user?.email}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="">
                                                            <div className="rounded-pill px-2 py-1">
                                                                <Badge
                                                                    className='bg-secondary-gradient'
                                                                    style={{
                                                                        padding: '0.4rem 0.8rem',
                                                                        borderRadius: '15px',
                                                                        fontSize: '0.8rem',
                                                                        color: 'primary',
                                                                        fontWeight: '500'
                                                                    }}
                                                                    title={user?.gender}
                                                                >
                                                                    <i className={`ri-${user?.gender == "male" ? "men" : "women"}-line me-1 text-white`}></i>
                                                                    {user?.gender || "N/A"}
                                                                </Badge>
                                                            </div>
                                                        </td>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2 p-1 px-2 rounded bg-light-gradient"
                                                                style={{ borderRadius: '8px' }}
                                                            >
                                                                <i className="ri-phone-line text-success"></i>
                                                                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                                                                    {user?.phone || 'N/A'}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td className="border-0 " style={{ padding: '1rem 0.75rem' }}>
                                                            <Badge
                                                                className='bg-secondary-gradient'
                                                                style={{
                                                                    padding: '0.4rem 0.8rem',
                                                                    borderRadius: '15px',
                                                                    fontSize: '0.8rem',
                                                                    color: 'primary',
                                                                    fontWeight: '500'
                                                                }}
                                                                title={user?.departmentId?.description}
                                                            >
                                                                <i className="ri-building-line me-1"></i>
                                                                {user?.departmentId?.name || "N/A"}
                                                            </Badge>
                                                        </td>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2 p-1 px-2 rounded bg-light-gradient"
                                                                style={{ borderRadius: '8px' }}>
                                                                <i className="ri-map-pin-line text-primary"></i>
                                                                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                                                                    {user?.country || "N/A"}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className="ri-cake-2-fill text-primary" ></i>
                                                                <div>
                                                                    <div style={{
                                                                        fontSize: '0.9rem',
                                                                        fontWeight: '500'
                                                                    }}>
                                                                        {moment.utc(user?.dateOfBirth).format("MMM DD, YYYY")}
                                                                    </div>
                                                                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                                        {moment().diff(moment.utc(user?.dateOfBirth), 'years')} years old
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className="ri-calendar-line text-primary" ></i>
                                                                <div>
                                                                    <div style={{
                                                                        fontSize: '0.9rem',
                                                                        fontWeight: '500'
                                                                    }}>
                                                                        {moment.utc(user?.hireDate).format("MMM DD, YYYY")}
                                                                    </div>
                                                                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                                        {moment.utc(user?.hireDate).fromNow()}
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="border-0" style={{ padding: '1rem 0.75rem' }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <i className="ri-time-line text-danger"></i>
                                                                <div>
                                                                    <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                                                                        Suspended On
                                                                    </div>
                                                                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                                        {moment.utc(user?.updatedAt).format("MMM DD, YYYY")}
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="text-center">
                                                            {index === ind ? (
                                                                <Smloader size={"spinner-border-sm text-primary"} />
                                                            ) : (
                                                                <div className="d-flex justify-content-center">
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            checked={user?.status == "suspended" ? true : false}
                                                                            className="form-check-input"
                                                                            id={`ban-s${index}`}
                                                                            type="checkbox"
                                                                            role="button"
                                                                            onChange={(e) =>
                                                                                handleBanChange(
                                                                                    user?.email,
                                                                                    e?.target?.checked,
                                                                                    index,
                                                                                    user?._id
                                                                                )
                                                                            }
                                                                            style={{ transform: 'scale(1.2)' }}
                                                                        />
                                                                        <label className="form-check-label ms-2" htmlFor={`activate-${index}`}>
                                                                            <small className={user?.status === "suspended" ? "text-danger fw-bold" : "text-success"}>
                                                                                {user?.status === "suspended" ? "Suspended" : "Active"}
                                                                            </small>
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </td>


                                                        <td>
                                                            <Button
                                                                aria-label="anchor"
                                                                onClick={() =>
                                                                    navigate(`/employee/profile/${user?._id}`)
                                                                }
                                                                className="btn btn-icon btn-wave waves-effect waves-light btn-sm btn-primary-gradient"
                                                            >
                                                                <i className="ri-eye-line"></i>
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr className='text-center'>
                                                <td colSpan={12} className="text-center border-0" style={{ padding: '3rem' }}>
                                                    <div className="text-center">
                                                        <i className="ri-user-unfollow-line text-primary"
                                                            style={{ fontSize: '3rem', marginBottom: '1rem' }}
                                                        ></i>
                                                        <h5 style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#f39c12' }}>
                                                            No Suspended Employees
                                                        </h5>
                                                        <p className="text-muted" style={{ fontWeight: '500' }}>
                                                            All employees are currently active!
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </div>
                        </Card.Body>

                        {users?.totalPages > 0 && (
                            <div className="text-end d-flex justify-content-end ">
                                <nav
                                    aria-label="Page navigation"
                                    className="pagination-style-1 mx-4"
                                >
                                    <PaginationComponent
                                        buttonBgColor={"bg-primary-gradient"}
                                        setPageNumber={setCurrentPage}
                                        totalCount={users?.totalPages}
                                        pageNumber={currentPage}
                                    />
                                </nav>
                            </div>
                        )}
                    </Card>
                </Col>

                <FilterBanModal
                    handleCloseModal={handleCloseBanModel}
                    showModal={showBanModel}
                    setBan={setBan}
                    ban={ban}
                />
            </Row>

        </>
    )
}

export default EmployeeInactiveScreen