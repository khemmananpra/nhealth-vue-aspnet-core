<template>
  <NHealthPage :title="$t('return.product')" :on-load="onLoad">
    <div class="row">
      <div class="col-12">
        <NHealthTabs :tabs="tabs" :default-selected-tab="selectTab" @change:tab="onChangeTab" />
      </div>
      <div class="col-12">
        <Card>
          <template #content>
            <div class="row">
              <div class="col">
                <h6 class="fw-bold">{{ $t("all.product") }}</h6>
                <h6 class="mb-0">{{ formValue?.value.total || 0 }} items</h6>
              </div>

              <div class="col" v-for="(tab, index) in status" :key="index">
                <h6 class="fw-bold"><product-status :status="tab.key"></product-status></h6>
                <h6
                  class="mb-0"
                  :style="`color: ${
                    tab.key === 'received' ? '#004680' : tab.key === 'to_return' ? '#995a08' : tab.key === 'completed' ? '#008055' : '#000000'
                  }`"
                >
                  <div>
                    <p v-if="tab.key === 'received'">{{ formValue?.value.received || 0 }} items</p>
                    <p v-else-if="tab.key === 'to_return'">{{ formValue?.value.to_return || 0 }} items</p>
                    <p v-else-if="tab.key === 'completed'">{{ formValue?.value.completed || 0 }} items</p>
                  </div>
                </h6>
              </div>
              <div class="col">
                <h6 class="fw-bold">{{ $t("order.last.update") }}</h6>
                <h6 class="mb-0" v-format:datetime>{{ formValue?.value.updated_date }}</h6>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
    <div class="row">
      <div class="col-12">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <ToolBarSearch
                  @on:search="$refs.dataTableRef.search({ page_index: 0 })"
                  @on:clear="clear"
                  :field="['order_id', 'sku_no', 'product_name']"
                  :search_value="criteriaValue"
                >
                  <div class="row">
                    <div class="col-12 col-md-4 d-inline-flex align-items-center gap-3">
                      <span class="text-nowrap">{{ $t("order.id") }}</span>
                      <InputText v-model="criteriaValue.order_id" :placeholder="`${$t('general.search')} ${$t('order.id')}`" />
                    </div>
                    <div class="col-12 col-md-4 d-inline-flex align-items-center gap-3 mt-1 mt-md-0">
                      <span class="text-nowrap">{{ $t("asset.sku") }}</span>
                      <InputText v-model="criteriaValue.sku_no" :placeholder="`${$t('general.search')} ${$t('asset.sku')}`" />
                    </div>
                    <div class="col-12 col-md-4 d-inline-flex align-items-center gap-3 mt-1 mt-md-0">
                      <span class="text-nowrap">{{ $t("product_label_name") }}</span>
                      <InputText v-model="criteriaValue.product_name" :placeholder="`${$t('general.search')} ${$t('product_label_name')}`" />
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
                <MyDataTable
                  ref="dataTableRef"
                  hidden-header
                  hidden-view-button
                  hidden-delete-button
                  hidden-add-button
                  hidden-edit-button
                  data-key="order_detail_uuid"
                  :search-function="search"
                  :initial-pagination="stateDt.pagination.value"
                >
                  <Column header="" body-class="text-center" body-style="width: 100px">
                    <template #body="{ data }">
                      <div class="" @click.prevent="onClickDetail(data)">
                        <span class="text-primary fw-bold">{{ $t("general.detail") }}</span>
                      </div>
                    </template>
                  </Column>
                  <Column :header="$t('order.id')" field="order_id" body-style="max-width: 200px;overflow: hidden;text-overflow: ellipsis;"> </Column>
                  <Column :header="$t('asset.sku')" field="sku_no" body-style="max-width: 200px;overflow: hidden;text-overflow: ellipsis;"></Column>
                  <Column
                    :header="$t('product_label_name')"
                    field="product_name"
                    body-style="max-width: 200px;overflow: hidden;text-overflow: ellipsis;"
                  ></Column>
                  <Column :header="$t('unit.price')" field="unit_price">
                    <template #body="{ data }">
                      <span class="fw-bold" v-format:currency="data.unit_price"></span>
                    </template>
                  </Column>
                  <Column :header="$t('return.date')" field="return_date">
                    <template #body="{ data }">
                      <span v-format:date="data.return_date"></span>
                    </template>
                  </Column>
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
                </MyDataTable>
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
import ProductStatus from "@/components/content/product/ProductStatus.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import ToolBarSearch from "@/components/layout/ToolBarSearch.vue";
import { useReturnService } from "@/services/return.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { capitalize } from "vue";
import { ReturnOrderSummary } from "@/services/model/return.model";
import { ref } from "vue";
export default {
  components: {
    ProductStatus,
    MyDataTable,
    ToolBarSearch,
    NHealthTabs,
    NHealthPage,
    capitalize,
  },
  setup: () => ({
    notification: useNotification(),
    returnService: useReturnService(),
    stateDt: useStateDataTable("return-product-lessor"),
  }),
  data() {
    return {
      tabs: [
        { key: "all_products", label: "All Products" },
        { key: "received", label: "Received" },
        { key: "to_return", label: "To Return" },
        { key: "completed", label: "Completed" },
      ],
      columns: [
        {
          label: "Order ID",
          field: "order_id",
        },
        {
          label: "SKU NO.",
          field: "sku_no",
        },
        {
          label: "Product Name",
          field: "product_name",
        },
        {
          label: "Total Price",
          field: "total_price",
        },
        {
          label: "Return Date",
          field: "return_date",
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
      criteriaValue: {},
      criteria: { search: "" },
      formValue: ref<ReturnOrderSummary>({}),
      selectTab: "all_products",
    };
  },
  computed: {
    status() {
      let tab = JSON.parse(JSON.stringify(this.tabs));
      return tab.slice(1);
    },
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

        const response = await this.returnService.getLessorReturnSunmmary();
        this.formValue.value = response.data.data;
      } catch (err) {
        this.notification.error({ error: err });
      }
    },
    async search(criteria: any) {
      const response = await this.returnService.getReturnProductListForLessor({ ...criteria, ...this.criteriaValue });
      this.stateDt!.updateLastSearch(criteria, this.criteriaValue);
      return response.data;
    },
    async onDownloadReport() {
      void this.returnService.downloadReportLessor({ ...this.criteriaValue });
    },
    onChangeTab(key: string) {
      if (key === "all_products") {
        this.criteriaValue.status = undefined;
      } else {
        this.criteriaValue.status = key;
      }
      this.criteriaValue.order_id = undefined;
      this.criteriaValue.sku_no = undefined;
      this.criteriaValue.product_name = undefined;
      this.$refs.dataTableRef.search({ page_index: 0 });
    },
    clear() {
      this.criteriaValue.order_id = "";
      this.criteriaValue.sku_no = "";
      this.criteriaValue.product_name = "";
      this.$refs.dataTableRef.search({ page_index: 0 });
    },
    onClickDetail(row) {
      localStorage.setItem("sku_no_lessor", row.sku_no);
      this.$router.push({
        name: "lessor-return-product-detail",
        params: {
          id: row.order_detail_uuid,
        },
      });
    },
  },
};
</script>
