<template>
  <DrawerRoot v-model:open="open">
    <DrawerTrigger as-child>
      <div
        class="bg-gray-300/50 rounded-lg p-4 flex flex-col gap-6 items-center mt-6 cursor-pointer hover:bg-gray-200 transition"
      >
        <div class="flex justify-between gap-1 text-sm w-full">
          <p class="text-blue-700 font-medium truncate line-clamp-1 capitalize">
            {{ pokemon.name }}
          </p>
          <p>#{{ pokemon.id?.toString().padStart(4, "0") }}</p>
        </div>

        <img :src="pokemon.image" :alt="pokemon.name" class="size-12" />

        <div class="flex items-center flex-wrap justify-center gap-1">
          <div
            v-for="type in pokemon.types || ['Unknown']"
            :key="type"
            class="px-2 py-1 bg-blue-600/10 text-blue-600 rounded-full text-xs"
          >
            {{ formatType(type) }}
          </div>
        </div>

        <div class="flex flex-col gap-2 text-left justify-start w-full text-sm">
          <div class="block">Weight: {{ pokemon.weight }} kg</div>
          <div class="block">Height: {{ pokemon.height }} m</div>
        </div>
      </div>
    </DrawerTrigger>

    <DrawerPortal>
      <DrawerOverlay class="fixed inset-0 bg-black/50 z-40" />
      <DrawerContent
        class="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 z-50 shadow-lg max-h-[80vh] overflow-y-hidden"
      >
        <div class="flex flex-col gap-4">
          <div class="flex justify-between items-center">
            <p class="text-lg font-semibold text-gray-800 capitalize">
              {{ pokemon.name }}
            </p>
            <DrawerClose
              class="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm"
            >
              Close
            </DrawerClose>
          </div>

          <div class="flex justify-center">
            <img
              :src="pokemon.image"
              :alt="pokemon.name"
              class="size-24 mb-2"
            />
          </div>

          <div class="text-sm text-gray-700 space-y-1">
            <p><strong>Weight:</strong> {{ pokemon.weight }} kg</p>
            <p><strong>Height:</strong> {{ pokemon.height }} m</p>
            <div class="flex flex-wrap gap-1 mt-2">
              <span
                v-for="type in pokemon.types || []"
                :key="type"
                class="px-2 py-1 bg-blue-600/10 text-blue-600 rounded-full text-xs"
              >
                {{ formatType(type) }}
              </span>
            </div>
          </div>

          <div class="border-t border-gray-200 my-4"></div>

          <div v-if="pokemon.abilities?.length" class="text-sm text-gray-800">
            <p class="font-semibold text-blue-700 mb-1">Abilities:</p>
            <ul class="list-disc list-inside">
              <li
                v-for="ability in pokemon.abilities"
                :key="ability"
                class="capitalize"
              >
                {{ formatType(ability) }}
              </li>
            </ul>
          </div>

          <div v-if="pokemon.moves?.length" class="text-sm text-gray-800 mt-4">
            <p class="font-semibold text-blue-700 mb-1">Moves:</p>

            <ul class="list-disc list-inside overflow-y-auto max-h-72">
              <li v-for="move in visibleMoves" :key="move" class="capitalize">
                {{ formatType(move) }}
              </li>
            </ul>

            <button
              v-if="pokemon.moves.length > 10"
              @click="toggleShowAll"
              class="text-xs text-blue-600 hover:underline mt-1"
            >
              <span v-if="!showAll">
                and {{ pokemon.moves.length - 10 }} more...
              </span>
              <span v-else>Show less</span>
            </button>
          </div>
        </div>
      </DrawerContent>
    </DrawerPortal>
  </DrawerRoot>
</template>

<script setup lang="ts">
import {
  DrawerClose,
  DrawerContent,
  DrawerOverlay,
  DrawerPortal,
  DrawerRoot,
  DrawerTrigger,
} from "vaul-vue";
import { computed, ref } from "vue";

const props = defineProps({
  pokemon: {
    type: Object,
    required: true,
  },
});

const open = ref(false);
const showAll = ref(false);

const toggleShowAll = () => {
  showAll.value = !showAll.value;
};

const visibleMoves = computed(() =>
  showAll.value ? props.pokemon.moves : props.pokemon.moves.slice(0, 10)
);

const formatType = (type: string) =>
  type.replace(/-/g, " ").replace(/^./, (m) => m.toUpperCase());
</script>
