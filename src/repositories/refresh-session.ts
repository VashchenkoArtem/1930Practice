import type { RefreshRepository } from "../domain/refresh-session/repository.js";
import type { Database } from "../prisma/db.js";

export function createRefreshSessionRepository(
	database: Database,
): RefreshRepository {
	return {
		async getByHash(hash) {
			return await database.orm.public.RefreshSession.where({
				tokenHash: hash,
			}).first();
		},
		async create(data) {
			await database.orm.public.RefreshSession.create(data);
		},
async rotate(oldHash, newHash, expiresAt) {
    console.log("OLD HASH:", oldHash);

    const session = await database.orm.public.RefreshSession
        .where({
            tokenHash: oldHash,
        })
        .first();

    console.log("SESSION BEFORE UPDATE:", session);

    const updated = await database.orm.public.RefreshSession
        .where({
            tokenHash: oldHash,
        })
        .update({
            tokenHash: newHash,
            expiresAt,
        });

    console.log("UPDATE RESULT:", updated);

    const newSession = await database.orm.public.RefreshSession
        .where({
            tokenHash: newHash,
        })
        .first();

    console.log("SESSION AFTER UPDATE:", newSession);

    return updated !== null;
},
		async deleteByHash(hash) {
			await database.orm.public.RefreshSession.where({
				tokenHash: hash,
			}).delete();
		},
	};
}
