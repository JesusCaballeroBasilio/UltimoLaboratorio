const UserController = require("./user-controller");
const User = require("./user");

let userController;

beforeEach(() => {
  userController = new UserController();
});
//Aprendiendo a usar beforeEach
/* let miConstante;
beforeEach(() => {
  miConstante = {id: 1, valor: 'inicial'}
});*/

test('Añade un usuario que no existe', () => {
  const user = new User(1234, "Santiago", "santiago@generation.org");

  userController.add(user);

  expect(userController.getUsers()).toContain(user);
});

test('Quita el usuario que no existe', () => {
  const user = new User(1234, "Santiago", "santiago@generation.org");

  const initial = userController.getUsers();

  userController.remove(user);

  expect(userController.getUsers()).toEqual(initial);
});

test('Encuentra el email cuando el email existe', () => {
  const user = new User(1, "Luis", "luis@test.com");
  userController.add(user);

  const result = userController.findByEmail("luis@test.com");

  expect(result).toEqual(user);
});

test('Encuentra el email cuando el email no existe', () => {
  const result = userController.findByEmail("noexist@test.com");

  expect(result).toBeUndefined();
});

test('findById returns user when id exists', () => {
  const user = new User(10, "Ana", "ana@test.com");
  userController.add(user);

  const result = userController.findById(10);

  expect(result).toEqual(user);
});

test('Encuentra por Id cuando existe', () => {
  const user = new User(10, "Ana", "ana@test.com");
  userController.add(user);

  const result = userController.findById(10);

  expect(result).toEqual(user);
});

test('Retorna indefinido cuando el Id no existe', () => {
  const result = userController.findById(999);

  expect(result).toBeUndefined();
});