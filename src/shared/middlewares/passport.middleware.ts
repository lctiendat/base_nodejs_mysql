import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { User } from "../../core/modules/users/user.entity";
import envConfig from "../../config/env";
import { AppDataSource } from "../../database/data-source";

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: envConfig.JWT_SECRET,
    },
    async (jwtPayload, done) => {
      const userRepo = AppDataSource.getRepository(User);
      const user = await userRepo.findOne({ where: { id: jwtPayload.id } });
      if (user) return done(null, user);
      return done(null, false);
    }
  )
);

export const authenticateJwt = passport.authenticate("jwt", { session: false });
