import { Request, Response } from "express";
import { ILoginUserUseCase } from "../../core/interfaces/usecase-interfaces/login-user.usecase.interface";
import { inject, injectable } from "tsyringe";

@injectable()
export class LoginUserController {
  constructor(
    @inject("ILoginUserUseCase") private _loginUserUseCase: ILoginUserUseCase
  ) {}

  async handle(req: Request, res: Response): Promise<void> {
    const { email, password, role } = req.body;
    try {
      const { data, message, success } = await this._loginUserUseCase.execute({
        email,
        password,
        role,
      });
      res.status(200).json({ success, message, token: data });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }
}
