import { IsString, validateOrReject } from "class-validator";

export class CreateCategoryDto {
  @IsString()
  name: string;

  constructor(data: any) {
    this.name = data.name;
  }

  async validate() {
    await validateOrReject(this);
  }
}
