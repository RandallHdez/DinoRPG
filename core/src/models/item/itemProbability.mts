import { ConditionEnum } from '../enums/Parser.mjs';
import { Reward, rewardList } from '../reward/RewardList.mjs';
import { BoxOpening, boxType } from './boxOpening.mjs';
import { Item, itemList } from './ItemList.mjs';

export const itemProbability: BoxOpening[] = [
	{
		boxType: boxType.COMMON,
		items: [
			{
				item: itemList[Item.MOUEFFE_EGG],
				probability: 2 // 2
			},
			{
				item: itemList[Item.PIGMOU_EGG],
				probability: 2 // 4
			},
			{
				item: itemList[Item.WINKS_EGG],
				probability: 2 // 6
			},
			{
				item: itemList[Item.PLANAILLE_EGG],
				probability: 2 // 8
			},
			{
				item: itemList[Item.CASTIVORE_EGG],
				probability: 2 // 10
			},
			{
				item: itemList[Item.NUAGOZ_EGG],
				probability: 2 // 12
			},
			{
				item: itemList[Item.SIRAIN_EGG],
				probability: 2 //14
			},
			{
				item: itemList[Item.GORILLOZ_EGG],
				probability: 2 // 16
			},
			{
				item: itemList[Item.WANWAN_EGG],
				probability: 2 // 18
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				probability: 1 // 19
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				probability: 1 // 20
			},
			{
				item: itemList[Item.WATER_SPHERE],
				probability: 1 // 21
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				probability: 1 // 22
			},
			{
				item: itemList[Item.AIR_SPHERE],
				probability: 1 // 23
			},
			{
				item: itemList[Item.VOID_SPHERE],
				probability: 1 // 24
			},
			{
				item: itemList[Item.AMNESIC_RICE],
				probability: 1 // 25
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				probability: 20 // 45
			},
			{
				item: itemList[Item.POTION_IRMA],
				probability: 10 // 55
			},
			{
				item: itemList[Item.CLOUD_BURGER],
				probability: 10 // 65
			},
			{
				item: itemList[Item.POTION_ANGEL],
				probability: 5 // 70 
			},
			{
				item: itemList[Item.MEAT_PIE],
				probability: 5 // 75 
			},
			{
				item: itemList[Item.FIGHT_RATION],
				probability: 10 // 85 
			},
			{
				item: itemList[Item.HOT_BREAD],
				probability: 5 // 90
			},
			{
				item: itemList[Item.BOX_RARE],
				probability: 5 // 95
			},
			{
				item: itemList[Item.DAILY_TICKET],
				probability: 2 // 97
			},
			{
				item: itemList[Item.TIK_BRACELET],
				probability: 3 // 100
			}
		]
	},
	{
		boxType: boxType.RARE,
		items: [
			{
				item: itemList[Item.ROCKY_EGG],
				probability: 2 // 2
			},
			{
				item: itemList[Item.PTEROZ_EGG],
				probability: 2 // 4
			},
			{
				item: itemList[Item.HIPPOCLAMP_EGG],
				probability: 2 // 6
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				probability: 2 // 8
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				probability: 2 // 10
			},
			{
				item: itemList[Item.WATER_SPHERE],
				probability: 2 // 12
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				probability: 2 // 14
			},
			{
				item: itemList[Item.AIR_SPHERE],
				probability: 2 // 16
			},
			{
				item: itemList[Item.VOID_SPHERE],
				probability: 2 // 18
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				probability: 18 // 36
			},
			{
				item: itemList[Item.MONOCHROMATIC],
				probability: 15 // 51
			},
			{
				item: itemList[Item.FUCA_PILL],
				probability: 5 // 56
			},
			{
				item: itemList[Item.ELIXIR],
				probability: 12 // 68
			},
			{
				item: itemList[Item.BOX_EPIC],
				probability: 2 // 70
			},
			{
				item: itemList[Item.DAILY_TICKET],
				probability: 3 // 73
			},
			{
				item: itemList[Item.TIK_BRACELET],
				probability: 6 // 79
			}
		]
	},
	{
		boxType: boxType.EPIC,
		items: [
			{
				item: itemList[Item.FEROSS_EGG],
				probability: 1, // 1
				condition: {[ConditionEnum.PLAYER_EPIC]: rewardList[Reward.FEROSS].id}
			},
			{
				item: itemList[Item.SANTAZ_EGG],
				probability: 1 // 2
			},
			{
				item: itemList[Item.KABUKI_EGG],
				probability: 1 // 3
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				probability: 3 // 10
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				probability: 3 // 13
			},
			{
				item: itemList[Item.WATER_SPHERE],
				probability: 3 // 16
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				probability: 3 // 19
			},
			{
				item: itemList[Item.AIR_SPHERE],
				probability: 3 // 22
			},
			{
				item: itemList[Item.VOID_SPHERE],
				probability: 15 // 37
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				probability: 13 // 50
			},
			{
				item: itemList[Item.BOX_LEGENDARY],
				probability: 1 // 51
			},
			{
				item: itemList[Item.TIK_BRACELET],
				probability: 10 // 61
			},
		]
	},
	{
		boxType: boxType.LEGENDARY,
		items: [
			{
				item: itemList[Item.MAHAMUTI_EGG],
				probability: 5 // 4
			},
			{
				item: itemList[Item.SOUFFLET_EGG],
				probability: 5 // 5
			},
			{
				item: itemList[Item.TOUFUFU_BABY],
				probability: 5 // 6
			},
			{
				item: itemList[Item.QUETZU_EGG],
				probability: 5 // 7
			},
			{
				item: itemList[Item.SMOG_EGG],
				probability: 5 // 10
			},
			{
				item: itemList[Item.TRICERAGNON_BABY],
				probability: 5 // 12
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				probability: 5 // 17
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				probability: 5 // 22
			},
			{
				item: itemList[Item.WATER_SPHERE],
				probability: 5 // 27
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				probability: 5 // 32
			},
			{
				item: itemList[Item.AIR_SPHERE],
				probability: 5 // 37
			},
			{
				item: itemList[Item.VOID_SPHERE],
				probability: 5 // 42
			},
			{
				item: itemList[Item.GOLDEN_NAPODINO],
				probability: 10 // 52
			}
		]
	}
];
