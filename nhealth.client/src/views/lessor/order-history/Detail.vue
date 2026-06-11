<template>
  <NHealthPage :title="$t('order.detail')" :on-load="onLoad">
    <div class="row">
      <div class="col d-inline-flex gap-2 align-items-center">
        <RouterLink :to="{ name: 'lessor-order-history' }">
          <span> {{ $t("order.history") }} </span>
        </RouterLink>
        <span class="pi pi-angle-right"></span>
        <span class="">{{ formValue.order_id }}</span>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <!-- order id -->
                <div class="col-6 col-md-3">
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
                <div class="col-6 col-md-3">
                  <p class="fw-bold mb-1">{{ $t("general.status") }}</p>
                  <ProductStatus :status="formValue.status" lessor />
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
            <div class="row">
              <div class="col d-flex justify-content-start gap-3">
                <h5 class="fw-bold text-dark mb-3">{{ $t("order.product.in.order") }}</h5>
              </div>
              <div class="col d-flex justify-content-end gap-3">
                <Button
                  severity="secondary"
                  outlined
                  :label="$t('general.delivery.doc')"
                  @click.prevent="onClickDocument"
                  :disabled="!['pre_transit', 'out_for_delivery', 'received'].includes(formValue?.status || '')"
                />
              </div>
            </div>
          </template>
          <template #content>
            <product-order-view :merchants="formValue.customers" :seeInvoiceFn="onSeeInvoice" lessor />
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
</template>

<script setup lang="ts">
import ProductStatus from "@/components/content/product/ProductStatus.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { OrderHistory } from "@/services/model/order.model";
import { useOrderService } from "@/services/order.service";
import { useNotification } from "@/stores/notification.store";
// import ProductOrderView from "@/views/lessor/order-history/ProductOrderView.vue";
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { toastMsg } from "@/utils";

const toast = toastMsg();
const route = useRoute();
const router = useRouter();
const notification = useNotification();
const orderService = useOrderService();
const pdfSource = ref<string>("");
const loading = ref<boolean>(false);
const orderId = ref(route.params.id as string);
const formValue = ref<OrderHistory>({});

async function onLoad() {
  try {
    const response = await orderService.getOrderByIdForLessor(orderId.value);
    formValue.value = response.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSeeInvoice() {
  const routeData = router.resolve({ name: "lessor-invoices", query: { order_id: formValue.value.order_id } });

  window.open(routeData.href, "_blank");
}

function onClickBack() {
  void router.push({ name: "lessor-order-history" });
}
async function onClickDocument() {
  try {
    await orderService
      .getOrderForLessorGeneratePdfById(orderId.value)
      .then((res) => {
        pdfSource.value = res;
        setTimeout(() => {
          loading.value = false;
        }, 400);
        window.open(pdfSource.value, "_blank");
      })
      .catch((err) => {
        const { message } = err.response.data;
        //notification.error({ error: err });
        toast.error(message || "Error request");
        loading.value = false;
      });
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>

<style scoped></style>
