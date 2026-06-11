<template>
  <span v-if="status === 'active'" style="background-color: rgb(219 219 219 / 0%); color: #000000">Active</span>
  <span v-if="status === 'inactive'" style="background-color: rgb(219 219 219 / 0%); color: #000000">Inactive</span>
  <!-- <span v-if="status === 'defactive'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Defactive</span>
  <span v-if="status === 'wait_decom'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Wait Decom</span>
  <span v-if="status === 'decommission'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Decommission</span>
  <span v-if="status === 'active_ready_to_sell'" style="background-color: #rgb(219 219 219 / 0%); color: #000000"> Active Ready to Sell </span>
  <span v-if="status === 'missing'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Missing</span>
  <span v-if="status === 'plan_to_replace'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Plan To Replace</span>
  <span v-if="status === 'demo'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Demo</span>
  <span v-if="status === 'ready_to_demo'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Ready To Demo</span>
  <span v-if="status === 'start_sell_service'" style="background-color: #rgb(219 219 219 / 0%); color: #000000">Start Sell Service</span> -->

  <span
    v-if="
      status !== 'active' &&
      // status !== 'defactive' &&
      // status !== 'wait_decom' &&
      // status !== 'decommission' &&
      // status !== 'active_ready_to_sell' &&
      // status !== 'missing' &&
      // status !== 'plan_to_replace' &&
      // status !== 'demo' &&
      // status !== 'ready_to_demo' &&
      // status !== 'start_sell_service' &&
      status !== 'inactive'
    "
    style="background-color: rgb(219 219 219 / 0%); color: #000000"
  >
    {{ status }}
  </span>
</template>

<script>
export default {
  props: {
    status: { type: String },
  },
};
</script>

<style></style>
