import { Switch } from "@mui/joy";

const PTA = ({currentPerson, setCurrentPerson}) => {
    const handleSwitch = e => {
        setCurrentPerson(oldState => ({
          ...oldState,
          allowances: {
            ...oldState.allowances,
            pta: e.target.checked
          }
        }));
    };

  return (
    <div style={{display: "flex", alignItems: "center"}}>
      <Switch color={currentPerson.allowances.pta ? 'success' : 'neutral'} checked={currentPerson.allowances.pta} onChange={handleSwitch} sx={{marginRight: '10px'}}/>
      Személyi adókedvezmény
    </div>
  );
};

export default PTA;