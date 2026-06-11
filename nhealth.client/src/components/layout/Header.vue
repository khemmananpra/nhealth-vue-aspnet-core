<template>
  <Toolbar class="app-header">
    <template #start>
      <div class="d-flex align-items-center justify-content-between">
        <router-link to="/home">
          <Image class="me-1" imageStyle="height: 3.5rem;" src="/assets/Logo_N_Health1.png" />
        </router-link>
      </div>
    </template>
    <template #center v-if="false">
      <span class="p-input-icon-left">
        <i class="pi pi-search" />
        <InputText placeholder="Search Product" />
      </span>
    </template>
    <template #end>
      <div v-if="auth">
        <div class="d-flex justify-content-evenly">
          <NavigationBar />
          <a href="#" class="d-flex align-items-center ps-3 fs-6 mt-1" style="color: #222222; border-left: 1px solid #dbdbdb">Go to Service Portal</a>
          <Button
            aria-label="Bookmark"
            class="no-shadow p-button p-component p-button-icon-only p-button-rounded p-button-text mx-2"
            @click="viewCart"
          >
            <span class="material-symbols-outlined text-dark fs-4"> shopping_cart </span>
          </Button>
          <Button
            type="button"
            rounded
            label="user"
            @click="toggle"
            aria-haspopup="true"
            aria-controls="overlay_menu"
            class="p-button-icon-only p-button-rounded"
          >
            <span class="material-symbols-outlined fs-4"> person </span>
          </Button>
        </div>

        <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />
      </div>
    </template>
  </Toolbar>
</template>

<script lang="ts">
// import Sidebar from "./Sidebar.vue";
import NavigationBar from "./NavigationBar.vue";
import { Constant } from "@/utils/constant";

export default {
  name: "Header",
  watch: {},
  components: {
    // Sidebar,
    NavigationBar,
  },
  beforeMount() {
    this.auth = !this.$route.meta["noAuth"];
  },
  mounted() {
    if (sessionStorage.getItem(Constant.SESSION_KEY_LOCALE)) {
      this.$i18n.locale = sessionStorage.getItem(Constant.SESSION_KEY_LOCALE);
    } else this.$i18n.locale = "en"
  },
  data() {
    return {
      overlay: false,
      username: localStorage.getItem(Constant.STORAGE_USERNAME) || "username",
      auth: null,
      items: [
        {
          label: "My Profile",
          icon: "pi pi-user",
          command: () => {
            this.onViewProfile();
          },
        },
        {
          label: "Change Password",
          icon: "pi pi-ellipsis-h",
          command: () => {
            this.onChangePassword();
          },
        },
        {
          label: "Logout",
          icon: "pi pi-sign-out",
          command: () => {
            this.onLogOut();
          },
        },
      ],
    };
  },
  props: {},
  methods: {
    onLogOut() {
      localStorage.removeItem(Constant.STORAGE_KEY_TOKEN);
      localStorage.removeItem(Constant.STORAGE_USERNAME);
      localStorage.removeItem(Constant.STORAGE_KEY_REDIRECT);
      sessionStorage.removeItem(Constant.SESSION_KEY_LOCALE);
      this.$router.push({ path: "/login" });
    },
    onChangePassword() {
      this.$router.push({ name: "changePassword" });
    },
    onViewProfile() {
      this.$router.push({ name: "profile-info" });
    },
    viewCart() {
      this.$router.push({ name: "cart" });
    },
    toggle(event) {
      this.$refs.menu.toggle(event);
    },
  },
};
</script>

<style lang="scss">
// col-sm is min-width => 576px
@media (min-width: 576px) {
  .country-item-value img.flag {
    margin-right: 10px !important;
  }
}

.app-header {
  background: #ffffff !important;
  padding: 0 0.6rem !important;
  border-radius: 0px !important;
  position: relative;
  // border-bottom: 4px #42b0be solid !important;
  width: 100%;
  margin-bottom: -4px;
  // box-shadow: $boxShadow;
  // box-shadow: 0px 8px 14px #e7e7e7;
  // border-bottom: 4px #547c9c solid !important;
  z-index: 5;
  // span {
  //   color: #006e94 !important;
  // }
}
// .app-header::after {
//   content: "";
//   border-bottom: 4px #e83630 solid !important;
//   position: absolute;
//   display: block;
//   left: -4px;
//   top: 56px;
//   width: 50%;
//   height: 0px;
// }

.p-toolbar-group-left,
.p-toolbar-group-right {
  z-index: 1;
}
div.content-center {
  justify-content: center;
  position: absolute;
  width: 100%;
  top: 16px;
  color: #ffffff;
  display: flex;
}
.p-progressbar {
  z-index: 999;
}

.p-progressbar .p-progressbar-value {
  background: #2b2c2e !important;
}

.custom-button {
  background: #547c9c;
  width: 3.5rem !important;
  height: 3.5rem !important;
  .p-button-icon {
    width: 16px;
  }
}

.border-vertical {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}

.border-vertical {
  margin: 0 1.25rem;
  padding: 1.25rem 0;
}

.border-vertical {
  min-height: 100%;
  margin: 0 1rem;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  position: relative;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.border-vertical.border-white:before {
  border-left: solid 1px rgba(255, 255, 255, 0.4);
}

.border-vertical.border-white:before {
  position: absolute;
  display: block;
  top: 0;
  left: 50%;
  height: 100%;
  content: "";
}

.no-shadow {
  box-shadow: unset !important;
}
.app-header .p-button.p-button-icon-only.p-button-rounded {
  height: 2.5rem;
  width: 2.5rem;
}
</style>
