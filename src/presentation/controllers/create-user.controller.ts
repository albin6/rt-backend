import { inject, injectable } from "tsyringe";
import { ICreateUserUseCase } from "../../core/interfaces/usecase-interfaces/create-user.usecase.interface";

@injectable()
export class CreateUserController {
  constructor(
    @inject("ICreateUserUseCase") private _createUserUseCase: ICreateUserUseCase
  ) {}

  async handle(req: any, res: any): Promise<void> {
    const { name, role, email, password } = req.body;
    try {
      const user = await this._createUserUseCase.execute({
        name,
        role,
        email,
        password,
      });
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }
}
