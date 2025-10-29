import MessageUsecase from "../usecases/messageUseCase.js";

const messageController = {
  async create(req, res) {
    const { inputMessage } = req.body;
    const messageUsecase = new MessageUsecase();

    const message = await messageUsecase.createMessage(inputMessage);

    return res.send({ message })
  }
}

export default messageController;
