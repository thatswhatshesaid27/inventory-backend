// controllers/userController.js
import User from "@/models/User";

export async function getUsersController() {
  const users = await User.find();
  return users;
}

export async function createUserController(body) {
  const { name, email } = body;
  const user = await User.create({ name, email });
  return user;
}
