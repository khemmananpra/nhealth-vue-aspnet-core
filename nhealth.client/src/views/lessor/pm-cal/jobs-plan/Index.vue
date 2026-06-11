<template>
  <NHealthPage :title="$t('pm_cal.title.jobs_plan')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('jobs.field.detail')">
                <Dropdown
                  v-model="criteriaValue.file_name"
                  :options="jobDetailOptions"
                  optionLabel="name"
                  optionValue="code"
                  :filter="true"
                  :autoFilterFocus="true"
                  :placeholder="$t('jobs.field.detail.placeholder')"
                  :showClear="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('jobs.field.status')">
                <Dropdown
                  v-model="criteriaValue.status"
                  :options="jobStatusOptions"
                  optionLabel="name"
                  optionValue="code"
                  :filter="true"
                  :autoFilterFocus="true"
                  :placeholder="$t('jobs.field.status.placeholder')"
                  :showClear="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('jobs.field.result')">
                <Dropdown
                  v-model="criteriaValue.result"
                  :options="jobResultOption"
                  optionLabel="name"
                  optionValue="code"
                  :filter="true"
                  :autoFilterFocus="true"
                  :placeholder="$t('jobs.field.status.placeholder')"
                  :showClear="true"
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
                    hidden-view-button
                    hidden-add-button
                    hidden-delete-button
                    hidden-edit-button
                    :hiddenExportButton="false"
                    @on:export="onDownloadReport"
                    :initial-pagination="stateDt.pagination?.value"
                  >
                    <Column :header="$t('general.action')" align-frozen="right" frozen>
                      <template #body="{ data }">
                        <Button type="button" icon="pi pi-download" severity="secondary" outlined size="small" @click="exportData(data)" />
                      </template>
                    </Column>
                    <Column header="Id" field="id"></Column>
                    <Column :header="$t('jobs.field.job_type')" field="job_type"></Column>
                    <Column :header="$t('jobs.field.detail')" field="file_name"></Column>
                    <Column :header="$t('jobs.field.status')" field="status"></Column>
                    <Column
                      :header="$t('jobs.table.field.total_record')"
                      field="total_record"
                      class="text-end"
                      style="padding-right: 1rem !important"
                    ></Column>
                    <Column :header="$t('jobs.table.field.success')" field="success" class="text-end" style="padding-right: 1rem !important"></Column>
                    <Column :header="$t('jobs.table.field.error')" field="error" class="text-end" style="padding-right: 1rem !important"></Column>
                    <Column :header="$t('general.master.created_by')" field="created_by"></Column>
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
import { useJobService } from "@/services/job.service";
import { Option } from "@/services/model/common.model";
import { GetJobListReq, GetJobListRes } from "@/services/model/job.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { usePmCalAssetService } from "@/services/pm-cal.service";
const job_type = "pm_cal_plan";
const notification = useNotification();
const jobService = useJobService();

const criteriaValue = ref<GetJobListReq>({});
const stateDt = useStateDataTable("pm-cal-plan-job");

const jobDetailOptions = ref<Option[]>([]);
const jobTypeOptions = ref<Option[]>([]);
const jobStatusOptions = ref<Option[]>([]);
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const jobResultOption = ref<Option[]>([
  { code: "success", name: "Success" },
  { code: "error", name: "Error" },
]);

async function onLoad() {
  try {
    const [jobDetailOptionRes, jobTypeOptionRes, jobStatusOptionRes] = await Promise.all([
      jobService.getJobDetailOptionPmCalPlan(),
      jobService.getJobTypeOption(),
      jobService.getJobStatusOption(),
    ]);

    jobDetailOptions.value = jobDetailOptionRes.data.data;
    jobTypeOptions.value = jobTypeOptionRes.data.data;
    jobStatusOptions.value = jobStatusOptionRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const response = await jobService.getPmCalPlanList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData(row: GetJobListRes) {
  void pmcalPlanService.exportJobResult(row.uuid!);
}

async function onDownloadReport() {
  void jobService.downloadReportPmCalPlan({ ...criteriaValue.value });
}
</script>

<style scoped></style>
