<template>
  <NHealthPage :title="$t('asset.list')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="onClear">
          <div class="container-xl container-fluid">
            <div class="row">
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
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.ecri_code')">
                  <InputText v-model="criteriaValue.ecri_code" :placeholder="`${$t('general.input')} ${$t('asset.ecri_code')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.asset_status')">
                  <Dropdown
                    :options="assetItemStatus"
                    optionLabel="label"
                    v-model="criteriaValue.asset_status"
                    optionValue="key"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_status')}`"
                  />
                </FormField>
              </div>
            </div>
          </div>
        </FormSearch>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="onSearch"
              :initial-pagination="stateDt.pagination?.value"
              hidden-view-button
              hidden-delete-button
              hidden-edit-button
              hidden-add-button
              @on:export="onDownloadReport"
              :hiddenExportButton="false"
            >
              <Column :header="$t('asset.asset_type')" field="asset_type_name_en"></Column>
              <Column :header="$t('asset.category')" field="category_name_en"></Column>
              <Column :header="$t('asset.ecri_code')" field="ecri_code"></Column>
              <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
              <Column :header="$t('asset.model')" field="model_name"></Column>
              <Column :header="$t('asset.status')" field="asset_status">
                <template #body="{ data }">
                  <!-- <AssestItemStatus :status="data.asset_status" /> -->
                  <span class="text-capitalize">{{ data.asset_status }}</span>
                </template>
              </Column>
              <Column :header="$t('asset.qty')" field="qty"></Column>
              <Column :header="$t('asset.rental_qty')" field="rental_qty"></Column>
            </MyDataTable>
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
import { GetAssetListReq, GetAssetListRes } from "@/services/model/asset.model";
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { encode } from "js-base64";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";

const notification = useNotification();
const assetService = useAssetService();
const router = useRouter();
const brandService = useBrandService();
const modelService = useModelService();

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);

const assetItemStatus = ref([
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
  // { key: "defactive", label: "Defactive" },
  // { key: "wait_decom", label: "Wait Decom" },
  // { key: "decommission", label: "Decommission" },
  // { key: "active_ready_to_sell", label: "Active Ready to Sell" },
  // { key: "missing", label: "Missing" },
  // { key: "plan_to_replace", label: "Plan To Replace" },
  // { key: "demo", label: "Demo" },
  // { key: "ready_to_demo", label: "Ready To Demo" },
  // { key: "start_sell_service", label: "Start Sell Service" },
]);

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

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetAssetListReq>({});
const stateDt = useStateDataTable("asset-mgmt");

async function onLoad() {
  try {
    const [assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);

    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSearch(criteria: any) {
  const response = await assetService.getList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

async function onClear() {
  criteriaValue.value = {
    asset_type_id: undefined,
    category_id: undefined,
    code: "",
    item_no: "",
    brand_id: undefined,
    model_id: undefined,
    ecri_code: "",
    asset_status: undefined,
  };

  await dataTableRef.value?.search();
}

async function onDownloadReport() {
  void assetService.downloadReport(criteriaValue.value);
}
</script>
