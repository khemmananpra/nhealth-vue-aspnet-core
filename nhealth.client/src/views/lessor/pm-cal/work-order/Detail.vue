<template>
  <NHealthPage :title="$t('pm_cal.title.work_order_detail')" :on-load="onLoad">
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
                    <template #header-right>
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click="exportData()"
                      />
                    </template>
                    <Column :header="$t('pm_cal.tb.work_order')" field="work_order_no"  sortable></Column>
                    <Column :header="$t('pm_cal.tb.code')" field="code"  sortable></Column>
                    <Column :header="$t('pm_cal.tb.type_name')" field="asset_type_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.category_name')" field="category_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.brand_name')" field="brand_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.model_name')" field="model_name"></Column>
                    <Column :header="$t('pm_cal.tb.serial_no')" field="serial_no"></Column>
                    <Column :header="$t('pm_cal.tb.plan_action')" field="plan_action" sortable>
                      <template #body="{ data }">
                        <span >{{data.plan_action?.toUpperCase()}}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('pm_cal.tb.plan_type')" field="plan_type" sortable>
                      <template #body="{ data }">
                        <span >{{snakeCaseToCapitalCase(data.plan_type)}}</span>
                      </template>   
                    </Column>
                    <Column field="frequency" header-class="text-center" body-class="text-end pe-4" body-style="padding-right: 1.4rem !important">
                      <template #header>
                        <span >{{$t('pm_cal.tb.frequency')}}<br />({{ $t('pm_cal.tb.month') }})</span>
                      </template>                    
                    </Column>
                    <Column  field="start_plan_date" class="text-center" >
                      <template #header>
                        <span >{{$t('pm_cal.tb.plan_date')}}<br />({{ $t('pm_cal.tb.month') }}/{{ $t('pm_cal.tb.year') }})</span>
                      </template>  
                      <template #body="{ data }">
                        <span >{{moment(data.start_plan_date).format("MM/YYYY")}}</span>
                      </template>
                    </Column>  
                    <Column :header="$t('pm_cal.tb.department')" field="department_name"></Column>
                  </MyDataTable>
                </div> 
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
    <div class="row pt-4">
      <div class="col d-flex justify-content-end gap-3">
        <Button severity="secondary" outlined :label="$t('general.back')" @click.prevent="black" />
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
 
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { PmCalWorkOrderReq } from "@/services/model/pm-cal.model";
import moment from "moment";
import { useRoute, useRouter } from "vue-router";
import { decode } from "js-base64";
import { snakeCaseToCapitalCase } from "@/utils";
import { useStateDataTable } from "@/stores/datatable.store";

const notification = useNotification(); 
const route = useRoute();
const router = useRouter();
const stateDt = useStateDataTable("pm-cal-work-order-detail");
const criteriaValue = ref<PmCalWorkOrderReq>({});
 
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

async function onLoad() {
  try {  
    if (!!route.params.parm) {
      criteriaValue.value = JSON.parse( decode( String(route.params.parm) ) );
      // console.log( criteriaValue.value );
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {  
  const response = await pmcalPlanService.getPmCalWorkOrderDetail({ 
    ...criteria, 
    ...criteriaValue.value,
  }); 
 
  return response.data;
}

async function exportData() {
  void pmcalPlanService.exportPmCalWorkOrderDetail({  
    ...criteriaValue.value,
    // year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
}

async function black(){
  void router.push({ name: "lessor-pm-cal-work-order" });
}

</script>

<style scoped></style>
