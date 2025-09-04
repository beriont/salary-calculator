import { Switch } from "@mui/joy";
import Children from "./components/Children";

const FTA = ({currentPerson, setCurrentPerson}) => {
    const handleSwitch = e => {
        setCurrentPerson(oldState => ({
          ...oldState,
          allowances: {
            ...oldState.allowances,
            fta: e.target.checked
          }
        }));
    };

    return (
        <>
            <div style={{display: "flex", alignItems: "center"}}>
                <Switch color={currentPerson.allowances.fta ? 'success' : 'neutral'} checked={currentPerson.allowances.fta} onChange={handleSwitch} sx={{marginRight: '10px'}}/>
                Családi kedvezmény
            </div>
            {currentPerson.allowances.fta && <Children {...{currentPerson, setCurrentPerson}}/>}
        </>
    );
};

export default FTA;
