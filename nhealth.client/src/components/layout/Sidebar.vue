<template>
  <div>
    <Button icon="pi pi-bars" class="p-button-rounded p-button-info p-button-lg p-button-text no-shadow" @click="setDrawer" />

    <Sidebar v-model:visible="drawing" style="width: 320px">
      <!--  -->
      <SidebarMenu
        :menu="menu"
        v-model:collapsed="collapsed"
        theme="white-theme"
        :showOneChild="true"
        :width="'320px'"
        :hideToggle="true"
        @item-click="onItemClick"
      >
        <template v-slot:header>
          <div class="my-2 ms-3 d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center">
              <Image v-show="!collapsed" imageStyle="height: 34px; margin: 4px 4px auto;" src="/assets/n-health-logo.png" width="" height="80" />
              <!-- <span class="ms-2 pt-4 h5 text-uppercase text-secondary" style="margin: 0 auto"> EAM </span> -->
            </div>
            <Button
              icon="pi pi-angle-left"
              class="p-button-rounded p-button-info p-button-lg p-button-text no-shadow me-2 text-dark"
              @click="setDrawer"
            />
          </div>
          <Divider class="my-2" />
        </template>
        <template v-slot:footer></template>
      </SidebarMenu>
    </Sidebar>
  </div>
</template>

<script lang="ts">
import { routes } from "@/router";

export default {
  // emits: ['update:drawer'],
  components: {},
  watch: {
    drawing(val) {
      // this.$emit('update:drawer', val);
      this.drawing = val;
      this.collapsed = !val;
    },
    selectedItem(val) {
      // console.log('selectedItem', val);
    },
    selectedGroup(val) {
      // console.log('selectedGroup', val);
    },
    "$route.path"(val) {
      this.selectedItem = val;
      // console.log('route', val);
    },
  },
  created() {},
  data() {
    return {
      drawing: false,
      collapsed: false,
      selectedGroup: null,
      selectedItem: null,
    };
  },
  props: {
    sidebarbg: String,
    // drawer: Boolean,
  },
  methods: {
    onItemClick(event, item) {
      if (item?.href !== "")
        setTimeout(() => {
          this.drawing = false;
          // this.$emit('update:drawer', false);
        }, 500);
    },
    checkActive(path, group) {
      if (this.selectedItem === path) {
        this.selectedGroup = group;
      }
      return this.selectedItem === path;
    },
    linkTo(i, path) {
      this.selectedItem = path;
      setTimeout(() => {
        this.drawing = false;
        // this.$emit('update:drawer', false);
        this.$router.push({ path: path });
      }, 500);
    },
    setSelectedGroup(group) {
      if (this.selectedGroup !== group) this.selectedGroup = group;
      else this.selectedGroup = null;
    },
    setDrawer(e) {
      setTimeout(() => {
        this.drawing = !this.drawing;
      }, 200);
    },
    bindingValue(val) {
      this.drawing = val;
    },
  },
  mounted() {
    //console.log(this.menu);
  },
  beforeDestroy() {},
  computed: {
    menu() {
      return routes[0].children
        ?.filter((e) => !!e?.meta?.title)
        .map((e) => {
          const child =
            e?.children
              ?.map((ee) => {
                const child =
                  ee?.children
                    ?.map((eee) => {
                      const child =
                        eee?.children
                          ?.map((eeee) => {
                            return {
                              href: `${e.path}/${ee.path}/${eee.path}/${eeee.path}`,
                              title: this.$t(`${eeee.meta?.title}`),
                              icon: eeee.meta?.icon,
                              hidden: eeee.meta?.hidden,
                              name: eeee.name,
                            };
                          })
                          .filter((el) => !el.hidden) || [];
                      return {
                        href: child.length > 0 ? `` : `${e.path}/${ee.path}/${eee.path}`,
                        title: this.$t(`${eee.meta?.title}`),
                        icon: eee.meta?.icon,
                        hidden: eee.meta?.hidden,
                        name: eee.name,
                        child,
                      };
                    })
                    .filter((el) => !el.hidden) || [];
                return {
                  href: child.length > 0 ? `` : `${e.path}/${ee.path}`,
                  title: this.$t(`${ee.meta?.title}`),
                  icon: ee.meta?.icon,
                  hidden: ee.meta?.hidden,
                  name: ee.name,
                  child,
                };
              })
              .filter((el) => !el.hidden) || [];
          return {
            href: child.length > 0 ? `` : e.path,
            title: this.$t(`${e.meta?.title}`),
            icon: e.meta?.icon,
            hidden: e.meta?.hidden,
            name: e.name,
            child,
          };
        })
        .filter((el) => !el.hidden);
    },
  },
};
</script>
<style>
.v-sidebar-menu {
  /* background-color: #065668; */
}
</style>
