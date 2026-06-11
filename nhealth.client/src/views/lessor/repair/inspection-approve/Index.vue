<template>
  <NHealthPage :title="$t('repair.title.inspection.approve_list')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">

          <!-- #region Criteria input field -->
          
            <div class="col-12 col-sm-4 col-md-4">
              <FormField :label="$t('repair.work_order')">
                  <InputText v-model="criteriaValue.work_order_no" :placeholder="$t('repair.work_order', {pre: $t('cm.input')})" />
              </FormField>
            </div>

            <div class="col-12 col-sm-4 col-md-4">
              <FormField :label="$t('report.asset_id')">
                  <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', {pre: $t('cm.input')})" />
              </FormField>
            </div>

            <div class="col-12 col-sm-4 col-md-4">
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.input')})" />
              </FormField>
            </div>

          <!-- #endregion -->

          <!-- #region Criteria dropdown/choose Date field row 1 -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.status')">
              <Dropdown
                v-model="criteriaValue.inspection_status"
                :options="inspectionStatusOption"
                option-label="name"
                option-value="code"
                :placeholder="$t('repair.status', {pre: $t('cm.select')})"
                :filter="true"
                style="height: 40px;"
                show-clear
              />
            </FormField>
          </div>   

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.inspection.date_from')" >
              <Calendar
                id="form-24h"
                v-model="criteriaValue.inspection_date_start"
                dateFormat="dd/mm/yy" 
                show-icon
                @date-select="(d:Date) => { 
                  // console.log( d );
                  if( !!criteriaValue.inspection_date_end && d > criteriaValue.inspection_date_end ) criteriaValue.inspection_date_end = null; 
                }"
                :placeholder="$t('repair.inspection.date_from', {pre: $t('cm.choose')})"
              />
            </FormField>
          </div>

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.inspection.date_to', {sub: ''})" >
              <Calendar
                id="to-24h"
                v-model="criteriaValue.inspection_date_end"
                dateFormat="dd/mm/yy"
                show-icon
                :min-date="(criteriaValue.inspection_date_start as Date)"
                :placeholder="$t('repair.inspection.date_to', {pre: $t('cm.choose')})"
              />
            </FormField>
          </div>

          <!-- #endregion -->
 
          <!-- #region Criteria dropdown/choose 2  -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.type_name')">
              <Dropdown
                v-model="criteriaValue.asset_type_id"
                :options="assetTypeOption"
                :placeholder="$t('repair.type_name', {pre: $t('cm.select')})"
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
            <FormField :label="$t('repair.category_name')">
              <Dropdown
                v-model="criteriaValue.category_id"
                :options="categoryOptionWrap"
                :placeholder="$t('repair.category_name', {pre: $t('cm.select')})"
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
            <FormField :label="$t('repair.request.department')">
              <Dropdown
                v-model="criteriaValue.request_department_name"
                :options="departmentOption"
                :placeholder="$t('repair.request.department', { pre: $t('cm.select') })"
                :filter="true"
                :showClear="true" 
                option-label="name"
                option-value="name"
                style="height: 40px;"
                reset-filter-on-hide
              />
            </FormField>
          </div>

          <!-- #endregion -->

          <!-- #region Criteria input  -->

          <div class="col-12 col-sm-4 col-md-4">
             <FormField :label="$t('repair.serial_no')">
                 <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', {pre: $t('cm.input')})" />
             </FormField>
          </div> 

          <!-- #endregion -->
          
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
                    id="tb-repair-work-order-inspection"
                  >
                    <Column :header="$t('general.action')" style="min-width: 90px; max-width: 90px;" frozen>
                      <template #body="{ data }">
                        <div class="d-flex gap-2">
                          <Button size="small" icon="pi pi-eye" outlined severity="primary"
                            class="bn-in-tb"
                            style="width: 1.78rem;"
                            @click.prevent="gotoProcess(data)"
                            v-if="userStrore.isPermission('portal_repair_inspection_approve', 'portal_repair_inspection_view')"
                          />
                          <Button size="small" icon="pi pi-pencil" outlined severity="success"
                            class="bn-in-tb"
                            style="width: 1.78rem;"
                            @click.prevent="gotoProcess(data)"
                            v-if="userStrore.isPermission('portal_repair_inspection_approve', 'portal_repair_inspection_view') && data.is_approver"
                          />
                        </div>
                      </template>
                    </Column> 
                    <Column :header="$t('repair.tb.code')" field="code" style="min-width: 105px; max-width: 105px;" frozen />
                    <Column :header="$t('repair.tb.inspection_date')" field="request_date" >
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ moment(data.inspection_date).format("DD/MM/YYYY") }}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('repair.tb.status')" field="status">
                      <template #body="{ data }">
                        <!-- <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.status) }}</span> -->
                        <TagInspectionStatus :status="data.status ?? ''" />
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.work_order')" field="work_order_no" />
                    <Column :header="$t('repair.tb.request_type')" field="request_type">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.request_type) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.category_name')" field="category_name_en" />
                    <Column :header="$t('repair.tb.brand_name')" field="brand_name_en" />
                    <Column :header="$t('repair.tb.model_name')" field="model_name" />
                    <Column :header="$t('repair.tb.serial_no')" field="serial_no" />
                    <Column :header="$t('repair.tb.cause_of_failure')" field="symptom">
                      <template #body="{ data }">
                        <pre class="h-100 overflow-hidden" style="font-family: inherit; margin: 0;">{{ snakeCaseToCapitalCase(data.symptom) }}</pre>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.requester')" field="requester">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.requester }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.request_department')" field="department_name" />
                    <Column :header="$t('repair.tb.approver')" field="approver">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.approver }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.approve_date')" field="approve_date" >
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ moment(data.approve_date).isValid() ? moment(data.approve_date).format("DD/MM/YYYY") : "" }}</span>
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
                        v-if="userStrore.isPermission('portal_repair_inspection_download')"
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
import { RepairWorkOrderCountStatus, RepairWorkOrderInspectionSearchReq } from "@/services/model/repair.model"; 
import TagInspectionStatus from "./content/TagInspectionStatus.vue";
import { useUserStore } from "@/stores/user.store";

