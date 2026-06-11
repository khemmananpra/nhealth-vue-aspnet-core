<template>
  <NHealthSidebarLayout :menu="menus" hidden-sidebar>
    <template #header>
      <NHealthToolbar :show-toggle="false">
        <template #toolbar-start>
          <router-link :to="{ name: 'home' }">
            <!-- <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo_icon.png" v-if="device.isMobile.value"  />
            <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo.png" v-else /> -->
            <Image class="px-3" imageStyle="height: 2.234rem;" src="/assets/n-logo.png" v-if="device.isMobile.value" />
            <Image class="" imageStyle="height: 2.234rem;" src="/assets/n-health-logo.png" v-else />
          </router-link>
        </template>
        <template #toolbar-end>
          <template v-if="userStore.isAuthorize()">
            <div :class="`${!device.isMobile.value ? 'gap-3' : 'gap-1'}`" class="d-inline-flex align-items-center">
              <RouterLink :to="{ name: 'renter-home' }"> {{ $t("cm.goto", { msg: $t("cm.marketplace") }) }} </RouterLink>
              <divider layout="vertical" />

              <NHealthMenuButton :menu-items="menus" icon-name="dashboard" />
              <UserButton />
            </div>
          </template>
          <template v-else>
            <div class="d-inline-flex gap-3 px-3">
              <Button type="button" severity="secondary" outlined @click="register">{{ $t("cm.register") }}</Button>
              <Button class="p-button-primary" @click="login">{{ $t("cm.login") }}</Button>
            </div>
          </template>
        </template>
      </NHealthToolbar>
    </template>
    <template #footer>
      <Footer />
    </template>
  </NHealthSidebarLayout>
</template>

<script setup lang="ts">
import NHealthMenuButton from "@/components/layout/NHealthMenuButton.vue";
import NHealthSidebarLayout from "@/components/layout/NHealthSidebarLayout.vue";
import UserButton from "@/components/layout/NHealthUserButton.vue";
import Footer from "@/components/layout/NHealthFooter.vue";
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";
import { useUserStore } from "@/stores/user.store";
import { useDevice } from "@/stores/device.store";
import { useRouter } from "vue-router";
import { menus } from "@/components/layout/Lessor/lessor.menu";

const userStore = useUserStore();
const device = useDevice();
const router = useRouter();

function register(event: MouseEvent) {
  event.preventDefault();
  void router.push({ name: "register-hospital-account" });
}

function login(event: MouseEvent) {
  event.preventDefault();
  void router.push({ name: "login" });
}
</script>
