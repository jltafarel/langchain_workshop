import MessageUsecase from "../usecases/messageUseCase.js";

const messageController = {
  async create(req, res) {
    const messageUsecase = new MessageUsecase();

    const message = await messageUsecase.createMessage();

    return res.send({ message })
  }
}

export default messageController;
