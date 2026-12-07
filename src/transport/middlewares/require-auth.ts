import type { RequestHandler } from "express";
import type { TokenService } from "../../services/user/user.types";
import { UnauthorizedError } from "../../shared/errors";

export function createRequireAuth(tokens: TokenService): RequestHandler {
	return (req, res, next) => {
		const token = req.cookies?.accessToken;
		if (!token) throw new UnauthorizedError();
		const userId = tokens.verifyAccessToken(token);
		res.locals.userId = userId;
		next();
	};
}
