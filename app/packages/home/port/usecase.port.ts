import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type { IPokemonResponseList, IUsecaseResponse } from "../domain/reponse";

export interface IUsecase {
  pokemons: (
    params: IQueryParams
  ) => Promise<IUsecaseResponse<Partial<IPokemonResponseList>>>;
}
