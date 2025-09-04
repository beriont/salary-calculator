import { Box, Table } from "@mui/joy";

const HouseholdSummary = ({addedPeople}) => {
  let netSum = 0;
  addedPeople.forEach(person => {
    netSum += person.net;
  });

  return (
    <Box flex={1} p={2} m={2} bgcolor="#94CC94" borderRadius={16}>
      <h2>Háztartás összesített jövedelme</h2>
      <Table
        borderAxis="xBetween"
        color="success"
        size="md"
        stripe="odd"
        variant="outlined">
          <thead>
            <tr>
              <th>Családtag</th>
              <th>Nettó bér</th>
            </tr>
          </thead>
          <tbody>
            {addedPeople.map((person, index) => (
              <tr key={index}>
                <td>{person.name != '' ? person.name : '[névtelen]'}</td>
                <td>{person.net} Ft</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>Összesen:</td>
              <td>{netSum} Ft</td>
            </tr>
          </tfoot>
      </Table>
    </Box>
    
  );
};

export default HouseholdSummary;
