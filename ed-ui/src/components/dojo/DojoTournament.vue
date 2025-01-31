<template>
	<TitleHeader :title="$t('pageTitle.dojo')" :header="$t(`dojo.tournaments`)" />
	<ul class="tournament-list">
		<li v-for="(_, group) in pools" :key="group" class="group">
			<a @click="activeGroup = group">
				{{ $t('dojo.group', { group: ALPHABET[group] }) }}
			</a>
		</li>
	</ul>
	<div class="wrapper">
		<div class="header">
			<DZButton @click="goToPage('DojoTournamentFight')">{{ $t('dojo.seeFinal') }}</DZButton>
		</div>
		<div class="rounds">
			<Tippy
				tag="div"
				theme="normal"
				class="dinoz"
				v-for="(dinoz, count) in pools[activeGroup]"
				:key="dinoz.id"
				:class="{ lost: !dinoz.won }"
				@click="goToPage('ShareFight', { archive: dinoz.fight })"
			>
				<DinozMini :display="dinoz.display" :width="50" :height="50" :flip="isFlipped(count)" class="dinoz-display" />
				<span class="name">{{ dinoz.name }}</span>
				<template #content>
					<h1>{{ dinoz.name }}</h1>
					<p>{{ $t('dojo.seeFight') }}</p>
				</template>
			</Tippy>
		</div>
	</div>
	<DZButton @click="accessTournament">{{ $t('dojo.accessTournament') }}</DZButton>
	<!--	<DZDisclaimer
		help
		:content="
			$t('dojo.nextTournament', {
				next: NEXT_TOURNAMENT.toLocaleDateString(),
				qualif: NEXT_TOURNAMENT_QUALIF.toLocaleString()
			})
		"
	/>-->
	<DZDisclaimer help :content="$t('dojo.tournamentInfo')" />
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import TitleHeader from '../utils/TitleHeader.vue';
import { playerStore } from '../../store/index.js';
import DZButton from '../common/DZButton.vue';
import DZDisclaimer from '../common/DZDisclaimer.vue';
import DinozMini from '../dinoz/DinozMini.vue';
import { DojoService } from '../../services/DojoService.js';
import { DisplayedLeader, PublicTournament } from '@drpg/core/models/dojo/tournament';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default defineComponent({
	name: 'DojoTournament',
	components: {
		TitleHeader,
		DZButton,
		DZDisclaimer,
		DinozMini
	},
	data() {
		return {
			playerStore: playerStore(),
			GROUP_COUNT: 0 as number,
			ALPHABET,
			dinozInFights: [] as DisplayedLeader[],
			tournament: [] as PublicTournament[],
			pools: [] as DisplayedLeader[][],
			activeGroup: 0
		};
	},
	methods: {
		goToPage(pageName: string, params?: Record<string, string>) {
			if (!params) return;
			this.$router.push({
				name: pageName,
				params
			});
		},
		isFlipped(index: number) {
			if (index < 16) {
				return Math.floor(index / 4) % 2 === 1;
			} else if (index < 24) {
				return Math.floor(index / 2) % 2 === 1;
			} else {
				return index % 2 === 1;
			}
		},
		async accessTournament() {
			// Do nothing for now
		}
	},
	async mounted() {
		const tournamentId = this.$route.params.id as string;
		this.tournament = await DojoService.getTournamentFights(tournamentId);
		this.dinozInFights = this.tournament.reduce((acc, fight) => {
			const d1 = {
				...fight.tournamentTeamLeft,
				fight: fight.id,
				won: fight.result,
				round: fight.metadata.round,
				pool: fight.metadata.poolNumber,
				matchNumber: fight.metadata.matchNumber
			};
			const d2 = {
				...fight.tournamentTeamRight,
				fight: fight.id,
				won: !fight.result,
				round: fight.metadata.round,
				pool: fight.metadata.poolNumber,
				matchNumber: fight.metadata.matchNumber
			};

			acc.push(d1, d2);

			// Add final winner
			if (fight.metadata.round === 3) {
				const winner = fight.result ? d1 : d2;
				acc.push({ ...winner });
			}

			return acc;
		}, [] as DisplayedLeader[]);
		this.GROUP_COUNT = this.dinozInFights.filter(d => d.round === 0).length / 16;
		this.pools = Array.from({ length: this.GROUP_COUNT }, () => []);
		this.dinozInFights.forEach(d => {
			this.pools[d.pool].push(d);
		});
		this.pools.map(p => {
			p.sort((d1, d2) => d1.matchNumber - d2.matchNumber);
			p.sort((d1, d2) => d1.round - d2.round);
		});
		this.pools.forEach(p => {
			const currentRound = p[p.length - 1].round;
			const winners = 16 / Math.pow(2, currentRound);
			const addedWinners = [] as DisplayedLeader[];
			for (let i = winners; i >= 1; i--) {
				if (p[p.length - i].won) {
					addedWinners.push({ ...p[p.length - i], won: true });
				}
			}
			p.push(...addedWinners);
		});
	}
});
</script>

