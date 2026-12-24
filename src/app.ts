import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import type { Config } from "./config";
import { createContainer } from "./container";
import { ROUTES } from "./shared/constants/routes";
import { errorHandler } from "./transport/middlewares/error-handler";

export function createApp(config: Config) {
	const { routers } = createContainer(config);
	const app = express();
	app.use(
		cors({
			origin: "http://localhost:5173",
			credentials: true,
		}),
	);
	app.use(cookieParser());
	app.use(express.json({ limit: "100kb" }));
	
	app.use(ROUTES.DOCS, routers.docsRouter)
	app.use(ROUTES.PRODUCTS, routers.productRouter);
	app.use(ROUTES.CATEGORIES, routers.categoryRouter);
	app.use(ROUTES.AUTH, routers.authRouter);

	app.use(errorHandler);
	return app;
}
