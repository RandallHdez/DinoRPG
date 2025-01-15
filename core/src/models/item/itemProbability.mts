import { BoxOpening, BoxType } from './boxOpening.mjs';
import { Item, itemList } from './ItemList.mjs';

export const boxProbabilities: BoxOpening[] = [
	{
		boxType: BoxType.COMMON,
		items: [
			{
				item: itemList[Item.FEROSS_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MOUEFFE_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.PIGMOU_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.WINKS_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.PLANAILLE_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.CASTIVORE_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.NUAGOZ_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.SIRAIN_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.GORILLOZ_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.WANWAN_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WATER_SPHERE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.AIR_SPHERE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.AMNESIC_RICE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				quantity: 1,
				probability: 23
			},
			{
				item: itemList[Item.MONOCHROMATIC],
				quantity: 1,
				probability: 11 //60
			},
			{
				item: itemList[Item.FUCA_PILL],
				quantity: 1,
				probability: 5 //65
			},
			{
				item: itemList[Item.HOT_BREAD],
				quantity: 1,
				probability: 10 //75
			},
			{
				item: itemList[Item.ELIXIR],
				quantity: 1,
				probability: 10 //85
			},
			{
				item: itemList[Item.BOX_RARE],
				quantity: 1,
				probability: 5 //90
			},
			{
				item: itemList[Item.BOX_EPIC],
				quantity: 1,
				probability: 2 //92
			},
			{
				item: itemList[Item.DAILY_TICKET],
				quantity: 1,
				probability: 2 //94
			},
			{
				item: itemList[Item.VOID_SPHERE],
				quantity: 1,
				probability: 3 //97
			},
			{
				item: itemList[Item.TIK_BRACELET],
				quantity: 1,
				probability: 3 //100
			}
		]
	},
	{
		boxType: BoxType.RARE,
		items: [
			{
				item: itemList[Item.FEROSS_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.MOUEFFE_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PIGMOU_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WINKS_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PLANAILLE_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.CASTIVORE_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.NUAGOZ_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SIRAIN_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.GORILLOZ_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WANWAN_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MOUEFFE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WINKS_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WANWAN_BABY_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.ROCKY_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.PTEROZ_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.HIPPOCLAMP_EGG],
				quantity: 1,
				probability: 2 //20
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.WATER_SPHERE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.AIR_SPHERE],
				quantity: 1,
				probability: 2 //30
			},
			{
				item: itemList[Item.AMNESIC_RICE],
				quantity: 1,
				probability: 2 //50
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				quantity: 1,
				probability: 18
			},
			{
				item: itemList[Item.MONOCHROMATIC],
				quantity: 1,
				probability: 15 //65
			},
			{
				item: itemList[Item.FUCA_PILL],
				quantity: 1,
				probability: 5 //70
			},
			{
				item: itemList[Item.ELIXIR],
				quantity: 1,
				probability: 12 //82
			},
			{
				item: itemList[Item.BOX_LEGENDARY],
				quantity: 1,
				probability: 1 //83
			},
			{
				item: itemList[Item.BOX_EPIC],
				quantity: 1,
				probability: 2 //85
			},
			{
				item: itemList[Item.DAILY_TICKET],
				quantity: 1,
				probability: 3 //88
			},
			{
				item: itemList[Item.VOID_SPHERE],
				quantity: 1,
				probability: 6 //94
			},
			{
				item: itemList[Item.TIK_BRACELET],
				quantity: 1,
				probability: 6 //100
			}
		]
	},
	{
		boxType: BoxType.EPIC,
		items: [
			{
				item: itemList[Item.FEROSS_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.FEROSS_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MOUEFFE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PIGMOU_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WINKS_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PLANAILLE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.CASTIVORE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.NUAGOZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SANTAZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.GORILLOZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WANWAN_BABY_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.ROCKY_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PTEROZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.HIPPOCLAMP_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SANTAZ_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.KABUKI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MAHAMUTI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SOUFFLET_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.TOUFUFU_BABY],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.QUETZU_EGG],
				quantity: 1,
				probability: 1 //20
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				quantity: 1,
				probability: 3
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				quantity: 1,
				probability: 3
			},
			{
				item: itemList[Item.WATER_SPHERE],
				quantity: 1,
				probability: 3
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				quantity: 1,
				probability: 3
			},
			{
				item: itemList[Item.AIR_SPHERE],
				quantity: 1,
				probability: 3 //30
			},
			{
				item: itemList[Item.AMNESIC_RICE],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.COUPONS_TREASURE_HANDLER],
				quantity: 1,
				probability: 13
			},
			{
				item: itemList[Item.MONOCHROMATIC],
				quantity: 1,
				probability: 10 //55
			},
			{
				item: itemList[Item.ELIXIR],
				quantity: 1,
				probability: 5 //60
			},
			{
				item: itemList[Item.BOX_LEGENDARY],
				quantity: 1,
				probability: 3 //63
			},
			{
				item: itemList[Item.BOX_EPIC],
				quantity: 1,
				probability: 2 //65
			},
			{
				item: itemList[Item.VOID_SPHERE],
				quantity: 1,
				probability: 15 //80
			},
			{
				item: itemList[Item.TIK_BRACELET],
				quantity: 1,
				probability: 10 //90
			},
			{
				item: itemList[Item.GOLDEN_NAPODINO],
				quantity: 1,
				probability: 10 //100
			}
		]
	},
	{
		boxType: BoxType.LEGENDARY,
		items: [
			{
				item: itemList[Item.FEROSS_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.FEROSS_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MOUEFFE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PIGMOU_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WINKS_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PLANAILLE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.CASTIVORE_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.NUAGOZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SANTAZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.GORILLOZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.WANWAN_BABY_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.ROCKY_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.PTEROZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.HIPPOCLAMP_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SANTAZ_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SANTAZ_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.RARE_KABUKI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.KABUKI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.RARE_MAHAMUTI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.MAHAMUTI_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SOUFFLET_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SOUFFLET_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.TOUFUFU_BABY_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.TOUFUFU_BABY],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.QUETZU_EGG],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.QUETZU_EGG_RARE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.SMOG_EGG],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.SMOG_EGG_CHRISTMAS_BLUE],
				quantity: 1,
				probability: 1
			},
			{
				item: itemList[Item.TRICERAGNON_BABY],
				quantity: 1,
				probability: 2
			},
			{
				item: itemList[Item.TRICERAGNON_EGG_BABY],
				quantity: 1,
				probability: 1 //33
			},
			{
				item: itemList[Item.FIRE_SPHERE],
				quantity: 1,
				probability: 5
			},
			{
				item: itemList[Item.WOOD_SPHERE],
				quantity: 1,
				probability: 5
			},
			{
				item: itemList[Item.WATER_SPHERE],
				quantity: 1,
				probability: 5
			},
			{
				item: itemList[Item.LIGHTNING_SPHERE],
				quantity: 1,
				probability: 5
			},
			{
				item: itemList[Item.AIR_SPHERE],
				quantity: 1,
				probability: 5 //58
			},
			{
				item: itemList[Item.BOX_LEGENDARY],
				quantity: 1,
				probability: 2 //60
			},
			{
				item: itemList[Item.VOID_SPHERE],
				quantity: 1,
				probability: 15 //75
			},
			{
				item: itemList[Item.TIK_BRACELET],
				quantity: 1,
				probability: 15 //90
			},
			{
				item: itemList[Item.GOLDEN_NAPODINO],
				quantity: 1,
				probability: 10 //100
			}
		]
	}
];
