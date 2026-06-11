<template>
  <div>
    <router-view
      v-slot="{ Component }"
      :formBody="formObject"
      @back="onBack($event)"
      @showDetail="onDetail($event)"
      @complete="complete"
    >
      <!-- <keep-alive> -->
      <component :is="Component" />
      <!-- </keep-alive> -->
    </router-view>
  </div>
</template>

<script lang="ts">
import { AssetItemsFormbody, AssetItemsFormbodyDefault } from "@/model/AssetModel";
import { reactive } from "vue";
export default {
  setup() {
    const formObject: AssetItemsFormbody = reactive({} as AssetItemsFormbody);
    return { formObject };
  },
  data() {},
  methods: {
    onDetail(e: AssetItemsFormbody) { 
      Object.assign(this.formObject, e);
      this.$router.push("asset-detail");
    },
    onBack(e: AssetItemsFormbody) {
      Object.assign(this.formObject, e);
      this.$router.push("asset-list");
    },
    nextPage(e) {},
    complete(e) {},
  },
};
</script>

<style lang="scss">
/* width */
.p-dropdown-items-wrapper::-webkit-scrollbar {
  width: 6px;
}
/* Track */
.p-dropdown-items-wrapper::-webkit-scrollbar-track {
  background: #f1f1f1;
}
/* Handle */
.p-dropdown-items-wrapper::-webkit-scrollbar-thumb {
  background: #e6e6e6;
}
/* Handle on hover */
.p-dropdown-items-wrapper::-webkit-scrollbar-thumb:hover {
  background: #8b8b8b;
}
</style>
