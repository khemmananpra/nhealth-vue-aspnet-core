<template>
  <PanelMenu class="nhealth-panelmenu" 
    :model="(menuList as any)"
    v-if="menuList.length > 0"
  > 
    <!-- 
  v-model:expanded-keys="expandedKeys"
    @update:expanded-keys="handleUpdateMenu"
    @panel-close="hanblePanelClose"
    @panel-open="hanblePanelOpen" -->
    <template #item="{ item, hasSubmenu }">
      <template v-if="!!item.title">
        <div class="p-panelmenu-header-action" tabindex="-1" style="cursor: default;">
          <div class="d-inline-flex justify-content-between align-items-center w-100">
            <div class="d-inline-flex gap-2 align-items-center">
              <span class="p-menuitem-text fw-bold text-decoration-underlines" style="color: #141414 !important;">{{ $t(`${item.title}`) }}</span>
            </div> 
          </div>
        </div>
      </template>
      <template v-else-if="item.items && !hasSubmenu">
        <div class="p-panelmenu-header-action" tabindex="-1">
          <div class="d-inline-flex justify-content-between align-items-center w-100 nhealth-menu-link">
            <div class="d-inline-flex gap-2 align-items-center">
              <span v-html="item.icon" v-if="!!item.icon"></span>
              <span class="p-menuitem-text">{{ $t(`${item.label}`) }}</span>
            </div>
            <div class="p-submenu-icon"></div>
          </div>
        </div>
      </template>
      <template v-else-if="item.items && hasSubmenu">
        <div class="p-panelmenu-header-action p-panelmenu-header-submenu" tabindex="1">
          <div class="d-inline-flex justify-content-between align-items-center gap-2 w-100 menusub-content-header nhealth-menu-link">
            <div class="d-flex flex-nowrap gap-2 align-items-center justify-content-start">
              <span v-html="item.icon" v-if="!!item.icon"></span>
              <span class="p-menuitem-text fw-bold">{{ $t(`${item.label}`) }}</span> 
            </div>
            <div class="p-submenu-icon"></div>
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
  </PanelMenu>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
// import { useRouter } from "vue-router";
const props = defineProps({
  /** @type import('primevue/menuitem').MenuItem */
  menu: { type: Array, required: true },
});

// const router = useRouter();
// const activeLink = ref<String | null>(null);
const expandedKeys = ref<Object>({});


const menuList = computed<any>(() => {
  const m = props.menu;

  return m;
});
onMounted(async () => {
  // console.log( menuList.value );
//   activeLink.value = router.currentRoute.value.name as String; 
//   props.menu?.forEach( (element:any ) => { 
//     const { items } = element;
//     // const im = extractItems(items); 
//     extractItems(items, element.key, activeLink.value);
//     // if(!!items_acctive){
//       // expandedKeys.value = {...expandedKeys.value, [element.key]: (false || !!items_acctive) } 
//     // }

//     // console.log(element.key, items_acctive)
//   });


//   console.log( expandedKeys.value )
});

function handleUpdateMenu(v:any){
  console.log( v );
}

function hanblePanelOpen( e:any ){ 
  const { item } = e; 
  console.log( item );
  Object.keys( expandedKeys.value ).forEach( elm => {  
    expandedKeys.value[elm] = (item?.key === elm);
  });
}

function hanblePanelClose( e:any ){
  const { item } = e;  
  Object.keys( expandedKeys.value ).forEach( elm => {  
    expandedKeys.value[elm] = false;
  });
}

function extractItems(menu: any, root:any, key: any) {
  let result:boolean = false; 
  for( const element of menu){ 
    const { items } = element; 
    
    const items_acctive = items?.find( (im:any) => im.key === key);
    // if( !!items_acctive ){
    expandedKeys.value = {...expandedKeys.value, [root]: !!items_acctive }
    // expandedKeys.value = {...expandedKeys.value, [element.key]: !!items_acctive }
    // } 
    result = items_acctive;
    if (!!items) {
      console.log( root, element.key, items );
      result = extractItems(items, element.key, key);
    } else {
      expandedKeys.value = {...expandedKeys.value, [element.key]: !!items_acctive }
    }
  } 
  return result;
}
 
