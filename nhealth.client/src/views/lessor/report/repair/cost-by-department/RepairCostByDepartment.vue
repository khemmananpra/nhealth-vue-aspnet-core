<template>
  <NHealthPage :title="$t('report.repairCostByDepartment')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row">

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.y')">
                <Calendar
                  v-model="criteriaValue.year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.m')">
                <Calendar
                  v-model="criteriaValue.month"
                  view="month"
                  dateFormat="m"
                  :placeholder="$t('report.m', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  :options="departmentOption"
                  :placeholder="$t('report.department', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.repair_cost')">
                <Dropdown
                  v-model="criteriaValue.repair_cost"
                  :options="reportReapirCostOption"
                  :placeholder="$t('report.repair_cost', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-onHide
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
            <MyDataTable
              ref="dataTableRef"
              dataKey=""
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              :hiddenAllButton="true"
              :remote="true"
              class="my-report"              
              show-row-number
            >
              <template #header-right>
                <Button
                  icon="pi pi-file-excel"
                  severity="secondary"
                  outlined
                  size="small"
                  :label="$t('general.download_report')"
                  @click="onDownloadReport()"
                />
              </template>
              <!-- <Column :header="$t('report.tb.no')">
                <template #body="{ data,index }">
                  <span>{{ index+1 }}</span>
                </template>
              </Column> -->
              <Column :header="$t('report.y')" field="year"></Column>
              <Column :header="$t('report.m')" field="month_name"></Column>
              <Column :header="$t('report.tb.hospital')" field="hospital_name"></Column>
              <Column :header="$t('report.repair_cost_by_department.department')" field="department_name"></Column>
              <Column :header="$t('report.tb.request')" class="text-end" field="number_of_request">
                <template #body="{ data }">
                  <a @click="onDetail(data)" class="text-primary fw-bold">{{data.number_of_request}} </a>
                </template>
              </Column>
              <Column :header="$t('report.tb.labor_cost')" class="text-end" field="labor_cost">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.labor_cost) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.tb.outside_cost')" class="text-end" field="outside_wages">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.outside_wages) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.tb.spare_part_cost')" class="text-end" field="spare_part_cost">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.spare_part_cost) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.tb.total_repair_cost')" class="text-end" field="repair_cost">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.repair_cost) }}</span>
                </template>
              </Column>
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
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { parseJwt } from "@/utils/index";
import { useRepairAssetService } from "@/services/repair.service";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useUserStore } from "@/stores/user.store";
import moment from "moment";
import { useDevice } from "@/stores/device.store";
import { ReportReapirCostByDepartmentReq, ReportReapirCostByDepartmentDetailReq } from "@/services/model/report.model";
import { snakeCaseToCapitalCase, numberWithComma } from "@/utils";
import { encode, decode } from "js-base64";
const device = useDevice();
const userStore = useUserStore();
const notification = useNotification();
const repairService = useRepairAssetService();
const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("repair-cost-by-department-report");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<ReportReapirCostByDepartmentReq>({});
const reportReapirCostOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);

const authData = parseJwt(userStore.token.value);
// const formRules = computed<ValidationArgs>(() => ({
//   year: { required },
// }));
// const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    const [reportReapirCostRes, deptOptionRes] = await Promise.all([dataOptionService.getRepairCostOptions(), departmentService.getOption()]);
    reportReapirCostOption.value = reportReapirCostRes.data.data;
    departmentOption.value = deptOptionRes.data.data;

  } catch (err) {
    notification.error({ error: err });
  }
}

async function validateSearch() {
  dataTableRef.value?.search({ page_index: 0 });
}

async function search(criteria: any) {
  const response = await repairService.getRepairCostByDepartment({
    ...criteria,
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY")) ||  moment().format("YYYY"),
    month: (!!criteriaValue.value?.month && moment(criteriaValue.value.month).format("M")) ||  null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);

  return response.data;
  // return { data:[] } as any;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

function onDetail(row: ReportReapirCostByDepartmentDetailReq) {
  void router.push({ name: "lessor-report-repair-cost-by-department-detail", 
    params: { mode: "detail", data: encode(JSON.stringify({
      year: row.year,
      month: row.month,
      department_id: row.department_id,
      department_name: row.department_name,
      number_of_request: row.number_of_request,
      month_name: row.month_name,
    })) 
  }});
}

async function onDownloadReport() {
  void repairService.downloadRepairCostByDepartment({
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY")) || moment().format("YYYY"),
    month: (!!criteriaValue.value?.month && moment(criteriaValue.value.month).format("M")) ||  null,
  });
}

</script>

<style lang="scss" scoped>
:deep(.p-btn--link) {
  border: none;
  background-color: transparent;
  box-shadow: none !important;
  font-size: clamp(0.698rem, 0.68vw, 14px);
  color: var(--primary-color);
}

:deep(.my-report .p-datatable .p-datatable-tbody > tr > td) {
  text-align: left;
  border: 1px solid #fff;
  border-width: 0 0 1px 0;
  padding: 1rem 1rem;
  vertical-align: baseline;
  padding-top: 0.7rem !important;
}
</style>
