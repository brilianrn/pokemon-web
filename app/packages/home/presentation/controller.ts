import { ref } from "vue";
import { RestAPI } from "~/shared/utils/rest-api";
import { dataStoreApi } from "~/shared/utils/rest-api/configuration";
import type { IQueryParams } from "~/shared/utils/rest-api/types";
import type { IPokemonResponseList } from "../domain/reponse";
import { Repository } from "../repository";
import { Usecase } from "../usecase";

export const usePokemon = () => {
  const restApi = new RestAPI(dataStoreApi);
  const repository = new Repository(restApi);
  const usecase = new Usecase(repository);

  const data = ref<IPokemonResponseList | null>(null);
  const isLoading = ref(false);
  const error = ref<any>(null);

  const mutate = async (params: IQueryParams) => {
    isLoading.value = true;
    error.value = null;

    try {
      const res = await usecase.pokemons(params);
      if (res?.data) {
        data.value = res.data;
      }
    } catch (err: any) {
      error.value = err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    data,
    error,
    isLoading,
    mutate,
  };
};
