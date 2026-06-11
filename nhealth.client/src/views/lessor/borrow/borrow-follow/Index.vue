<template>
  <NHealthPage :title="$t('borrow.booking_follow')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear" :default-collapse="false">
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.status')">
                <Dropdown
                  v-model="criteriaValue.borrow_status"
                  :options="borrowStatusOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('cm.status', { select: $t('cm.select') })"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="statusRef"
                />
              </FormField>
            </div>
            <!-- <div class="col-12 col-md-4"></div> -->
            <!-- Scope::Date Picker from ( start - end ) -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.booking_from', { msg: `(${$t('cm.start')})` })">
                <Calendar
                  v-model="criteriaValue.from_date_start"
                  showIcon
                  dateFormat="dd/mm/yy"
                  :placeholder="$t('borrow.booking_from', { select: $t('cm.enter'), msg: `(${$t('cm.start')})` })"
                  :maxDate="(criteriaValue.from_date_end as Date)"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.booking_from', { msg: `(${$t('cm.end')})` })">
                <Calendar
                  v-model="criteriaValue.from_date_end"
                  showIcon
                  dateFormat="dd/mm/yy"
                  :placeholder="$t('borrow.booking_from', { select: $t('cm.enter'), msg: `(${$t('cm.end')})` })"
                  :minDate="(criteriaValue.from_date_start as Date)"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.request_no')">
                <InputText v-model="criteriaValue.request_no" :placeholder="$t('borrow.request_no', { select: $t('cm.enter') })" />
              </FormField>
            </div>
            <!-- Scope::Date Picker from ( start - end ) -->

            <!-- Scope::Date Picker to ( start - end ) -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.booking_to', { msg: `(${$t('cm.start')})` })">
                <Calendar
                  v-model="criteriaValue.to_date_start"
                  showIcon
                  dateFormat="dd/mm/yy"
                  :placeholder="$t('borrow.booking_to', { select: $t('cm.enter'), msg: `(${$t('cm.start')})` })"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.booking_to', { msg: `(${$t('cm.end')})` })">
                <Calendar
                  v-model="criteriaValue.to_date_end"
                  showIcon
                  dateFormat="dd/mm/yy"
                  :placeholder="$t('borrow.booking_to', { select: $t('cm.enter'), msg: `(${$t('cm.end')})` })"
                />
              </FormField>
            </div>
            <!-- Scope::Date Picker to ( start - end ) -->
            <!--<div class="col-12 col-md-4"></div>-->
            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.department_name')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="departmentOption"
                  :placeholder="$t('cm.department_name', { select: $t('cm.select') })"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="departmentRef"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.brand_name', { select: $t('cm.select') })"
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
                  :placeholder="$t('borrow.model_name', { select: $t('cm.select') })"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="modelRef"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.sub_department_name')">
                <Dropdown
                  v-model="criteriaValue.sub_department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="subDepartmentOptionWrap"
                  :placeholder="$t('cm.sub_department_name', { select: $t('cm.select') })"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="subDepartmentRef"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('borrow.asset_type_name')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.asset_type_name', { select: $t('cm.select') })"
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
                  :placeholder="$t('borrow.category_name', { select: $t('cm.select') })"
                  :filter="true"
                  @before-hide="onBhide"
                  ref="assetCategoryRef"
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
                    :initial-pagination="stateDt.pagination?.value"
                    :hiddenAllButton="true"
                    :remote="true"
                    dataKey="trans_uuid"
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
                    <Column :header="$t('cm.action')" frozen>
                      <template #body="{ data }">
                        <div class="d-flex gap-2">
                          <Button size="small" v-if="data?.status === 'booking'" outlined severity="secondary" @click.prevent="onClickToPrepare(data)">
                            <i class="fa fa-list"></i>
                          </Button>
                          <Button size="small" v-if="data?.status === 'prepare'" outlined severity="secondary" @click.prevent="onClickToDelivery(data)">
                            <i class="fa fa-truck"></i>
                          </Button>
                          <Button size="small" outlined severity="secondary" v-if="data?.status === 'receive'" @click.prevent="onClickToReturn(data)"
                            ><i class="fa fa-archive" aria-hidden="true"></i>
                          </Button>
                          <Button
                            size="small"
                            outlined
                            severity="secondary"
                            v-if="data?.status === 'reject' || data?.status === 'returned'"
                            @click.prevent="onClickToDetail(data)"
                            ><i class="pi pi-book" aria-hidden="true"></i>
                          </Button>
                          <Button
                            size="small"
                            outlined
                            severity="secondary"
                            v-if="data?.status === 'prepare' || data?.status === 'receive' || data?.status === 'returned'"
                            @click="onClicDetaiPopup(data)"
                            ><i class="pi pi-eye" aria-hidden="true"></i>
                          </Button>
                        </div>
                      </template>
                    </Column> 
                    <Column :header="$t('borrow.request_no')" field="request_no"  ></Column>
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
                          <span class="text-primary">{{ $t("cm.detail") }}</span>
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
                    <Column header="Change Due Date" field="change_date_to">
                      <template #body="{ data }">
                        <span v-format:datetime="data.change_date_to"></span>
                      </template>
                    </Column>
                    <!-- <Column header="" field="booking_remark"></Column> -->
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
      v-model:visible="remark_detail_visible"
      modal
      :draggable="false"
      :breakpoints="{ '1199px': '30vw', '575px': '90vw' }"
      position="top"
      :style="{ minWidth: '300px', marginTop: '70px' }"
    >
      <!-- href="/serviceportal/assets/view/eyJpZCI6ImMwZjUxOTg5LTkwNGYtNDk0ZC05ZDIzLWEwYzIxZjI2YmI1MyJ9" -->
      <div class="col">
        <Card class="border-0" style="box-shadow: none !important">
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

    <Dialog :header="$t('general.popup')" v-model:visible="assetDetailVisible" modal class="" width="auto" style="display: grid">
      <div class="row">
        <MyDataTable
          ref="dataTableRef"
          hidden-header
          hidden-view-button
          hidden-delete-button
          hidden-add-button
          hidden-edit-button
          :hidePaging="true"
          :search-function="onClickToDetailPopup"
        >
          <Column :header="$t('general.no')">
            <template #body="{ index }">
              {{ index + 1 }}
            </template>
          </Column>
          <Column :header="$t('asset.item_no')" field="item_no"></Column>
          <Column :header="$t('asset.code')" field="asset_code"></Column>
          <Column :header="$t('asset.asset_id')" field="asset_id"></Column>
          <Column :header="$t('general.serial')" field="serial_no"> </Column>
          <Column :header="$t('return.date')" field="ret_date">
            <template #body="{ data }">
              <span v-format:datetime="data.ret_date"></span>
            </template>
          </Column>
        </MyDataTable>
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
import { GetBorrowAssetListReq, GetBorrowAssetListRes } from "@/services/model/borrow-asset.model";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import moment from "moment";
import { decode, encode } from "js-base64";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDevice } from "@/stores/device.store";

