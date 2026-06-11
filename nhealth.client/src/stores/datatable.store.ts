import { computed } from "@vue/runtime-core";
import { Serializer, useLocalStorage, useSessionStorage } from "@vueuse/core";
import { decode, encode } from "js-base64";

export class Base64JsonSerializer<T extends Record<string, any>> implements Serializer<Record<string, any>> {
  read<T>(raw: string): T {
    return JSON.parse(decode(raw));
  }

  write(value: T): string {
    return encode(JSON.stringify(value));
  }
}


export const useStateDataTable = (key?: string) => {
  if (!key) {
    return {
      state: {
        pagination: undefined,
        criteria: undefined
      },
      updateLastSearch(pagination: Record<string, any>, criteria?: Record<string, any>) {
      }
    };
  }
  // encode(`${key}_dt`)
  const state = useSessionStorage<{
    pagination: Record<string, any>,
    criteria?: Record<string, any>
  }>(`${key}_dt`, null, {
    mergeDefaults: true,
    serializer: new Base64JsonSerializer()
  });

  const pagination = computed(() => state.value?.pagination);
  const criteria = computed(() => state.value?.criteria);

  function updateLastSearch(pagination: Record<string, any>, criteria?: Record<string, any>) {
    state.value = {
      pagination: {
        page_index: pagination.page_index - 1,
        page_size: pagination.page_size,
      },
      criteria
    };
  }

  return {
    state,
    pagination,
    criteria,
    updateLastSearch
  };
};