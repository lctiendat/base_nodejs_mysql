import { BaseService } from "../../base/base.service";
import { CategoryEntity } from "./category.entity";
import { CategoryRepository } from "./category.repository";

export class CategoryService extends BaseService<CategoryEntity> {
  constructor() {
    super(new CategoryRepository());
  }
}
