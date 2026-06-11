<template>
  <div class="d-flex align-items-center fs-3">
    <vue-navigation-bar :options="navbarOptions" />
  </div>
</template>

<script lang="ts">
import { routes } from "@/router";
// import brandImage from "/assets/n-health-logo.png";

export default {
  // emits: ['update:drawer'],
  name: "navigation-bar",
  components: {},
  watch: {
    currentPathTitle(val) {
      // console.log("currentPathTitle", val);
    },
    "$route.path"(val) {
      this.selectedItem = val;
      // console.log('route', val);

      this.getCurrentPathTitle();
    },
  },
  created() {},
  data() {
    return {
      navbarOptions: {
        elementId: "main-navbar",
        isUsingVueRouter: true,
        mobileBreakpoint: 756,
        // brandImagePath: "./",
        // brandImage,
        // brandImageAltText: "brand-image",
        collapseButtonOpenColor: "#661c23",
        collapseButtonCloseColor: "#661c23",
        // showBrandImageInMobilePopup: true,
        ariaLabelMainNav: "Main Navigation",
        tooltipAnimationType: "shift-away",
        tooltipPlacement: "bottom",
      },
      currentPathTitle: null,
    };
  },
  props: {},
  methods: {
    getCurrentPathTitle() {
      this.currentPathTitle = null;

      if (this.$route.matched.map((e) => e.path).includes(this.$route.path)) {
        this.currentPathTitle = this.$route.matched[1].meta?.title;
      }

      document.querySelectorAll(`.vnb__menu-options__option__link.router-link-active`).forEach((e) => {
        e.classList?.remove("router-link-active");
        e.classList?.remove("router-link-exact-active");
      });
      this.$nextTick(() => {
        document
          .querySelector(`.vnb__menu-options__option__link[aria-label=${this.currentPathTitle}]`)
          ?.classList?.add("router-link-active", "router-link-exact-active");
      });
    },
    linkTo(i, path) {
      this.selectedItem = path;
      setTimeout(() => {
        this.drawing = false;
        // this.$emit('update:drawer', false);
        this.$router.push({ path: path });
      }, 500);
    },
  },
  mounted() {
    //console.log(this.menu);
    this.$nextTick(() => {
      // console.log(this.menuOptionsLeft);
      // console.log(this.$route);
      this.navbarOptions.menuOptionsLeft = this.menuOptionsLeft;
      this.getCurrentPathTitle();
    });
  },
  beforeDestroy() {},
  computed: {
    menuOptionsLeft() {
      return routes[0].children
        ?.filter((e) => !!e?.meta?.title)
        .map((e) => {
          const subMenuOptions =
            e?.children
              ?.map((ee) => {
                const subMenuOptions =
                  ee?.children
                    ?.map((eee) => {
                      const subMenuOptions =
                        eee?.children
                          ?.map((eeee) => {
                            return {
                              type: "link",
                              arrowColor: "#659CC8",
                              path: `${e.path}/${ee.path}/${eee.path}/${eeee.path}`,
                              text: this.$t(`${eeee.meta?.title}`),
                              subText: "", // for any description
                              // iconLeft: `<i class='${eeee.meta?.icon}' />`,
                              hidden: eeee.meta?.hidden,
                              name: eeee.name,
                            };
                          })
                          .filter((el) => !el.hidden) || [];
                      return {
                        type: "link",
                        arrowColor: "#659CC8",
                        path: subMenuOptions.length > 0 ? `` : `${e.path}/${ee.path}/${eee.path}`,
                        text: this.$t(`${eee.meta?.title}`),
                        subText: "", // for any description
                        // iconLeft: `<i class='${eee.meta?.icon}' />`,
                        hidden: eee.meta?.hidden,
                        name: eee.name,
                        subMenuOptions,
                      };
                    })
                    .filter((el) => !el.hidden) || [];
                return {
                  type: "link",
                  arrowColor: "#659CC8",
                  path: subMenuOptions.length > 0 ? `` : `${e.path}/${ee.path}`,
                  text: this.$t(`${ee.meta?.title}`),
                  subText: "", // for any description
                  // iconLeft: `<i class='${ee.meta?.icon}' />`,
                  hidden: ee.meta?.hidden,
                  name: ee.name,
                  subMenuOptions,
                };
              })
              .filter((el) => !el.hidden) || [];
          return {
            type: "link",
            arrowColor: "#659CC8",
            path: subMenuOptions.length > 0 ? `` : e.path,
            text: this.$t(`${e.meta?.title}`),
            subText: "", // for any description
            // iconLeft: `<i class='${e.meta?.icon}' />`,
            hidden: e.meta?.hidden,
            name: e.name,
            subMenuOptions,
          };
        })
        .filter((el) => !el.hidden);
    },
  },
};
</script>
<style>
.vnb__brand-image-wrapper {
  display: none;
}
</style>
