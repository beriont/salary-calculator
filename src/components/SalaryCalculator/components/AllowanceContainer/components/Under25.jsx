import { Switch } from "@mui/joy";

const Under25 = ({currentPerson, setCurrentPerson}) => {
  const handleSwitch = e => {
    setCurrentPerson(oldState => ({
      ...oldState,
      allowances: {
        ...oldState.allowances,
        under25: e.target.checked
      }
    }));
  };

  return (
    <div style={{display: "flex", alignItems: "center"}}>
      <Switch color={currentPerson.allowances.under25 ? 'success' : 'neutral'} checked={currentPerson.allowances.under25} onChange={handleSwitch} sx={{marginRight: '10px'}}/>
      25 év alattiak SZJA mentessége
    </div>
  );
};

export default Under25;