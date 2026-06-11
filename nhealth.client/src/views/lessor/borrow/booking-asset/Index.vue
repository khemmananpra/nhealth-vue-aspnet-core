<template>
  <NHealthPage :title="$t('borrow.booking_asset')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('cm.dateTimeFrom')" path="from_date" :vee-validate="v$">
                <Calendar
                  id="form-24h"
                  v-model="criteriaValue.from_date"
                  showTime
                  hourFormat="24"
                  dateFormat="dd/mm/yy"
                  :maxDate="(criteriaValue.to_date as Date)"
                  :class="{ 'p-invalid': !criteriaValue.from_date }"
                  :placeholder="$t('cm.dateTimeFrom', { select: $t('cm.enter') })"
                  @date-select="handleDateSelect"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-6">
              <FormField :label="$t('cm.dateTimeTo')" path="to_date" :vee-validate="v$">
                <Calendar
                  id="to-24h"
                  v-model="criteriaValue.to_date"
                  showTime
                  hourFormat="24"
                  dateFormat="dd/mm/yy"
                  :class="{ 'p-invalid': !criteriaValue.to_date }"
                  :min-date="(criteriaValue.from_date as Date)"
                  :placeholder="$t('cm.dateTimeTo', { select: $t('cm.enter') })"
                  @date-select="handleDateSelect"
                />
              </FormField>
              <!--  -->
            </div>

            <div class="col-12 col-md-3">
              <FormField :label="$t('borrow.asset_type_name')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.asset_type_name', { select: $t('cm.select') })"
                  :filter="true"
                  reset-filter-onHide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-3">
              <FormField :label="$t('borrow.category_name')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.category_name', { select: $t('cm.select') })"
                  :filter="true"
                  reset-filter-onHide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-3">
              <FormField :label="$t('borrow.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.brand_name', { select: $t('cm.select') })"
                  :filter="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-3">
              <FormField :label="$t('borrow.model_name')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('borrow.model_name', { select: $t('cm.select') })"
                  :filter="true"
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
            <MyDataTable
              ref="dataTableRef"
              dataKey="model_uuid"
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              :hiddenAllButton="true"
              :remote="true"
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
              <Column header="">
                <template #header>
                  <div class="d-flex align-items-center gap-2 ps-4">
                    <span>{{ $t("cm.action") }}</span>
                  </div>
                </template>
                <template #body="{ data }">
                  <Button :label="$t('cm.request')" link class="px-0 p-btn--link" @click="onRequest(data)">
                    <template #default>
                      <div class="d-flex align-items-center gap-2 ps-4">
                        <span class="p-button-label" data-pc-section="label">{{ $t("cm.request") }}</span>
                        <span class="material-symbols-outlined"> box_edit </span>
                      </div>
                    </template>
                  </Button>
                </template>
              </Column>
              <Column :header="$t('borrow.tb.brand_name')" field="brand_name"></Column>
              <Column :header="$t('borrow.tb.model_name')" field="model_name"></Column>
              <Column :header="$t('borrow.tb.asset_type_name')" field="asset_type_name"></Column>
              <Column :header="$t('borrow.tb.category_name')" field="category_name"></Column>
              <Column field="stock" class="text-end">
                <template #header>
                  <span class="w-100 text-end">{{ $t("borrow.tb.stock") }}</span>
                </template>
              </Column>
              <Column field="available" class="text-end">
                <template #header>
                  <span class="w-100 text-end">{{ $t("borrow.tb.available") }}</span>
                </template>
              </Column>
              <Column field="not_available" class="text-end">
                <template #header>
                  <span class="w-100 text-end">{{ $t("borrow.tb.not_available") }}</span>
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
import { useAssetService } from "@/services/asset.service";
import { Option } from "@/services/model/common.model";
import { GetBookingAssetListReq, GetBookingAssetListRes } from "@/services/model/booking-asset.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import { useBookingAssetService } from "@/services/booking-asset.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import moment from "moment";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, minValue } from "@vuelidate/validators";

const notification = useNotification();
const assetService = useAssetService();
const brandService = useBrandService();
const modelService = useModelService();
const bookingAssetService = useBookingAssetService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("booking-asset");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetBookingAssetListReq>({});
const salesTypeOption = ref<Option[]>([]);
const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const minDate = ref<any>(null);
const filterText = ref<string>("asdasdasd");

const formRules = computed<ValidationArgs>(() => ({
  from_date: { required },
  to_date: { required },
}));
const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});
const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const today = new Date();
const minDateCurrent = new Date();
minDateCurrent.setDate(today.getDate() - 7);
minDate.value = minDateCurrent;

async function onLoad() {
  try {
    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;

    const [assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;

    criteriaValue.value.from_date = new Date(moment().format("YYYY-MM-DD 00:00"));
    criteriaValue.value.to_date = new Date(moment().format("YYYY-MM-DD HH:mm"));

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
      criteriaValue.value.from_date = !!criteriaValue.value.from_date ? new Date(String(criteriaValue.value.from_date)) : new Date();
      criteriaValue.value.to_date = !!criteriaValue.value.to_date ? new Date(String(criteriaValue.value.to_date)) : new Date();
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
  const response = await bookingAssetService.getList({
    ...criteria,
    ...criteriaValue.value,
    from_date: criteriaValue.value?.from_date,
    to_date: (criteriaValue.value?.to_date as Date)?.toUTCString(),
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {
    from_date: new Date(moment().format("YYYY-MM-DD 00:00")),
    to_date: new Date(moment().format("YYYY-MM-DD HH:mm")),
  };
  dataTableRef.value?.search({ page_index: 0 });
}

function onRequest(data: GetBookingAssetListRes) {
  void router.push({
    name: "lessor-booking-asset-form",
    params: {
      mode: "create",
      param: encode(
        JSON.stringify({
          ...criteriaValue.value,
          from_date: criteriaValue.value?.from_date,
          to_date: criteriaValue.value?.to_date,
          id: data.model_uuid,
          category_uuid: data.category_uuid,
        })
      ),
    },
  });
}

async function onDownloadReport() {
  void bookingAssetService.downloadReport(criteriaValue.value);
}

function onBeforeHide() {
  filterText.value = "";
}

function handleDateSelect(e: Date) {
  // console.log( {datecomponent:e})
}
</script>

<style scoped>
:deep(.p-btn--link) {
  border: none;
  background-color: transparent;
  box-shadow: none !important;
  font-size: clamp(0.698rem, 0.68vw, 14px);
  color: var(--primary-color);
}
</style>
