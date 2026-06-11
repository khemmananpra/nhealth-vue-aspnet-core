<template>
  <div class="nhealth-sidebar-layout min-vw-100 min-vh-100" id="nhealth-sidebar-layout">
    <div ref="headerRef" class="nhealth-sidebar-layout-header sticky" :key="routeKey">
      <slot name="header" />
    </div>
    <div ref="contentRef" class="position-relative d-flex flex-column w-100 h-100">
      <Sidebar
        :class="`nhealth-sidebar ${roleClass}`"
        :visible="sidebarVisible"
        :modal="device.isMobile.value"
        :show-close-icon="device.isMobile.value"
        :auto-z-index="device.isMobile.value"
        :base-z-index="3"
        @update:model-value="onSidebarUpdateVisible"
        id="parent-side"
        appendTo="#nhealth-sidebar-layout"
        style="z-index: 3;"
      >
        <div style="padding-top: 21px;">
          <MyPanelMenu :menu="menu" />
        </div>
        <!-- <template #container> 
            <MyTiereMenu :menu="menu" append-to="self"  /> 
        </template> -->
      </Sidebar>

      <div ref="pageContentRef" class="nhealth-content overflow-hidden w-100" :style="{ 
          paddingLeft: initialPaddingLeft, 
          transition: 'padding-left 0.1s linear'
        }">
        <div
          :class="[role === 'lessor' ? 'd-flex flex-grow-1 position-relative' : '']"
          :style="[role === 'lessor' ? 'min-height: calc(100vh - 150px)' : '']"
        >
          <RouterView />
        </div>
        <div v-if="role === 'lessor'">
          <NHealthFooter />
        </div>
      </div>

      <div class="nhealth-sidebar-layout-footer" v-if="!(role === 'lessor')">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import MyPanelMenu from "@/components/content/MyPanelMenu.vue";
import MyTiereMenu from "../content/MyTiereMenu.vue";
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import { useAppStore } from "@/stores/app.store";
import { useDevice } from "@/stores/device.store";
import { random } from "@/utils";
import { useWindowSize, watchDebounced } from "@vueuse/core";
import { computed, nextTick, onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const device = useDevice();
const appStore = useAppStore();
const { width, height } = useWindowSize();

const props = defineProps({
  /** @type import('primevue/menuitem').MenuItem */
  menu: { type: Array, required: true },
  hiddenSidebar: { type: Boolean, default: false },
  role: { type: String, default: "lessor" },
});

const initialPaddingLeft = ref("240px");
const routeKey = ref(random());
const headerRef = ref<HTMLDivElement | null>(null);
const contentRef = ref<HTMLDivElement | null>(null);
const pageContentRef = ref<HTMLDivElement | null>(null);
const sidebarVisible = computed(() => showSidebar.value);
const showSidebar = computed(() => {
  if (props.hiddenSidebar || route.meta.hidden_sidebar === true) {
    return false;
  } else {
    return appStore.showSidebar.value;
  }
});

function onSidebarUpdateVisible(value: boolean) {
  // debugger;
  appStore.sidebarVisible.value = value;
}

const roleClass = computed(() => {
  return `${props.role}-sidebar`;
});

onMounted(() => {
  updateContentMargin();
});

watchDebounced(route, onRouteChange, { debounce: 100 });
watchDebounced(width, updateContentMargin, { debounce: 50 });
watchDebounced(() => appStore.sidebarVisible.value && !device.isMobile.value, updatePageContentPadding, { debounce: 12 });

function updateContentMargin() {
  if (props.hiddenSidebar || route.meta.hidden_sidebar) {
    initialPaddingLeft.value = "0px";
  } else {
    initialPaddingLeft.value = !appStore.sidebarVisible.value || device.isMobile.value ? "0px" : "240px";
  }

  if (headerRef.value != null && contentRef.value != null) {
    const bounding = headerRef.value.getBoundingClientRect();
    contentRef.value.style.marginTop = `${bounding.height}px`;
  }
}

function updatePageContentPadding(visible: boolean) {
  if (!props.hiddenSidebar && pageContentRef.value) {
    const timeDelay = 0;
    if (visible) {
      // let paddingLeft = Number.parseInt(pageContentRef.value.style.paddingLeft);
      setTimeout(() => {
        const fullLayoutElements = pageContentRef.value?.querySelectorAll(".full-layout") as any; 
        pageContentRef.value!.style.paddingLeft = fullLayoutElements?.length > 0 || !props.hiddenSidebar ? `240px` : `0px`;
      }, timeDelay);
      // let interval = setInterval(() => {
      //   if (paddingLeft >= 240) {
      //     pageContentRef.value.style.paddingLeft = `240px`
      //     clearInterval(interval);
      //   }else{
      //     paddingLeft += sizeInterval;
      //     pageContentRef.value.style.paddingLeft = `${paddingLeft}px`
      //   }
      // }, 1)
    } else {
      // collapsed
      // let paddingLeft = Number.parseInt(pageContentRef.value.style.paddingLeft);
      setTimeout(() => {
        pageContentRef.value!.style.paddingLeft = `0px`;
      }, timeDelay);
      // let interval = setInterval(() => {

      //   if (paddingLeft <= 0) {
      //     pageContentRef.value.style.paddingLeft = `0px`
      //     clearInterval(interval);
      //   }else{
      //     paddingLeft -= 100;
      //     pageContentRef.value.style.paddingLeft = `${paddingLeft}px`
      //   }
      // }, 1)
    }
  } else {
  }
}

function onRouteChange() {
  scrollToTop();
  updateContentMargin();
  routeKey.value = random();
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
</script>

<style lang="scss">
// .nhealth-sidebar.renter-sidebar .p-panelmenu .p-panelmenu-header:not(.p-disabled).p-highlight .p-panelmenu-header-content {
//   background: transparent;
//   border-color: transparent;
// }

.nhealth-sidebar.lessor-sidebar {
  background-color: #f5f5f5;
  // background-color: #F0F9FF;
}

.nhealth-sidebar.renter-sidebar {
  // background-color: var(--secondary-color-light-1);
  background-color: #f0f9ff;
}

.nhealth-sidebar {
  .p-panelmenu .p-panelmenu-header-action {
    color: #000;
  }

  .p-panelmenu {
    .nhealth-menu-link * {
      color: #000 !important;
    }

    .p-menuitem-content {
      &:hover {
        .nhealth-menu-link * {
          color: var(--primary-color-hover) !important;
        }
      }
    }

    a.router-link-exact-active {
      .nhealth-menu-link * {
        color: var(--primary-color) !important;
      }
    }
  }
}

.nhealth-sidebar {
  width: 240px !important;
  // box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);

  .p-sidebar-content {
    padding-block: 1.25rem;
    padding-inline: 0px; 
    .nhealth-panelmenu{
      padding-inline: .5rem .45rem; 
    }
  }
}

.nhealth-sidebar-layout {
  overflow: hidden !important;

  .nhealth-sidebar-layout-header {
    z-index: 2099;

    &.sticky {
      position: fixed;
      top: 0;
      width: 100%;
    }
  }

  .nhealth-content {
    display: flex;
    flex-direction: column;
    // min-height: calc(100vh - 56px - 150px);
    // min-height: calc(100vh - 56px);
    min-height: calc(100vh - 18rem);
    width: 100%;

    .p-component {
      font-family: var(--font-family);
      font-size: clamp(10px, 0.9vw, 14px);
      font-weight: normal;
    }
    .p-inputtext {
      font-size: clamp(10px, 0.9vw, 14px);
    }
  }
  .nhealth-sidebar-layout-footer {
    z-index: 99;
  }
}
</style>
