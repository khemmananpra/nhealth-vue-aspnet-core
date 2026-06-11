<script lang="ts">
import { useAuthorizeService } from "@/services/authorization.service";
import { store } from "@/stores";
import { useUserStore } from "@/stores/user.store";
import { inject } from "vue";

export default {
  name: "App",
  setup() {
    const swal = inject("$swal");
    store.commit("useSwal", swal);

    return {
      userStore: useUserStore(),
      authorizeService: useAuthorizeService(),
    };
  },
  data() {
    return {
      interval: null,
      expiredModalVisible: false,
    };
  },
  created() {
    this.verifyTokenExpire();
  },
  beforeMount() {
    this.interval = setInterval(this.verifyTokenExpire, 60000);
  },
  beforeUnmount() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  },
  methods: {
    async verifyTokenExpire() {
      if (this.userStore.token.value === null) {
        return;
      }
      try {
        const minutes = this.userStore.getBeforeExpiredInMinute();
        if (minutes <= 10) {
          const response = await this.authorizeService.refreshToken();
          const { is_authenticated, access_token } = response.data;
          if (is_authenticated) {
            this.userStore.token.value = access_token;
          } else {
            this.expiredModalVisible = true;
          }
        }
      } catch (err) {
        this.expiredModalVisible = true;
      }
    },
    gotoLogin() {
      this.userStore.token.value = null;
      void this.$router.push({ name: "login" });
      this.expiredModalVisible = false;
    },
  },
};
</script>

<template>
  <div class="app-layout overflow-hidden">
    <MyToast />
    <ConfirmDialog />
    <router-view />

    <Dialog v-model:visible="expiredModalVisible" modal :closable="false" :draggable="false">
      <template #header>
        <div class="d-inline-flex align-items-center gap-2">
          <span class="material-symbols-outlined fs-3" style="color: red">warning</span>
          <span class="fs-5 fw-bold">Session Expired</span>
        </div>
      </template>
      <template #default>
        <div class="row">
          <div class="col">
            <span style="font-size: 16px">Your session has been expired, Please re-login again.</span>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col d-inline-flex justify-content-end">
            <Button label="OK" @click="gotoLogin"></Button>
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<style lang="scss">
@import "@/assets/_variable.scss";
@import "@/assets/_base.scss";
@import "@/assets/_theme.scss";
</style>
