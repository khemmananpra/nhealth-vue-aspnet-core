<template>
  <Tag v-if="prepareStatus.includes(status) && !lessor" class="fw-bold" style="background-color: #d6edff; color: #004680"> Prepare for Delivery </Tag>
  <Tag v-if="status === 'ready_to_ship' && lessor" class="fw-bold" style="background-color: #d6edff; color: #004680"> Prepare for Delivery </Tag>
  <Tag v-if="status === 'waiting_approve' && lessor" class="fw-bold" style="background-color: #d6edff; color: #004680"> Waiting Approve </Tag>
  <Tag v-if="status === 'pre_transit' && lessor" class="fw-bold" style="background-color: #d6edff; color: #004680"> Pre Transit </Tag>
  <Tag v-if="status === 'out_for_delivery'" class="fw-bold" style="background-color: #fdf5e8; color: #995a08"> Out for Delivery </Tag>
  <Tag v-if="status === 'on_hold'" class="fw-bold" style="background-color: #fce8eb; color: #9f132a"> On Hold </Tag>
  <Tag v-if="status === 'received'" class="fw-bold" style="background-color: #d6edff; color: #004680"> Received </Tag>
  <Tag v-if="status === 'to_return'" class="fw-bold" style="background-color: #fdf5e8; color: #995a08"> To Return </Tag>
  <Tag v-if="status === 'completed'" class="fw-bold" style="background-color: #ebfef9; color: #008055"> Completed </Tag>

  <Tag
    v-if="
      status !== 'ready_to_ship' &&
      status !== 'pre_transit' &&
      status !== 'waiting_approve' &&
      status !== 'out_for_delivery' &&
      status !== 'on_hold' &&
      status !== 'received' &&
      status !== 'to_return' &&
      status !== 'completed'
    "
    class="fw-bold text-capitalize"
    style="background-color: #dbdbdb; color: #000000"
  >
    {{ status }}
  </Tag>
</template>

<script>
export default {
  setup(){
    const prepareStatus = ['ready_to_ship', 'pre_transit', 'waiting_approve'];

    return { prepareStatus }
  },
  props: {
    status: { type: String },
    lessor: { type: Boolean, default: false}
  },
};
</script>

<style></style>
