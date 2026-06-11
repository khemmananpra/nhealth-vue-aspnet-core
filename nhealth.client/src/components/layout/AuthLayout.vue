<template>
  <RouterView />
</template>

<script lang="ts">
import { useAuthorizeService } from "@/services/authorization.service";
import { defineComponent } from "vue";
import { useUserStore } from "@/stores/user.store";

export default defineComponent({
  name: "auth-layout",
  setup: () => ({
    userStore: useUserStore(),
    authorizeService: useAuthorizeService(),
  }),
  data() {
    return {
      interval: null
    }
  },
  created() {
    this.verifyTokenExpire();
  },
  beforeMount() {
    this.interval = setInterval(this.verifyTokenExpire, 60000)
  },
  beforeUnmount() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  },
  methods: {
    async verifyTokenExpire() {
      try {
        const minutes = this.userStore.getBeforeExpiredInMinute();
        if (minutes <= 10) {
          const response = await this.authorizeService.refreshToken();
          const {is_authenticated, access_token} = response.data;
          if (is_authenticated) {
            this.userStore.token.value = access_token;
          }
        }
      } catch (err) {
        this.$router.push({ name: 'login' })
      }
    }
  }
});
</script>
