<template>
  <Toolbar class="app-header" :class="{ 'mobile-view': device.isMobile.value }">
    <template #start>
      <template v-if="showToggleSidebar">
        <div class="d-flex justify-content-center items-center px-2" style="cursor: pointer;" @click="onClickToggle">
          <span class="pi pi-bars" style="font-size: 20px"></span>
        </div>
      </template>

      <slot name="toolbar-start">
        <Image imageStyle="height: 3.5rem;" src="/assets/Logo_N_Health1.png" />
      </slot>
    </template>
    <template #center>
      <slot name="toolbar-center" />
      <!-- <Divider layout="vertical" class="border-solid" /> -->
    </template>
    <template #end>
      <slot name="toolbar-end" />
    </template>
  </Toolbar>
</template>

<script>
import NHealthMenuButton from "@/components/layout/NHealthMenuButton.vue";
import UserButton from "@/components/layout/NHealthUserButton.vue";
import { useAppStore } from "@/stores/app.store";
import { useDevice } from "@/stores/device.store";

export default {
  name: "NHealthToolbar",
  components: { UserButton, NHealthMenuButton },
  setup: () => ({
    // store.state.isPopupMsg = false

    device: useDevice(),
    appStore: useAppStore(),
  }),
  props: {
    showToggle: { type: Boolean, default: true }
  },
  computed: {
    showToggleSidebar() {
      return this.showToggle && this.$route.meta?.hidden_sidebar !== true && this.device.isMobile.value === false;
    }
  },
  methods: {
    onClickToggle() {
      this.appStore.sidebarVisible.value = !this.appStore.sidebarVisible.value;
    }
  }
};
</script>

<style>
.app-header {
  background: #ffffff !important;
  padding: 0 1rem !important;
  border-radius: 0 !important;
  position: relative;
  width: 100%;
  height: 56px;
  height: var(--header-height);
}
.p-toolbar.mobile-view {
  gap: 0;
  padding: 0 !important;
}
</style>
