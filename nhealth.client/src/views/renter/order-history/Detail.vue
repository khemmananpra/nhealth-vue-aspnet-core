<template>
  <NHealthPage :title="$t('order.detail')" :on-load="onLoad">
    <div class="row">
      <div class="col d-inline-flex gap-2 align-items-center">
        <router-link :to="{ name: 'renter-order-history' }">
          <span class="text-muted">{{ $t("order.history") }}</span></router-link
        >

        <span class="pi pi-angle-right"></span>
        <span class="text-dark fw-bold">{{ formValue.order_id }}</span>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <!-- order id -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("order.id") }}</p>
                  <p>{{ formValue.order_id }}</p>
                </div>
                <!-- order date -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("order.date") }}</p>

                  <p v-dateFormat="formValue?.created_date"></p>
                </div>
                <!-- delivery date -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("order.delivery.date") }}</p>
                  <p v-dateFormat="formValue.delivered_date"></p>
                </div>
                <!-- last update date -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("order.last.update") }}</p>
                  <p v-dateFormat="formValue.updated_date"></p>
                </div>
                <!-- status -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("general.status") }}</p>
                  <product-status :status="formValue.status" />
                </div>
                <!-- Action -->
                <div class="col-6 col-md-2">
                  <p class="fw-bold mb-1">{{ $t("general.action") }}</p>
                  <Button
                    severity="secondary"
                    outlined
                    size="small"
                    :disabled="['canceled','received','out_for_delivery'].includes(formValue?.status || '')"
                    :label="$t('general.cancel.order')"
                    @click.prevent="onCancelOrder()"
                  />
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #title>
            <h5 class="fw-bold text-dark mb-3">{{ $t("order.product.in.order") }}</h5>
          </template>
          <template #content>
            <product-order-view :merchants="formValue.merchants" :seeInvoiceFn="onSeeInvoice" />
          </template>
        </Card>
      </div>
    </div>
    <div class="row pt-2">
      <div class="col d-flex justify-content-end gap-3">
        <Button severity="secondary" outlined :label="$t('general.back')" @click.prevent="onClickBack" />
      </div>
    </div>
  </NHealthPage>
  <Dialog id="modalConfirmCancel" header="Select Cancellation Reason" v-model:visible="visible" modal class="" :style="{ width: `'45vw'}` }">
    <div class="row">
      <!-- <div class="toast-badge p-2 flex flex-column gap-3">
        <p class="mb-0">
          <span class="material-symbols-outlined mt-2 me-1 text-warning"> </span>
          Please select a cancellation reason .Please take note that this will cancel all items in the order and action cannot be undone
        </p>
      </div> -->
      <div class="col-12 flex flex-column gap-3">
        <div v-for="option of orderCancelOption" :key="option.code" class="flex align-items-center mt-2">
          <RadioButton v-model="selectedOrderOption" :inputId="option.code" name="option" :value="option.name" :onclick="onSelect" />
          <label :for="option.key"> &nbsp; {{ option.name }}</label>
        </div>
      </div>
      <div class="col-2 mt-2">
        <div class="flex align-items-center">
          <RadioButton v-model="selectedOrderOption" :onclick="onSelect" name="reason" value="reason" />
          <label for="reason" class="ml-2"> &nbsp; {{ $t("general.reason") }} </label>
        </div>
      </div>
      <div class="col-10 mt-2">
        <Textarea v-model="reason" :disabled="disabledReason" placeholder="Input Reason" rows="5" cols="30" maxlength="400" />
        <small id="text-error" class="p-error">{{ errorMessage || "&nbsp;" }}</small>
      </div>
    </div>

    <div class="col-12 d-flex justify-content-center mt-2" v-if="!disabledActionReason">
      <Button label="NOT NOW" class="p-button p-component p-button-outlined me-2 fw-bold" @click="onClose" />
      <Button
        label="Cancel Order"
        class="p-button p-component fw-bold"
        :disabled="selectedOrderOption == '' ? true : selectedOrderOption == 'reason' && reason == '' ? true : false"
        @click="onConfirm"
      />
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { OrderCancelReq, OrderRenterHistory } from "@/services/model/order.model";
import { useOrderService } from "@/services/order.service";
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { toastMsg } from "@/utils";
import { useDataOptionService } from "@/services/data-options.service";
import { Option } from "@/services/model/common.model";

const route = useRoute();
const router = useRouter();
const notification = useNotification();
const orderService = useOrderService();
const toast = toastMsg();
const visible = ref(false);
const orderId = ref(route.params.id as string);
const formValue = ref<OrderRenterHistory>({});
const modelValue = ref<OrderCancelReq>({});
const dataOptionService = useDataOptionService();
const orderCancelOption = ref<Option[]>([]);
const selectedOrderOption = ref();
const reason = ref();
const errorMessage = ref();
const disabledReason = ref(false);
const disabledActionReason = ref(false);

async function onLoad() {
  try {
    const response = await orderService.getOrderByIdForRenter(orderId.value);
    formValue.value = response.data.data;
    const cancelOrderList = await dataOptionService.getCancelOrderOptions();
    orderCancelOption.value = cancelOrderList.data.data;
    selectedOrderOption.value = "";
    reason.value = "";
  } catch (err) {
    notification.error({ error: err });
  }
}
async function onSeeInvoice() {
  const routeData = router.resolve({ name: "renter-invoices", query: { order_id: formValue.value.order_id } });
  window.open(routeData.href, "_blank");
}
async function onCancelOrder() {
  if (formValue.value.status === "canceled") {
    selectedOrderOption.value = formValue.value.cancel_order_reason;
    visible.value = true;
    disabledActionReason.value = true;
    let str = new String(formValue.value.cancel_order_reason);
    let split = str.split(",");

    if (split[0] === "reason") {
      selectedOrderOption.value = split[0];
      reason.value = split[1];
    }
  } else {
    visible.value = true;
  }
}
async function onConfirm() {
  modelValue.value.order_trans_uuid = formValue.value.order_uuid;
  visible.value = true;
  if (selectedOrderOption.value != "reason" || reason.value == undefined || reason.value == null) {
    modelValue.value.cancel_order_reason = selectedOrderOption.value.toString();
  } else {
    modelValue.value.cancel_order_reason = selectedOrderOption.value.toString() + "," + reason.value;
  }

  if (selectedOrderOption.value == "reason" && (reason.value == "" || reason.value == undefined)) {
    errorMessage.value = "value is require";
    return;
  } else {
    try {
      await orderService.canCelOrder(modelValue.value);
      toast.success("Update success");
      onClickBack();
    } catch (err: any) {
      let msg = err?.response?.data?.message;
      toast.error(msg);
      visible.value = false;
    }
  }
}
function onClose() {
  visible.value = false;
  errorMessage.value = false;
  reason.value = "";
  selectedOrderOption.value = "";
}
function onSelect() {
  if (selectedOrderOption.value !== "reason") {
    disabledReason.value = true;
    errorMessage.value = false;
  } else {
    disabledReason.value = false;
  }
}

function onClickBack() {
  void router.push({ name: "renter-order-history" });
}
</script>

<style scoped></style>
