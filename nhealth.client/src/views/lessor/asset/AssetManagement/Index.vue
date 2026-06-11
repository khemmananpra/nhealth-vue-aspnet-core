<template>
  <NHealthPage title="Asset Management" :on-load="onLoad">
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
                    placeholder="Select Asset Type"
                    :filter="true"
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
                    placeholder="Select Category"
                    :filter="true"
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
                    placeholder="Select Brand"
                    :filter="true"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.model')">
                  <Dropdown
                    v-model="criteriaValue.model_id"
                    :options="modelOption"
                    option-label="name"
                    option-value="code"
                    placeholder="Select Model"
                    :filter="true"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.ecri_code')">
                  <InputText v-model="criteriaValue.ecri_code" placeholder="Input ECRI Code" />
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
              @on:add="onAdd"
              @on:export="onDownloadReport"
              :hiddenExportButton="false"
            >
              <Column header="Action" class="text-center">
                <template #body="{ data }">
                  <div class="d-inline-flex gap-2 justify-content-center align-items-center" style="width: 100px">
                    <Button size="small" icon="pi pi-file" outlined @click.prevent="() => onDetail(data)" />
                  </div>
                </template>
              </Column>
              <Column header="Asset Type Name" field="asset_type_name_en"></Column>
              <Column header="Category Name" field="category_name_en"></Column>
              <Column header="Ecri Code" field="ecri_code"></Column>
              <Column header="Brand Name" field="brand_name_en"></Column>
              <Column header="Model Name" field="model_name"></Column>
              <Column header="Qty" field="qty"></Column>
              <Column header="Rental Qty" field="rental_qty"></Column>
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
const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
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
  };

  await dataTableRef.value?.search();
}

function onAdd() {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "create",
    },
  });
}

function onDetail(row: GetAssetListRes) {
  var allCriteria = { ...row, ...criteriaValue.value };
  void router.push({
    name: "lessor-asset-management-detail",
    params: {
      detail: encode(JSON.stringify(allCriteria)),
    },
  });
}

async function onDownloadReport() {
  void assetService.downloadReport(criteriaValue.value);
}
</script>
