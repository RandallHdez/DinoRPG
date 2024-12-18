import { prisma } from '../prisma.js';
import { FighterRecap, FightProcessResult } from '@drpg/core/models/fight/FightResult';
import { FightStep } from '@drpg/core/models/fight/FightStep';

export async function archiveFight(fight: FightProcessResult, playerId: string) {
	const archive = await prisma.fightArchive.create({
		data: {
			fighters: JSON.stringify(
				fight.fighters.map(f => {
					return {
						id: f.id,
						type: f.type,
						name: f.name,
						display: f.display,
						attacker: f.attacker,
						maxHp: f.maxHp,
						startingHp: f.maxHp,
						energy: f.energy,
						maxEnergy: f.maxEnergy,
						energyRecovery: f.energyRecovery,
						dark: undefined,
						size: undefined
					};
				})
			),
			steps: JSON.stringify(fight.steps),
			seed: fight.seed,
			result: fight.winner,
			player: { connect: { id: playerId } }
		},
		select: {
			id: true,
			fighters: true,
			steps: true,
			seed: true,
			result: true
		}
	});
	return {
		id: archive.id,
		fighters: JSON.parse(archive.fighters) as FighterRecap[],
		result: archive.result,
		history: JSON.parse(archive.steps) as FightStep[],
		seed: archive.seed
	};
}

export async function getArchivedFightRequest(archiveId: string) {
	const archive = await prisma.fightArchive.findFirst({
		where: {
			id: archiveId
		},
		select: {
			fighters: true,
			steps: true,
			seed: true,
			result: true
		}
	});

	return archive;
}
