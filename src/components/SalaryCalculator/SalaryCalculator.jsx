import { Box, Button } from "@mui/joy";
import '../../index.css';
import Name from "./components/Name";
import GrossSalary from "./components/GrossSalary";
import AllowanceContainer from "./components/AllowanceContainer/AllowanceContainer";
import NetSalary from "./components/NetSalary";

const SalaryCalculator = ({currentPerson, setCurrentPerson, deletePerson}) => {
  const handleDelete = () => {
    deletePerson(currentPerson);
  };
  return (
    <Box flex={1} p={2} m={2} bgcolor="#94CC94" borderRadius={16}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>{currentPerson.name != '' ? currentPerson.name : '[névtelen]'} bérének kiszámítása</h2>
        <Button color="success" onClick={handleDelete}>Törlés</Button>
      </div>
      <Name {...{currentPerson, setCurrentPerson}} />
      <GrossSalary {...{currentPerson, setCurrentPerson}} />
      <AllowanceContainer {...{currentPerson, setCurrentPerson}} />
      <NetSalary {...{currentPerson, setCurrentPerson}} />
    </Box>
  );
};

export default SalaryCalculator;