const assetDetailVisible = ref(false);
const subDepartmentService = useSubDepartmentService();
const dataOptionService = useDataOptionService();
const notification = useNotification();
const assetService = useAssetService();
const borrowServive = useBookingAssetService();
const router = useRouter();
const toast = toastMsg();
const deveice = useDevice();
const assetTypeOptions = ref<Option[]>([]);
const criteriaValue = ref<GetBorrowAssetListReq>({});
const salesTypeOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const departmentService = useDepartmentService();
const dataTableRef = ref<typeof MyDataTable | null>(null); // ref<MyDataTable | null>(null);
const subDepartmentOption = ref<Option[]>([]);
const stateDt = useStateDataTable("borrow-asset");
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
const tranUuid = ref<string | null>();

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
  const filters = subDepartmentOption.value.filter((option) => option.key === criteriaValue.value.department_id);
  if (filters.length === 1) {
    criteriaValue.value.sub_department_id = filters[0].code!;
  }
  return filters;
});

async function onLoad() {
  try {
    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;
    //status_local.value = localStorage.getItem("status_local");

    criteriaValue.value.from_date_start = criteriaValue.value.from_date_start ? new Date(criteriaValue.value.from_date_start) : null;
    criteriaValue.value.from_date_end = criteriaValue.value.from_date_end ? new Date(criteriaValue.value.from_date_end) : null;

    criteriaValue.value.to_date_start = criteriaValue.value.to_date_start ? new Date(criteriaValue.value.to_date_start) : null;
    criteriaValue.value.to_date_end = criteriaValue.value.to_date_end ? new Date(criteriaValue.value.to_date_end) : null;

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

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    } else {
      const status = borrowStatusOption.value.find((option) => option.code === "booking");
      criteriaValue.value.borrow_status = status?.code;
    }

    // const filters: any = [];
    // if (status_local.value !== null && status_local.value !== undefined && status_local.value !== "") {
    //   filters.value = borrowStatusOption.value.filter((option) => option.code === status_local.value);
    // } else {
    //   filters.value = borrowStatusOption.value.filter((option) => option.code === "booking");
    // }
    // if (filters.value.length === 1) {
    //   criteriaValue.value.borrow_status = filters.value[0].code!;
    // }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  let criteriaReq: GetBorrowAssetListReq = {
    ...criteriaValue,
    from_date_start: criteriaValue.value.from_date_start,
    from_date_end: criteriaValue.value.from_date_end,
    to_date_start: criteriaValue.value.to_date_start,
    to_date_end: criteriaValue.value.to_date_end,
    asset_type_id: criteriaValue.value.asset_type_id,
    category_id: criteriaValue.value.category_id,
    department_id: criteriaValue.value.department_id,
    sub_department_id: criteriaValue.value.sub_department_id,
    request_no: criteriaValue.value.request_no,
    borrow_status: criteriaValue.value.borrow_status,
    model_id: criteriaValue.value.model_id,
    brand_id: criteriaValue.value.brand_id,
  };
  const response = await borrowServive.getBorrowList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  let criteriaReq: GetBorrowAssetListReq = {
    ...criteriaValue,
    from_date_start: undefined,
    from_date_end: undefined,
    to_date_start: undefined,
    to_date_end: undefined,
    asset_type_id: undefined,
    category_id: undefined,
    department_id: undefined,
    sub_department_id: undefined,
    request_no: undefined,
    borrow_status: "booking",
    model_id: undefined,
    brand_id: undefined,
  };
  criteriaValue.value = criteriaReq;
  dataTableRef.value?.search();
}

