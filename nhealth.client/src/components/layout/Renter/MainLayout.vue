<template>
  <NHealthSidebarLayout :menu="menu" :role="'renter'">
    <template #header>
      <RenterHeader ref="renterHeader" />
    </template>
    <template #footer>
      <NHealthFooter />
    </template>
  </NHealthSidebarLayout>
</template>

<script lang="ts">
import NHealthSidebarLayout from "@/components/layout/NHealthSidebarLayout.vue";
import RenterHeader from "@/components/layout/Renter/RenterHeader.vue";
import { defineComponent } from "vue";
import { menus } from "./renter.menu";

export default defineComponent({
  name: "RenterMainLayout",
  components: { NHealthSidebarLayout, RenterHeader },
  data() {
    return {
      menu: menus,
    };
  },
  mounted() {},
  methods: {
    reactiveCartItem() {
      this.$refs.renterHeader.onGetCartItemAmount();
    },
  },
});
</script>

<style scoped></style>
