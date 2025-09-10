import { ItemEffect } from '../enums/ItemEffect.mjs';
import { ElementType } from '../enums/ElementType.mjs';
import { Race } from '../dinoz/RaceEnum.mjs';

export type ItemEffects =
	| {
			category: ItemEffect.HEAL | ItemEffect.RESURRECT | ItemEffect.ACTION | ItemEffect.GOLD;
			value: number;
	  }
	| {
			category: ItemEffect.EGG;
			race: Race;
	  }
	| {
			category: ItemEffect.SPHERE;
			value: ElementType;
	  }
	| {
			category: ItemEffect.SPECIAL;
			value: string;
	  };
