import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const GenerateBonusPoolModal = ({
    show,
    handleClose,
    handleGenerate,
    loader = false,
}) => {
    const [percentage, setPercentage] = useState(5);

    const handleModalClose = () => {
        setPercentage(null);
        handleClose();
    };

    const onSubmit = async () => {
        if (!percentage) return;

        try {
            await handleGenerate(percentage); 
        } finally {
            handleModalClose();
        }
    };

    return (
        <Modal show={show} onHide={handleModalClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Generate Bonus Pool</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Label className="fw-semibold mb-2">
                        Select Bonus Percentage
                    </Form.Label>

                    <Form.Check 
                        type="radio"
                        id="bonus5"
                        label={<span style={{ cursor: "pointer" }}>5% Bonus Pool</span>}
                        name="percentage"
                        checked={percentage === 5}
                        onChange={() => setPercentage(5)}
                        className="mb-2"
                    />

                    <Form.Check
                        type="radio"
                        id="bonus10"
                        label={<span style={{ cursor: "pointer" }}>10% Bonus Pool</span>}
                        name="percentage"
                        checked={percentage === 10}
                        onChange={() => setPercentage(10)}
                    />
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={handleModalClose}>
                    Cancel
                </Button>

                <Button
                    variant="primary"
                    disabled={!percentage || loader}
                    onClick={onSubmit}
                >
                    {loader ? "Generating..." : "Generate"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default GenerateBonusPoolModal;
