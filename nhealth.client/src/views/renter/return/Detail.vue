<template>
  <NHealthPage :title="$t('return.detail')" :on-load="onLoad">
    <div class="row">
      <div class="col d-inline-flex gap-2 align-items-center">
        <RouterLink :to="{ name: 'renter-return' }">
          <span class="text-muted">{{ $t("return") }} {{ $t("product") }}</span>
        </RouterLink>
        <span class="pi pi-angle-right"></span>
        <span class="text-dark fw-bold">{{ formValue.order_id }}</span>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid" v-if="device.isMobile.value">
              <div class="row">
                <!-- order id -->
                <div class="col-6">
                  <p class="fw-bold">{{ $t("order.id") }}</p>
                  <p>{{ formValue.order_id }}</p>
                </div>
                <!-- sku no -->
                <div class="col-6">
                  <p class="fw-bold">{{ $t("asset.sku") }}</p>
                  <p>{{ formValue.sku_no }}</p>
                </div>
                <!-- return date -->
                <div class="col-6">
                  <p class="fw-bold">{{ $t("return.date") }}</p>
                  <p v-dateFormat="formValue.end_date" v-if="!!formValue.end_date"></p>
                  <p></p>
                </div>
                <!-- last update date -->
                <div class="col-6">
                  <p class="fw-bold">{{ $t("order.last.update") }}</p>
                  <p v-dateFormat="formValue.updated_date"></p>
                </div>
                <!-- status -->
                <div class="col-6">
                  <p class="fw-bold">{{ $t("general.status") }}</p>
                  <product-status :status="formValue.status" />
                </div>
              </div>
            </div>
            <div class="container-xl container-fluid" v-if="!device.isMobile.value">
              <div class="row">
                <!-- order id -->
                <div class="col">
                  <p class="fw-bold">{{ $t("order.id") }}</p>
                  <p>{{ formValue.order_id }}</p>
                </div>
                <!-- sku no -->
                <div class="col">
                  <p class="fw-bold">{{ $t("asset.sku") }}</p>
                  <p>{{ formValue.sku_no }}</p>
                </div>
                <!-- return date -->
                <div class="col">
                  <p class="fw-bold">{{ $t("return.date") }}</p>
                  <p v-dateFormat="formValue.end_date" v-if="!!formValue.end_date"></p>
                  <p></p>
                </div>
                <!-- last update date -->
                <div class="col">
                  <p class="fw-bold">{{ $t("order.last.update") }}</p>
                  <p v-dateFormat="formValue.updated_date"></p>
                </div>
                <!-- status -->
                <div class="col">
                  <p class="fw-bold">{{ $t("general.status") }}</p>
                  <product-status :status="formValue.status" />
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>

    <div class="row" v-if="formValue.order_detail">
      <div class="col">
        <Card>
          <template #content>
            <!-- <product-order-view :merchants="formValue.merchants" :seeInvoiceFn="onSeeInvoice" :returnFn="onReturn" /> -->
            <div class="container-xl container-fluid" v-if="device.isMobile.value">
              <div class="row">
                <div class="col">
                  <h6 class="fw-bold text-dark"><span class="material-symbols-outlined me-2"> storefront </span>{{ formValue.hospital_name }}</h6>
                  <div class="card p-4 my-3" style="border: 1px solid #dbdbdb">
                    <div class="row">
                      <div class="col-12 text-center">
                        <img class="w-100 mb-2 product-image" :src="formValue?.order_detail?.image_uuid || noneImage" />
                      </div>
                      <div class="col-12">
                        <h6 class="text-dark">{{ formValue?.order_detail?.product_name }}</h6>
                        <p class="text-muted mb-2">{{ formValue?.order_detail?.brand_name_en }}</p>
                        <p class="text-muted">{{ formValue.order_detail?.model_name }}</p>
                        <div class="row">
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("unit.price") }}</p>
                            <p class="text-dark mb-0">฿{{ formValue?.order_detail?.unit_price }}</p>
                            <p>/ {{ formValue?.order_detail?.rental_option }}</p>
                          </div>
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("general.qty") }}</p>
                            <p class="">{{ formValue?.order_detail?.qty }}</p>
                          </div>
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("total.price") }}</p>
                            <h6 class="fw-bold text-dark">฿{{ formValue?.order_detail.total_price }}</h6>
                          </div>
                          <div class="col-6 text-center">
                            <p class="text-muted fw-bold">{{ $t("approval.delivery.rental_plan") }}</p>
                            <p>
                              <span class="ms-2 badge-gradient-bg">
                                <Badge
                                  class="text-capitalize"
                                  :class="{
                                    'gradient-primary': formValue?.order_detail?.rental_plan === 'one_time',
                                    'gradient-warning': formValue?.order_detail?.rental_plan === 'monthly',
                                  }"
                                  :value="formValue.order_detail.rental_plan?.replace(/_/g, ' ')"
                                >
                                </Badge>
                              </span>
                            </p>
                            <p class="mb-0">
                              {{ $t("return.start_date") }} : <span v-dateFormat="formValue?.order_detail?.start_date" />
                              <span v-if="formValue?.order_detail?.rental_plan === 'monthly'"> (recurring)</span>
                            </p>
                            <p v-if="formValue?.order_detail?.rental_plan === 'one_time'">
                              {{ $t("return.end_date") }} : <span v-dateFormat="formValue?.order_detail?.end_date" /> <br />
                              <span> ({{ formValue?.order_detail?.rental_period }})</span>
                            </p>
                          </div>
                        </div>
                        <Divider />
                        <div class="d-flex justify-content-between">
                          <product-status :status="formValue?.order_detail?.detail_status" />
                          <div>
                            <!-- <Button class="p-button-outlined me-2" label="See Invoice" @click="seeInvoiceFn" /> -->
                            <!-- <Button class="p-button no-shadow" label="Request for Return" v-if="returnFn" @click="returnFn" /> -->
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Not Mobile -->
            <div class="container-xl container-fluid" v-if="!device.isMobile.value">
              <div class="row">
                <div class="col">
                  <h6 class="fw-bold text-dark"><span class="material-symbols-outlined me-2"> storefront </span>{{ formValue.hospital_name }}</h6>
                  <div class="card p-4 my-3" style="border: 1px solid #dbdbdb">
                    <div class="row">
                      <div class="col-2">
                        <img class="w-100 mb-2 product-image" :src="formValue?.order_detail?.image_uuid || noneImage" />
                      </div>
                      <div class="col-10">
                        <h6 class="text-dark">{{ formValue?.order_detail?.product_name }}</h6>
                        <p class="text-muted mb-2">{{ formValue?.order_detail?.brand_name_en }}</p>
                        <p class="text-muted">{{ formValue.order_detail?.model_name }}</p>
                        <div class="row">
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("unit.price") }}</p>
                            <p class="text-dark mb-0">฿{{ formValue?.order_detail?.unit_price }}</p>
                            <p>/ {{ formValue?.order_detail?.rental_option }}</p>
                          </div>
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("general.qty") }}</p>
                            <p class="">{{ formValue?.order_detail?.qty }}</p>
                          </div>
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("total.price") }}</p>
                            <h6 class="fw-bold text-dark">฿{{ formValue?.order_detail.total_price }}</h6>
                          </div>
                          <div class="col text-center">
                            <p class="text-muted fw-bold">{{ $t("approval.delivery.rental_plan") }}</p>
                            <p>
                              <span class="ms-2 badge-gradient-bg">
                                <Badge
                                  class="text-capitalize"
                                  :class="{
                                    'gradient-primary': formValue?.order_detail?.rental_plan === 'one_time',
                                    'gradient-warning': formValue?.order_detail?.rental_plan === 'monthly',
                                  }"
                                  :value="formValue.order_detail.rental_plan?.replace(/_/g, ' ')"
                                >
                                </Badge>
                              </span>
                            </p>
                            <p class="mb-0">
                              {{ $t("return.start_date") }}: <span v-dateFormat="formValue?.order_detail?.start_date" />
                              <span v-if="formValue?.order_detail?.rental_plan === 'monthly'"> (recurring)</span>
                            </p>
                            <p v-if="formValue?.order_detail?.rental_plan === 'one_time'">
                              {{ $t("return.end_date") }}: <span v-dateFormat="formValue?.order_detail?.end_date" /> <br />
                              <span> ({{ formValue?.order_detail?.rental_period }})</span>
                            </p>
                          </div>
                        </div>
                        <Divider />
                        <div class="d-flex justify-content-between">
                          <product-status :status="formValue?.order_detail?.detail_status" />
                          <div>
                            <!-- <Button class="p-button-outlined me-2" label="See Invoice" @click="seeInvoiceFn" /> -->
                            <!-- <Button class="p-button no-shadow" label="Request for Return" v-if="returnFn" @click="returnFn" /> -->
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>

    <div class="row" v-if="formValue.return_details!.length > 0">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid" v-if="!device.isMobile.value">
              <div class="row">
                <div class="col">
                  <div class="row">
                    <div class="col d-flex justify-content-start gap-3">
                      <h6 class="fw-bold text-dark"><span class="material-symbols-outlined me-2"> storefront </span>{{ formValue.hospital_name }}</h6>
                    </div>
                    <div class="col d-flex justify-content-end gap-3">
                      <Button severity="secondary" outlined :label="$t('return.doc')" @click.prevent="onClickDocument" />
                    </div>
                  </div>
                  <div
                    class="card p-4 my-3"
                    style="border: 1px solid #dbdbdb"
                    v-for="(return_details, index) in formValue.return_details"
                    :key="return_details.return_detail_uuid"
                  >
                    <div class="row">
                      <div class="col-2">
                        <img class="w-100 mb-2 product-image" :src="return_details?.image_uuid || noneImage" />
                      </div>
                      <div class="col-10">
                        <h6 class="text-dark">{{ return_details.product_name }}</h6>
                        <p class="text-muted mb-2">{{ return_details.brand_name_en }}</p>
                        <p class="text-muted">{{ return_details.model_name }}</p>
                        <div class="row">
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("unit.price") }}</p>
                            <p class="text-dark mb-0">฿{{ return_details.unit_price }}</p>
                            <p>/ month</p>
                          </div>
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("general.qty") }}</p>
                            <p class="">{{ return_details.return_qty }}</p>
                          </div>
                          <div class="col">
                            <p class="text-muted fw-bold">{{ $t("total.price") }}</p>
                            <h6 class="fw-bold text-dark">฿{{ return_details.total_price }}</h6>
                          </div>
                          <div class="col text-center">
                            <p class="text-muted fw-bold">{{ $t("approval.delivery.rental_plan") }}</p>
                            <p>
                              <span class="ms-2 badge-gradient-bg">
                                <Badge
                                  class="text-capitalize"
                                  :class="{
                                    'gradient-primary': return_details.rental_plan === 'one_time',
                                    'gradient-warning': return_details.rental_plan === 'monthly',
                                  }"
                                  :value="return_details.rental_plan?.replace(/_/g, ' ')"
                                >
                                </Badge>
                              </span>
                            </p>
                            <p class="mb-0">
                              {{ $t("return.start_date") }}: <span v-dateFormat="return_details.start_date" />
                              <span v-if="return_details.rental_plan === 'monthly'"> (recurring)</span>
                            </p>
                            <p v-if="return_details.rental_plan === 'one_time'">
                              {{ $t("return.end_date") }}: <span v-dateFormat="return_details.end_date" /> <br />
                              <span> ({{ return_details.rental_period }})</span>
                            </p>
                          </div>
                        </div>
                        <Divider />
                        <div class="d-flex justify-content-between">
                          <product-status :status="return_details.return_status" />
                          <div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- <Divider v-if="index + 1 !== formValue.return_details.length" /> -->
            </div>
            <!--For Mobile-->
            <div class="container-xl container-fluid" v-if="device.isMobile.value">
              <div class="row">
                <div class="col">
                  <div class="row">
                    <div class="col d-flex justify-content-start gap-3">
                      <h6 class="fw-bold text-dark"><span class="material-symbols-outlined me-2"> storefront </span>{{ formValue.hospital_name }}</h6>
                    </div>
                    <div class="col d-flex justify-content-end gap-3">
                      <Button severity="secondary" outlined :label="$t('return.doc')" @click.prevent="onClickDocument" />
                    </div>
                  </div>

                  <div
                    class="card p-4 my-3"
                    style="border: 1px solid #dbdbdb"
                    v-for="(return_details, index) in formValue.return_details"
                    :key="return_details.return_detail_uuid"
                  >
                    <div class="row">
                      <div class="col-12 text-center">
                        <img class="w-100 mb-2 product-image" :src="return_details.image_uuid || noneImage" />
                      </div>
                      <div class="col-12">
                        <h6 class="text-dark">{{ return_details.product_name }}</h6>
                        <p class="text-muted mb-2">{{ return_details.brand_name_en }}</p>
                        <p class="text-muted">{{ return_details.model_name }}</p>
                        <div class="row">
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("unit.price") }}</p>
                            <p class="text-dark mb-0">฿{{ return_details.unit_price }}</p>
                            <p>/ month</p>
                          </div>
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("general.qty") }}</p>
                            <p class="">{{ return_details.return_qty }}</p>
                          </div>
                          <div class="col-6">
                            <p class="text-muted fw-bold">{{ $t("total.price") }}</p>
                            <h6 class="fw-bold text-dark">฿{{ return_details.total_price }}</h6>
                          </div>
                          <div class="col-6 text-center">
                            <p class="text-muted fw-bold">{{ $t("approval.delivery.rental_plan") }}</p>
                            <p>
                              <span class="ms-2 badge-gradient-bg">
                                <Badge
                                  class="text-capitalize"
                                  :class="{
                                    'gradient-primary': return_details.rental_plan === 'one_time',
                                    'gradient-warning': return_details.rental_plan === 'monthly',
                                  }"
                                  :value="return_details.rental_plan?.replace(/_/g, ' ')"
                                >
                                </Badge>
                              </span>
                            </p>
                            <p class="mb-0">
                              {{ $t("return.start_date") }}: <span v-dateFormat="return_details.start_date" />
                              <span v-if="return_details.rental_plan === 'monthly'"> (recurring)</span>
                            </p>
                            <p v-if="return_details.rental_plan === 'one_time'">
                              {{ $t("return.end_date") }}: <span v-dateFormat="return_details.end_date" /> <br />
                              <span> ({{ return_details.rental_period }})</span>
                            </p>
                          </div>
                        </div>
                        <Divider />
                        <div class="d-flex justify-content-between">
                          <product-status :status="return_details.return_status" />
                          <div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- <Divider v-if="index + 1 !== formValue.return_details.length" /> -->
            </div>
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
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { ReturnOrderTransactionItemResponse } from "@/services/model/return.model";
import { useNotification } from "@/stores/notification.store";
import { useReturnService } from "@/services/return.service";
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCommonService } from "@/services/common.service";
import { useDevice } from "@/stores/device.store";
import { toastMsg } from "@/utils";