</script>

<style lang="scss">
.nhealth-panelmenu.p-panelmenu {
  .p-panelmenu-header:not(.p-disabled).p-highlight .p-panelmenu-header-content {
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

  .p-panelmenu-content {
    border: 0;
    background: unset;
    .p-submenu-list, .p-panelmenu-root-list{
      padding-block: 0.225rem;
      padding-inline: 0.225rem 0px;
    }
  }
  //.p-menuitem-text,
  //.p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link .p-menuitem-text {
  //  color: rgba(22, 89, 162, 0.5);
  //}

  .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-panelmenu-header-action {
    // padding: 0.75rem 8px 0.75rem 0px;
    padding-block: 0.45rem;
    padding-inline-start: 2.45rem;
  }

  .p-panelmenu-header {
    .p-panelmenu-header-content {
      background: inherit;
      border: 0;
      box-shadow: none;
      .p-panelmenu-header-action {
        padding-block: .85rem;
        padding-inline: .65rem;
        font-weight: 700;
      }
    }

    &[aria-expanded="false"] .p-submenu-icon,
    &:not([aria-expanded]) .p-submenu-icon{
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f078";
      }
    }

    &[aria-expanded="true"] .p-submenu-icon{
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f077";
      }
    }
      
  }

  [aria-expanded="true"]>.p-menuitem-content>.p-panelmenu-header-submenu {
    background: #edf9ff;
    background: linear-gradient(94.52deg, #1659A2 0%, rgba(22, 89, 255, 0.75) 100%); 
    border-color: #dee2e6;
    color: #edf9ff;

    box-shadow: none;
    // border-bottom-right-radius: 0;
    // border-bottom-left-radius: 0;
    border-radius: 8px;
    margin-bottom: 0;
    *, *:hover{
      color: aliceblue !important;
    }
  } 

  .nhealth-submenu {
    // padding-block: 0.45rem;
    // padding-inline: 1.25rem 0px;
    .p-toggleable-content {
      // background-color: red;
      padding-inline: 0.45rem;
    }
    >.p-toggleable-content{
      .p-panelmenu-header-action {
        // padding-block: .85rem;
        padding-inline: 1.15rem; 
      }
    }

    &[aria-expanded="false"] .p-submenu-icon {
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f078";
      }
    }

    &[aria-expanded="true"] .p-submenu-icon {
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f077";
      }
    } 

    [aria-expanded="false"] .p-submenu-icon {
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f078";
        font-size: clamp(9px, 0.9vw, 11px);
      } 
    }

    [aria-expanded="true"] .p-submenu-icon { 
      &:before {
        font-family: "Font Awesome 5 Free", serif;
        font-weight: 900;
        content: "\f077";
        font-size: clamp(9px, 0.9vw, 11px);
      }
    }  
  }  
}

.nhealth-sidebar .p-panelmenu [aria-expanded="true"]>.p-menuitem-content:hover>.p-panelmenu-header-submenu .nhealth-menu-link *{
  color: aliceblue !important;
}

.nhealth-sidebar .p-panelmenu .p-menuitem-content:hover .p-panelmenu-header-submenu .nhealth-menu-link *{
  color: #000 !important;
}

.p-panelmenu-header-submenu{
  // padding-block: 0px !important;
  padding-block: 0.45rem;
  padding-inline: 0px 1.15rem;
  // .menusub-content-header{
  //   padding-block: 0.45rem;
  // }
}

// .nhealth-submenu ul.p-submenu-list .p-panelmenu .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link{
//   padding-inline-start: 1.55rem;
// }


 
</style>
