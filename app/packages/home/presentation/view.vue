<template>
  <div class="w-[480px] relative bg-blue-100/20">
    <header
      class="flex justify-center gap-4 items-center flex-col px-16 py-8 bg-blue-700 rounded-b-4xl shadow-lg"
    >
      <img :src="pokeball" alt="brilian" class="size-12" />
      <h1 class="text-xl text-white font-bold text-center">
        Who are you looking for?
      </h1>
    </header>

    <div class="p-4 grid grid-cols-2 gap-2">
      <CardPoke v-for="poke in pokemons" :key="poke.id" :pokemon="poke" />
    </div>

    <div class="flex justify-center items-center gap-2 py-4">
      <button
        class="px-3 py-1 rounded bg-blue-700 text-white disabled:bg-gray-400"
        :disabled="page === 1"
        @click="changePage(page - 1)"
      >
        Prev
      </button>
      <button
        v-for="p in visiblePages"
        :key="p"
        class="px-3 py-1 rounded"
        :class="{
          'bg-blue-700 text-white': p === page,
          'hover:bg-blue-200 border border-gray-300': p !== page,
        }"
        :disabled="p === page"
        @click="changePage(p)"
      >
        {{ p }}
      </button>
      <button
        class="px-3 py-1 rounded bg-blue-700 text-white disabled:bg-gray-400"
        :disabled="page === totalPages"
        @click="changePage(page + 1)"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import CardPoke from "~/components/organisms/home/card-poke.vue";
import pokeball from "~/shared/assets/images/pokeball.png";
import { usePokemon } from "./controller";

const { data, mutate } = usePokemon();
const pokemons = ref<any[]>([]);
const page = ref(1);
const limit = 10;
const totalPokemons = 151;
const totalPages = Math.ceil(totalPokemons / limit);

const changePage = async (newPage: number) => {
  if (newPage < 1 || newPage > totalPages) return;
  page.value = newPage;
  await fetchPokemons();
};

const fetchPokemons = async () => {
  const offset = (page.value - 1) * limit;
  await mutate({ limit, page: offset });

  pokemons.value = (data.value?.results || [])
    .map((item, index: number) => {
      const id = offset + index + 1;
      if (id > 151) return null;
      return {
        id,
        name: item.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`,
        weight: Math.floor(Math.random() * 100),
        height: Math.floor(Math.random() * 10),
        types: [item?.type],
        moves: item?.types?.moves?.map((e) => e?.name),
      };
    })
    .filter(Boolean);
};

const visiblePages = computed(() => {
  const pages = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else if (page.value <= 3) {
    for (let i = 1; i <= 5; i++) pages.push(i);
  } else if (page.value >= totalPages - 2) {
    for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
  } else {
    for (let i = page.value - 2; i <= page.value + 2; i++) pages.push(i);
  }
  return pages;
});

onMounted(fetchPokemons);
</script>
