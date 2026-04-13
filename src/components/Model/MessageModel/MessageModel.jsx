import { Modal } from 'react-bootstrap'
import React from 'react'

const MessageModel = ({ showMessageModal, setShowMessageModal, selectedMessage }) => {
    return (
        <Modal size="lg"  show={showMessageModal} onHide={() => setShowMessageModal(false)} centered>
            <Modal.Header closeButton className="bg-light border-0">
                <Modal.Title className="d-flex align-items-center text-primary">
                    <i className="ri-message-3-line me-2 text-primary"></i>
                    Full Content
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-3">
                <div className="bg-light rounded p-3 border-start border-primary border-4">
                    <p className="mb-0 text-dark lh-lg">{selectedMessage}</p>
                </div>
            </Modal.Body>
        </Modal>
    )
}

export default MessageModel