import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type {
  IPokemonDetail,
  IPokemonResponseList,
  IPokemonType,
} from "../domain/reponse";

export interface IRepository {
  pokemons: (params: IQueryParams) => Promise<IPokemonResponseList>;
  pokemonDetail: (endpoint: string) => Promise<IPokemonDetail>;
  pokemonType: (id: number) => Promise<IPokemonType>;
}
