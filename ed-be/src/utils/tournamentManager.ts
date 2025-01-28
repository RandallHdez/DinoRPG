import { getDinozForDojoFight } from '../dao/dinozDao.js';
import { calculateFightBetweenPlayers } from '../business/fightService.js';
import { PlaceEnum } from '@drpg/core/models/enums/PlaceEnum';
import { getSelectedDojo } from '../business/tournamentService.js';
import { PrismaClient } from '@drpg/prisma';
import { getRandomNumber } from './tools.js';
import { DinozRace } from '@drpg/core/models/dinoz/DinozRace';
import { raceList } from '@drpg/core/models/dinoz/RaceList';

interface TournamentMatch {
	id: string;
	round: number;
	phase: 'QUALIFICATION' | 'POOLS' | 'FINALS';
	matchNumber?: number;
	poolNumber?: number;
	scheduledFor: Date;
}

interface TournamentSchedule {
	qualificationStart: Date;
	qualificationEnd: Date;
	poolsStart: Date;
	finalsStart: Date;
	tournamentEnd: Date;
}

class TournamentManager {
	private readonly QUALIFIED_TEAMS = 64;
	private readonly TEAMS_PER_POOL = 16;
	private readonly NUMBER_OF_POOLS = 4;

	constructor(
		private tournamentId: string,
		private startDate: Date // Date du lundi de qualification
	) {}

	private getSchedule(): TournamentSchedule {
		const qualificationStart = new Date(this.startDate);
		const qualificationEnd = new Date(this.startDate);
		qualificationEnd.setDate(qualificationEnd.getDate() + 6);
		qualificationEnd.setHours(23, 59, 59);

		const poolsStart = new Date(this.startDate);
		poolsStart.setDate(poolsStart.getDate() + 8);

		const finalsStart = new Date(this.startDate);
		finalsStart.setDate(finalsStart.getDate() + 11);

		const tournamentEnd = new Date(this.startDate);
		tournamentEnd.setDate(tournamentEnd.getDate() + 12);

		return {
			qualificationStart,
			qualificationEnd,
			poolsStart,
			finalsStart,
			tournamentEnd
		};
	}

	private getMatchTimes(): { time: Date; description: string }[] {
		const schedule = this.getSchedule();
		const times: { time: Date; description: string }[] = [];

		// Mardi (Poules Round 1 & 2)
		const tuesday = new Date(schedule.poolsStart);
		times.push(
			{
				time: new Date(tuesday.setHours(12, 0, 0)),
				description: "Pools - Round 1"
			},
			{
				time: new Date(tuesday.setHours(20, 0, 0)),
				description: "Pools - Round 2"
			}
		);

		// Mercredi (Quarts et Demis)
		const wednesday = new Date(schedule.poolsStart);
		wednesday.setDate(wednesday.getDate() + 1);
		times.push(
			{
				time: new Date(wednesday.setHours(12, 0, 0)),
				description: "Pools - Quarts de finale"
			},
			{
				time: new Date(wednesday.setHours(20, 0, 0)),
				description: "Pools - Demi-finales"
			}
		);

		// Jeudi (Finales des poules)
		const thursday = new Date(schedule.poolsStart);
		thursday.setDate(thursday.getDate() + 2);
		times.push({
			time: new Date(thursday.setHours(12, 0, 0)),
			description: "Pools - Finales"
		});

		// Vendredi (Début des finales)
		const friday = new Date(schedule.finalsStart);
		times.push(
			{
				time: new Date(friday.setHours(12, 0, 0)),
				description: "Finales - Premiers matchs"
			},
			{
				time: new Date(friday.setHours(20, 0, 0)),
				description: "Finales - Winners/Losers"
			}
		);

		// Samedi (Finales)
		const saturday = new Date(schedule.finalsStart);
		saturday.setDate(saturday.getDate() + 1);
		times.push(
			{
				time: new Date(saturday.setHours(12, 0, 0)),
				description: "Finales - Repêchage"
			},
			{
				time: new Date(saturday.setHours(20, 0, 0)),
				description: "Grande Finale"
			}
		);

		return times;
	}

	private async getDinozIdsFromTeam(team: string, prisma: PrismaClient): Promise<number[]> {
		const tournamentTeam = await prisma.tournamentTeam.findUniqueOrThrow({
			where: { id: team },
			include: { dinoz: true }
		});

		return tournamentTeam.dinoz.map(d => d.id);
	}

	private async createPools(teams: string[]): Promise<string[][]> {
		const shuffledTeams = [...teams].sort(() => Math.random() - 0.5);
		const pools: string[][] = [[], [], [], []];

		for (let i = 0; i < shuffledTeams.length; i++) {
			const poolIndex = Math.floor(i / this.TEAMS_PER_POOL);
			pools[poolIndex].push(shuffledTeams[i]);
		}

		return pools;
	}