<style lang="scss" scoped>
.tournament-list {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	margin: 0;
	padding: 0;
	list-style: none;

	.group {
		margin: 2px 4px;

		a {
			cursor: pointer;
			text-decoration: underline;
			text-transform: uppercase;
			font-size: 11px;
			color: black;

			&:hover {
				background-color: inherit;
				color: #bc683c;
			}
		}
	}
}

.wrapper {
	width: 495px;
	height: 531px;
	margin: 10px auto;
	background-image: url('../../assets/design/dojo_tournament_bg.webp');
	background-repeat: no-repeat;

	.header {
		height: 45px;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.rounds {
		position: relative;
		height: 486px;

		.dinoz {
			position: absolute;
			width: 50px;
			height: 50px;
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;
			background-image: url('../../assets/design/dojo_dino_available.webp');
			top: 200px;
			left: 100px;
			cursor: pointer;

			&.lost {
				filter: grayscale(100%);
			}

			.name {
				text-shadow: #000000 0px 0px 5px;
				color: white;
				font-size: 10px;
			}

			&:nth-child(1) {
				top: 4px;
				left: 10px;
			}
			&:nth-child(2) {
				top: 64px;
				left: 10px;
			}
			&:nth-child(3) {
				top: 124px;
				left: 10px;
			}
			&:nth-child(4) {
				top: 184px;
				left: 10px;
			}
			&:nth-child(5) {
				top: 4px;
				left: 436px;
			}
			&:nth-child(6) {
				top: 64px;
				left: 436px;
			}
			&:nth-child(7) {
				top: 124px;
				left: 436px;
			}
			&:nth-child(8) {
				top: 184px;
				left: 436px;
			}
			&:nth-child(9) {
				top: 244px;
				left: 10px;
			}
			&:nth-child(10) {
				top: 304px;
				left: 10px;
			}
			&:nth-child(11) {
				top: 364px;
				left: 10px;
			}
			&:nth-child(12) {
				top: 424px;
				left: 10px;
			}
			&:nth-child(13) {
				top: 244px;
				left: 436px;
			}
			&:nth-child(14) {
				top: 304px;
				left: 436px;
			}
			&:nth-child(15) {
				top: 364px;
				left: 436px;
			}
			&:nth-child(16) {
				top: 424px;
				left: 436px;
			}
			&:nth-child(17) {
				top: 39px;
				left: 81px;
			}
			&:nth-child(18) {
				top: 153px;
				left: 81px;
			}
			&:nth-child(19) {
				top: 39px;
				left: 365px;
			}
			&:nth-child(20) {
				top: 153px;
				left: 365px;
			}
			&:nth-child(21) {
				top: 273px;
				left: 81px;
			}
			&:nth-child(22) {
				top: 393px;
				left: 81px;
			}
			&:nth-child(23) {
				top: 273px;
				left: 365px;
			}
			&:nth-child(24) {
				top: 393px;
				left: 365px;
			}
			&:nth-child(25) {
				top: 94px;
				left: 152px;
			}
			&:nth-child(26) {
				top: 94px;
				left: 294px;
			}
			&:nth-child(27) {
				top: 334px;
				left: 152px;
			}
			&:nth-child(28) {
				top: 334px;
				left: 294px;
			}
			&:nth-child(29) {
				top: 146px;
				left: 223px;
			}
			&:nth-child(30) {
				top: 275px;
				left: 223px;
			}
			&:nth-child(31) {
				top: 215px;
				left: 223px;
			}
		}
	}
}
</style>
