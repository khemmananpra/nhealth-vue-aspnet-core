<template>
  <div class="nhealth-tiered-layout d-flex flex-nowrap flex-column w-100 h-100vh" id="nhealth-layout-tiered-menu">
    <div class="nhealth-menu-header"></div>
    <div class="nhealth-menu-content">
      <div class="d-flex my-menu">
        <TieredMenu  
          class="nhealth-tieredmenu" 
          :model="(menu as any)" 
          :appendTo="appendTo"
          :baseZIndex="1"
          :popup="popup"
          ref="tiere"
        > 
          <template #item="{ item, hasSubmenu }">
            <template v-if="item.items && !item.to">
              <div class="p-panelmenu-header-action" tabindex="-1">
                <div v-if="mode !== 'side'">
                  <div class="d-inline-flex justify-content-start align-items-center w-100 nhealth-menu-link gap-3">
                    <div class="p-submenu-icon">
                      <span class="material-symbols-outlined"> arrow_back_ios </span>
                    </div>
                    <div class="d-inline-flex gap-2 align-items-center">
                      <span v-html="item.icon" v-if="!!item.icon"></span>
                      <span class="p-menuitem-text">{{ $t(`${item.label}`) }}</span>
                    </div>
                  </div>
                </div>
                <div v-else >
                  <div class="d-inline-flex justify-content-between align-items-center w-100 nhealth-menu-link"> 
                    <div class="d-inline-flex gap-2 align-items-center">
                      <span v-html="item.icon" v-if="!!item.icon"></span>
                      <span class="p-menuitem-text">{{ $t(`${item.label}`) }}</span>
                    </div>
                    <div class="p-submenu-icon">
                      <span class="material-symbols-outlined"> arrow_forward_ios </span>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <template v-else-if="item.to">
              <RouterLink :to="item.to">
                <div class="p-panelmenu-header-action">
                  <div class="p-menuitem-link nhealth-menu-link">
                    <div class="d-inline-flex gap-2 align-items-center justify-content-start">
                      <span v-html="item.icon" v-if="item.icon"></span>
                      <span class="p-menuitem-text" style='line-height:1.4rem;'>{{ $t(`${item.label}`) }}</span>
                    </div>
                  </div>
                </div>
              </RouterLink>
            </template>
          </template>
        </TieredMenu>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import TieredMenu from "primevue/tieredmenu";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useDevice } from "@/stores/device.store";
const props = defineProps({
  /** @type import('primevue/menuitem').MenuItem */
  menu: { type: Array, required: true },
  appendTo: { type: String, required: false, default:"body" },
  mode: { type: String, required: true, default:"side" },
  popup : { type: Boolean, default: false}
});
defineExpose({
  toggle, 
});
const router = useRouter();
const activeLink = ref<String | null>(null);
const tiere = ref<any>(null);
const device = useDevice(); 

function toggle(event:any){
  
  tiere.value?.toggle(event);
  tiere.value.$el.style.left = '0px';
  tiere.value.$el.style.top = '50%';
  tiere.value.$el.style.transform = 'translateY(-50%)';
};
</script>

<style lang="scss">
.nhealth-tiered-layout { 
  height: 100vh; 
}
.nhealth-tiered-layout {
  .nhealth-menu-header{
    height: var(--header-height);
  }
  .nhealth-menu-content{
    height: calc( 100vh - var(--header-height) );
    // overflow: auto;
    // overflow-x: hidden;
    // scrollbar-gutter: stable; 
    &::-webkit-scrollbar {
      width: 0.814rem;
    }
    &::-webkit-scrollbar-track {
      background: #f5f5f5;
    }
    &::-webkit-scrollbar-thumb {
      background-color: var(--gray-400);
    }
    &::-webkit-scrollbar-thumb:hover {
      background: var(--gray-500);
    } 

    .my-menu{
      padding-block: 1rem;
      padding-inline: .8rem .5rem;
    }
  }
  .p-tieredmenu.nhealth-tieredmenu {
    padding: 0.25rem 0;
    background: #ffffff00;
    color: #495057;
    border: 0px solid #dee2e6;
    border-radius: 8px;
    width: 100%;
    ul.p-tieredmenu-root-list {
      padding: 0px;
      margin: 0px;
      .p-menuitem.p-menuitem-active.p-highlight {
        >.p-menuitem-content{
          background: #edf9ff;
          background: linear-gradient(94.52deg, #1659A2 0%, rgba(22, 89, 255, 0.75) 100%); 
          border-color: #dee2e6;
          color: #edf9ff;

          box-shadow: none;
          // border-bottom-right-radius: 0;
          // border-bottom-left-radius: 0;
          border-radius: 8px;
          margin-bottom: 0;
          *{
            color: aliceblue !important;
          }          
        }
      }

      .p-menuitem-text, .material-symbols-outlined {
        color: #000 !important;
        font-weight: 600;
        font-size: clamp(11px, 0.9vw, 14px);
      }

      .p-menuitem-content {
        border-radius: 8px;
      }
    }

    .p-submenu-list{
      padding-block: .4rem;
      padding-inline: .4rem;
      border-radius: 8px;
    }

    .p-menuitem {
      .p-panelmenu-header-action {
        .nhealth-menu-link{
          padding: 0.75rem 1.25rem;
          user-select: none;
          border-radius: 8px;
        }
      }
    }
  }
}
 
</style>
