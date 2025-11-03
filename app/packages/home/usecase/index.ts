import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type { IPokemonResponseList, IUsecaseResponse } from "../domain/reponse";
import { type IRepository } from "../port/repository.port";
import { type IUsecase } from "../port/usecase.port";

export class Usecase implements IUsecase {
  private repository: IRepository;

  constructor(repository: IRepository) {
    this.repository = repository;
  }

  pokemons = async (
    params: IQueryParams
  ): Promise<IUsecaseResponse<IPokemonResponseList>> => {
    try {
      const result = await this.repository.pokemons(params);
      if (!result?.results?.length) {
        return {
          error: new Error("Data not found"),
          message: "Data not found",
        };
      }

      const promises = result.results.map(async (pokemon) => {
        const pokemonDetail = await this.repository.pokemonDetail(pokemon.url);
        const pokemonType = await this.repository.pokemonType(
          pokemonDetail?.id
        );
        return {
          ...pokemon,
          ...pokemonDetail,
          type: pokemonType?.name,
          types: pokemonType,
        };
      });
      const mappedResult = await Promise.all(promises);
      return { data: { ...result, results: mappedResult } };
    } catch (err) {
      return {
        error: new Error(
          err instanceof Error ? err.message : "Something went wrong"
        ),
        message: err instanceof Error ? err.message : "Something went wrong",
      };
    }
  };
}
