<template>
    <NHealthPage :title="$t('report.repairCostByDepartmentDetail')" :on-load="onLoad">
      <div class="fw-bold" style="padding-left: 1.3rem;" v-html="$t('report.subRepairCostByDepartmentDetail', { 
        dept: criteriaValue.department_name,
        year: criteriaValue.year,
        month: criteriaValue.month_name,
        total_row: criteriaValue.number_of_request,
      })"></div>
      <div class="row">
        <div class="col">
          <Card>
            <template #content>
              <MyDataTable
                ref="dataTableRef"
                dataKey="request_id"
                :search-function="search"
                :initial-pagination="stateDt.pagination?.value"
                :hiddenAllButton="true"
                :remote="true"
                class="my-report"
                show-footer-group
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
                <Column :header="$t('report.repair_cost_by_department_detail.work_order')" field="request_id"></Column>
                <Column :header="$t('report.tb.code')" field="code"></Column>
                <Column :header="$t('report.repair_cost_by_department_detail.asset_id')" field="asset_id"></Column>
                <Column :header="$t('report.repair_cost_by_department_detail.asset_name')" field="asset_name"></Column>
                <Column :header="$t('report.tb.brand_name')" field="brand_name_en"></Column>
                <Column :header="$t('report.tb.model_name')" field="model_name"></Column>
                <Column :header="$t('report.repair_cost_by_department_detail.serial_no')" field="serial_no"></Column>
                <Column :header="$t('report.tb.request_date')">
                    <template #body="{ data }">
                        <span v-format:date="data.request_date"></span>
                    </template>
                </Column>
                <Column :header="$t('report.tb.closed_date')">
                    <template #body="{ data }">
                        <span v-format:date="data.closed_date"></span>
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
                <Column 
                  :header="$t('report.tb.total_repair_cost')" 
                  class="text-end" 
                  field="repair_cost"
                  style="padding-right: 1.3rem !important; width: 8% !important; background: #f8f9fa !important"
                  alignFrozen="right"
                  frozen
                >
                    <template #body="{ data }">
                      <span>{{ numberWithComma(data.repair_cost) }}</span>
                    </template>
                </Column>
                <template #my-column-foot>
                <Row>
                  <Column :footer="$t('report.repair_cost_by_department_detail.total_repair_cost')" :colspan="13" footer-style="text-align:start" />
                  <Column
                    :footer="String(numberWithComma(summaryTotal || 0))"
                    footer-style="text-align:end; padding-right: 1.3rem;"
                    frozen
                    alignFrozen="right"
                  />
                </Row>
              </template>
              </MyDataTable>
            </template>
          </Card>
        </div>
      </div>
      <div class="row pt-4">
      <div class="col d-flex justify-content gap-3">
        <Button severity="secondary" outlined :label="$t('general.back')" @click.prevent="onClickBack" />
      </div>
    </div>
    </NHealthPage>
  </template>
  
  <script setup lang="ts">
  import MyDataTable from "@/components/content/MyDataTable.vue";
  import NHealthPage from "@/components/layout/NHealthPage.vue";
  import { Option } from "@/services/model/common.model";
  import { useStateDataTable } from "@/stores/datatable.store";
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import { ref, computed } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { parseJwt } from "@/utils/index";
  import { useRepairAssetService } from "@/services/repair.service";
  import { useDepartmentService } from "@/services/department.service";
  import { useDataOptionService } from "@/services/data-options.service";
  import { useUserStore } from "@/stores/user.store";
  import moment from "moment";
  import { useDevice } from "@/stores/device.store";
  import { ReportReapirCostByDepartmentDetailReq } from "@/services/model/report.model";
  import { snakeCaseToCapitalCase, numberWithComma } from "@/utils";
  import { decode } from "js-base64";
  const device = useDevice();
  const userStore = useUserStore();
  const notification = useNotification();
  const repairService = useRepairAssetService();
  const departmentService = useDepartmentService();
  const dataOptionService = useDataOptionService();
  const route = useRoute();
  const router = useRouter();
  const toast = toastMsg();
  const stateDt = useStateDataTable("repair-cost-by-department-detail-report");
  const dataTableRef = ref<typeof MyDataTable | null>(null);
  const criteriaValue = ref<ReportReapirCostByDepartmentDetailReq>({});
  const summaryTotal = ref<string>();
  
  async function onLoad() {
    try {
      if (!!route.params.data) {
        const detail = route.params.data as string;
        criteriaValue.value = JSON.parse(decode(detail)) as ReportReapirCostByDepartmentDetailReq
      }
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function search(criteria: any) {
    const response = await repairService.getRepairCostByDepartmentDetail({
      ...criteria,
      ...criteriaValue.value,
    });
    stateDt!.updateLastSearch(criteria, criteriaValue.value);
    const { summary } = response.data as any;
    summaryTotal.value = summary;
    return response.data;
  }
  
  async function onDownloadReport() {
    void repairService.downloadRepairCostByDepartmentDetail({
      ...criteriaValue.value,
    });
  }
  
  function onClickBack() {
    void router.push({ name: "lessor-report-repair-cost-by-department" });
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
  