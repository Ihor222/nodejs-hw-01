import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

const addOneContact = async () => {
  const existingContacts = await readContacts();

  const newContact = createFakeContact();

  const updatedContacts = [...existingContacts, newContact];

  await writeContacts(updatedContacts);

  console.log(`Додано 1 контакт. Усього зараз: ${updatedContacts.length}`);
};

addOneContact();
