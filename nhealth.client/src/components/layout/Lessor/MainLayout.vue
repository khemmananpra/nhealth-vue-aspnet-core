<template>
  <NHealthSidebarLayout :menu="menu">
    <template #header>
      <LessorHeader />
    </template>
    <template #footer>
      <!-- <NHealthFooter /> -->
    </template>
  </NHealthSidebarLayout>
</template>

<script lang="ts">
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import { defineComponent } from "vue";
import LessorHeader from "@/components/layout/Lessor/LessorHeader.vue";
import { menus } from "@/components/layout/Lessor/lessor.menu";
import NHealthSidebarLayout from "@/components/layout/NHealthSidebarLayout.vue";

export default defineComponent({
  name: "LessorMainLayout",
  components: { NHealthFooter, NHealthSidebarLayout, LessorHeader },
  data() {
    return {
      menu: menus
    }
  }
});
</script>

<style lang="scss">
.lessor-sidebar {
  // background: #f5f5f5;
  background: #F0F9FF;

  .p-panelmenu {

    .p-panelmenu-header {
      &:not(.p-disabled):focus .p-panelmenu-header-content {
        box-shadow: none;
      }

      .p-panelmenu-header-content {
        background: inherit;
        border: 0;
      }

      // &[aria-expanded="false"] .p-submenu-icon {
      //   &:before {
      //     font-family: "Font Awesome 5 Free", serif;
      //     font-weight: 900;
      //     content: '\f078';
      //   }
      // }

      // &[aria-expanded="true"] .p-submenu-icon {
      //   &:before {
      //     font-family: "Font Awesome 5 Free", serif;
      //     font-weight: 900;
      //     content: '\f077';
      //   }
      // }
    }

    .p-panelmenu-content {
      border: 0;
      background: #f5f5f5;
      color: #86a7cc;
    }

  }

  // .p-panelmenu .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link {
  //   padding: 0.45rem 0px;
  //   padding-inline-start: 2.45rem;
  // }

  // .p-panelmenu .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link {
  //   padding: 0.45rem 0px;
  //   padding-inline-start: 2.45rem;
  // }

  ul.p-submenu-list{
    margin-bottom: 0px;
  }
}

.lessor-sidebar .p-menuitem-text,
.lessor-sidebar .material-symbols-outlined,
a.router-link-exact-active.nhealth-menu-link {
  color: #1659A280 !important;
}
</style>