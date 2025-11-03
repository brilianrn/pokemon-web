export interface IPokemonResponseList {
  count: number;
  next?: string;
  previous?: string;
  results?: Array<IPokemon & IPokemonDetail>;
}

export interface IPokemon {
  name: string;
  url: string;
  types: IPokemonType;
  type: string;
}

export interface IPokemonDetail {
  attributes: Category[];
  baby_trigger_for: null;
  category: Category;
  cost: number;
  effect_entries: EffectEntry[];
  flavor_text_entries: FlavorTextEntry[];
  fling_effect: null;
  fling_power: null;
  game_indices: GameIndex[];
  held_by_pokemon: any[];
  id: number;
  machines: any[];
  name: string;
  names: Name[];
  sprites: Sprites;
}

export interface Category {
  name: string;
  url: string;
}

export interface EffectEntry {
  effect: string;
  language: Category;
  short_effect: string;
}

export interface FlavorTextEntry {
  language: Category;
  text: string;
  version_group: Category;
}

export interface GameIndex {
  game_index: number;
  generation: Category;
}

export interface Name {
  language: Category;
  name: string;
}

export interface Sprites {
  default: string;
}

export interface IUsecaseResponse<T extends object | void | boolean> {
  error?: Error;
  message?: string;
  data?: T;
}

export interface IPokemonType {
  id: number;
  name: string;
  damage_relations: DamageRelations;
  past_damage_relations: PastDamageRelation[];
  game_indices: GameIndex[];
  generation: Generation;
  move_damage_class: Generation;
  names: Name[];
  pokemon: Pokemon[];
  moves: Generation[];
}

export interface DamageRelations {
  no_damage_to: Generation[];
  half_damage_to: Generation[];
  double_damage_to: Generation[];
  no_damage_from: Generation[];
  half_damage_from: Generation[];
  double_damage_from: Generation[];
}

export interface Generation {
  name: string;
  url: string;
}

export interface GameIndex {
  game_index: number;
  generation: Generation;
}

export interface Name {
  name: string;
  language: Generation;
}

export interface PastDamageRelation {
  generation: Generation;
  damage_relations: DamageRelations;
}

export interface Pokemon {
  slot: number;
  pokemon: Generation;
}
