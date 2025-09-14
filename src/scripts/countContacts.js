import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  const contacts = await readContacts();
  return contacts.length;
};

const total = await countContacts();
console.log(`Загальна кількість контактів: ${total}`);