	private async generateAndSaveFight(
		team1: number[],
		team2: number[],
		phase: 'QUALIFICATION' | 'POOLS' | 'FINALS',
		round: number,
		scheduledFor: Date,
		prisma: PrismaClient,
		poolNumber?: number,
		matchNumber?: number
	): Promise<string> {
		const team1Dinoz = await getDinozForDojoFight(team1);
		const team2Dinoz = await getDinozForDojoFight(team2);

		const fight = calculateFightBetweenPlayers(
			team1Dinoz,
			false,
			team2Dinoz,
			false,
			PlaceEnum.DOJO
		);

		const metadata = {
			phase,
			round,
			poolNumber,
			matchNumber,
			scheduledFor: scheduledFor.toISOString()
		};

		const fightArchive = await prisma.fightArchive.create({
			data: {
				fighters: JSON.stringify([team1, team2]),
				steps: JSON.stringify(fight.steps),
				seed: fight.seed,
				result: fight.winner,
				tournamentStep: round,
				tournamentId: this.tournamentId,
				metadata: JSON.stringify(metadata)
			}
		});

		return fightArchive.id;
	}

	async initializeTournament(prisma: PrismaClient): Promise<void> {
		// Vérifie si le tournoi existe déjà
		const existingTournament = await prisma.tournament.findUnique({
			where: { id: this.tournamentId }
		});

		if (existingTournament) {
			throw new Error('Ce tournoi existe déjà');
		}

		const schedule = this.getSchedule();
		const teamSize = getRandomNumber(1, 6);
		const teamRace = [] as number[];
		const levelLimit = getRandomNumber(20, 50);

		const availableRaces: DinozRace[] = [
			raceList.WINKS,
			raceList.SIRAIN,
			raceList.CASTIVORE,
			raceList.NUAGOZ,
			raceList.GORILLOZ,
			raceList.WANWAN,
			raceList.PLANAILLE,
			raceList.MOUEFFE,
			raceList.PIGMOU
		];
		while (teamRace.length < 4) {
			const randomRace = availableRaces[getRandomNumber(0, availableRaces.length)];
			if (!teamRace.includes(randomRace.raceId)) {
				teamRace.push(randomRace.raceId);
			}
		}

		await prisma.tournament.create({
			data: {
				id: this.tournamentId,
				date: schedule.qualificationStart,
				teamSize: teamSize,
				teamRace: teamRace.toString(),
				levelLimit: levelLimit
			}
		});
	}

	async getCurrentState(prisma: PrismaClient): Promise<{
		phase: 'QUALIFICATION' | 'POOLS' | 'FINALS';
		round: number;
		nextScheduledMatch?: Date;
	}> {
		const tournament = await prisma.tournament.findUnique({
			where: { id: this.tournamentId }
		});

		if (!tournament) {
			throw new Error('Tournoi non trouvé');
		}

		const lastFight = await prisma.fightArchive.findFirst({
			where: { tournamentId: this.tournamentId },
			orderBy: { tournamentStep: 'desc' }
		});

		const currentDate = new Date();
		const schedule = this.getSchedule();

		let phase: 'QUALIFICATION' | 'POOLS' | 'FINALS';
		if (currentDate <= schedule.qualificationEnd) {
			phase = 'QUALIFICATION';
		} else if (currentDate <= schedule.finalsStart) {
			phase = 'POOLS';
		} else {
			phase = 'FINALS';
		}

		const round = lastFight ? lastFight.tournamentStep : 0;

		// Trouve le prochain match prévu
		const nextMatch = this.getMatchTimes().find(t => t.time > currentDate);

		return {
			phase,
			round,
			nextScheduledMatch: nextMatch?.time
		};
	}

	async generateNextRound(prisma: PrismaClient): Promise<TournamentMatch[]> {
		const currentState = await this.getCurrentState(prisma);
		const currentDate = new Date();

		// Trouve le prochain créneau prévu
		const nextMatch = this.getMatchTimes().find(t =>
			Math.abs(t.time.getTime() - currentDate.getTime()) < 5 * 60 * 1000 // 5 minutes de marge
		);

		if (!nextMatch) {
			throw new Error("Pas de match prévu à cette heure");
		}

		// Logique spécifique selon la phase
		switch (currentState.phase) {
			case 'QUALIFICATION':
				return []; // Pas de matchs à générer pendant la qualification

			case 'POOLS': {
				const qualifiedTeams = await getSelectedDojo(64); // Récupère les 64 équipes qualifiées
				const pools = await this.createPools(qualifiedTeams.map(t => t.tournamentTeamId).filter(t => t !== null));
				const matches: TournamentMatch[] = [];

				for (const [poolIndex, pool] of pools.entries()) {
					for (let i = 0; i < pool.length; i += 2) {
						const team1 = await this.getDinozIdsFromTeam(pool[i], prisma);
						const team2 = await this.getDinozIdsFromTeam(pool[i + 1], prisma);

						const matchId = await this.generateAndSaveFight(
							team1,
							team2,
							'POOLS',
							currentState.round + 1,
							nextMatch.time,
							prisma,
							poolIndex
						);

						matches.push({
							id: matchId,
							round: currentState.round + 1,
							phase: 'POOLS',
							poolNumber: poolIndex,
							scheduledFor: nextMatch.time
						});
					}
				}
				return matches;
			}

			case 'FINALS': {
				// Implémentation du losers bracket à venir
				return [];
			}

			default:
				throw new Error("Phase de tournoi invalide");
		}
	}
}

export default TournamentManager;
