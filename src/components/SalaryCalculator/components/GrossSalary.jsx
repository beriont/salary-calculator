import { Button, FormLabel, Slider, Input } from "@mui/joy";

const GrossSalary = ({currentPerson, setCurrentPerson}) => {
  const handleInput = e => {
    setCurrentPerson(oldState => ({
      ...oldState,
      gross: e.target.value
    }));
  };
  const handleSlider = e => {
    setCurrentPerson(oldState => ({
      ...oldState,
      gross: e.target.value
    }));
  };
  const handleButtons = e => {
    setCurrentPerson(oldState => ({
      ...oldState,
      gross: Math.round((1 + e.target.value / 100) * currentPerson.gross)
    }));
  };

  return (
    <div>
      <FormLabel className="inputLabel" htmlFor="grossInput">Bruttó bér</FormLabel>
      <Input name="grossInput" type="number" color="success" value={currentPerson.gross} onChange={handleInput} />
      <Slider
        max={1000000}
        value={currentPerson.gross !== "" ? Number(currentPerson.gross) : 0}
        color="success"
        onChange={handleSlider}
      />
      <div>
        <Button sx={{ marginRight: '10px' }} value={-5} variant="solid" color="success" onClick={handleButtons}>
          -5%
        </Button>
        <Button sx={{ marginRight: '10px' }} value={-1} variant="solid" color="success" onClick={handleButtons}>
          -1%
        </Button>
        <Button sx={{ marginRight: '10px' }} value={1} variant="solid" color="success" onClick={handleButtons}>
          +1%
        </Button>
        <Button value={5} variant="solid" color="success" onClick={handleButtons}>
          +5%
        </Button>
      </div>
    </div>
  );
};

export default GrossSalary;