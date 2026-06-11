<template>
    <Button
      type="button"
      rounded
      label="user"
      @click="(e) => menu?.toggle(e)"
      aria-haspopup="true"
      aria-controls="overlay_menu_user"
      class="p-button-icon-only p-button-rounded"
     
    >
      <span class="material-symbols-outlined fs-4"> person </span>
    </Button>

    <Menu ref="menu" id="overlay_menu_user" :model="items" :popup="true" appendTo="div.nhealth-sidebar-layout-header" :style="{width: '238px'}">
      <template #start>
        <span class="d-flex align-items-center gap-1 px-2 pt-2 flex-wrap"> 
            <span class="font-medium text-xl font-semibold" :style="{wordWrap: 'break-word',  maxWidth: '-webkit-fill-available', paddingInline:'1.25rem'}">{{ authData.upn }}</span>
            <span class="font-medium text-xl font-semibold" :style="{fontSize: '.7rem', paddingInline:'1.25rem', paddingBlockStart:'.8rem' }">{{ authData.hospital_name }}</span>
        </span>
      </template>
    </Menu>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useUserStore } from "@/stores/user.store";
import { useRouter } from "vue-router";
import { parseJwt } from "@/utils/index";
import Menu from "primevue/menu";
import { useI18n } from 'vue-i18n'
const { t } = useI18n() 
const userStore = useUserStore();
const router = useRouter();

const authData = parseJwt(userStore.token.value);

const menu = ref<Menu>();

const items = computed(() =>[
  {
    label: t("menus.profile.myProfile"),
    icon: "pi pi-user",
    command: () => {
      void router.push({ name: "profile-info" });
    },
  },
  {
    label: t("menus.profile.myAddress"),
    icon: "pi pi-home",
    command: () => {
      void router.push({ name: "address-info" });
    },
  },
  {
    label: t("menus.profile.myHospital"),
    icon: "fa-regular fa-hospital", 
    command: () => {
      void router.push({ name: "hospital-info" });
    },
  },
  // {
  //   label: "Change Password",
  //   icon: "pi pi-ellipsis-h",
  //   command: () => {
  //     void router.push({ name: "change-password" });
  //   },
  // },
  {
    label: t("menus.profile.logout"),
    icon: "pi pi-sign-out",
    command: () => {
      userStore.token.value = null;
      void router.push({ name: 'login', query: {redirect: ''} })
    },
  },
])
</script>

<style lang="scss">
  div#overlay_menu_user{
      top: 50px !important;
      .p-menu-list{
        padding: 0.225rem;
      }  
  } 

  .p-menu .p-menuitem:not(.p-highlight):not(.p-disabled).p-focus > .p-menuitem-content {
    color: #4b5563;
    background: #ffffff;
  } 
 
</style>