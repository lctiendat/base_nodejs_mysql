import { DeepPartial, ObjectLiteral, Repository } from "typeorm";
import { IBaseRepository } from "../interfaces/repository.interface";

export abstract class BaseRepository<T extends ObjectLiteral>
  implements IBaseRepository<T>
{
  protected repo: Repository<T>;

  constructor(repo: Repository<T>) {
    this.repo = repo;
  }

  async findAll(): Promise<T[]> {
    return this.repo.find();
  }

  async findById(id: number): Promise<T | null> {
    return this.repo.findOneBy({ id } as any);
  }

  async create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repo.create(data);
    return await this.repo.save(entity);
  }

  async update(id: number, data: Partial<T>): Promise<T> {
    await this.repo.update(id, data);
    const updated = await this.repo.findOneBy({ id } as any);
    if (!updated) throw new Error("Not found");
    return updated;
  }

  async delete(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
