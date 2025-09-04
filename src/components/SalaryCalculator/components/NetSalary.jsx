import { useEffect } from 'react';
import { Chip } from '@mui/joy';

const NetSalary = ({currentPerson, setCurrentPerson}) => {
  useEffect(() => {
    const grossSalary = currentPerson.gross !== '' ? currentPerson.gross : 0;

    let pit = grossSalary * 0.15;
    if (currentPerson.allowances.under25) {
      if (grossSalary > 499952) {
        pit = (grossSalary - 499952) * 0.15;
      } else {
        pit = 0;
      }
    }
    let sit = grossSalary * 0.185;
    let taxes = pit + sit;
    if (currentPerson.allowances.pta) {
      taxes -= (taxes > 77300 ? 77300 : taxes);
    }
    let netSalary = grossSalary - taxes;
    if (currentPerson.allowances.freshMarriageChecked && currentPerson.allowances.freshMarriage) netSalary += 5000;

    if (currentPerson.allowances.fta) {
      switch (currentPerson.allowances.paidChildren) {
        case 0:
          break;
        case 1:
          netSalary += currentPerson.allowances.children * 10000;
          break;
        case 2:
          netSalary += currentPerson.allowances.children * 20000;
          break;
        default:
          if (currentPerson.allowances.paidChildren >= 3) {
            netSalary += currentPerson.allowances.children * 33000;
          }
          break;
      }
    }

    setCurrentPerson(oldState => ({
      ...oldState,
      net: Math.round(netSalary)
    }));
  }, [currentPerson.gross, currentPerson.allowances]);

  return (
    <div style={{display: "flex", alignItems: "center"}}>
      <p style={{fontSize: "25px", marginRight: "20px"}}>
        Számított nettó bér:
      </p>
      <Chip sx={{fontSize: "20px", padding: "10px"}} color="success">
        {currentPerson.net} Ft
      </Chip>
    </div>
  );
};

export default NetSalary;
