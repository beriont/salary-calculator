import { useEffect, useState } from "react";
import { Switch, Modal, Button, Box, Input, FormLabel } from "@mui/joy";

const FreshMarriage = ({currentPerson, setCurrentPerson}) => {
    const [date, setDate] = useState(currentPerson.allowances.dateOfMarriage);
    const [modal, setModal] = useState(false);

    const handleSwitch = e => {
        setCurrentPerson(oldState => ({
            ...oldState,
            allowances: {
              ...oldState.allowances,
              freshMarriageChecked: e.target.checked
            }
        }));
        
    };
    const handleInput = e => {
        setDate(e.target.value);
    };
    const handleModalOpen = () => {
        setModal(true);
    };
    const handleModalClose = () => {
        setModal(false);
    };
    const handleSave = () => {
        setCurrentPerson(oldState => ({
            ...oldState,
            allowances: {
              ...oldState.allowances,
              dateOfMarriage: date
            }
        }));
        setModal(false);
    }

    return (
        <div style={{display: "flex", alignItems: "center"}}>
            <Switch color={currentPerson.allowances.freshMarriageChecked ? 'success' : 'neutral'} checked={currentPerson.allowances.freshMarriageChecked} onChange={handleSwitch} sx={{marginRight: '10px'}}/>
            Friss házasok kedvezménye
            {currentPerson.allowances.freshMarriageChecked && <div style={{margin: '0 10px'}}>
                <Button color="success" variant="solid" onClick={handleModalOpen} size="sm">
                    Dátum hozzáadása
                </Button>
                <Modal 
                open={modal} onClose={handleModalClose}>
                    <Box sx={{
                        padding: '15px',
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: '#ffffff',
                        width: '500px',
                        height: '200px',
                        borderRadius: '8px',
                        boxShadow: '0 0 10px rgba(0, 0, 0, 0.3)'
                    }}>
                        <p>A kedvezmény először a házasságkötést követő hónapra vehető igénybe és a házassági életközösség alatt legfeljebb 24 hónapon keresztül jár.</p>
                        <FormLabel className="inputLabel" htmlFor="dateInput">Add meg a házasságkötés dátumát:</FormLabel>
                        <Input name="dateInput" type="date" color="success" value={date} onChange={handleInput} />
                        <Button color="success" variant="solid" onClick={handleSave}>
                            Mentés
                        </Button>
                    </Box>
                </Modal>
            </div>}
        </div>
    );
};

export default FreshMarriage;