<template>
  <NHealthPage :title="$t('borrow.booking_request')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear" :default-collapse="true">
          <div class="row">
            <!-- Request number search -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.request_no')">
                <InputText v-model="criteriaValue.request_no" :placeholder="$t('borrow.request_no', {select: $t('cm.enter')})" />
              </FormField>
            </div>
            <!-- Request number search -->

            <!--:minDate="criteriaValue.to_date"  -->
            <div class="col-12 col-md-4 position-relative" id="form-date-start">
              <FormField :label="$t('borrow.booking_from')" :vee-validate="v$">
                <Calendar
                  id="form-24h"
                  v-model="criteriaValue.from_date"
                  dateFormat="dd/mm/yy"
                  showTime
                  hourFormat="24"
                  show-icon
                  appendTo="#form-date-start"
                  panel-class="position-custom"
                  hide-on-date-time-select
                  :maxDate="(criteriaValue.to_date as Date)"
                  :placeholder="$t('borrow.booking_from', {select: $t('cm.enter')})"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4 position-relative" id="form-date-end">
              <FormField :label="$t('borrow.booking_to')" :vee-validate="v$">
                <Calendar
                  id="to-24h"
                  v-model="criteriaValue.to_date"
                  dateFormat="dd/mm/yy"
                  showTime
                  hourFormat="24"
                  show-icon
                  :min-date="(criteriaValue.from_date as Date)"
                  appendTo="#form-date-end"
                  panel-class="position-custom"
                  hide-on-date-time-select
                  :placeholder="$t('borrow.booking_to', {select: $t('cm.enter')})"
                />
              </FormField>
            </div>
            <!--:minDate="criteriaValue.from_date"  -->

            <!-- Borrow Status search -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.status')">
                <Dropdown
                  v-model="criteriaValue.borrow_status"
                  :options="borrowStatusOption"
                  option-label="name"
                  option-value="code"
                  :filter="true"
                  @change="onStatusChange"
                  @before-hide="onBhide"
                  ref="statusRef"
                  :placeholder="$t('cm.status', {select: $t('cm.enter')})"
                />
                <!-- <InputText v-model="criteriaValue.borrow_status" placeholder="Search Status" /> -->
              </FormField>
            </div>
            <!-- Borrow Status search -->

            <!-- Brand and Model Search -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.brand_name', {select: $t('cm.select')})"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.model_name')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.model_name', {select: $t('cm.select')})"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="modelRef"
                />
              </FormField>
            </div>
            <!-- Brand and Model Search -->

            <!-- Department and Sub department search -->
            <div class="col-12 col-md-4">
              <FormField label="Department">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="departmentOption"
                  :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="departmentRef"
                />
              </FormField>
              <FormField :label="$t('asset.sub_department')">
                <Dropdown
                  v-model="criteriaValue.sub_department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="subDepartmentOptionWrap"
                  :placeholder="`${$t('general.choose')} ${$t('asset.sub_department')}`"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="subDepartmentRef"
                />
              </FormField>
            </div>

            <!-- <div class="col-12 col-md-4"></div>                 -->
            <!-- Department and Sub department search -->

            <!-- Asset Type and Category search -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.asset_type_name')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.asset_type_name', {select: $t('cm.select')})"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="assetTypeRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.category_name')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.category_name', {select: $t('cm.select')})"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="assetCategoryRef"
                />
              </FormField>
            </div>
            <!-- Asset Type and Category search -->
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
                    :hiddenAllButton="true"
                    :remote="true"
                    dataKey="trans_uuid"
                    @on:export="onDownloadReport"
                  >
                    <Column :header="$t('borrow.request_no')" field="request_no" :frozen="!deveice.isMobile.value"></Column>
                    <Column :header="$t('borrow.booking_from')" field="booking_date_from">
                      <template #body="{ data }">
                        <span v-format:datetime="data.booking_date_from"></span>
                      </template>
                    </Column>
                    <Column :header="$t('borrow.booking_to')" field="booking_date_to">
                      <template #body="{ data }">
                        <span v-format:datetime="data.booking_date_to"></span>
                      </template>
                    </Column>
                    <Column :header="$t('cm.status')" field="borrow_status"></Column>
                    <Column :header="$t('borrow.tb.asset_type_name')" field="asset_type_name"></Column>
                    <Column :header="$t('borrow.tb.brand_name')" field="brand_name"></Column>
                    <Column :header="$t('borrow.tb.model_name')" field="model_name"></Column>
                    <Column :header="$t('borrow.tb.category_name')" field="category_name"></Column>
                    <Column :header="$t('cm.department_name')" field="department_name"></Column>
                    <Column :header="$t('cm.sub_department_name')" field="sub_department_name"></Column>
                    <Column :header="$t('borrow.tb.booking_qty')" field="booking_qty"></Column>
                    <Column :header="$t('borrow.tb.delivery_qty')" field="delivery_qty"></Column>
                    <Column :header="$t('borrow.tb.return_qty')" field="return_qty"></Column>
                    <Column :header="$t('borrow.tb.booking_user')" field="booking_user"></Column>
                    <Column :header="$t('borrow.tb.contract_tel_no')" field="contract_tel_no"></Column>
                    <Column :header="$t('cm.remark')" body-class="text-center" body-style="width: 100px">
                      <template #body="{ data }">
                        <div
                          v-if="data.booking_remark !== null && data.booking_remark !== ''"
                          class=""
                          @click.prevent="onClickDetail(data?.booking_remark)"
                        >
                          <span class="text-primary">{{$t('cm.detail')}}</span>
                        </div>
                      </template>
                    </Column>
                    <Column :header="$t('borrow.tb.reserve_date')" field="reserve_date">
                      <template #body="{ data }">
                        <span v-if="data.reserve_date !== null" v-format:datetime="data.reserve_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('borrow.tb.delivery_by')" field="delivery_by"></Column>
                    <Column :header="$t('borrow.tb.delivery_date')" field="delivery_date">
                      <template #body="{ data }">
                        <span v-if="data.delivery_date !== null" v-format:datetime="data.delivery_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('borrow.tb.receiver')" field="receiver"></Column>
                    <Column :header="$t('borrow.tb.receive_date')" field="receive_date">
                      <template #body="{ data }">
                        <span v-if="data.receive_date !== null" v-format:datetime="data.receive_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('borrow.tb.change_date')" field="change_date_to">
                      <template #body="{ data }">
                        <span v-format:datetime="data.change_date_to"></span>
                      </template>
                    </Column>
                    <!-- <Column header="" field="booking_remark"></Column> -->

                    <template #header-right>
                      <div class="custom-group d-flex gap-2">
                        <Button
                          icon="pi pi-file-excel"
                          severity="secondary"
                          outlined
                          size="small"
                          :label="$t('general.download_report')"
                          @click="onDownloadReport()"
                        />
                        <Button size="small" :label="$t('cm.request')" @click="onRequest()" />
                      </div>
                    </template>
                  </MyDataTable>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
    <Dialog 
      :header="$t('cm.remark')" 
      :draggable="false"
      v-model:visible="remark_detail_visible" modal 
      :breakpoints="{ '1199px': '30vw', '575px': '90vw' }"
      position="top"
      :style="{ minWidth:'300px', marginTop: '70px' }"
    >
      <!-- href="/serviceportal/assets/view/eyJpZCI6ImMwZjUxOTg5LTkwNGYtNDk0ZC05ZDIzLWEwYzIxZjI2YmI1MyJ9" -->
      <div class="col">
        <Card class="border-0" style="box-shadow: none !important;" >
          <template #content> 
              <div class="row">
                <div class="col-12">
                  <pre class="text-start">{{ detail_remark }}</pre>
                </div> 
            </div>
          </template>
        </Card>
      </div>
    </Dialog>
  </NHealthPage>
