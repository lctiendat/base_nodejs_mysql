import { IsString, validateOrReject } from "class-validator";

export class UpdateCategoryDto {
  @IsString()
  name?: string;

  constructor(data: any) {
    this.name = data.name;
  }

  async validate() {
    await validateOrReject(this);
  }
}
