import { pokemonEndpoint } from "~/shared/constants/endpoint";
import type { RestAPI } from "~/shared/utils/rest-api";
import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type {
  IPokemonDetail,
  IPokemonResponseList,
  IPokemonType,
} from "../domain/reponse";
import type { IRepository } from "../port/repository.port";

export class Repository implements IRepository {
  private api: RestAPI;

  constructor(api: RestAPI) {
    this.api = api;
  }

  pokemons = async (queryParam: IQueryParams) => {
    const response = await this.api.get<IPokemonResponseList>({
      endpoint: pokemonEndpoint.list,
      queryParam,
    });
    return response;
  };

  pokemonDetail = async (endpoint: string) => {
    return await this.api.get<IPokemonDetail>({ endpoint });
  };

  pokemonType = async (id: number) => {
    return await this.api.get<IPokemonType>({
      endpoint: pokemonEndpoint.type(id),
    });
  };
}
