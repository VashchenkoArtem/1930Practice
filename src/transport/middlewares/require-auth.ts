import type { RequestHandler } from "express";
import type { TokenService } from "../../services/user/user.types";

export function createRequireAuth(tokens: TokenService): RequestHandler {
	return (req, res, next) => {
		const token = req.cookies?.accessToken;
		const userId = tokens.verifyAccessToken(token);
		res.locals.userId = userId;
		next();
	};
}
