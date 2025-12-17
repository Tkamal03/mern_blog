import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const ConfirmModalBox = ({ isShow, handleClose, onConfirm, title, message, primaryButton, secondaryButton, setBackdrop, setKeyboard, setCentered }) => {
    return <>
        <Modal
            size="lg" // size will be lg or sm
            aria-labelledby="custom-modal"
            centered = {setCentered}
            show={isShow}
            onHide={handleClose}
            backdrop={setBackdrop}
            keyboard={setKeyboard}
            animation={true}
        >
            <Modal.Header closeButton>
                <Modal.Title id="custom-modal">
                    {title}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p>{message}</p>
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={handleClose} variant="secondary">{secondaryButton}</Button>
                <Button onClick={onConfirm} variant="secondary">{primaryButton}</Button>
            </Modal.Footer>
        </Modal>
    </>
};

export default ConfirmModalBox;
