import cron from 'cron';
import { prisma } from '../prisma.js';
import { LOGGER } from '../context.js';
import TournamentManager from '../utils/tournamentManager.js';

const tournamentCron = () => {
	const CronJob = cron.CronJob;

	return new CronJob('*/10 * * * * *', async () => {
		const activeTournament = await prisma.tournament.findFirst({
			orderBy: {
				date: 'desc'
			}
		});

		if (!activeTournament) {
			return;
		}

		const manager = new TournamentManager(activeTournament.id, activeTournament.date);

		try {
			const matches = await manager.generateNextRound(prisma);
			LOGGER.log(`Générés ${matches.length} matchs pour le round suivant`);
		} catch (error) {
			if (error.message === 'Pas de match prévu à cette heure') {
				LOGGER.log('Pas de match à générer maintenant');
				return;
			}
			throw error;
		}
	});
};

export { tournamentCron };
