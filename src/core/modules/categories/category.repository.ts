import AppDataSource from "../../../database/data-source";
import { BaseRepository } from "../../base/base.repository";
import { CategoryEntity } from "./category.entity";

export class CategoryRepository extends BaseRepository<CategoryEntity> {
  constructor() {
    super(AppDataSource.getRepository(CategoryEntity));
  }
}
