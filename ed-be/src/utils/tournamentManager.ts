import { getDinozForDojoFight } from '../dao/dinozDao.js';
import { calculateFightBetweenPlayers } from '../business/fightService.js';
import { PlaceEnum } from '@drpg/core/models/enums/PlaceEnum';
import { getSelectedDojo } from '../business/tournamentService.js';
import { PismaClientLocal } from '../prisma.js';
import { getRandomNumber, shuffle } from './tools.js';
import { DinozRace } from '@drpg/core/models/dinoz/DinozRace';
import { raceList } from '@drpg/core/models/dinoz/RaceList';
import {
	MetaData,
	TournamentMatch,
	TournamentPhase,
	TournamentSchedule,
	TournamentState
} from '@drpg/core/models/dojo/tournament';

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

	//TODO set the good dates
	private getMatchTimes(): { time: Date; description: string }[] {
		const schedule = this.getSchedule();
		const times: { time: Date; description: string }[] = [];

		// Mardi (Poules Round 1 & 2)
		const tuesday = new Date(schedule.poolsStart);
		times.push(
			{
				time: new Date(tuesday.setHours(12, 0, 0)),
				description: 'Pools - Huitièmes de finales'
			},
			{
				time: new Date(tuesday.setHours(20, 0, 0)),
				description: 'Pools - Quarts de finales'
			}
		);

		// Mercredi (Demis et Finales)
		const wednesday = new Date(schedule.poolsStart);
		wednesday.setDate(wednesday.getDate() + 1);
		times.push(
			{
				time: new Date(wednesday.setHours(12, 0, 0)),
				description: 'Pools - Demis-finales'
			},
			{
				time: new Date(wednesday.setHours(20, 0, 0)),
				description: 'Pools - Finales'
			}
		);

		// Vendredi (Début des finales)
		const friday = new Date(schedule.finalsStart);
		times.push(
			{
				time: new Date(friday.setHours(12, 0, 0)),
				description: 'Finales - Premiers matchs'
			},
			{
				time: new Date(friday.setHours(20, 0, 0)),
				description: 'Finales - Winners/Losers'
			}
		);

		// Samedi (Finales)
		const saturday = new Date(schedule.finalsStart);
		saturday.setDate(saturday.getDate() + 1);
		times.push(
			{
				time: new Date(saturday.setHours(12, 0, 0)),
				description: 'Finales - Repêchage'
			},
			{
				time: new Date(saturday.setHours(20, 0, 0)),
				description: 'Grande Finale'
			}
		);

		return times;
	}

	private async getDinozIdsFromTeam(team: string, prisma: PismaClientLocal): Promise<number[]> {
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
		team1Id: string,
		team2Id: string,
		phase: TournamentPhase,
		round: number,
		scheduledFor: Date,
		prisma: PismaClientLocal,
		poolNumber: number,
		matchNumber: number
	): Promise<{ fightId: string; winnerId: string }> {
		const team1Dinoz = await getDinozForDojoFight(await this.getDinozIdsFromTeam(team1Id, prisma));
		const team2Dinoz = await getDinozForDojoFight(await this.getDinozIdsFromTeam(team2Id, prisma));

		// Remove items from dinoz for the fight and set life to maxLife
		team1Dinoz.map(d => {
			d.items = [];
			d.life = d.maxLife;
		});
		team2Dinoz.map(d => {
			d.items = [];
			d.life = d.maxLife;
		});

		const fight = calculateFightBetweenPlayers(team1Dinoz, false, team2Dinoz, false, PlaceEnum.DOJO);

		const metadata: MetaData = {
			phase: phase,
			round: round,
			poolNumber: poolNumber,
			matchNumber: matchNumber,
			scheduledFor: scheduledFor.toISOString(),
			team1Id: team1Id,
			team2Id: team2Id
		};

		const fightArchive = await prisma.fightArchive.create({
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
							startingHp: f.startingHp,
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
				tournamentStep: round,
				tournamentId: this.tournamentId,
				metadata: JSON.stringify(metadata),
				tournamentTeamLeftId: team1Id,
				tournamentTeamRightId: team2Id
			}
		});

		// Détermine quelle équipe a gagné
		const winnerId = fight.winner ? team1Id : team2Id;

		return { fightId: fightArchive.id, winnerId };
	}

	private async getWinnersFromPreviousRound(round: number, prisma: PismaClientLocal): Promise<string[]> {
		const previousMatches = await prisma.fightArchive.findMany({
			where: {
				tournamentId: this.tournamentId,
				tournamentStep: round - 1
			},
			select: {
				tournamentTeamRightId: true,
				tournamentTeamLeftId: true,
				result: true,
				metadata: true
			}
		});

		const winners = [];

		for (const match of previousMatches) {
			if (match.tournamentTeamRightId && match.tournamentTeamLeftId && match.metadata) {
				winners.push({
					team: match.result ? match.tournamentTeamLeftId : match.tournamentTeamRightId,
					metada: JSON.parse(match.metadata) as MetaData
				});
				// winners.add(match.result ? match.tournamentTeamLeftId : match.tournamentTeamRightId);
			}
		}

		return winners
			.sort(
				(m1, m2) =>
					m1.metada.poolNumber * 100 + m1.metada.matchNumber - (m2.metada.poolNumber * 100 + m2.metada.matchNumber)
			)
			.map(m => m.team);
	}

	private async getLoosersFromPreviousRound(round: number, prisma: PismaClientLocal): Promise<string[]> {
		const previousMatches = await prisma.fightArchive.findMany({
			where: {
				tournamentId: this.tournamentId,
				tournamentStep: round - 1
			},
			select: {
				tournamentTeamRightId: true,
				tournamentTeamLeftId: true,
				result: true,
				metadata: true
			}
		});

		const winners = [];

		for (const match of previousMatches) {
			if (match.tournamentTeamRightId && match.tournamentTeamLeftId) {
				winners.push(match.result ? match.tournamentTeamRightId : match.tournamentTeamLeftId);
			}
		}

		return winners;
	}

	async initializeTournament(prisma: PismaClientLocal): Promise<void> {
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

	static async getCurrentTournament(prisma: PismaClientLocal): Promise<TournamentState | null> {
		const currentDate = new Date();

		// Recherche le tournoi le plus récent qui n'est pas terminé
		const tournament = await prisma.tournament.findFirst({
			where: {
				// La date du tournoi ne doit pas être plus vieille que 13 jours
				// (12 jours de tournoi + 1 jour de marge)
				date: {
					lte: currentDate,
					gte: new Date(currentDate.getTime() - 13 * 24 * 60 * 60 * 1000)
				}
			},
			orderBy: {
				date: 'desc'
			}
		});

		if (!tournament) {
			return null;
		}

		// Crée une instance de TournamentManager pour utiliser ses méthodes
		const manager = new TournamentManager(tournament.id, tournament.date);
		const schedule = manager.getSchedule();

		// Vérifie si le tournoi est terminé
		if (currentDate > schedule.tournamentEnd) {
			return null;
		}

		// Récupère l'état actuel
		const state = await manager.getCurrentState(prisma);

		return {
			id: tournament.id,
			...state,
			schedule
		};
	}

	// Méthode pour obtenir rapidement l'état du tournoi en cours
	static async getCurrentTournamentState(prisma: PismaClientLocal): Promise<TournamentState | null> {
		return TournamentManager.getCurrentTournament(prisma);
	}

	// Méthode pour charger le gestionnaire du tournoi en cours
	static async loadCurrent(prisma: PismaClientLocal): Promise<TournamentManager> {
		const currentTournament = await TournamentManager.getCurrentTournament(prisma);

		if (!currentTournament) {
			throw new Error('Aucun tournoi en cours');
		}

		return new TournamentManager(currentTournament.id, currentTournament.schedule.qualificationStart);
	}

	async getCurrentState(prisma: PismaClientLocal): Promise<{
		phase: TournamentPhase;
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

		let phase: TournamentPhase;
		if (currentDate <= schedule.qualificationEnd) {
			phase = TournamentPhase.QUALIFICATION;
		} else if (currentDate <= schedule.finalsStart) {
			phase = TournamentPhase.POOLS;
		} else {
			phase = TournamentPhase.FINALS;
		}

		const round = lastFight ? lastFight.tournamentStep + 1 : 0;

		// Trouve le prochain match prévu
		const nextMatch = this.getMatchTimes().find(t => t.time > currentDate);

		return {
			phase,
			round,
			nextScheduledMatch: nextMatch?.time
		};
	}

	async generateNextRound(prisma: PismaClientLocal): Promise<TournamentMatch[]> {
		const currentState = await this.getCurrentState(prisma);
		const currentDate = new Date();

		// Trouve le prochain créneau prévu
		const nextMatch = this.getMatchTimes().find(
			t => Math.abs(t.time.getTime() - currentDate.getTime()) < 5 * 1000 // 5 secondes de marge
		);

		if (!nextMatch) {
			throw new Error('Pas de match prévu à cette heure');
		}
		console.log(currentState);

		// Logique spécifique selon la phase
		switch (currentState.phase) {
			case TournamentPhase.QUALIFICATION:
				return []; // Pas de matchs à générer pendant la qualification

			case TournamentPhase.POOLS: {
				let teamsToMatch: string[] = [];

				if (currentState.round === 0) {
					// Premier round : on prend les équipes qualifiées
					const qualifiedTeams = await getSelectedDojo(2, this.QUALIFIED_TEAMS);
					teamsToMatch = qualifiedTeams.map(t => t.tournamentTeamId).filter(t => t !== null);
				} else {
					// Rounds suivants : on ne prend que les gagnants du round précédent
					teamsToMatch = await this.getWinnersFromPreviousRound(currentState.round, prisma);
				}

				const matches: TournamentMatch[] = [];

				if (currentState.round === 0) {
					const pools = await this.createPools(teamsToMatch);

					for (const [poolIndex, pool] of pools.entries()) {
						let matchIndex = 0;
						for (let i = 0; i < pool.length; i += 2) {
							if (pool[i] && pool[i + 1]) {
								const { fightId, winnerId } = await this.generateAndSaveFight(
									pool[i],
									pool[i + 1],
									TournamentPhase.POOLS,
									currentState.round,
									nextMatch.time,
									prisma,
									poolIndex,
									matchIndex
								);

								matches.push({
									id: fightId,
									round: currentState.round,
									phase: TournamentPhase.POOLS,
									poolNumber: poolIndex,
									scheduledFor: nextMatch.time,
									winner: winnerId
								});
								matchIndex++;
							}
						}
					}
				} else {
					// Pour les rounds suivants, on apparie simplement les gagnants deux par deux
					for (let i = 0; i < teamsToMatch.length; i += 2) {
						if (teamsToMatch[i] && teamsToMatch[i + 1]) {
							const { fightId, winnerId } = await this.generateAndSaveFight(
								teamsToMatch[i],
								teamsToMatch[i + 1],
								TournamentPhase.POOLS,
								currentState.round,
								nextMatch.time,
								prisma,
								Math.floor(i / (this.TEAMS_PER_POOL / Math.pow(2, currentState.round))),
								i
							);

							matches.push({
								id: fightId,
								round: currentState.round,
								phase: TournamentPhase.POOLS,
								scheduledFor: nextMatch.time,
								winner: winnerId
							});
						}
					}
				}
				return matches;
			}

			case TournamentPhase.FINALS: {
				const matches: TournamentMatch[] = [];
				let teamsToMatch: string[] = [];
				const lastWinners = await this.getWinnersFromPreviousRound(currentState.round, prisma);
				if (currentState.round === 4) {
					// Random pick of two fighters out of 4
					teamsToMatch = shuffle(lastWinners) as string[];
				} else if (currentState.round === 5) {
					// Winners fight and loosers fight
					const winnerBracket = await this.getWinnersFromPreviousRound(currentState.round, prisma);
					const looserBracket = await this.getLoosersFromPreviousRound(currentState.round, prisma);
					teamsToMatch.push(...winnerBracket, ...looserBracket);
				} else if (currentState.round === 6) {
					// Winner from looserBracket vs looser from winnerBracket
					const lastRound = await prisma.fightArchive.findMany({
						where: {
							tournamentId: this.tournamentId,
							tournamentStep: currentState.round - 1
						},
						select: {
							tournamentTeamRightId: true,
							tournamentTeamLeftId: true,
							result: true,
							metadata: true
						}
					});
					if (lastRound.length !== 2) {
						throw new Error("Round 5 doesn't have 2 matches");
					}
					const winnerBracket = lastRound[0];
					const looserBracket = lastRound[1];
					if (
						winnerBracket.tournamentTeamLeftId &&
						winnerBracket.tournamentTeamRightId &&
						looserBracket.tournamentTeamRightId &&
						looserBracket.tournamentTeamLeftId
					) {
						teamsToMatch.push(
							winnerBracket.result ? winnerBracket.tournamentTeamLeftId : winnerBracket.tournamentTeamRightId
						);
						teamsToMatch.push(
							looserBracket.result ? looserBracket.tournamentTeamLeftId : looserBracket.tournamentTeamRightId
						);
					}
				} else if (currentState.round === 7) {
					// Grand final
					const looserBracketWinner = await this.getWinnersFromPreviousRound(currentState.round, prisma);
					teamsToMatch.push(...looserBracketWinner);
					const lastLastRound = await prisma.fightArchive.findMany({
						where: {
							tournamentId: this.tournamentId,
							tournamentStep: currentState.round - 2
						},
						select: {
							tournamentTeamRightId: true,
							tournamentTeamLeftId: true,
							result: true,
							metadata: true
						}
					});
					if (lastLastRound.length !== 2) {
						throw new Error("Round 5 doesn't have 2 matches");
					}
					const winnerBracket = lastLastRound[0];
					if (winnerBracket.tournamentTeamLeftId && winnerBracket.tournamentTeamRightId) {
						teamsToMatch.push(
							winnerBracket.result ? winnerBracket.tournamentTeamLeftId : winnerBracket.tournamentTeamRightId
						);
					}
				}

				for (let i = 0; i < teamsToMatch.length; i += 2) {
					if (teamsToMatch[i] && teamsToMatch[i + 1]) {
						const { fightId, winnerId } = await this.generateAndSaveFight(
							teamsToMatch[i],
							teamsToMatch[i + 1],
							TournamentPhase.POOLS,
							currentState.round,
							nextMatch.time,
							prisma,
							this.NUMBER_OF_POOLS + 1,
							i
						);

						matches.push({
							id: fightId,
							round: currentState.round,
							phase: TournamentPhase.FINALS,
							scheduledFor: nextMatch.time,
							winner: winnerId
						});
					}
				}
				return matches;
			}

			default:
				throw new Error('Phase de tournoi invalide');
		}
	}
}

export default TournamentManager;
