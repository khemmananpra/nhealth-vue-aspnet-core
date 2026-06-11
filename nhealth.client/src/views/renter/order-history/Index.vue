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
                  @on:search="$refs.dataTableRef.search({ page_index: 0 })"
                  @on:clear="clear"
                  :search_value="criteriaValue"
                  :field="['order_id']"
                >
                  <div class="row">
                    <div class="col-12 col-md-6 d-inline-flex gap-3 align-items-center">
                      <span class="text-nowrap"> {{ $t("order.id") }}</span>
                      <InputText v-model="criteriaValue.order_id" :placeholder="`${$t('general.search')} ${$t('order.id')}`" />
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
                    :initial-pagination="stateDt.pagination?.value"
                  >
                    <Column :header="$t('order.id')" field="order_id"></Column>
                    <Column :header="$t('items.in.order')" field="total_items">
                      <template #body="{ data }"> {{ data.total_items }} items </template>
                    </Column>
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
                        <product-status :status="data.status" />
                      </template>
                    </Column>
                    <Column header="" body-class="text-center" body-style="width: 100px">
                      <template #body="{ data }">
                        <div class="" @click.prevent="onClickDetail(data)">
                          <span class="text-primary fw-bold">{{ $t("general.detail") }}</span>
                        </div>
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

<script lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import ToolBarSearch from "@/components/layout/ToolBarSearch.vue";
import { useStateDataTable } from "@/stores/datatable.store";
import { defineComponent } from "vue";
import { GetOrderLessorReq, GetOrderLessorRes } from "@/services/model/order.model";
import { useOrderService } from "@/services/order.service";
import { useNotification } from "@/stores/notification.store";
import { useDevice } from "@/stores/device.store";
import { capitalize, ref } from "vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "RenterOrderHistory",
  components: { MyDataTable, ToolBarSearch, NHealthTabs, NHealthPage, capitalize },
  setup: () => ({
    orderService: useOrderService(),
    notification: useNotification(),
    stateDt: useStateDataTable("order-history-renter"),
    device: useDevice(),
  }),
  data() {
    return {
      tabs: [
        { key: "all_orders", label: "All Orders" },
        { key: "ready_to_ship", label: "Prepare for Delivery" },
        { key: "out_for_delivery", label: "Out for Delivery" },
        { key: "received", label: "Received" },
        { key: "on_hold", label: "On Hold" },
        { key: "canceled", label: "Canceled" },
      ],
      selectTab: "all_orders",
      criteriaValue: {},
      criteria: { search: "" },
      columns: [
        {
          label: "Order ID",
          field: "order_id",
        },
        {
          label: "Item in Order",
          field: "total_items",
        },
        {
          label: "Delivered Date",
          field: "delivered_date",
        },
        {
          label: "Last Updated",
          field: "last_updated",
        },
        {
          label: "Status",
          field: "status",
        },
        {
          label: "",
          field: "show_detail",
          render(row) {
            // TODO goto order-detail
          },
        },
      ],
    };
  },
  methods: {
    async onLoad() {
      try {
        if (this.stateDt.criteria.value) {
          this.criteriaValue = this.stateDt.criteria.value;

          if (this.criteriaValue.status) {
            this.selectTab = this.criteriaValue.status;
          }
        }
      } catch (err) {
        this.notification.error({ error: err });
      }
    },
    async search(criteria: any) {
      const response = await this.orderService.getOrderListForRenter({ ...criteria, ...this.criteriaValue });
      this.stateDt!.updateLastSearch(criteria, this.criteriaValue);
      return response.data;
    },
    onChangeTab(key: string) {
      if (key === "all_orders") {
        this.criteriaValue.status = undefined;
      } else {
        this.criteriaValue.status = key;
      }
      this.criteriaValue.order_id = undefined;
      this.$refs.dataTableRef.search({ page_index: 0 });
    },
    async onDownloadReport() {
      void this.orderService.downloadReportRenter({ ...this.criteriaValue });
    },
    clear() {
      this.criteriaValue.order_id = null;
      this.$refs.dataTableRef.search();
    },
    onClickDetail(row: GetOrderLessorRes) {
      this.$router.push({
        name: "renter-order-history-detail",
        params: {
          id: row.uuid,
        },
      });
    },
  },
});
</script>

<style scoped>
.mobile-card {
  padding: 0;
}
.mobile-card .p-card {
  box-shadow: unset !important;
  border-radius: 6px !important;
}
</style>
