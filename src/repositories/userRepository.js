import User from "../models/user.js";

export default class UserRepository {
  findOne() {
    const mockData = {
      id: 1,
      name: "John Doe",
      email: "johndoe@mock.com",
    };
    return new User(mockData);
  }
}
