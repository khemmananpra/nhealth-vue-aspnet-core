<template>
  <NHealthPage :title="$t('order.history')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <NHealthTabs :tabs="tabs" :default-selected-tab="selectTab" @change:tab="onChangeTab" />
      </div>
    </div>
    <div class="row">
      <div class="col" :class="{ 'mobile-card': device.isMobile.value }">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <ToolBarSearch
                  @on:search="dataTableRef.search({ page_index: 0 })"
                  @on:clear="clear"
                  :search_value="criteriaValue"
                  :field="['order_id', 'customer_name']"
                >
                  <div class="row px-md-4">
                    <div class="col-12 col-md-6 d-inline-flex gap-3 align-items-center mb-4">
                      <span class="text-nowrap"> {{ $t("order.id") }}</span>
                      <InputText v-model="criteriaValue.order_id" :placeholder="`${$t('general.search')} ${$t('order.id')}`" class="" />
                    </div>
                    <div class="col-12 col-md-6 d-inline-flex gap-3 align-items-center mb-4">
                      <span class="text-nowrap"> {{ $t("order.vendor") }} </span>
                      <InputText v-model="criteriaValue.customer_name" :placeholder="`${$t('general.search')} ${$t('order.vendor')}`" class="" />
                    </div>
                  </div>
                </ToolBarSearch>
              </div>
            </div>
            <div class="d-inline-flex align-items-center gap-3 mt-2 mb-1">
              <Button
                icon="pi pi-file-excel"
                severity="secondary"
                outlined
                size="small"
                :label="$t('general.download_report')"
                @click.prevent="onDownloadReport()"
              />
            </div>
            <div class="row">
              <div class="col">
                <template v-if="!device.isMobile.value">
                  <MyDataTable
                    ref="dataTableRef"
                    hidden-header
                    hidden-view-button
                    hidden-delete-button
                    hidden-add-button
                    hidden-edit-button
                    :search-function="search"
                    :initial-pagination="stateDt.pagination.value"
                  >
                    <Column header="" body-class="text-center" body-style="width: 100px">
                      <template #body="{ data }">
                        <div class="" @click.prevent="onClickDetail(data)">
                          <span class="text-primary">{{ $t("general.detail") }}</span>
                        </div>
                      </template>
                    </Column>
                    <Column :header="$t('order.id')" field="order_id"></Column>
                    <Column :header="$t('order.vendor')" field="customer_name"></Column>
                    <Column :header="$t('product.type')" field="sales_type"></Column>

                    <Column :header="$t('order.delivery.date')" body-style="width: 160px">
                      <template #body="{ data }">
                        <span v-format:datetime="data.delivered_date"></span>
                      </template>
                    </Column>
                    <!-- <Column header="Last Updated" body-style="width: 160px">
                      <template #body="{ data }">
                        <span v-format:datetime="data.updated_date"></span>
                      </template>
                    </Column> -->
                    <Column :header="$t('general.master.created_date')" field="created_date">
                      <template #body="{ data }">
                        <span v-format:datetime="data.created_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('general.master.updated_date')" field="updated_date" body-class="text-center" style="width: 160px">
                      <template #body="{ data }">
                        <span v-format:datetime="data.updated_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('general.status')">
                      <template #body="{ data }">
                        <ProductStatus :status="data.status" lessor />
                      </template>
                    </Column>
                  </MyDataTable>
                </template>
                <template v-else>
                  <mobile-table-card ref="dataTableRef" :searchFunction="search" :seeDetailFunction="onClickDetail"> </mobile-table-card>
                </template>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import ProductStatus from "@/components/content/product/ProductStatus.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import ToolBarSearch from "@/components/layout/ToolBarSearch.vue";
import { GetOrderLessorReq, GetOrderLessorRes } from "@/services/model/order.model";
import { useOrderService } from "@/services/order.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useDevice } from "@/stores/device.store";

const notification = useNotification();
const orderService = useOrderService();
const router = useRouter();
const device = useDevice();

const dataTableRef = ref<MyDataTable | null>(null);
const tabs = ref([
  { key: "all_orders", label: "All Orders" },
  { key: "ready_to_ship", label: "Prepare for Delivery" },
  { key: "waiting_approve", label: "Waiting Approve" },
  { key: "pre_transit", label: "Pre Transit" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "received", label: "Received" },
  { key: "on_hold", label: "On Hold" },
  { key: "canceled", label: "Canceled" },
]);
const criteriaValue = ref<GetOrderLessorReq>({});
const stateDt = useStateDataTable("order-history-lessor");
const selectTab = ref("all_orders");

async function onLoad() {
  try {
    if (stateDt.criteria.value) {
      criteriaValue.value = stateDt.criteria.value;

      if (criteriaValue.value.status) {
        selectTab.value = criteriaValue.value.status;
      }
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

function onChangeTab(key: string) {
  if (key === "all_orders") {
    criteriaValue.value.status = undefined;
  } else {
    criteriaValue.value.status = key;
  }

  criteriaValue.value.customer_name = undefined;
  criteriaValue.value.order_id = undefined;
  dataTableRef.value.search({ page_index: 0 });
}

async function search(criteria: any) {
  const response = await orderService.getOrderListForLessor({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value.customer_name = undefined;
  criteriaValue.value.order_id = undefined;
  dataTableRef.value.search();
}

function onClickDetail(row: GetOrderLessorRes) {
  void router.push({
    name: "lessor-order-history-detail",
    params: {
      id: row.uuid,
    },
  });
}

async function onDownloadReport() {
  void orderService.downloadReportLessor({ ...criteriaValue.value });
}
</script>
