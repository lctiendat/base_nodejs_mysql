import { AppDataSource } from "../../../database/data-source";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../users/user.entity";
import envConfig from "../../../config/env";

export class AuthService {
  private userRepo = AppDataSource.getRepository(User);

  async register(data: { username: string; password: string }) {
    const existing = await this.userRepo.findOne({
      where: { username: data.username },
    });
    if (existing) throw { status: 400, message: "Username already exists" };
    const hashed = await bcrypt.hash(data.password, 10);
    const user = this.userRepo.create({
      username: data.username,
      password: hashed,
    });
    await this.userRepo.save(user);
    const { password, ...profile } = user;
    return profile;
  }

  async login(data: { username: string; password: string }) {
    const user = await this.userRepo.findOne({
      where: { username: data.username },
    });
    if (!user) throw { status: 400, message: "Invalid credentials" };
    const match = await bcrypt.compare(data.password, user.password);
    if (!match) throw { status: 400, message: "Invalid credentials" };
    const token = jwt.sign(
      { id: user.id, username: user.username },
      envConfig.JWT_SECRET,
      { expiresIn: envConfig.JWT_EXPIRATION }
    );
    return { token };
  }

  async getProfile(userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw { status: 404, message: "User not found" };
    const { password, ...profile } = user;
    return profile;
  }
}
