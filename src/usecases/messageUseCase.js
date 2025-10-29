import UserRepository from "../repositories/userRepository.js";

export default class MessageUsecase {
  constructor() {
    this.userRepository = new UserRepository();
  }
  async createMessage() {
    const user = this.userRepository.findOne();

    return {};
  }
}
