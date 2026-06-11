<template>
  <NHealthToolbar>
    <template #toolbar-start>
      <div class="position-relative px-2" :style="{ width: device.isMobile.value ? '124px' : '214px' }">
        <router-link :to="{ name: 'lessor-home' }">
          <!-- <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo_icon.png" v-if="device.isMobile.value"  />
          <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo.png" v-else /> -->
          <Image imageStyle="height: 2.234rem;" src="/assets/n-logo.png" v-if="device.isMobile.value" />
          <Image imageStyle="height: 2.234rem;" src="/assets/n-health-logo.png" v-else />
        </router-link>
        <span class="position-absolute" style="font-size: 14px; bottom: -4px; right: -10px"> {{ $t("cm.servicePortal") }} </span>
      </div>
    </template>
    <template #toolbar-end>
      <template v-if="!device.isMobile.value">
        <RouterLink :to="{ name: 'renter-home' }">
          <span class="fs-6" style="color: #222222">{{ $t("cm.goto", { msg: $t("cm.marketplace") }) }}</span>
        </RouterLink>
      </template>
      <template v-else>
        <RouterLink :to="{ name: 'renter-home' }"> <span class="material-symbols-outlined fs-3"> storefront </span></RouterLink>
      </template>
      <divider type="solid" layout="vertical" align="center" />
      <div class="d-inline-flex gap-3 px-2">
        <NHealthMenuButton :menu-items="menu" icon-name="dashboard" />
        <NHealthUserButton />
      </div>
    </template>
  </NHealthToolbar>
</template>

<script lang="ts">
import NHealthMenuButton from "@/components/layout/NHealthMenuButton.vue";
import NHealthUserButton from "@/components/layout/NHealthUserButton.vue";
import { useDevice } from "@/stores/device.store";
import { computed, defineComponent } from "vue";
import { menus } from "./lessor.menu";
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";

export default defineComponent({
  name: "LessorHeader",
  components: { NHealthToolbar, NHealthMenuButton, NHealthUserButton },
  setup: () => { 

    const device = useDevice();
    // const menu = computed( () => menus );

    return { device }
  },
  data() {
    return {
      menu: menus,
    };
  },
});
</script>
