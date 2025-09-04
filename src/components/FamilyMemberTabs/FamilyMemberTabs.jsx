import useLS from "../useLS";
import React, { useState, useEffect } from "react";
import { Button, Input } from "@mui/joy";

const FamilyMemberTabs = ({addedPeople, setAddedPeople, currentPerson, setCurrentPerson}) => {
  const [setElem, getElem] = useLS('addedPeople');
  const [idOf, setIdOf] = useState(getElem("idOf") ?? 0);
  const [nameOf, setNameOf] = useState('');
  const [newPerson, setNewPerson] = useState(false);
  const [button, setButton] = useState('Mégse');

  useEffect(() => {
    setElem("idOf", idOf);
  }, [idOf]);

  const handleButton = () => {
    if (!newPerson) setNewPerson(true);
  };
  const handleAdd = () => {
    if (nameOf.trim() !== '') {
      setAddedPeople([
        ...addedPeople, {
          id: idOf,
          name: nameOf,
          gross: 0,
          net: 0,
          allowances: {
            under25: false,
            freshMarriageChecked: false,
            freshMarriage: false,
            dateOfMarriage: '',
            pta: false,
            fta: false,
            children: 0,
            paidChildren: 0
          }
        },
      ]);
    }

    setIdOf(idOf + 1);
    setNameOf('');
    setButton('Mégse');
    setNewPerson(false);
  };
  const handleInput = e => {
    setNameOf(e.target.value);
    setButton(e.target.value.trim() !== '' ? 'Hozzáadás' : 'Mégse');
  };

  return (
    <div style={{ margin: "0 20px", display: 'flex', alignItems: 'center' }}>
      {addedPeople.map((person) => {
        return (
          <Button
            key={person.id}
            sx={{bgcolor: person.id === currentPerson.id ? "#95E595" : "", marginRight: '10px' }}
            variant="soft"
            color="success"
            onClick={() => setCurrentPerson(person)}
          >
            {person.name != '' ? person.name : '[névtelen]'}
          </Button>
        );
      })}

      {newPerson && (
        <>
          <Input
            sx={{width: "20%", marginRight: "10px"}}
            type="text"
            color="success"
            autoFocus={true}
            onChange={handleInput}
          />
          <Button
            variant="solid"
            color="success"
            onClick={handleAdd}
          >
            {button}
          </Button>
        </>
      )}
      {!newPerson && (
        <Button
          variant="solid"
          color="success"
          onClick={handleButton}
        >+</Button>
      )}
    </div>
  );
};

export default FamilyMemberTabs;