</template>
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetService } from "@/services/asset.service";
import { Option } from "@/services/model/common.model";
import { useProductService } from "@/services/product.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { capitalize, computed, ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useDataOptionService } from "@/services/data-options.service";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { GetBookingTimeSlotListReq, GetBorrowAssetListRes } from "@/services/model/borrow-asset.model";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, maxValue, minValue, required } from "@vuelidate/validators";
import moment from "moment";
import { decode, encode } from "js-base64";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDevice } from "@/stores/device.store";

const subDepartmentService = useSubDepartmentService();
const dataOptionService = useDataOptionService();
const notification = useNotification();
const assetService = useAssetService();
const borrowServive = useBookingAssetService();
const router = useRouter();
const toast = toastMsg();
const deveice = useDevice();

const assetTypeOptions = ref<Option[]>([]);
const criteriaValue = ref<GetBookingTimeSlotListReq>({});
const salesTypeOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const departmentService = useDepartmentService();
const dataTableRef = ref<typeof MyDataTable | null>(null); // ref<MyDataTable | null>(null);
const subDepartmentOption = ref<Option[]>([]);
const stateDt = useStateDataTable("booking-time-slot");
const remark_detail_visible = ref(false);
const detail_remark = ref<string | null>();
const borrowStatusOption = ref<Option[]>([]);
const routeParam = ref<GetBorrowAssetListRes>({});
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const brandService = useBrandService();
const modelService = useModelService();
const status_local = ref<string | null>();

const statusRef = ref<any>();
const brandRef = ref<any>();
const modelRef = ref<any>();
const assetTypeRef = ref<any>();
const assetCategoryRef = ref<any>();
const departmentRef = ref<any>();
const subDepartmentRef = ref<any>();