function onClickDetail(data) {
  remark_detail_visible.value = true;
  detail_remark.value = data;
}
function onClickToPrepare(data: any) {
  void router.push({
    name: "lessor-borrow-follow-prepare",
    params: {
      mode: "update",
      // param: encode(JSON.stringify({ ...routeParam.value, ...data })),
      param: encode(JSON.stringify({ trans_uuid: data?.trans_uuid })),
    },
  });
}
function onClickToDelivery(data: any) {
  void router.push({
    name: "lessor-borrow-follow-delivery",
    params: {
      mode: "update",
      // param: encode(JSON.stringify({ ...routeParam.value, ...data })),
      param: encode(JSON.stringify({ trans_uuid: data?.trans_uuid })),
    },
  });
}
function onClickToReturn(data: any) {
  void router.push({
    name: "lessor-borrow-follow-return",
    params: {
      mode: "update",
      // param: encode(JSON.stringify({ ...routeParam.value, ...data })),
      param: encode(JSON.stringify({ trans_uuid: data?.trans_uuid })),
    },
  });
}
function onClickToDetail(data: any) {
  // console.log(data.status, "onClickToDetail");
  void router.push({
    name: "lessor-borrow-follow-detail",
    params: {
      mode: data.status,
      // param: encode(JSON.stringify({ ...routeParam.value, ...data })),
      param: encode(JSON.stringify({ trans_uuid: data?.trans_uuid })),
    },
  });
}

async function onDownloadReport() {
  void borrowServive.downloadReport(criteriaValue.value);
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
function onClicDetaiPopup(data: any) {
  tranUuid.value = data.trans_uuid;
  assetDetailVisible.value = true;
}
async function onClickToDetailPopup() {
  const response = await borrowServive.getBorrowDetailById(tranUuid?.value || "");
  return response.data;
}
</script>

<style scoped></style>
