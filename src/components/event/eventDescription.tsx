'use client';

import { Modal, Button } from 'react-bootstrap';
import React from 'react';

export interface EventDescriptionProps {
    isOpen: boolean;
    onRequestClose: () => void;
    description: string;
    title: string;
}

const EventDescription: React.FC<EventDescriptionProps> = ({ isOpen, onRequestClose, description, title }) => {
    return (
        <Modal show={isOpen} onHide={onRequestClose}>
            <Modal.Header closeButton className="modal-header">
                <Modal.Title>
                    <strong>{title}</strong>
                </Modal.Title>
            </Modal.Header>
            
            <Modal.Body>
                <div>{description}</div>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onRequestClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EventDescription;