import { Race } from '../dinoz/RaceEnum.mjs';
import { PublicMetada, TeamLeader, TournamentPhase } from './tournament.mjs';
import { FighterRecap } from '../fight/FightResult.mjs';

export type FBMetaData = {
	phase: TournamentPhase;
	round: number;
	poolNumber: number;
	matchNumber: number;
	dinoz1: number;
	dinoz2: number;
	winner: 'left' | 'right';
};

export type RawMatch = {
	dinoz: number;
	poolNumber: number;
	matchNumber: number;
};

export type FBPool = {
	match: number;
	right: number;
	left: number;
};

export type FBPools = {
	poolId: number;
	matches: FBPool[];
};

export type PublicFBTournament = {
	id: string;
	date: string;
	level: number;
	dinoz: number;
	state: 'qualif' | 'fights';
};

export interface PublicFBTournamentFight {
	id: string;
	left: FighterRecap;
	right: FighterRecap;
	metadata: PublicMetada;
	result: boolean;
	watched: boolean;
}

export type FBParticipation = {
	id: number;
	name: string;
	level: number;
	display: string;
	skills: number[];
};

export type PublicEvent = {
	levelLimit: number;
	id: string;
	teamRace: string;
	date: Date;
	participantCount: number;
};

export const FBDetails: Readonly<Record<number, Race>> = {
	[10]: Race.WANWAN,
	[11]: Race.CASTIVORE,
	[12]: Race.MOUEFFE,
	[13]: Race.NUAGOZ,
	[14]: Race.WINKS,
	[15]: Race.GORILLOZ,
	[16]: Race.PIGMOU,
	[17]: Race.PLANAILLE,
	[18]: Race.SIRAIN,
	[19]: Race.ROCKY,
	[20]: Race.HIPPOCLAMP,
	[21]: Race.PTEROZ,
	[22]: Race.MOUEFFE,
	[23]: Race.WINKS,
	[24]: Race.PLANAILLE,
	[25]: Race.SANTAZ,
	[26]: Race.CASTIVORE,
	[27]: Race.NUAGOZ,
	[28]: Race.PIGMOU,
	[29]: Race.GORILLOZ,
	[30]: Race.FEROSS,
	[31]: Race.SIRAIN,
	[32]: Race.WANWAN,
	[33]: Race.TOUFUFU,
	[34]: Race.ROCKY,
	[35]: Race.TRICERAGNON,
	[36]: Race.WINKS_DEMON,
	[37]: Race.SMOG,
	[38]: Race.MOUEFFE,
	[39]: Race.PLANAILLE_DEMON,
	[40]: Race.KABUKI,
	[41]: Race.HIPPOCLAMP,
	[42]: Race.MAHAMUTI,
	[43]: Race.PTEROZ,
	[44]: Race.PIGMOU_DEMON,
	[45]: Race.QUETZU,
	[46]: Race.MOUEFFE_DEMON,
	[47]: Race.SOUFFLET,
	[48]: Race.GORILLOZ_DEMON,
	[49]: Race.WANWAN_DEMON,
	[50]: Race.KABUKI_DEMON
};

export interface FBOpponent {
	name: string;
	level: number;
	display: string;
	stage: number;
}