const userStrore = useUserStore();
const notification = useNotification(); 
const toast = toastMsg();
const router = useRouter();

const criteriaValue = ref<RepairWorkOrderInspectionSearchReq>({});
const stateDt = useStateDataTable("work-order-repair-inspection-approve");
 
const reqService = useRepairAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();

const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const inspectionStatusOption = ref<Option[]>([]);
 

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOption.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOption.value;
  }
});

async function onLoad() {
  try { 
    const [
      deptOptionRes, 
      categoryOptionRes,
      assetTypeOptionRes,

      inspectionStatusOptionRes,
    ] = await Promise.all([ 

      departmentService.getOption(),
      assetSetvice.getAssetCategoryOption(),
      assetSetvice.getAssetTypeOption(),
      dataOptionService.getRepairInspectionStatus()
    ]); 

    departmentOption.value = deptOptionRes.data.data;   
    categoryOption.value = categoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data;
    inspectionStatusOption.value = inspectionStatusOptionRes.data.data;
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value; 
      criteriaValue.value.inspection_date_start = !!criteriaValue.value.inspection_date_start ? new Date(String(criteriaValue.value.inspection_date_start)) : null;
      criteriaValue.value.inspection_date_end = !!criteriaValue.value.inspection_date_end ? new Date(String(criteriaValue.value.inspection_date_end)) : null;
    }

  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) { 

  const response = await reqService.searchRepairWorkOrderInspection({ 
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
  void reqService.exportRepairInspectionForApprove({...criteriaValue.value, });
}

async function gotoProcess(data: any){
  const { uuid } = data;
  void router.push({ 
    name: "lessor-repair-inspection-approve-form", 
    params: { code: uuid},
  });
}

</script>
<style lang="scss">
#tb-repair-work-order-inspection table.p-datatable-table tbody tr td {
  padding-top: 8px !important;
  vertical-align: top !important;
} 

#tb-repair-work-order-inspection .p-datatable .p-datatable-tbody > tr:focus {
    outline: 0rem solid var(--secondary-color-light-2);
    outline-offset: 0rem;
}
</style>