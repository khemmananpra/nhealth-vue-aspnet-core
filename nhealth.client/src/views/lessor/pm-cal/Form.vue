<template>
  <NHealthPage :title="`${$t('Detail')}`" :on-load="onLoad">
    <Accordion multiple :active-index="activeIndexTabs">
      <AccordionTab :header="$t('Detail')">
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.code") }}</span>
              <br />
              <span>{{ formValue.code }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.asset_id") }}</span>
              <br />
              <span>{{ formValue.asset_id }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.serial_no") }}</span>
              <br />
              <span>{{ formValue.serial_no }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.asset_name") }}</span>
              <br />
              <span>{{ formValue.asset_name }}</span>
            </div>
          </div>
          <div class="row mt-2">
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.asset_type") }}</span>
              <br />
              <span>{{ formValue.asset_type_name }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.category") }}</span>
              <br />
              <span>{{ formValue.category_name }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.brand") }}</span>
              <br />
              <span>{{ formValue.brand_name }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.model") }}</span>
              <br />
              <span>{{ formValue.model_name }}</span>
            </div>
          </div>
          <div class="row mt-2">
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.department") }}</span>
              <br />
              <span>{{ formValue.department_name }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.building") }}</span>
              <br />
              <span>{{ formValue.building_name }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.floor") }}</span>
              <br />
              <span>{{ formValue.floor }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.room") }}</span>
              <br />
              <span>{{ formValue.room }}</span>
            </div>
          </div>
          <div class="row mt-2">
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.registeration_date") }}</span>
              <br />
              <span v-format:date="formValue.registeration_date"></span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.risk_level") }}</span>
              <br />
              <span>{{ formValue.risk_level }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.supplier") }}</span>
              <br />
              <span>{{ formValue.supplier }}</span>
            </div>
            <div class="col col-md-3">
              <span class="fw-bold">{{ $t("asset.warranty_end_date") }}</span>
              <br />
              <span v-format:date="formValue.warranty_end_date"></span>
            </div>
          </div>
        </div>
      </AccordionTab>
      <AccordionTab :header="$t('pm-cal.schedule_history')">
        <MyDataTable
          ref="dataTableRef"
          :search-function="search"
          :initial-pagination="paginationd"
          :hiddenExportButton="true"
          :hidden-add-button="true"
          :hidden-edit-button="true"
          :hidden-view-button="true"
          :hidden-delete-button="true"
          tableStyle="min-width: 10rem"

        >
          <Column frozen>
              <template #body="{ data }"> 
                  <div class="d-flex gap-2">
                    <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" />
                  </div>
              </template>
          </Column>
          <Column field="year" header="Process Year"></Column>
          <Column field="plan_action" header="Action"></Column>
          <Column field="grouping" header="Grouping"></Column>
          <Column field="plan_type" header="Type"></Column>
          <Column field="team_name" header="Team"></Column>
          <Column field="vendor_name" header="Vendor"></Column>
          <Column field="frequency" header="Frequency"></Column>
          <Column field="last_pm" header="Plan Date">
            <template #body="{ data }">
              <span v-if="data.month != null">{{ formatMonth(data.month) }}/ {{ data.year }}</span>
            </template>
          </Column>
          <Column field="work_order_no" header="Work Order No."></Column>
          <Column field="completion_date" header="Close Date">
            <template #body="{ data }">
              <span v-format:date="data.completion_date"></span>
            </template> 
          </Column>
          <Column field="status" header="Status">
            <template #body="{ data }">
              <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.status) }}</span>
            </template>
          </Column>
          <Column field="pm_cal_result" header="Result" class="text-capitalize"></Column>
        </MyDataTable>
      </AccordionTab>
      <AccordionTab :header="$t('pm-cal.setup_pm')">
        <div class="row">
          <h3 class="fw-bold">{{ $t("Setup PM") }}</h3>
          <div class="col">
            <FormField :label="$t('pm-cal.type')" path="pmPlan.plan_type" :vee-validate="v$">
              <Dropdown
                v-model="formMain.pmPlan!.plan_type"
                :options="pmcalTypeOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.type')}`"
                reset-filter-on-hide
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.grouping')" path="pmPlan.grouping" :vee-validate="v$">
              <Dropdown
                v-model="formMain.pmPlan!.grouping"
                :options="groupingOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.grouping')}`"
                reset-filter-on-hide
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.team')" :path="(isPm && 'pmPlan.team_id') || undefined" :vee-validate="v$">
              <Dropdown
                v-model="formMain.pmPlan!.team_id"
                :options="teamOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.team')}`"
                reset-filter-on-hide
                :filter="true"
                :show-clear="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.vendor')" :path="(isPm && 'pmPlan.vendor_id') || undefined" :vee-validate="v$">
              <Dropdown
                v-model="formMain.pmPlan!.vendor_id"
                :options="vendorOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.vendor')}`"
                reset-filter-on-hide
                :filter="true"
                :show-clear="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.frequency')" :path="(isPm && 'pmPlan.frequency') || undefined" :vee-validate="v$">
              <InputNumber v-model="formMain.pmPlan!.frequency" :min="1" :max="24" />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.process_year')" path="pmPlan.year" :vee-validate="v$">
              <Calendar
                v-model="formMain.pmPlan!.year"
                dateFormat="yy"
                view="year"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.process_year')}`"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.next_pm_plan')" :path="(isPm && 'pmPlan.next_plan') || undefined" :vee-validate="v$">
              <Calendar
                v-model="formMain.pmPlan!.next_plan"
                dateFormat="mm/yy"
                view="month"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.next_pm_plan')}`"
              />
            </FormField>
          </div>
        </div>
        <div class="row">
          <h3 class="fw-bold">{{ $t("Setup CAL") }}</h3>
          <div class="col">
            <FormField :label="$t('pm-cal.type')" path="calPlan.plan_type" :vee-validate="v$">
              <Dropdown
                v-model="formMain.calPlan!.plan_type"
                :options="pmcalTypeOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.type')}`"
                reset-filter-on-hide
                :filter="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.grouping')" path="calPlan.grouping" :vee-validate="v$">
              <Dropdown
                v-model="formMain.calPlan!.grouping"
                :options="groupingOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.grouping')}`"
                reset-filter-on-hide
                :filter="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.team')" :path="(isCal && 'calPlan.team_id') || undefined" :vee-validate="v$">
              <Dropdown
                v-model="formMain.calPlan!.team_id"
                :options="teamOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.team')}`"
                reset-filter-on-hide
                :filter="true"
                :show-clear="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.vendor')" :path="(isCal && 'calPlan.vendor_id') || undefined" :vee-validate="v$">
              <Dropdown
                v-model="formMain.calPlan!.vendor_id"
                :options="vendorOption"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.vendor')}`"
                reset-filter-on-hide
                :filter="true"
                :show-clear="true"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.cal_frequency')" :path="(isCal && 'calPlan.frequency') || undefined" :vee-validate="v$">
              <InputNumber v-model="formMain.calPlan!.frequency" :min="1" :max="24" />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.process_year')" path="calPlan.year" :vee-validate="v$">
              <Calendar
                v-model="formMain.calPlan!.year"
                dateFormat="yy"
                view="year"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.process_year')}`"
              />
            </FormField>
          </div>
          <div class="col">
            <FormField :label="$t('pm-cal.next_cal_plan')" :path="(isCal && 'calPlan.next_plan') || undefined" :vee-validate="v$">
              <Calendar
                v-model="formMain.calPlan!.next_plan"
                dateFormat="mm/yy"
                view="month"
                :placeholder="`${$t('general.choose')} ${$t('pm-cal.next_cal_plan')}`"
              />
            </FormField>
          </div>
        </div>
      </AccordionTab>
    </Accordion>
    <div class="row pt-4">
      <div class="col d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import { PmCalPlanSearchCriteria, PmCalPlanRes, PmCalPlanReq } from "@/services/model/pm-cal.model";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { useNotification } from "@/stores/notification.store";
import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Option } from "@/services/model/common.model";
import { useDataOptionService } from "@/services/data-options.service";
import moment from "moment";
import { useStateDataTable } from "@/stores/datatable.store";

const dataOptionService = useDataOptionService();
const activeIndexTabs = ref([0, 1, 2]);
const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const pmcalService = usePmCalAssetService();
const pmCalHistory = ref();
const stateDt = useStateDataTable("pm-cal-plan-detail");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<PmCalPlanSearchCriteria>({});
const mode = ref<string>(route.params.mode as string);
const paginationd = ref({
  page_size: 10,
  page_index: 0,
  total_records: 0,
});
const formValue = ref<PmCalPlanRes>({});
const formMain = ref<PmCalPlanReq>({
  pmPlan: {
    plan_type: "",
    grouping: "",
    team_id: null,
    vendor_id: null,
    frequency: null,
    year: "",
    next_plan: null,
    asset_uuid: "",
  },
  calPlan: {
    plan_type: "",
    grouping: "",
    team_id: null,
    vendor_id: null,
    frequency: null,
    year: "",
    next_plan: null,
    asset_uuid: "",
  },
});

const pmcalTypeOption = ref<Option[]>([]);
const teamOption = ref<Option[]>([]);
const vendorOption = ref<Option[]>([]);
const groupingOption = ref<Option[]>([]);

const isPm = computed(() => formMain.value.pmPlan!.plan_type !== "no");
const isCal = computed(() => formMain.value.calPlan!.plan_type !== "no");

const role = computed<ValidationArgs>(() => ({
  pmPlan: {
    plan_type: { required },
    grouping: { required },
    team_id: { required: requiredIf(isPm) },
    vendor_id: { required: requiredIf(isPm) },
    frequency: { required: requiredIf(isPm) },
    year: { required },
    next_plan: { required: requiredIf(isPm) },
  },
  calPlan: {
    plan_type: { required },
    grouping: { required },
    team_id: { required: requiredIf(isCal) },
    vendor_id: { required: requiredIf(isCal) },
    frequency: { required: requiredIf(isCal) },
    year: { required },
    next_plan: { required: requiredIf(isCal) },
  },
}));

const formRules = computed<ValidationArgs>(() => {
  return role;
});

const v$ = useVuelidate(formRules, formMain, { $autoDirty: true, $lazy: true, $scope: false });

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : null;
    }
    if (mode.value !== "create" && route.params.id) {
      const response = await pmcalService.getPmCalPlanById(route.params.id as string);
      const { data:res } = response.data;
      const [ fres ] = res as PmCalPlanRes[];
      formValue.value = fres;
      pmCalHistory.value = res;
      const [pmCalTypeOptionRes, vendorOptionRes, teamOptionRes, assetGroupingRes] = await Promise.all([
        dataOptionService.getPmCalType(),
        dataOptionService.getVendor(),
        dataOptionService.getTeam(),
        dataOptionService.getAssetPmCalGrouping(),
      ]);
      pmcalTypeOption.value = pmCalTypeOptionRes.data.data;
      vendorOption.value = vendorOptionRes.data.data;
      teamOption.value = teamOptionRes.data.data;
      groupingOption.value = assetGroupingRes.data.data;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
async function search(criteria: any) {
  const response = await pmcalService.getPmCalPlanDetailList({
    ...criteria,
    ...criteriaValue.value,
    asset_uuid: route.params.id as string,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      formMain.value.calPlan!.year = (!!formMain.value.calPlan!.year && moment(formMain.value.calPlan!.year).format("YYYY")) || null;
      formMain.value.pmPlan!.year = (!!formMain.value.pmPlan!.year && moment(formMain.value.pmPlan!.year).format("YYYY")) || null;
      formMain.value.calPlan!.next_plan = (!!formMain.value.calPlan!.next_plan && new Date(formMain.value.calPlan!.next_plan)) || null;
      formMain.value.pmPlan!.next_plan = (!!formMain.value.pmPlan!.next_plan && new Date(formMain.value.pmPlan!.next_plan)) || null;
      formMain.value.calPlan!.asset_uuid = route.params.id as string;
      formMain.value.pmPlan!.asset_uuid = route.params.id as string;

      await isValidateInsert(formMain.value)
        .then(async (res) => {
          if (res.data.code == 200 && res.data.data == true) {
            try {
              const result = await notification.confirm("Have planned the PM/CAL already. Would you like to submit?");
              if (result.isConfirmed) {
                await pmcalService.createPlanPm(formMain.value);
                toast.success("Save Success");
                onClickBack();
              }
            } catch (err) {
              notification.error({ error: err });
            }
          } else {
            await pmcalService.createPlanPm(formMain.value);
            toast.success("Save Success");
            onClickBack();
          }
        })
        .catch((err) => {
          notification.error({ error: err });
        });
    } catch (err) {
      notification.error({ error: err });
    }
  }
}
async function isValidateInsert(params: any) {
  return await pmcalService.validatePmCalPlan(params);
}
function formatMonth(month: any) {
  return month < 10 && month != null ? `0${month}` : month;
}

function onClickBack() {
  void router.push({ name: "lessor-pm-cal-list" });
}

async function onDelete(data: any){
  try {
    const result = await notification.deleteConfirm("Do you want to delete this plan ?");
    if( !!result?.isConfirmed ) {
      console.log( data.uuid );
      await pmcalService.deletePmCalPlanById(data.uuid!);
      await dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>

<style></style>
