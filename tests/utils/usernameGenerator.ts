import { faker } from '@faker-js/faker';

export const generateUserData = () => ({
  username: faker.internet.username(),           // e.g. "john_smith_x7k2"
  password: 'Password@123',
  confirmPassword: 'Password@123',
});