const toast = toastMsg();
const noneImage = "../../../assets/no-image.jpg";
const device = useDevice();
const route = useRoute();
const router = useRouter();
const notification = useNotification();
const returnService = useReturnService();
const commonService = useCommonService();
const orderId = ref(route.params.id as string);
const formValue = ref<ReturnOrderTransactionItemResponse>({});
const pdfSource = ref<string>("");

async function onLoad() {
  try {
    const response = await returnService.getReturnByIdForRenter(orderId.value);
    formValue.value = response.data.data;
    getImageOrderDetail();
    getImageReturnOrder();
  } catch (err) {
    notification.error({ error: err });
  }
}
async function onSeeInvoice() {
  const routeData = router.resolve({ name: "renter-invoices", query: { order_id: formValue.value.order_id } });
  window.open(routeData.href, "_blank");
}
function getImageOrderDetail() {
  let img = noneImage;
  if (formValue.value.order_detail != null) {
    let uuid = formValue.value.order_detail.image_uuid;
    formValue.value.order_detail!.image_uuid = img;
    commonService
      .getImage(uuid || "none")
      .then((res) => {
        img = res;
        formValue.value.order_detail!.image_uuid = img;
      })
      .catch((error) => {});
  }
}
function getImageReturnOrder() {
  if (formValue.value.return_details != null) {
    for (let item of formValue.value.return_details) {
      let img = noneImage;
      let uuid = item?.image_uuid;
      item.image_uuid = img;
      commonService
        .getImage(uuid || "none")
        .then((res) => {
          img = res;
          item.image_uuid = img;
        })
        .catch((error) => {});
    }
  }
}
async function onClickDocument() {
  try {
    await returnService
      .getOrderReturnForRenterGeneratePdfById(orderId.value)
      .then((res) => {
        pdfSource.value = res;
        setTimeout(() => {}, 400);
        window.open(pdfSource.value, "_blank");
      })
      .catch((err) => {
        const { message } = err.response.data;
        toast.error(message || "Error request");
      });
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickBack() {
  void router.push({ name: "renter-return" });
}
</script>

<style scoped></style>