/** Validate max min Booking date from - to */
const formRules = computed<ValidationArgs>(() => ({
  // from_date: {
  //   maxValue: helpers.withMessage(({ $model, $params, $invalid }) => {
  // console.log($model,$params);
  // if ($params?.max == "Invalid Date") return "Please input Booking End Date";
  // else if ($invalid) return `The maximum value allowed is '${moment($params?.max).format("DD/MM/YYYY")}'`;
  // else return "";
  //   }, maxValue(new Date(String(criteriaValue.value?.to_date)) as any)),
  // },
  // to_date: {
  //   minValue: helpers.withMessage(({ $model, $params, $invalid }) => {
  // console.log($model,$params);
  // if ($params?.min == "Invalid Date") return "Please input Booking Start Date";
  // else if ($invalid) return `The minimum value allowed is '${moment($params?.min).format("DD/MM/YYYY")}'`;
  // else return "";
  // }, minValue(new Date(String(criteriaValue.value?.from_date)) as any)),
  // },
}));
const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });
/** Validate max min Booking date from - to */

const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

const subDepartmentOptionWrap = computed(() => {
  if (criteriaValue.value.department_id != undefined) {
    return subDepartmentOption.value.filter((option) => option.key === criteriaValue.value.department_id);
  } else return subDepartmentOption.value;
});

const paginationd = ref({
  page_size: Number(localStorage.getItem("page_size")) || 10,
  page_index: Number(localStorage.getItem("page_index")) || 0,
  total_records: 0,
});

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    }

    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;
    status_local.value = localStorage.getItem("status_local");

    criteriaValue.value.from_date = criteriaValue.value.from_date ? new Date(criteriaValue.value.from_date) : null;
    criteriaValue.value.to_date = criteriaValue.value.to_date ? new Date(criteriaValue.value.to_date) : null;

    const [
      salesTypeOptionRes,
      assetTypeRes,
      categoryRes,
      departmentOptionRes,
      subDepartmentOptionRes,
      borrowOptionRes,
      brandOptionRes,
      modelOptionRes,
    ] = await Promise.all([
      dataOptionService.getSaleType(),
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      departmentService.getOption(),
      subDepartmentService.getOption(),
      dataOptionService.getBorrowStatus(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);
    salesTypeOption.value = salesTypeOptionRes.data.data;
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    subDepartmentOption.value = subDepartmentOptionRes.data.data;
    borrowStatusOption.value = borrowOptionRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    const filters: any = [];

    // if (status_local.value !== null && status_local.value !== undefined && status_local.value !== "") {
    //   filters.value = borrowStatusOption.value.filter((option) => option.code === status_local.value);
    // } else {
    //   filters.value = borrowStatusOption.value.filter((option) => option.code === null);
    // }
    // if (filters.value.length === 1) {
    //   criteriaValue.value.borrow_status =  filters.value[0].code!;
    //   criteriaValue.value.borrow_status = null;
    // }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  //v$.value.$validate();
  const response = await borrowServive.getBookingTimeSlotList({ ...criteria, ...criteriaValue.value });
  stateDt.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  let criteriaReq: GetBookingTimeSlotListReq = {
    ...criteriaValue,
    from_date: undefined,
    to_date: undefined,
    asset_type_id: undefined,
    category_id: undefined,
    department_id: undefined,
    sub_department_id: undefined,
    request_no: undefined,
    borrow_status: undefined,
    model_id: undefined,
    brand_id: undefined,
  };
  criteriaValue.value = criteriaReq;
  //localStorage.setItem("status_local", "");

  salesTypeOption.value = salesTypeOption.value;
  dataTableRef.value?.search();
}

function onStatusChange(event) {
  // console.log(event.value, "event.value");
  // localStorage.setItem("status_local", event.value);
}

function onClickDetail(data) {
  remark_detail_visible.value = true;
  detail_remark.value = data;
}

function onRequest() {
  void router.push({ name: "lessor-booking-time-slot-form", params: { mode: "create" } });
}

async function onDownloadReport() {
  const p = { ...criteriaValue.value };
  void borrowServive.downloadBookingTimeSlotReport(p);
}

function onBhide() {
  statusRef.value.filterValue = "";
  brandRef.value.filterValue = "";
  modelRef.value.filterValue = "";
  assetTypeRef.value.filterValue = "";
  assetCategoryRef.value.filterValue = "";
  departmentRef.value.filterValue = "";
  subDepartmentRef.value.filterValue = "";
}
</script>

<style lang="scss" scoped>
:deep(.position-custom) {
  top: 65px !important;
  left: calc(var(--bs-gutter-x) * 0.5) !important;
}
:deep(.p-card .p-card-body)  {
  padding: .25rem;
}
</style>
