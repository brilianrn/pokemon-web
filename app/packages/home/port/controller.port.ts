import type { UseMutationReturnType } from "@tanstack/vue-query";
import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type { IPokemonResponseList } from "../domain/reponse";

export interface IController {
  pokemons: UseMutationReturnType<
    IPokemonResponseList,
    Error,
    IQueryParams,
    unknown
  >;
}
