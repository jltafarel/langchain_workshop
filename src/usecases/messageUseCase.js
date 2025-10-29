import UserRepository from "../repositories/userRepository.js";

export default class MessageUsecase {
  constructor() {
    this.userRepository = new UserRepository();
  }
  async createMessage(inputMessage) {
    const user = this.userRepository.findOne();

    const message = await user.invokeMessage(inputMessage);

    return message;
  }
}
