<template>
  <div style="overflow: auto">
    <div ref="tabRef" class="nhealth-tab label-tabs py-4">
      <div
        class="label-tab"
        v-for="status in tabs"
        :key="status.key"
        :class="{ 'label-tab-selected': selectedTab === status.key }"
        @click="(e) => onChangeTab(e, status.key)"
        ref="labelTabs" 
      > 
        <div v-html="status.label"></div>
        <div class="label-tab-border"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";

export default defineComponent({
  name: "NHealthTabs",
  props: {
    defaultSelectedTab: { type: String, default: undefined },
    tabs: { type: Array as PropType<{ key: string; label: string }[]>, required: true },
  },
  emits: [
    // (key: string) => void
    "change:tab",
  ],
  data() {
    return {
      selectedTab: this.defaultSelectedTab,
    };
  },
  mounted() {
    if (this.$refs.tabRef) {
      const labelTabs: HTMLElement[] = this.$refs.tabRef.querySelectorAll(".label-tab");
      for (const tab of labelTabs) {
        tab.style.width = `${tab.clientWidth + 20}px`;
      }
    }
  },
  methods: {
    onChangeTab(event: MouseEvent, key: string) {
      event.preventDefault();
      this.selectedTab = key;
      this.$emit("change:tab", key);
    },
  },
});
</script>

<style lang="scss" scoped>
.nhealth-tab.label-tabs {
  display: inline-flex;

  .label-tab {
    display: flex;
    flex-direction: column;
    margin: 0 8px;
    cursor: pointer;
    font-size: 16px;
    line-height: 24px;
    white-space: nowrap;

    &:nth-child(1) {
      margin-left: 0;
    }

    &.label-tab-selected {
      color: #222222;
      font-weight: 600;
    }

    .label-tab-border {
      display: inline-flex;
      width: 100%;
      height: 4px;
      background-color: #dbdbdb;
      border-radius: 8px;
    }
    &.label-tab-selected .label-tab-border {
      background-color: #1659a2;
    }
  }
}
</style>
