export enum PREFIX {
  V2 = "/api/v2",
}

export const pokemonEndpoint = {
  list: PREFIX.V2 + "/item",
  detail: (id: number) => PREFIX.V2 + `/item/${id}`,
  type: (id: number) => PREFIX.V2 + `/type/${id}`,
};
