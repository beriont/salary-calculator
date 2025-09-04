import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import RemoveCircleRoundedIcon from '@mui/icons-material/RemoveCircleRounded';
import { IconButton } from '@mui/joy';

const Children = ({currentPerson, setCurrentPerson}) => {
    const handleButtons = (paid, plusMinus) => {
        const c = currentPerson.allowances.children;
        const pc = currentPerson.allowances.paidChildren;
        if (paid) {
            if (plusMinus == 1 && pc < c && pc < 3 || plusMinus == -1 && pc > 0) {
                setCurrentPerson(oldState => ({
                    ...oldState,
                    allowances: {
                      ...oldState.allowances,
                      paidChildren: pc + plusMinus
                    }
                }));
            }
        } else {
            if (c > 0 || c == 0 && plusMinus == 1) {
                if (pc == c && plusMinus == -1) {
                    setCurrentPerson(oldState => ({
                        ...oldState,
                        allowances: {
                          ...oldState.allowances,
                          paidChildren: pc + plusMinus
                        }
                    }));
                }
                setCurrentPerson(oldState => ({
                    ...oldState,
                    allowances: {
                      ...oldState.allowances,
                      children: c + plusMinus
                    }
                }));
            }
        }
    }

    return (
        <div style={{display: "flex", alignItems: "center"}}>
            <IconButton color="success" onClick={() => handleButtons(false, -1)}>
                <RemoveCircleRoundedIcon />
            </IconButton>
            {currentPerson.allowances.children}
            <IconButton color="success" onClick={() => handleButtons(false, 1)}>
                <AddCircleRoundedIcon />
            </IconButton>
            eltartott, ebből kedvezményezett:
            <IconButton color="success" onClick={() => handleButtons(true, -1)}>
                <RemoveCircleRoundedIcon />
            </IconButton>
            {currentPerson.allowances.paidChildren}
            <IconButton color="success" onClick={() => handleButtons(true, 1)}>
                <AddCircleRoundedIcon />
            </IconButton>
        </div>
    );
};

export default Children;