import { FormLabel, Input } from "@mui/joy";

const Name = ({currentPerson, setCurrentPerson}) => {
    const handleInput = e => {
        setCurrentPerson(oldState => ({
            ...oldState,
            name: e.target.value
        }));
    };

    return (
        <>
            <FormLabel className="inputLabel" htmlFor="nameInput">Családtag neve</FormLabel>
            <Input color="success" name="nameInput" type="text" value={currentPerson.name} onChange={handleInput} />
            {currentPerson.name === '' && (
                <span>
                Kérem, adjon meg egy nevet.
                </span>
            )}
        </>
    );
};

export default Name;