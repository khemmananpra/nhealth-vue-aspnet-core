<template>
  <NHealthToolbar ref="renterHeader">
    <template #toolbar-start>
      <div :class="{ 'm-width': !device.isMobile.value }">
        <router-link :to="{ name: 'renter-home' }">
          <!-- <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo_icon.png" v-if="device.isMobile.value" />
          <Image imageStyle="height: 3.5rem;" src="/assets/eam_color_logo.png" v-else /> -->
          <Image imageStyle="height: 2.234rem;" src="/assets/n-logo.png" v-if="device.isMobile.value"  />
          <Image imageStyle="height: 2.234rem;" src="/assets/n-health-logo.png" v-else />
        </router-link>
      </div>
    </template>
    <template #toolbar-center>
      <span class="p-input-icon-left" v-if="showSidebar && !device.isMobile.value">
        <i class="pi pi-search" />
        <InputText :placeholder="$t('cm.product', {select: $t('cm.search')})" v-model="search" @keyup.enter="applySearch" ref="searchproduct" />
      </span>
      <div v-if="showSidebar && device.isMobile.value">
        <span @click="modalSearch">
          <i class="pi pi-search" />
        </span>
      </div>
    </template>
    <template #toolbar-end>
      <template v-if="userStore.isAuthorize()">
        <template v-if="!device.isMobile.value">
          <RouterLink :to="{ name: 'lessor-home' }">
            <span class="fs-6" style="color: #222222">{{ $t('cm.goto', {msg: $t('cm.servicePortal')}) }}</span>
          </RouterLink>
        </template>
        <template v-else>
          <RouterLink :to="{ name: 'lessor-home' }">
            <span class="material-symbols-outlined fs-3"> store </span>
          </RouterLink>
        </template>
        <divider type="solid" layout="vertical" align="center" />
        <div class="d-inline-flex gap-3">
          <Button
            class="no-shadow p-button p-component p-button-icon-only p-button-rounded p-button-text mx-2"
            style="overflow: visible"
            @click="viewCart"
          >
            <!-- <i v-badge="8" class="pi pi-shopping-cart p-overlay-badge" badgeClass="p-badge-danger p-badge-no-gutter" style="font-size: 1.245rem;" /> -->
            <span class="material-symbols-outlined fs-4 p-overlay-badge">
              shopping_cart
              <Badge v-bind:value="itemAmount" severity="warning" class="p-badge p-badge-danger p-component p-badge-no-gutter"></Badge>
              <!-- <span class="p-badge p-component p-badge-danger p-badge-no-gutter"> {{ itemAmount }} </span> -->
            </span>
          </Button>

          <NHealthMenuButton :menu-items="menu" icon-name="dashboard" />
          <UserButton />
        </div>
      </template>
      <template v-else>
        <template v-if="!device.isMobile.value">
          <div class="d-inline-flex align-items-center gap-3">
            <RouterLink :to="{ name: 'lessor-home' }">
              <span class="fs-6" style="color: #222222">{{ $t('cm.goto', {msg: $t('cm.servicePortal')}) }}</span>
            </RouterLink>
            <divider type="solid" layout="vertical" align="center" />

            <Button type="button" severity="secondary" outlined  @click="register" style="width: 100px">{{ $t('cm.register')?.toUpperCase() }}</Button>
            <Button class="p-button-primary" @click="login">{{ $t('cm.login')?.toUpperCase() }}</Button>
          </div>
        </template>
        <template v-else>
          <Button
            type="button"
            rounded
            label="user"
            @click="toggle"
            aria-haspopup="true"
            aria-controls="overlay_menu_user"
            class="p-button-icon-only p-button-rounded"
          >
            <span class="material-symbols-outlined fs-4"> menu </span>
          </Button>
          <Menu ref="menu" id="overlay_menu_user" :model="items" :popup="true" style="" />
        </template>
      </template>
    </template>
  </NHealthToolbar>

  <Dialog id="modalSearchProduct" v-model:visible="searchModal.display" modal header="Search Product" :style="{ width: '90vw' }">
    <div class="mb-3">
      <InputText placeholder="Search Product" v-model="search" @keyup.enter="applySearch" ref="searchproduct" />
    </div>
  </Dialog>
</template>

<script lang="ts">
import NHealthMenuButton from "@/components/layout/NHealthMenuButton.vue";
import UserButton from "@/components/layout/NHealthUserButton.vue";
import { useDevice } from "@/stores/device.store";
import { useCartStore } from "@/stores/cart.store";
import { useUserStore } from "@/stores/user.store";
import { defineComponent } from "vue";
import { menus } from "./renter.menu";
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";
import { useCartService } from "@/services/cart.service";

export default defineComponent({
  name: "RenterHeader",
  components: { NHealthToolbar, NHealthMenuButton, UserButton },
  setup: () => ({
    // store.state.isPopupMsg = false
    cartService: useCartService(),
    device: useDevice(),
    useCartStore,
    userStore: useUserStore(),
  }),
  data() {
    return {
      menu: menus,
      search: null,
      searchModal: { display: false },
      overlay: false,
      items: [
        {
          label: "Service Portal",
          icon: "fa fa-store",
          command: () => {
            this.onGotoPortal();
          },
        },
        {
          label: "Login",
          icon: "pi pi-key",
          command: () => {
            this.loginDefault();
          },
        },
        {
          label: "Register",
          icon: "pi pi-user",
          command: () => {
            this.registerDefault();
          },
        },
      ],
    };
  },
  computed: {
    showSidebar() {
      return this.$route.meta.hidden_sidebar;
    },
    itemAmount() {
      return this.useCartStore.state.cart_amount;
    },
  },
  watch: {
    "searchModal.display"(val) {
      if (!val) {
        this.search = null;
      }
    },
  },
  mounted() {
    if (this.userStore.isAuthorize()) {
      this.useCartStore.commit("cartAmount");
    }
  },
  created() {},
  methods: {
    viewCart() {
      this.$router.push({ name: "cart" });
    },
    applySearch() {
      this.$router.push({ name: "product-list", query: { product: this.search } });
      this.searchModal.display = false;
    },
    modalSearch() {
      this.searchModal.display = true;
    },
    register(event: MouseEvent) {
      event.preventDefault();
      void this.$router.push({ name: "register-hospital-account" });
    },
    registerDefault() {
      void this.$router.push({ name: "register-hospital-account" });
    },
    login(event: MouseEvent) {
      event.preventDefault();
      void this.$router.push({ name: "login" });
    },
    loginDefault() {
      void this.$router.push({ name: "login" });
    },
    onGotoPortal() {
      void this.$router.push({ name: "lessor-home" });
    },
    toggle(event) {
      this.$refs.menu.toggle(event);
    },
  },
});
</script>

<style scoped>
.app-header {
  background: #ffffff !important;
  padding: 0 1rem !important;
  border-radius: 0 !important;
  position: relative;
  width: 100%;
  /*height: 56px;*/
  z-index: 99;
}
.p-button .p-badge {
  margin-left: 0.5rem;
  min-width: 1.2rem;
  height: 1.2rem;
  line-height: 1.2rem;
}
.p-overlay-badge .p-badge {
  right: -4px;
}
.m-width {
  min-width: 300px;
}
ol,
ul {
  padding-left: 0rem !important;
}
</style>
