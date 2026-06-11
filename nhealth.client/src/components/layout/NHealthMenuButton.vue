<template>
  <Button
    class="p-button-icon-only p-button-rounded position-relative"
    @click="toggleMenu"
    aria-haspopup="true"
    :aria-controls="id"
  >
    <span class="material-symbols-outlined fs-4">{{iconName}}</span> 

  </Button>
  <!-- <OverlayPanel ref="op"> -->
  <!-- <Menu ref="menu" class="nhealth-menu-button" :popup="true" appendTo="div.nhealth-sidebar-layout-header"  tabindex="2" :style="{width: '238px'}" > -->
  <OverlayPanel ref="menu" :class="`nhealth-menu-button ${device.isMobile.value ? 'nhealth-menu-button-mobile' : ''}`" :popup="true" appendTo="div.nhealth-sidebar-layout-header"  tabindex="2" :style="{width: '238px'}" :dismissable="true" >
    <template #default>
      <MyPanelMenu  ref="panel" :menu="menuItems" :id="id" />
      <!-- <div class="tierebutton-menu" v-if="!device.isMobile.value">
        <MyTiereMenu ref="panel" :menu="menuItems" :id="id" mode="button" />
      </div>
      <template v-else>
        <MyPanelMenu ref="panel" :menu="menuItems" :id="id" />
      </template> -->
    </template> 
  </OverlayPanel>
</template>

<script lang="ts">
import Menu from "primevue/menu";
import { computed, defineComponent, onBeforeMount, ref } from "vue";
import MyPanelMenu from "@/components/content/MyPanelMenu.vue";
import MyTiereMenu from "../content/MyTiereMenu.vue";
import { useDevice } from "@/stores/device.store"; 
import { useRoute } from "vue-router";
export default defineComponent({
  props: {
    iconName: { type: String, required: true },
    /** @type import('primevue/menuitem').MenuItem */
    menuItems: { type: Array, required: true },
  },
  setup:(props)=>{
    const menu = ref<Menu>();
    const panel = ref<any>(null);
    const activeLink = ref<any>(null);
    const expandedKeys = ref<any>([]);
    const device = useDevice();
    const route = useRoute();
    onBeforeMount(async () => {
      activeLink.value = route.name;

      props.menuItems?.forEach( (element:any) => { 
        const { items } = element;
        const items_acctive = items.find( im => im.key === activeLink);
        expandedKeys.value = {...expandedKeys.value, [element.key]: (false || !!items_acctive) }
      });

      // console.log( props.menuItems );
    });

    const toggleMenu = (event) => {
      menu.value?.toggle(event);
      // panel.value.toggle(event);
      // panel.value.current.style.left = '0px';
      // panel.value.current.style.top = '50%';
      // panel.value.current.style.transform = 'translateY(-50%)';
    };

    return {menu, panel, toggleMenu, device, expandedKeys, activeLink}
  },
  components:{
    MyPanelMenu,
    MyTiereMenu
  },
  name: "NHealthMenuButton",
  // async mounted(){ 
  //   //this.activeLink = this.$route.name;
  //   // this.menuItems?.forEach( element => { 
  //   //   const { items } = element;
  //   //   const items_acctive = items.find( im => im.key === this.activeLink);
  //   //   this.expandedKeys = {...this.expandedKeys, [element.key]: (false || !!items_acctive) }
  //   // });
  // },
  data() {
    return {
      id: `${this.iconName}_${new Date().getTime()}`, 
    }
  }, 
  methods: {
    hanblePanelOpen( e:any ){
      const { item } = e;
      Object.keys( this.expandedKeys ).forEach( elm => { 
        this.expandedKeys[elm] = item?.key === elm;
      }) 
    },
  }
});
</script>

<style lang="scss">

.nhealth-menu-button { 
  top:50px !important;
  padding-inline: 3px;
  padding-block: 6px;
  .p-menuitem-link:hover {
    color: var(--primary-color-hover);
  }

  .router-link-active.p-menuitem-link * {
      color: var(--primary-color) !important;
  }

  .p-overlaypanel-content{
    padding: 0.225rem;
    position: relative;
    max-height: 80vh;
    overflow: auto;  
    scrollbar-gutter: stable;
    &::-webkit-scrollbar {
      width: 0.214rem;
    }
  
    &::-webkit-scrollbar-track { 
      background: #fff; 
    }
    
    &::-webkit-scrollbar-thumb {
      background-color: var(--primary-color);
    }
  
    &::-webkit-scrollbar-thumb:hover {
      background: var(--primary-color-hover); 
    }
  }
  
  a.router-link-exact-active {
    // color: #4b5563;
    background: #e5e7eb;
    .p-menuitem-text{
      color: var(--primary-color) !important;
    }
  }

  // .p-panelmenu .p-panelmenu-header .p-panelmenu-header-content .p-panelmenu-header-action {
  //   padding: 0.75rem;
  //   font-weight: 700;
  // }

  .p-panelmenu-content .p-submenu-list.p-panelmenu-root-list {
    margin-bottom: 0;
  }

  // .nhealth-panelmenu.p-panelmenu .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link {
  //   padding-left: 2.25rem;
  // }

  .menu-text-link .p-menuitem-text {
    cursor: pointer;
  }
  .menu-text-link .p-menuitem-text:hover {
    color: var(--primary-color-hover) !important;
  }
}

.nhealth-menu-button.p-overlaypanel:after, 
.nhealth-menu-button.p-overlaypanel:before { 
  content: unset; 
}
.nhealth-menu-button.p-overlaypanel .p-overlaypanel-content {
  padding: .75rem;
}

.active-link {
  color: var(--primary-color) !important;
}

.tierebutton-menu {
  .nhealth-tiered-layout {
    height: 100% !important;
    position: relative;
    .nhealth-menu-header{
      height: 0px;
    }
    .nhealth-menu-content {
      height: 100% !important;
      .my-menu {
        padding: .225rem;
      }
      .p-menuitem-active{
        position: relative;
        ul.p-submenu-list{
          left: 0; /* Position it on the left */
          top: 0; /* Position it vertically centered */
          transform: translateX( calc(-100% - 5px) ); /* Adjust for centering */
        }
      }
    }
  }
  .p-tieredmenu {
    .p-tieredmenu-root-list {
      padding: 0px;
      position: relative; 
    }
  }
} 

.nhealth-menu-button-mobile{
  .p-overlaypanel-content{
    padding: 0.225rem;
    position: relative;
    max-height: 80vh;
    overflow: auto;
    scrollbar-gutter: stable;
  }
}
</style>