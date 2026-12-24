import swaggerJsdoc from "swagger-jsdoc"
import { AUTH_COOKIE } from "../shared/constants/auth"
import { writeFile } from "node:fs/promises"

const path = "src/docs/openapi.json"

const document = swaggerJsdoc({
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Products API",
            version: "1.0.0",
            description: "Для захищених запитів спочатку виконай POST /auth/login",
        },
        components: {
            securityShemes: {
                cookieAuth: {
                    type: "apiKey",
                    in: "cookie",
                    name: AUTH_COOKIE.ACCESS_TOKEN
                }
            }
        },
        
    },
    apis: [
        "src/transport/routers/*.ts",
        "src/transport/dto/**/*.ts",
    ],
    failOnErrors: true
})

await writeFile(path, `${JSON.stringify(document, null, 2)}\n`)
console.log(`OpenApi saved to ${path}`)