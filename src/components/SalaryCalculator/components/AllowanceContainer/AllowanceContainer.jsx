import FTA from "./components/FTA/FTA";
import CanGetFMA from "./components/CanGetFMA";
import FreshMarriage from "./components/FreshMarriage";
import PTA from "./components/PTA";
import Under25 from "./components/Under25";

const AllowanceContainer = ({currentPerson, setCurrentPerson}) => {
  return (
    <div style={{margin: "15px 0"}}>
      <h3>Kedvezmények</h3>
      <Under25 {...{currentPerson, setCurrentPerson}} />
      <div style={{display: "flex", alignItems: "center"}}>
        <FreshMarriage {...{currentPerson, setCurrentPerson}} />
        {currentPerson.allowances.freshMarriageChecked && currentPerson.allowances.dateOfMarriage != '' && <CanGetFMA {...{currentPerson, setCurrentPerson}} />}
      </div>
      <PTA {...{currentPerson, setCurrentPerson}} />
      <FTA {...{currentPerson, setCurrentPerson}} />
    </div>
  );
};

export default AllowanceContainer;
