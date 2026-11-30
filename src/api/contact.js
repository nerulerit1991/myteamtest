import httpClient from './httpClient';

/*========== SUBMIT CONTACT ==========*/
// Sends the contact details to the API (DummyJSON simulates the write and echoes the record back).
export const submitContact = async ({ firstName, email, birthday }) => {
  const { data } = await httpClient.post('/users/add', { firstName, email, birthDate: birthday });
  return data;
};
/*========== END SUBMIT CONTACT ==========*/
