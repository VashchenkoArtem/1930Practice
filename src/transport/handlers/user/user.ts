import type { Response } from "express";
import type {
	UserService,
	UserTokens,
} from "../../../services/user/user.types";
import { clearAuthCookies, setUserCookies } from "../../сookies/auth-cookies";
import type { UserHandler } from "./user.types";

export function createAuthHandler(service: UserService): UserHandler {
	return {
		async register(req, res) {
			const { email, password } = req.body;
			const user = await service.register({
				email,
				password,
			})
			res.status(201).json(user);
		},
		async login(req, res) {
			
				const { email, password } = req.body;
				const result = await service.login({
					email,
					password,
				});
				setUserCookies(res, {
					accessToken: result.accessToken,
					refreshToken: result.refreshToken,
				});
				console.log(result.accessToken);
				res.status(200).json(result.user);
			
		},
		async refresh(req, res) {
			
				const token = req.cookies?.refreshToken;

				const tokens = await service.refresh(token);
				setUserCookies(res, {
					accessToken: tokens.accessToken,
					refreshToken: tokens.refreshToken,
				});
				res.status(200).json("Token updated!");
			
		},
		async logout(req, res) {
			
				const token = req.cookies?.refreshToken;
				await service.logout(typeof token === "string" ? token : undefined);
				clearAuthCookies(res);
				res.status(200).json("Logged out!");
			
		},
		async me(req, res) {
				const userId = res.locals.userId as number;
				const user = await service.me(userId);
				res.status(200).json(user);
			} 
	}
}