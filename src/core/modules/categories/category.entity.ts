import { Column, Entity } from "typeorm";
import { BaseEntity } from "../../base/base.entity";

@Entity("categories")
export class CategoryEntity extends BaseEntity {
  @Column({ type: "varchar" })
  name: string;
}
