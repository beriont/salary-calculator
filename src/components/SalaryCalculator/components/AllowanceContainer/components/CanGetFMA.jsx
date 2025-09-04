import { Chip } from "@mui/joy";
import { useEffect } from "react";

const CanGetFMA = ({currentPerson, setCurrentPerson}) => {
  useEffect(() => {
    const currentDate = new Date();
    const weddingDate = new Date(currentPerson.allowances.dateOfMarriage);
    if (currentDate.getFullYear()-weddingDate.getFullYear() <= 1 || (currentDate.getFullYear()-weddingDate.getFullYear() == 2 && (currentDate.getMonth() < weddingDate.getMonth() || currentDate.getMonth() == weddingDate.getMonth() && currentDate.getDate() <= weddingDate.getDate()))) {
        if (!(currentDate.getFullYear() == weddingDate.getFullYear() && currentDate.getMonth() <= weddingDate.getMonth())) {
            setCurrentPerson(oldState => ({
                ...oldState,
                allowances: {
                  ...oldState.allowances,
                  freshMarriage: true
                }
            }));
        } else {
            setCurrentPerson(oldState => ({
                ...oldState,
                allowances: {
                  ...oldState.allowances,
                  freshMarriage: false
                }
            }));
        }
    } else {
        setCurrentPerson(oldState => ({
            ...oldState,
            allowances: {
              ...oldState.allowances,
              freshMarriage: false
            }
        }));
    }
  }, [currentPerson.allowances.dateOfMarriage]);

  const canGetFMA = currentPerson.allowances.freshMarriage;

  return (
    <div>
      {canGetFMA && (
        <Chip variant="solid" color="success">Jogosult</Chip>
      )}
      {!canGetFMA && (
        <Chip variant="solid" color="danger">Nem jogosult</Chip>
      )}
    </div>
  );
};

export default CanGetFMA;
