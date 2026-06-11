<template>
  <NHealthPage :title="$t('asset.management')" :on-load="onLoad">
    <!-- header -->
    <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="onClickClear">
      <div class="row">
        <div class="col">
          <div class="container-xl container-fluid">
            <div class="row">
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.asset_type')">
                  <Dropdown
                    v-model="formValue.asset_type_id"
                    :options="assetTypeOptions"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.category')">
                  <Dropdown
                    v-model="formValue.category_id"
                    :options="categoryOptionWrap"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.ecri_code')">
                  <InputText v-model="formValue.ecri_code" :placeholder="`${$t('general.input')} ${$t('asset.ecri_code')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.brand')">
                  <Dropdown
                    v-model="formValue.brand_id"
                    :options="brandOption"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.model')">
                  <Dropdown
                    v-model="formValue.model_id"
                    :options="modelOptionWrap"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.asset_status')">
                  <Dropdown
                    :options="assetItemStatus"
                    optionLabel="label"
                    v-model="formValue.asset_status"
                    optionValue="key"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_status')}`"
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.item_no')">
                  <InputText v-model="formValue.item_no" :placeholder="`${$t('general.input')} ${$t('asset.item_no')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.code')">
                  <InputText v-model="formValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.serial_no')">
                  <InputText v-model="formValue.serial_no" :placeholder="`${$t('general.input')} ${$t('asset.serial_no')}`" />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.sku')">
                  <InputText v-model="formValue.sku_no" :placeholder="`${$t('general.input')} ${$t('asset.sku')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.business')">
                  <Dropdown
                    v-model="formValue.bu_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="businessUnitOption"
                    :placeholder="`${$t('general.choose')} ${$t('asset.business')}`"
                    :filter="true"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.department')">
                  <Dropdown
                    v-model="formValue.department_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="departmentOption"
                    :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                    :filter="true"
                  />
                </FormField>
              </div>
            </div>
            <div class="row mt-2">
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.building')">
                  <Dropdown
                    v-model="formValue.building_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="buildingOption"
                    :placeholder="`${$t('general.choose')} ${$t('asset.building')}`"
                    :filter="true"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.floor')">
                  <InputText v-model="formValue.floor" :placeholder="`${$t('general.input')} ${$t('asset.floor')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.room')">
                  <InputText v-model="formValue.room" :placeholder="`${$t('general.input')} ${$t('asset.room')}`" />
                </FormField>
              </div>
            </div>
            <!-- <div class="row">
                  <div class="col d-flex justify-content-end gap-3">
                    <Button :label="$t('general.search')" @click.prevent="dataTableRef.search({ page_index: 0 })" />
                    <Button severity="secondary" outlined :label="$t('general.clear')" @click="onClickClear" />
                  </div>
                </div> -->
          </div>
        </div>
      </div>
    </FormSearch>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="onSearch"
              @on:add="onAdd"
              hidden-view-button
              hidden-edit-button
              hidden-delete-button
              @on:export="onDownloadReport"
              :hidden-export-button="false"
              @on:select="onRowSelect"
              @on:paging="onChangePage"
              :initial-pagination="paginationd"
            >
              <Column :header="$t('general.action')" class="text-center" style="width: 172px">
                <template #body="{ data }">
                  <div v-if="data.status !== 'sale'" class="d-inline-flex gap-2 justify-content-center align-items-center" style="width: 156px">
                    <Button size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(data)" />
                    <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" />
                  </div>
                </template>
              </Column>
              <Column :header="$t('asset.asset_type')" field="asset_type_name_en" sortable></Column>
              <Column :header="$t('asset.category')" field="category_name_en"></Column>
              <Column :header="$t('asset.code')" field="code" sortable></Column>
              <Column :header="$t('asset.ecri_code')" field="ecri_code"></Column>
              <Column :header="$t('asset.sku')" field="sku"></Column>
              <Column :header="$t('asset.serial_no')" field="serial_no"></Column>
              <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
              <Column :header="$t('asset.model')" field="model_name"></Column>
              <Column :header="$t('asset.building')" field="building_name"></Column>
              <Column :header="$t('asset.status')" field="asset_status">
                <template #body="{ data }">
                  <!-- <AssestItemStatus :status="data.asset_status" /> -->
                  <span class="text-capitalize">{{ data.asset_status }}</span>
                </template>
              </Column>
              <Column :header="$t('asset.rent_status')" field="status"></Column>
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
          </template>
        </Card>
      </div>
    </div>

    <!-- <div class="row">
      <div class="col d-flex justify-content-end gap-3">
        <Button severity="secondary" outlined label="Back" @click.prevent="onClickBack" />
      </div>
    </div> -->
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import { useAssetService } from "@/services/asset.service";
import { GetAssetByModelRes, GetAssetListRes } from "@/services/model/asset.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { decode, encode } from "js-base64";
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import AssestItemStatus from "@/components/content/assetitem/AssestItemStatus.vue";
import { useBuildingService } from "@/services/building.service";
import { useBusinessUnitService } from "@/services/business-unit.service";
import { useDepartmentService } from "@/services/department.service";
import { Option, PagingNew } from "@/services/model/common.model";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useStateDataTable } from "@/stores/datatable.store";

const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const assetService = useAssetService();
const departmentService = useDepartmentService();
const buildingService = useBuildingService();
const businessUnitService = useBusinessUnitService();
const brandService = useBrandService();
const modelService = useModelService();
const stateDt = useStateDataTable("asset-detail-list");

