export type Role = "USER" | "ADMIN"

export interface User {
	id: number;
	email: string;
	hashPassword: string;
	role: Role;
}

export type PublicUser = Pick<User, "id" | "email" | "role">;
