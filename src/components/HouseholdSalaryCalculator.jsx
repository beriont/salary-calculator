import FamilyMemberTabs from "./FamilyMemberTabs/FamilyMemberTabs";
import HouseholdSummary from "./HouseholdSummary/HouseholdSummary";
import SalaryCalculator from "./SalaryCalculator/SalaryCalculator";
import useLS from "./useLS";
import React, { useEffect, useState } from "react";

const HouseholdSalaryCalculator = () => {
  const [setElem, getElem] = useLS();
  const [addedPeople, setAddedPeople] = useState(getElem("addedPeople") || []);
  const [currentPerson, setCurrentPerson] = useState({});

  useEffect(() => {
    setElem("addedPeople", addedPeople);
  }, [addedPeople]);
  addedPeople.map((person, index) => {
    if (person.id === currentPerson.id) {
      addedPeople[index] = currentPerson;
      setElem("addedPeople", addedPeople);
    }
  });

  const deletePerson = (person) => {
    setAddedPeople(addedPeople.filter(x => x.id !== person.id));
    setCurrentPerson({});
  };
  
  return (
    <>
      <header>
        <FamilyMemberTabs {...{addedPeople, setAddedPeople, currentPerson, setCurrentPerson}}/>
      </header>
      <main style={{ display: "flex" }}>
        {currentPerson.id != null && (
          <SalaryCalculator className="flexItem" {...{currentPerson, setCurrentPerson, deletePerson}}/>
        )}
        {addedPeople.length > 0 && (
          <HouseholdSummary className="flexItem" {...{addedPeople}}/>
        )}
        
      </main>
    </>
  );
};

export default HouseholdSalaryCalculator;
