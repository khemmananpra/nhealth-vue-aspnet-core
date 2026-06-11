import { useDevice } from "@/stores/device.store";
import { computed } from "@vue/runtime-core";
import { useSessionStorage } from "@vueuse/core";
import { useRoute } from "vue-router";

export const useAppStore = () => {
  const route = useRoute();
  const device = useDevice();

  const sidebarVisible = useSessionStorage('sidebar-visible', true, {
    mergeDefaults: true,
    serializer: {
      read(raw: string): boolean {
        return raw === 'true';
      },
      write(value: boolean): string {
        return value ? 'true' : 'false';
      }
    }
  })

  const showSidebar = computed(() => {
    if (route.meta.hidden_sidebar) {
      return false;
    }
    if (device.isMobile.value) {
      return false
    } else {
      return sidebarVisible.value;
    }
  })

  return {
    sidebarVisible,
    showSidebar
  }
}