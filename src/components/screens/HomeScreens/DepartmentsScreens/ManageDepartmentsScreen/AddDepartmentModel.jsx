import { Modal, Button, Form, InputGroup, Badge } from 'react-bootstrap';
import React from 'react';

const AddDepartmentModal = ({
    handleManagerSelect,
    handleClearManager,
    handleCloseModal,
    selectedManager,
    setShowDropdown,
    setSearchTerm,
    filteredUsers,
    handleChange,
    showDropdown,
    handleSubmit,
    searchTerm,
    updateMode,
    showModal,
    loader,
    values,
    errors,
}) => {

    return (
        <Modal
            show={showModal}
            onHide={handleCloseModal}
            centered
        >
            <Modal.Header
                className="border-0 bg-primary-gradient "
                closeVariant="white"
                closeButton
            >
                <Modal.Title as="h5" className="text-white d-flex align-items-center gap-2 mb-0">
                    <i className="ri-building-line text-white"></i>
                    {updateMode ? 'Update Department' : 'Add New Department'}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body style={{ padding: '2rem' }}>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold" style={{ color: '#2c3e50' }}>
                            <i className="ri-building-line me-2 text-secondary"></i>
                            Department Name <span className="text-danger">*</span>
                        </Form.Label>
                        <InputGroup>
                            <InputGroup.Text
                                className="bg-secondary-gradient border-0"
                                style={{ borderRadius: '8px 0 0 8px' }}
                            >
                                <i className="ri-building-line text-white"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="text"
                                name="name"
                                value={values.name}
                                onChange={handleChange}
                                placeholder="e.g., Web Development"
                                isInvalid={!!errors.name}
                                className="border-0 shadow-sm"
                                style={{ borderRadius: '0 8px 8px 0' }}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.name}
                            </Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold" style={{ color: '#2c3e50' }}>
                            <i className="ri-file-text-line me-2 text-secondary"></i>
                            Description
                        </Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="description"
                            value={values.description}
                            onChange={handleChange}
                            placeholder="Brief description of the department..."
                            className="shadow-sm"
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold" style={{ color: '#2c3e50' }}>
                            <i className="ri-user-star-line me-2 text-secondary"></i>
                            Department Manager (Optional)
                        </Form.Label>

                        {values.manager && selectedManager ? (
                            <div
                                className="d-flex align-items-center justify-content-between p-3 rounded shadow-sm mb-2"
                                style={{
                                    background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
                                    border: '1px solid rgba(52, 152, 219, 0.3)'
                                }}
                            >
                                <div className="d-flex align-items-center gap-3">
                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            background: 'linear-gradient(135deg, #3498db 0%, #5dade2 100%)',
                                            color: 'white',
                                            fontWeight: '600'
                                        }}
                                    >
                                        {selectedManager.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="fw-semibold text-dark">{selectedManager.name}</div>
                                        <small className="text-muted">{selectedManager.email}</small>
                                    </div>
                                </div>
                                <Button
                                    variant=""
                                    size="sm"
                                    onClick={handleClearManager}
                                    className="btn-close-white bg-danger rounded-circle"
                                    style={{ width: '28px', height: '28px' }}
                                >
                                    <i className="ri-close-line text-white"></i>
                                </Button>
                            </div>
                        ) : (
                            <>
                                <InputGroup>
                                    <InputGroup.Text
                                        className="bg-light border-end-0"
                                        style={{ borderRadius: '8px 0 0 8px' }}
                                    >
                                        <i className="ri-search-line text-secondary"></i>
                                    </InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        onFocus={() => setShowDropdown(true)}
                                        placeholder="Search employee by name or email..."
                                        className="border-0 shadow-sm"
                                        style={{ borderRadius: '0 8px 8px 0' }}
                                    />
                                </InputGroup>

                                {showDropdown && searchTerm && (
                                    <div
                                        className="border rounded shadow-lg mt-2"
                                        style={{
                                            maxHeight: '250px',
                                            overflowY: 'auto',
                                            position: 'relative',
                                            zIndex: 1000,
                                            background: 'white',
                                            borderRadius: '8px'
                                        }}
                                    >
                                        {filteredUsers.length > 0 ? (
                                            filteredUsers.map((user) => (
                                                <div
                                                    key={user._id}
                                                    className="p-3 border-bottom"
                                                    style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                                                    onClick={() => handleManagerSelect(user._id)}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.background = 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.background = 'white';
                                                    }}
                                                >
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div
                                                            className="bg-secondary-gradient rounded-circle d-flex align-items-center justify-content-center"
                                                            style={{
                                                                width: '35px',
                                                                height: '35px',
                                                               
                                                                color: 'white',
                                                                fontSize: '0.8rem',
                                                                fontWeight: '600'
                                                            }}
                                                        >
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="fw-semibold text-dark">{user.name}</div>
                                                            <small className="text-muted">{user.email}</small>
                                                        </div>
                                                        <Badge className="bg-secondary-gradient ms-auto">
                                                            {user.role}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 text-center">
                                                <i className="ri-user-search-line text-muted" style={{ fontSize: '2rem' }}></i>
                                                <p className="text-muted mb-0 mt-2">No employees found</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <Form.Text className="text-muted">
                                    <i className="ri-information-line me-1"></i>
                                    Leave empty if no manager is assigned
                                </Form.Text>
                            </>
                        )}
                    </Form.Group>

                    <div className="d-flex gap-3 w-100">
                        <Button
                            variant=""
                            onClick={handleCloseModal}
                            className="flex-fill btn-danger-gradient"
                            disabled={loader}
                            style={{
                                transition: 'all 0.3s ease',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                border: 'none',
                                color: 'white',
                            }}
                        >
                            <i className="ri-close-line me-2"></i>
                            Cancel
                        </Button>

                        <Button
                            className="flex-fill bg-primary-gradient"
                            disabled={loader}
                            type='submit'
                            variant=""
                            style={{
                                transition: 'all 0.3s ease',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                border: 'none',
                                color: 'white',
                            }}
                        >
                            {loader ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    {updateMode ? 'Updating...' : 'Adding...'}
                                </>
                            ) : (
                                <>
                                    <i className="ri-check-line me-2"></i>
                                    {updateMode ? 'Update Department' : 'Add Department'}
                                </>
                            )}
                        </Button>
                    </div>
                </Form>
            </Modal.Body>


        </Modal>
    );
};

export default AddDepartmentModal;