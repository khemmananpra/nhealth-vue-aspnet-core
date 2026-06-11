<template>
    <NHealthPage :title="$t('borrow.performance_summary_report')" :on-load="onLoad">
      <div class="row">
        <div class="col">
          <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
            <div class="row">
              <div class="col-12 col-md-4">
                <FormField :label="$t('cm.year')" path="year" :vee-validate="v$">
                    <Calendar 
                        v-model="criteriaValue.year" 
                        view="year" 
                        dateFormat="yy" 
                        :placeholder="$t('cm.year', {select: $t('cm.select')})" /> 
                </FormField>
            </div>
            
            <div class="col-12 col-md-4">
                <FormField :label="$t('cm.month')" path="month" >
                    <Calendar 
                        v-model="criteriaValue.month" 
                        view="month" 
                        dateFormat="MM"
                        panel-class="hide-head-navigate"
                        :placeholder="$t('cm.month', {select: $t('cm.select')})"
                    />
                </FormField>
              </div>
  
              <div class="col-12 col-md-4">
                <FormField :label="$t('cm.department_name')">
                  <Dropdown
                    v-model="criteriaValue.department_id"
                    :options="departmentOption"
                    :placeholder="$t('cm.department_name', {select: $t('cm.selectAll'),suffix: $t('cm.allResult')})"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>   

              <div class="col-12 col-md-4">
                <FormField :label="$t('cm.hospital')">
                    <InputText v-model="authData.hospital_name" disabled />
                </FormField>
              </div>

              <div class="col-12 col-md-4">
                <FormField :label="$t('borrow.asset_type_name')">
                  <Dropdown
                    v-model="criteriaValue.asset_type_id"
                    :options="assetTypeOptions"
                    :placeholder="$t('borrow.asset_type_name', {select: $t('cm.selectAll'),suffix: $t('cm.allResult')})"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
                    reset-filter-onHide
                  />
                </FormField>
              </div>
  
              <div class="col-12 col-md-4">
                <FormField :label="$t('borrow.category_name')">
                  <Dropdown
                    v-model="criteriaValue.category_id"
                    :options="categoryOptionWrap"
                    :placeholder="$t('borrow.category_name', {select: $t('cm.selectAll'),suffix: $t('cm.allResult')})"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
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
                dataKey="uuid"
                :search-function="search"
                :initial-pagination="stateDt.pagination?.value"
                :hiddenAllButton="true"
                :remote="true"
                :rowStyle="rowStyle"
                class="my-report"
                show-footer-group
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
                <Column :header="`${$t('cm.year')}/${$t('cm.month')}`" field="year_month"></Column>
                <Column :header="$t('cm.hospital')" field="hospital_name" style="width: 180px; white-space: break-spaces;"></Column>
                <Column :header="$t('cm.department_name')" field="department_name" style="width: 180px; white-space: break-spaces;"></Column>
                <Column :header="$t('borrow.tb.asset_type_name')" field="asset_type_name_en"></Column>
                <Column :header="$t('borrow.tb.category_name')" field="category_name_en"></Column>
                <Column :header="$t('borrow.tb.broughtForward')"
                    field="borught_forward"
                    class="text-end"
                    style="padding-right: 1.3rem !important; width: 8% !important;"
                ></Column>
                <Column :header="$t('borrow.tb.borrow')"  
                    field="borrow_qty"
                    class="text-end"
                    style="padding-right: 1.3rem !important; width: 8% !important;"
                ></Column>
                <Column :header="$t('borrow.tb.return')" 
                    field="return_qty"
                    class="text-end"
                    style="padding-right: 1.3rem !important; width: 8% !important;"
                ></Column>
                <Column :header="$t('borrow.tb.remain')"
                    field="remain_qty"
                    class="text-end"
                    style="padding-right: 1.3rem !important; width: 8% !important;"
                    sortable
                ></Column> 
                <template #my-column-foot>
                    <Row>
                        <Column :footer="$t('borrow.tb.grand_total')" :colspan="5" footerStyle="text-align:start" />
                        <Column :footer="String(summaryTotal?.borught_forward || 0)" footer-style="text-align:end; padding-right: 1.3rem;"/>
                        <Column :footer="String(summaryTotal?.borrow_qty || 0)" footer-style="text-align:end; padding-right: 1.3rem;"/>
                        <Column :footer="String(summaryTotal?.return_qty || 0)" footer-style="text-align:end; padding-right: 1.3rem;"/>
                        <Column :footer="String(summaryTotal?.remain_qty || 0)" footer-style="text-align:end; padding-right: 1.3rem;"/>
                    </Row>
                </template>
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
  import { useAssetService } from "@/services/asset.service";
  import { Option } from "@/services/model/common.model";
  import { PerformanceSummaryListReq, PerformanceSummaryTotalRes } from "@/services/model/borrow-report.model";
  import { useStateDataTable } from "@/stores/datatable.store";
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import { ref, computed } from "vue";
  import { useRouter } from "vue-router";
  import { parseJwt } from "@/utils/index";
  import { useBookingAssetService } from "@/services/borrow-asset.service";
  import { useDepartmentService } from "@/services/department.service";
  import { useUserStore } from "@/stores/user.store";
  import moment from "moment";
  import useVuelidate, { ValidationArgs } from "@vuelidate/core";
  import { required, minValue } from "@vuelidate/validators";
  import { useDevice } from "@/stores/device.store";

  const device = useDevice();
  const userStore = useUserStore();
  const notification = useNotification();
  const assetService = useAssetService();
  const departmentService = useDepartmentService(); 
  const bookingAssetService = useBookingAssetService();
  const router = useRouter();
  const toast = toastMsg();
  const stateDt = useStateDataTable("report-performance-report");
  const dataTableRef = ref<typeof MyDataTable | null>(null);
  const criteriaValue = ref<PerformanceSummaryListReq>({});
  const summaryTotal = ref<PerformanceSummaryTotalRes>({});
  const assetTypeOptions = ref<Option[]>([]);
  const categoryOptions = ref<Option[]>([]);
  const departmentOption = ref<Option[]>([]);
  const filterText = ref<string>("");

  const authData = parseJwt(userStore.token.value);
  const formRules = computed<ValidationArgs>(() => ({
    year: { required }, 
  }));
  const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });
  
  const categoryOptionWrap = computed<Option[]>(() => {
    if (criteriaValue.value.asset_type_id != undefined) {
      return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
    } else {
      return categoryOptions.value;
    }
  }); 
   
  
  async function onLoad() {
    try {
      const assetTypeOptionRes = await assetService.getAssetTypeOption();
      assetTypeOptions.value = assetTypeOptionRes.data.data;
  
      const [assetTypeRes, categoryRes, deptOptionRes] = await Promise.all([
        assetService.getAssetTypeOption(),
        assetService.getAssetCategoryOption(),
        departmentService.getOption(),
      ]);
      assetTypeOptions.value = assetTypeRes.data.data;
      categoryOptions.value = categoryRes.data.data;
      departmentOption.value = deptOptionRes.data.data;  

      criteriaValue.value.year = new Date();
      if (stateDt.criteria?.value) {
        criteriaValue.value = stateDt.criteria.value; 
        criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : new Date();
        criteriaValue.value.month = !!criteriaValue.value.month ? new Date(String(criteriaValue.value?.month)) : null;
      }
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function validateSearch() {
    const valid = await v$.value.$validate();
    if (!valid) {
      toast.warning("Please fill the data remaining");
      return;
    } else dataTableRef.value?.search({ page_index: 0 });
  }

  async function search(criteria: any) {

    // const a = {
    //     ...criteriaValue.value,
    //     year:  (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY") )  || null,
    //     month: (!!criteriaValue.value?.month && moment(criteriaValue.value?.month).format("MM") ) || null,
    // }    
    // console.log(a, criteriaValue.value?.month);

    const response = await bookingAssetService.getEquipmentPoolSummaryList({
      ...criteria,
      ...criteriaValue.value, 
      year:  (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY") )  || null,
      month: (!!criteriaValue.value?.month && moment(criteriaValue.value?.month).format("MM") ) || null,
    });
    stateDt!.updateLastSearch(criteria, criteriaValue.value);

    const { source, total } = response.data.data as any;
    summaryTotal.value = total;
    return source;
    // return { data:[] } as any;
  }

  function clear() {
    criteriaValue.value = {
        year: new Date(), 
    };
    dataTableRef.value?.search({ page_index: 0 });
  }

  async function onDownloadReport() {
    void bookingAssetService.downloadEquipmentPoolSummaryReport({ 
        ...criteriaValue.value, 
        year:  (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY") )  || null,
        month: (!!criteriaValue.value?.month && moment(criteriaValue.value?.month).format("MM") ) || null,
    });
  }

  const rowStyle = (data:any) => { 
    if (data.year_month === 'Grand Total:') {
        return { fontWeight: 'bold', fontStyle: 'italic', backgroundColor:"#f8f9fa", outline:'none' };
    }
  };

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
  