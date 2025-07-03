import { IsString, MinLength, validateOrReject } from "class-validator";

export class RegisterDto {
  @IsString()
  @MinLength(3)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  constructor(data: any) {
    this.username = data.username;
    this.password = data.password;
  }

  async validate() {
    await validateOrReject(this);
  }
}
