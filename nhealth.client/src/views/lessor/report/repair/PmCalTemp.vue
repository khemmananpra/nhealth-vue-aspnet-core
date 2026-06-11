<template>
  <NHealthPage :title="$t('menus.report.pmcalTemp')">
    <div class="col">
      <Card>
        <template #content>
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField label="Report" class="fw-bold" path="report_name" :vee-validate="v$">
                <Dropdown :filter="true" placeholder="Please select" v-model="criteriaValue.report_name"
                  :options="option" option-label="label" option-value="key" style="height: 40px" reset-filter-on-hide />
              </FormField>
            </div>
            <div class="col-12 col-md-2">
              <FormField label="Period" class="fw-bold" path="report_period" :vee-validate="v$">
                <Calendar v-model="criteriaValue.report_period" view="month" showIcon dateFormat="mm/yy"
                  :placeholder="`${$t('general.choose')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4 mt-2">
              <div class="d-inline-flex align-items-center gap-3 mt-4">
                <Button severity="secondary" outlined size="small" :label="$t('general.download_report')"
                  @click.prevent="onDownloadReport()" />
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
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useNotification } from "@/stores/notification.store";
import { ReportTempReq } from "@/services/model/report.model";
import { useAssetService } from "@/services/asset.service";
import moment from "moment";
import { required } from "@vuelidate/validators";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";

const toast = toastMsg();
const assetService = useAssetService();
const notification = useNotification();
const criteriaValue = ref<ReportTempReq>({});
const formRule = computed<ValidationArgs<ReportTempReq>>(() => ({
  report_name: { required },
  report_period: { required },
}));
const v$ = useVuelidate(formRule, criteriaValue, { $autoDirty: true, $lazy: true });
const option = ref([
  { key: "pm_maintenance_schedule_year", label: "ตารางแผนการบำรุงรักษาประจำปี" },
  { key: "pm_monthly_report_maintenance", label: "รายงานเครื่องที่ต้องบำรุงรักษารายเดือน" },
  { key: "pm_report_machines_overdue", label: "รายงานเครื่องที่ค้าง (ไม่ได้รับการบำรุงรักษา)" },
  { key: "pm_history_report_calibration_list", label: "รายงานประวัติการสอบเทียบของครุภัณฑ์แต่ละรายการ (เครื่องใหม่หรือผ่านการปรับปรุงซ่อมแซม)" },
]);

async function onDownloadReport() {
  const mainValid = await v$.value.$validate();
  if (!mainValid) { return; }
  let criteriaReq: ReportTempReq = {
    report_name: criteriaValue.value.report_name,
    report_period: criteriaValue.value.report_period ? moment(criteriaValue.value.report_period).format("YYYY-MM") : "",
  };
  try {
    await assetService.downloadReportPmRepairTemp(criteriaReq);
  } catch (err) {
    toast.error("File not found!");
  }
}
</script>

<style></style>