const dataTableRef = ref<typeof MyDataTable | null>(null);
const routeParam = ref<GetAssetListRes>({});
const qty = ref<Number>(0);
const formValue = ref<GetAssetListRes>({});
const businessUnitOption = ref<Option[]>([]);
const buildingOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const paginationd = ref({
  page_size: Number(localStorage.getItem("page_size")) || 10,
  page_index: Number(localStorage.getItem("page_index")) || 0,
  total_records: 0,
});
const categoryOptionWrap = computed<Option[]>(() => {
  if (formValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === formValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});
const modelOptionWrap = computed<Option[]>(() => {
  if (formValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === formValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const assetItemStatus = ref([
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
  // { key: "draft", label: "Draft" },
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

async function onLoad() {
  try {
    // const detail = route.params.detail as string;
    // routeParam.value = JSON.parse(decode(detail));
    if (stateDt.criteria?.value) {
      formValue.value = stateDt.criteria.value;
    }

    const [departmentOptionRes, buildingOptionRes, businessUnitOptionRes, assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] =
      await Promise.all([
        departmentService.getOption(),
        buildingService.getOption(),
        businessUnitService.getOption(),
        assetService.getAssetTypeOption(),
        assetService.getAssetCategoryOption(),
        brandService.getBrandOption(),
        modelService.getModelOption(),
      ]);
    departmentOption.value = departmentOptionRes.data.data;
    buildingOption.value = buildingOptionRes.data.data;
    businessUnitOption.value = businessUnitOptionRes.data.data;
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSearch(criteria: any) {
  // console.log(formValue.value.item_no, "item_no");
  // console.log(formValue.value.code, "code");
  let criteriaReq: GetAssetListRes = {
    ...criteria,
    brand_name_en: null, //routeParam.value.brand_name_en,
    model_name: null, // routeParam.value.model_name,
    asset_type_name_en: null, // routeParam.value.asset_type_name_en,
    category_name_en: null, //routeParam.value.category_name_en,
    item_no: formValue.value.item_no,
    code: formValue.value.code,
    serial_no: formValue.value.serial_no,
    asset_status: formValue.value.asset_status,
    bu_id: formValue.value.bu_id,
    building_id: formValue.value.building_id,
    department_id: formValue.value.department_id,
    floor: formValue.value.floor,
    room: formValue.value.room,
    sku_no: formValue.value.sku_no,
    asset_type_id: formValue.value.asset_type_id,
    category_id: formValue.value.category_id,
    brand_id: formValue.value.brand_id,
    model_id: formValue.value.model_id,
    ecri_code: formValue.value.ecri_code,
  };

  let response = await assetService.getListByModel(criteriaReq);
  stateDt!.updateLastSearch(criteria, formValue.value);
  qty.value = response.data.data.length;
  return response.data;
}

async function onClickClear() {
  formValue.value.item_no = "";
  formValue.value.code = "";
  formValue.value.serial_no = "";
  formValue.value.asset_status = "";
  formValue.value.bu_id = "";
  formValue.value.building_id = "";
  formValue.value.department_id = "";
  formValue.value.floor = "";
  formValue.value.room = "";
  formValue.value.sku_no = "";
  formValue.value.asset_type_id = undefined;
  formValue.value.category_id = undefined;
  formValue.value.brand_id = undefined;
  formValue.value.model_id = undefined;
  formValue.value.ecri_code = "";

  localStorage.setItem("page_size", "");
  localStorage.setItem("page_index", "");
  localStorage.setItem("total_records", "");

  await dataTableRef.value?.search(paginationd.value, true);
}

function onAdd() {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "create",
      param: encode(
        JSON.stringify({
          ...routeParam.value,
        })
      ),
    },
  });
}

function onEdit(row: GetAssetByModelRes) {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: row.status !== "sale" ? "edit" : "view",
      param: encode(
        JSON.stringify({
          ...routeParam.value,
          id: row.uuid,
        })
      ),
    },
  });
}

function onView(row: GetAssetByModelRes) {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "view",
      param: encode(
        JSON.stringify({
          ...routeParam.value,
          id: row.uuid,
        })
      ),
    },
  });
}

async function onDelete(row: GetAssetByModelRes) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await assetService.deleteAssetItemById(row.uuid!);
      await dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

function onRowSelect(e) {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "view",
      param: encode(JSON.stringify({ ...routeParam.value, id: e.data.uuid })),
    },
  });
}

function onClickBack() {
  void router.back();
}

function onChangePage(e) {
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
}

async function onDownloadReport() {
  let criteriaReq: GetAssetListRes = {
    brand_name_en: routeParam.value.brand_name_en,
    model_name: routeParam.value.model_name,
    asset_type_name_en: routeParam.value.asset_type_name_en,
    category_name_en: routeParam.value.category_name_en,
    item_no: formValue.value.item_no,
    code: formValue.value.code,
    serial_no: formValue.value.serial_no,
    asset_status: formValue.value.asset_status,
    bu_id: formValue.value.bu_id,
    building_id: formValue.value.building_id,
    department_id: formValue.value.department_id,
    floor: formValue.value.floor,
    room: formValue.value.room,
    sku_no: formValue.value.sku_no,
    asset_type_id: formValue.value.asset_type_id,
    category_id: formValue.value.category_id,
    brand_id: formValue.value.brand_id,
    model_id: formValue.value.model_id,
    ecri_code: formValue.value.ecri_code,
  };
  void assetService.downloadDetailReport(criteriaReq);
}
</script>
