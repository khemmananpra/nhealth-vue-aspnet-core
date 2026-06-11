<template>
  <NHealthPage :title="$t('repair.title.home')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">

          <!-- Asset Detail -->

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_id')">
                  <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.enter')})" />
              </FormField>
            </div>
    
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.status')">
                <Dropdown
                  v-model="criteriaValue.asset_status"
                  :options="assetStatusOption"
                  :placeholder="$t('report.status', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.type_name')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('repair.type_name', { pre: $t('cm.choose') })"
                  :filter="true"
                  style="height: 40px;"
                  ref="brandRef"
                />
              </FormField>
            </div> 

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.category_name')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  :placeholder="$t('report.category_name', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>  
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.owner_department')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  :options="departmentOption"
                  :placeholder="$t('repair.owner_department', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  :filter="true"
                  :showClear="true"
                  :placeholder="$t('report.brand_name', { pre: $t('cm.choose') })"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.model_name')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  :placeholder="$t('report.model_name', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  ref="modelRef"
                />
              </FormField>
            </div> 

            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.serial_no')">
                  <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', {pre: $t('cm.enter')})" />
              </FormField>
            </div> 

          <!-- Asset Detail -->      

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
                    hidden-add-button
                    hidden-action-button
                    data-key=""
                  >
                    <Column :header="$t('general.action')" frozen>
                      <template #body="{ data }"> 
                        <div class="d-flex gap-2">
                          <Button 
                          size="small" 
                          severity="secondary" 
                          class="bn-in-tb" 
                          :label="$t('repair.bn.request')" 
                          @click.prevent="onRequestRepairAsset(data)"  
                          v-if="userStrore.isPermission('portal_repair_request_request_asset')"
                          /> 
                        </div>
                      </template>
                    </Column> 
                    <Column :header="$t('repair.tb.code')" field="code" sortable></Column>
                    <Column :header="$t('repair.tb.asset_id')" field="asset_id" ></Column>
                    <Column :header="$t('repair.tb.type_name')" field="asset_type_name_en"></Column>
                    <Column :header="$t('repair.tb.category_name')" field="category_name_en"></Column>
                    <Column :header="$t('repair.tb.brand_name')" field="brand_name_en"></Column>
                    <Column :header="$t('repair.tb.model_name')" field="model_name"></Column>
                    <Column :header="$t('repair.tb.serial_no')" field="serial_no"></Column>
                    <Column :header="$t('repair.tb.owner_department')" field="department_name"></Column>
                    <Column :header="$t('report.tb.status')" field="status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.asset_status) }}</span>
                      </template>
                    </Column>

                    <template #header-right >
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click.prevent="exportData" 
                        v-if="userStrore.isPermission('portal_repair_request_download')"
                      />
                      <Button 
                        size="small" 
                        severity="secondary" 
                        :label="$t('repair.bn.request_component')" 
                        @click.prevent="onRequestRepairComponent" 
                        v-if="userStrore.isPermission('portal_repair_request_request_component')"
                      /> 
                    </template>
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
 
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { computed, ref } from "vue";
import { useRepairAssetService } from "@/services/repair.service"; 
import moment from "moment";
import { Option } from "@/services/model/common.model";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useAssetService } from "@/services/asset.service"; 

import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import { RepairAssetSearchReq, RepairAssetSearchRes } from "@/services/model/repair.model";
import { useUserStore } from "@/stores/user.store";

const userStrore = useUserStore();
const notification = useNotification(); 
const toast = toastMsg();
const router = useRouter();

const APPROVE_PROCESS:string[] | null | undefined = ['waiting_approve', 'completed'];

const criteriaValue = ref<RepairAssetSearchReq>({});
const stateDt = useStateDataTable("request-repair");
 
const reqService = useRepairAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();

const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const assetStatusOption = ref<Option[]>([]);

// const formRules = computed<ValidationArgs>(() => ({
//   year: { required }
// }));

// const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOption.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOption.value;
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
    const [
      deptOptionRes,
      brandOptionRes, 
      modelOptionRes,
      categoryOptionRes,
      assetTypeOptionRes, 
      assetStatusOptionRes, 
    ] = await Promise.all([ 

      departmentService.getOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      assetSetvice.getAssetCategoryOption(),
      assetSetvice.getAssetTypeOption(), 
      dataOptionService.getAssetStatus(), 
    ]); 

    departmentOption.value = deptOptionRes.data.data;  
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data; 
    assetStatusOption.value = assetStatusOptionRes.data.data; 

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) { 

  const response = await reqService.searchAssetRepair({ 
    ...criteria, 
    ...criteriaValue.value, 
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = { };
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void reqService.exportAssetRepair({...criteriaValue.value, });
}

async function onRequestRepairAsset(data: RepairAssetSearchRes){
  const { uuid } = data;
  
  void router.push({ 
    name: "lessor-asset-repair-asset-form", 
    params: { code: uuid },
  });
}

async function onRequestRepairComponent(){
  void router.push({ 
    name: "lessor-asset-repair-component-form",
  });
}
 

</script>

<style scoped></style>
