<template>
  <NHealthPage :title="$t('product.management')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('product_label_name')">
                <InputText v-model="criteriaValue.product_name" :placeholder="`${$t('general.input')} ${$t('product_label_name')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('product_label_code')">
                <InputText v-model="criteriaValue.product_code" :placeholder="`${$t('general.input')} ${$t('product_label_code')}`" />
              </FormField>
            </div>
            <!-- <div class="col-12 col-md-6">
              <FormField label="Product Asset Type">
                <Dropdown
                  v-model="criteriaValue.product_type"
                  :options="assetTypeOptions"
                  optionLabel="name"
                  optionValue="code"
                  placeholder="Select Product Asset Type"
                />
              </FormField>
            </div> -->
            <div class="col-12 col-md-6">
              <FormField :label="$t('general.status')">
                <Dropdown
                  v-model="criteriaValue.status"
                  :options="approveProductStatusOptions"
                  optionValue="code"
                  optionLabel="name"
                  :placeholder="`${$t('general.choose')} ${$t('general.status')}`"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('product.sale.type')" path="sales_type">
                <Dropdown
                  v-model="criteriaValue.sales_type"
                  :options="salesTypeOption"
                  optionValue="code"
                  optionLabel="name"
                  :placeholder="`${$t('general.choose')} ${$t('product.sale.type')}`"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.asset_type')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                  :filter="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.category')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                  :filter="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.brand')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                  :filter="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.model')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                  :filter="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
          </div>
        </FormSearch>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col">
                  <MyDataTable
                    ref="dataTableRef"
                    :search-function="search"
                    :initial-pagination="stateDt.pagination?.value"
                    @on:add="onAdd"
                    @on:view="onView"
                    @on:edit="onEdit"
                    @on:delete="onDelete"
                    @on:export="onDownloadReport"
                    :hiddenExportButton="false"
                  >
                    <Column
                      :header="$t('product_label_name')"
                      field="product_name"
                      body-style="max-width: 200px;overflow: hidden;text-overflow: ellipsis;"
                      sortable
                    ></Column>
                    <Column :header="$t('product_label_code')" field="product_code"></Column>
                    <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
                    <Column :header="$t('asset.model')" field="model_name"></Column>
                    <Column :header="$t('asset.price')" field="price"></Column>
                    <!--                    <Column header="Product Asset Type" field="product_asset_type_data_option"></Column>-->
                    <Column :header="$t('product.stock')" field="stock"></Column>
                    <Column :header="$t('product.available_stock')" field="available_stock"></Column>
                    <Column :header="$t('general.status')" field="status_data_option"></Column>
                    <Column :header="$t('general.master.created_date')" field="created_date" sortable>
                      <template #body="{ data }">
                        <span v-format:datetime="data.created_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('general.master.updated_date')" field="updated_date" body-class="text-center" style="width: 160px" sortable>
                      <template #body="{ data }">
                        <span v-format:datetime="data.updated_date"></span>
                      </template>
                    </Column>
                  </MyDataTable>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetService } from "@/services/asset.service";
import { Option } from "@/services/model/common.model";
import { GetProductListReq, GetProductListRes } from "@/services/model/product.model";
import { useProductService } from "@/services/product.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDataOptionService } from "@/services/data-options.service";

const dataOptionService = useDataOptionService();
const notification = useNotification();
const assetService = useAssetService();
const productService = useProductService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("product-list");
const brandService = useBrandService();
const modelService = useModelService();
const dataTableRef = ref<typeof MyDataTable | null>(null);
const assetTypeOptions = ref<Option[]>([]);
const criteriaValue = ref<GetProductListReq>({});
const salesTypeOption = ref<Option[]>([]);
const approveProductStatusOptions = ref<Option[]>([]);

const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});
const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    }

    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;

    const [salesTypeOptionRes, assetTypeRes, categoryRes, brandOptionRes, modelOptionRes, approveProductStatusOptionRes] = await Promise.all([
      dataOptionService.getSaleType(),
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      dataOptionService.getProductApproveStatus(),
    ]);
    salesTypeOption.value = salesTypeOptionRes.data.data;
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    approveProductStatusOptions.value = approveProductStatusOptionRes.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const response = await productService.getList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-product-form", params: { mode: "create" } });
}

function onEdit(row: GetProductListRes) {
  void router.push({ name: "lessor-product-form", params: { mode: "update", id: row.uuid } });
}

function onView(row: GetProductListRes) {
  void router.push({ name: "lessor-product-form", params: { mode: "view", id: row.uuid } });
}

async function onDelete(row: GetProductListRes) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await productService.deleteById(row.uuid!);
      dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onDownloadReport() {
  void productService.downloadReport(criteriaValue.value);
}
</script>

<style scoped></style>
