<template>
  <NHealthPage :title="$t('report.annualMaintenanceSchedule')" :on-load="onLoad">
    <div class="col">
      <Card>
        <template #content>
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.y')" class="fw-bold" path="year" :vee-validate="v$">
                <Calendar
                  v-model="criteriaValue.year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')" class="fw-bold" >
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

            <div class="col-12 col-md-4 mt-2">
              <div class="col d-inline-flex justify-content-end gap-3 mt-4">
                <Button severity="secondary" size="small" :label="$t('general.download_report')"
                  @click.prevent="onDownloadReport()" />
                <Button severity="secondary" outlined size="small" :label="$t('general.clear')"
                  @click.prevent="clear()" />
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { Option } from "@/services/model/common.model";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useNotification } from "@/stores/notification.store";
import { ReportPmCalPlanPerYearReq } from "@/services/model/report.model";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { useDepartmentService } from "@/services/department.service";
import moment from "moment";
import { required } from "@vuelidate/validators";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";

const toast = toastMsg();
const pmcalService = usePmCalAssetService();
const notification = useNotification();
const departmentService = useDepartmentService();
const departmentOption = ref<Option[]>([]);
const criteriaValue = ref<ReportPmCalPlanPerYearReq>({});

async function onLoad() {
  try {
    const [deptOptionRes] = await Promise.all([departmentService.getOption()]);
    departmentOption.value = deptOptionRes.data.data;

  } catch (err) {
    notification.error({ error: err });
  }
}

const formRule = computed<ValidationArgs<ReportPmCalPlanPerYearReq>>(() => ({
  year: { required },
}));
const v$ = useVuelidate(formRule, criteriaValue, { $autoDirty: true, $lazy: true });

async function onDownloadReport() {
  const mainValid = await v$.value.$validate();
  if (!mainValid) { return; }
  let criteriaReq: ReportPmCalPlanPerYearReq = {
    year: criteriaValue.value.year ? moment(criteriaValue.value.year).format("YYYY") : "",
    department_id: criteriaValue.value.department_id,
  };
  try {
    await pmcalService.downloadReportPmCalPlanPerYear(criteriaReq);
  } catch (err) {
    toast.error("File not found!");
  }
}
function clear() {
  criteriaValue.value = {};
}
</script>

<style></style>
