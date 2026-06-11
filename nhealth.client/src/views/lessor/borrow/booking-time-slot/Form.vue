<template>
  <NHealthPage :title="$t('borrow.booking_request', {mode: $t(`cm.${mode}`)})" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Accordion multiple :active-index="activeIndexTabs">
          <AccordionTab :header="$t('borrow.booking_asset')">
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.asset_type_name')" path="asset_type_id" :vee-validate="v$">
                    <Dropdown
                      v-model="criteriaValue.asset_type_id"
                      :options="assetTypeOptions"
                      option-label="name"
                      option-value="code"
                      :placeholder="$t('borrow.asset_type_name', {select:$t('cm.select')})"
                      :filter="true"
                      style="height: 40px"
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.category_name')" path="category_id" :vee-validate="v$">
                    <Dropdown
                      v-model="criteriaValue.category_id"
                      :options="categoryOptionWrap"
                      option-label="name"
                      option-value="code"
                      :placeholder="$t('borrow.category_name', {select:$t('cm.select')})"
                      :filter="true"
                      style="height: 40px"
                      :disabled="!criteriaValue.asset_type_id"
                    />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.brand_name')" path="brand_id" :vee-validate="v$">
                    <Dropdown
                      v-model="criteriaValue.brand_id"
                      :options="brandOption"
                      option-label="name"
                      option-value="code"
                      :placeholder="$t('borrow.brand_name', {select:$t('cm.select')})"
                      :filter="true"
                      style="height: 40px"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.model_name')" path="model_id" :vee-validate="v$">
                    <Dropdown
                      v-model="criteriaValue.model_id"
                      :options="modelOptionWrap"
                      option-label="name"
                      option-value="code"
                      :placeholder="$t('borrow.model_name', {select:$t('cm.select')})"
                      :filter="true"
                      style="height: 40px"
                      :disabled="!criteriaValue.brand_id"
                      @change="onModelChange()"
                    />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.booking_from')" path="from_date" :vee-validate="v$">
                    <Calendar
                      id="form-24h"
                      v-model="criteriaValue.from_date"
                      showTime
                      hourFormat="24"
                      dateFormat="dd/mm/yy"
                      show-icon
                      :disabled="!isFullyCriteria"
                      @hide="onChaneCriteria"
                      :minDate="minDate"
                      :placeholder="$t('borrow.booking_from', {select: $t('cm.enter')})"
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.booking_to')" path="to_date" :vee-validate="v$">
                    <Calendar
                      id="to-24h"
                      v-model="criteriaValue.to_date"
                      showTime
                      hourFormat="24"
                      dateFormat="dd/mm/yy"
                      show-icon
                      :disabled="!isFullyCriteria"
                      :min-date="(criteriaValue.from_date as Date)"
                      @hide="onChaneCriteria"
                      :placeholder="$t('borrow.booking_to', {select: $t('cm.enter')})"
                    />
                  </FormField>
                </div>
              </div>
            </div>
          </AccordionTab>
          <AccordionTab :header="$t('borrow.booking_date')">
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-md-2">
                  <div class="w-100 d-flex justify-content-center flex-column gap-1">
                    <div class="d-flex w-100 justify-content-center justify-content-lg-start">
                      <img :src="deviceImage" style="width: 10em; height: 10em; padding: 0.85rem" />
                    </div>
                    <span class="text-model fw-bold m-0" style="font-size: clamp(0.8rem, 1vw, 1.2rem)" v-if="isFullyCriteria && !!textBrand">{{
                      textBrand
                    }}</span>
                    <div class="text-brand-asset fw-bold m-0" style="font-size: clamp(0.7rem, 0.8vw, 0.9rem)" v-if="isFullyCriteria">
                      <span v-if="!!textModel">{{ textModel }}</span>
                      <!-- <span v-if="!!textAsset">, {{ textAsset }}</span>
                                            <span v-if="!!textCategory">, {{ textCategory }}</span> -->
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-10">
                  <div class="row">
                    <vue-cal
                      ref="calendarRef"
                      class="vuecal--blue-theme py-2"
                      hide-view-selector
                      :disable-views="['years', 'year', 'month', 'day']"
                      :events="events"
                      :snap-to-time="15"
                      :on-event-create="onEventCreate"
                      @event-drag-create="onEventDragCreate"
                      @event-duration-change="onViewChange"
                      :editable-events="{ title: false, drag: isFullyCriteria, resize: true, delete: true, create: isFullyCriteria }"
                    >
                      <template #title="{ title, view }">
                        <div class="w-100 d-flex custom-bar">
                          <div class="d-flex justify-content-start">
                            <Button icon="pi pi-chevron-left" severity="secondary" text rounded aria-label="Calendar Previous" @click="previous()" />
                          </div>
                          <div class="d-flex flex-grow-1 justify-content-center align-items-center">
                            <span>{{ title }}</span>
                          </div>
                          <div class="d-flex justify-content-end">
                            <Button icon="pi pi-chevron-right" severity="secondary" text rounded aria-label="Calendar Next" @click="next()" />
                          </div>
                        </div>
                      </template>
                      <!-- <template #arrow-prev> 
                                            <i class="icon material-icons d-none">arrow_back</i>
                                        </template>
                                        <template #arrow-next>
                                            <i class="icon material-icons d-none">arrow_forward</i>
                                        </template>  -->
                    </vue-cal>
                  </div>
                </div>
              </div>
            </div>
          </AccordionTab>
          <AccordionTab :header="$t('borrow.booking_info')">
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('asset.department')" path="department_id" :vee-validate="v$">
                    <Dropdown
                      v-model="formValue.department_id"
                      optionLabel="name"
                      optionValue="code"
                      style="height: 40px"
                      :options="departmentOption"
                      :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('asset.sub_department')" path="sub_department_id">
                    <Dropdown
                      v-model="formValue.sub_department_id"
                      optionLabel="name"
                      optionValue="code"
                      style="height: 40px"
                      :options="subDepartmentOptionWrap"
                      :placeholder="`${$t('general.choose')} ${$t('asset.sub_department')}`"
                      :disabled="!formValue.department_id"
                    />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.building')" path="building_id">
                    <Dropdown
                      v-model="formValue.building_id"
                      optionLabel="name"
                      optionValue="code"
                      style="height: 40px"
                      :options="buildingOption"
                      :placeholder="$t('cm.building', {select:$t('cm.select')})"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-3">
                  <FormField :label="$t('cm.floor')" path="floor" :vee-validate="v$">
                    <InputText v-model="formValue.floor" :placeholder="$t('cm.floor', {select:$t('cm.select')})" />
                  </FormField>
                </div>
                <div class="col-12 col-md-3">
                  <FormField :label="$t('cm.room')" path="room" :vee-validate="v$">
                    <InputText v-model="formValue.room" :placeholder="$t('cm.room', {select:$t('cm.select')})" />
                  </FormField>
                </div>
              </div>              
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.qty', {msg:`(${$t('cm.unit')})`})" path="booking_qty" :vee-validate="v$">
                    <InputNumber
                      v-model="formValue.booking_qty"
                      inputId="minmax-buttons"
                      mode="decimal"
                      showButtons
                      :min="1"
                      :max="requestValue?.stock || 0"
                      :placeholder="$t('cm.qty', {select: $t('cm.enter'),  msg:`(${$t('cm.unit')})`})"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.available')">
                    <InputNumber v-model="requestValue!.available" inputId="int-available" :disabled="true" :placeholder="$t('borrow.available')" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.receiver')" path="receiver" :vee-validate="v$">
                    <InputText v-model="formValue.receiver" :placeholder="$t('borrow.receiver', {select: $t('cm.enter')})" />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.tel')" path="tel_no" :vee-validate="v$">
                    <InputText
                      v-model="formValue.tel_no"
                      @keydown="allowOnlyNumbersAndSpecialChars($event)"
                      placeholder="02-9999999#1234"
                      maxlength="15"
                    />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-12">
                  <FormField :label="$t('cm.remark')">
                    <Textarea v-model="formValue.booking_remark" rows="5" cols="30" maxlength="1000" :placeholder="$t('cm.remark', {select: $t('cm.enter')})" />
                  </FormField>
                  <span>
                    <div
                      style="text-align: right"
                      v-text="formValue.booking_remark?.length == undefined || null ? 0 + '/ 1000' : formValue.booking_remark?.length + '/ 1000'"
                    ></div>
                  </span>
                </div>
              </div>
            </div>
          </AccordionTab>
        </Accordion>
        <!-- bottom button -->
        <div class="row">
          <div class="col d-flex justify-content-end gap-3">
            <Button :label="$t('general.save')" @click.prevent="onClickSave" />
            <Button :label="$t('general.cancel')" severity="secondary" outlined @click.prevent="back()" />
          </div>
        </div>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useBookingAssetService } from "@/services/booking-asset.service";
import { GetBookingAssetListReq, GetBookingAssetWithModelRes, BookingAsset } from "@/services/model/booking-asset.model";
import { CalendarEvents } from "@/services/model/booking-asset.model";
import { Option, FileUploadImageResItem } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, minValue, maxValue, minLength, maxLength, helpers } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { decode } from "js-base64";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { useCommonService } from "@/services/common.service";

import moment from "moment";
import VueCal from "vue-cal";
import { useAssetService } from "@/services/asset.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useBuildingService } from "@/services/building.service";
const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const bookingAssetService = useBookingAssetService();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();
const commonService = useCommonService();
const assetService = useAssetService();
const brandService = useBrandService();
const modelService = useModelService();
const buildingService = useBuildingService();

const mode = ref<string>(route.params.mode as string);
const routeParam = ref<(GetBookingAssetListReq & { id?: string }) | null>(null);

const activeIndexTabs = ref([0, 1, 2]);
const criteriaValue = ref<GetBookingAssetListReq>({});
const formValue = ref<BookingAsset>({});
const requestValue = ref<GetBookingAssetWithModelRes>({});
const departmentOption = ref<Option[]>([]);
const subDepartmentOption = ref<Option[]>([]);

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const buildingOption = ref<Option[]>([]);

const textModel = ref<string | undefined>(undefined);
const textBrand = ref<string | undefined>(undefined);
const textAsset = ref<string | undefined>(undefined);
const textCategory = ref<string | undefined>(undefined);
const deviceImage = ref<string>("../../../assets/no-image.jpg");

/** Calendar setting */

const calendarRef = ref<any>(null);
const events = ref<CalendarEvents[]>([]);
const notAvailableEvents = ref<CalendarEvents[]>([]);

/** Calendar setting */
const minDate = ref<any>(null);

const formRules = computed<ValidationArgs>(() => ({
  department_id: { required },
  // sub_department_id: { required },
  booking_qty: { required, minValue: minValue(1), maxValue: maxValue(requestValue.value?.stock || 0) },
  receiver: { required },
  tel_no: { required, minLength: minLength(10), maxLength: maxLength(15) },
  from_date: {
    required,
    maxValue: helpers.withMessage(({ $model, $params, $invalid }) => {
      // console.log($model,$params);
      if ($params?.max == "Invalid Date") return "Please input Booking End Date";
      else if ($invalid) return `The maximum value allowed is '${moment($params?.max).format("DD/MM/YYYY HH:mm")}'`;
      else return "";
    }, maxValue(new Date(String(criteriaValue.value?.to_date)) as any)),
  },
  to_date: {
    required,
    minValue: helpers.withMessage(({ $model, $params, $invalid }) => {
      // console.log($model,$params);
      if ($params?.min == "Invalid Date") return "Please input Booking Start Date";
      else if ($invalid) return `The minimum value allowed is '${moment($params?.min).format("DD/MM/YYYY HH:mm")}'`;
      else return "";
    }, minValue(new Date(String(criteriaValue.value?.from_date)) as any)),
  },
  asset_type_id: { required },
  category_id: { required },
  brand_id: { required },
  model_id: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });
const submited = ref<boolean>(false);

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    criteriaValue.value.category_id = null;
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    criteriaValue.value.model_id = null;
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const isFullyCriteria = computed<boolean>(() => {
  let isFull =
    !!criteriaValue.value?.asset_type_id && !!criteriaValue.value?.category_id && !!criteriaValue.value?.brand_id && !!criteriaValue.value?.model_id;

  if (!isFull) {
    formValue.value.from_date = !!formValue.value.from_date ? null : formValue.value.from_date;
    formValue.value.to_date = !!formValue.value.to_date ? null : formValue.value.to_date;
  } else {
    textBrand.value = brandOption.value.find((f) => f.code == criteriaValue.value?.brand_id)?.name;
    textModel.value = modelOption.value.find((f) => f.code == criteriaValue.value?.model_id)?.name;
    textAsset.value = assetTypeOptions.value.find((f) => f.code == criteriaValue.value?.asset_type_id)?.name;
    textCategory.value = categoryOptions.value.find((f) => f.code == criteriaValue.value?.category_id)?.name;
  }

  return isFull;
});

const today = new Date();
const minDateCurrent = new Date();
minDateCurrent.setDate(today.getDate() - 7);
minDate.value = minDateCurrent;

async function onLoad() {
  try {
    // if (route.params.param) {
    // const param = route.params.param as string;
    // routeParam.value = JSON.parse(decode(param));

    // Object.assign(
    //     formValue.value,
    //     {
    //         ...routeParam.value,
    //         from_date: new Date(String(routeParam.value?.from_date)),
    //         to_date: new Date(String(routeParam.value?.to_date)),
    //     }
    // );

    //await onInitialData();
    onInitialOptions();

    // }
    //   if (mode.value !== 'create' && route.params.id) {
    //     const response = await bookingAssetService.getById(route.params.id as string);
    //     const { data } = response.data;
    //     formValue.value = data;
    //   }
  } catch (err) {
    notification.error({ error: err });
  }
}

const subDepartmentOptionWrap = computed(() => {
  const filters = subDepartmentOption.value.filter((option) => option.key === formValue.value.department_id);
  formValue.value.sub_department_id = undefined;
  if (filters.length === 1) {
    formValue.value.sub_department_id = parseInt(filters[0].code!);
  }
  return filters;
});

async function onInitialData() {
  if (!criteriaValue.value.from_date || !criteriaValue.value.to_date || !criteriaValue.value?.model_id || !criteriaValue?.value.category_id) return;

  Object.assign(formValue.value, criteriaValue.value);
  let parm = { ...criteriaValue.value };
  try {
    let response = await bookingAssetService.getฺBookingAssetWithModel(parm);
    const { data } = response.data;

    requestValue.value = data;
    formValue.value.booking_qty = 1;

    // getImage(requestValue.value?.model_file_uuid);
  } catch (err) {
    notification.error({ error: err });
    clear();
  }
}

async function onInitialNotAvailableCalendarData() {
  const { startDate, endDate } = calendarRef.value?.view;
  let parm = { ...criteriaValue.value, from_date: moment(startDate).format("YYYY-MM-DD HH:mm"), to_date: moment(endDate).format("YYYY-MM-DD HH:mm") };

  if (!parm.from_date || !parm.to_date || !parm?.model_id || !parm?.category_id) return;

  try {
    const {
      data: { data: res },
    } = await bookingAssetService.getฺBookingAssetNotAvailableCalendar(parm);
    /** Mocup data for develop */
    // let res = [
    //     {
    //         from_date:new Date("2023-10-29T00:00:00Z"),
    //         to_date:new Date("2023-10-29T00:00:00Z"),
    //     },
    //     {
    //         from_date:new Date("2023-11-02T00:00:00Z"),
    //         to_date:new Date("2023-11-03T00:00:00Z"),
    //     }
    // ]
    notAvailableEvents.value = res.map((m) => ({
      start: moment(m.from_date).format("YYYY-MM-DD HH:mm"),
      end: moment(m.to_date).format("YYYY-MM-DD HH:mm"),
      title: "Not Avalible",
      class: "not-available--style py-3 px-1 px-lg-3",
      resizable: false,
      deletable: false,
      disabled: true,
      background: true,
    }));

    let eventAddNew = events.value.filter((f) => !f.disabled);

    events.value = [...eventAddNew, ...notAvailableEvents.value];
    // console.log(res, events.value);
  } catch (err) {
    notification.error({ error: err });
    clear();
  }
}

async function onInitialOptions() {
  const [
    assetTypeRes, 
    categoryRes, 
    brandOptionRes, 
    modelOptionRes, 
    departmentOptionRes, 
    subDepartmentOptionRes,
    buildingOptionRes,
  ] = await Promise.all([
    assetService.getAssetTypeOption(),
    assetService.getAssetCategoryOption(),
    brandService.getBrandOption(),
    modelService.getModelOption(),
    departmentService.getOption(),
    subDepartmentService.getOption(),
    buildingService.getOption(),
  ]);
  assetTypeOptions.value = assetTypeRes.data.data;
  categoryOptions.value = categoryRes.data.data;
  brandOption.value = brandOptionRes.data.data;
  modelOption.value = modelOptionRes.data.data;

  departmentOption.value = departmentOptionRes.data.data;
  subDepartmentOption.value = subDepartmentOptionRes.data.data; 
  buildingOption.value = buildingOptionRes.data.data;
}

async function getImage(key?: string | null) {
  let img = "../../../assets/no-image.jpg";
  //   let img = "";
  deviceImage.value = img;
  if (!key) return;
  commonService
    .getImage(key)
    .then((res) => {
      img = res;
      deviceImage.value = img;
    })
    .catch((error) => {
      deviceImage.value = "";
    });
}

async function onModelChange() {
  try {
    let response = await modelService.getModelWithId(Number(criteriaValue.value?.model_id));

    const { data } = response.data;
    const { file_uuid } = data;
    getImage(file_uuid);

    onInitialData();

    onInitialNotAvailableCalendarData();
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onChaneCriteria() {
  if (!!criteriaValue.value.from_date && !!criteriaValue.value.to_date && !!criteriaValue.value?.model_id) {
    await updateContentCalendar(new Date(criteriaValue.value.from_date), new Date(criteriaValue.value.to_date));
  }
}

async function onEventCreate(event: any, deleteEventFunction: any) {
  return event;
}

async function onEventDragCreate(event: any) {
  const { start, end } = event;
  await updateContentCalendar(start, end);
}

async function onViewChange(view: any) {
  const {
    event: { start, end },
  } = view;
  await updateContentCalendar(start, end);
}

async function updateContentCalendar(start: Date, end: Date) {
  criteriaValue.value.from_date = start;
  criteriaValue.value.to_date = end;
  events.value = [
    ...notAvailableEvents.value,
    {
      start: moment(start).format("YYYY-MM-DD HH:mm"),
      end: moment(end).format("YYYY-MM-DD HH:mm"),
      title: "Booking",
      class: "booking--style py-3 px-1 px-lg-3",
      disabled: false,
    },
  ];
  await onInitialData();
}

async function onClickSave() {
  Object.assign(formValue.value, criteriaValue.value);

  const valid = await v$.value.$validate();
  submited.value = true;
  if (valid) {
    try {
      await bookingAssetService.create({ ...formValue.value, ...requestValue.value });
      toast.success("Save Success");
      clear();
      back();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

// function onWeekChange(event:any){
//     onInitialNotAvailableCalendarData();
// }

async function clear() {
  // criteriaValue.value = { };
  criteriaValue.value.from_date = null;
  criteriaValue.value.to_date = null;
  formValue.value = {};
  requestValue.value = {};
  events.value = [];
  deviceImage.value = "../../../assets/no-image.jpg";
  submited.value = false;
  v$.value.$reset();
}

function next() {
  calendarRef.value.next();

  onInitialNotAvailableCalendarData();
}

function previous() {
  calendarRef.value.previous();

  onInitialNotAvailableCalendarData();
}

function back() {
  void router.push({ name: "lessor-booking-time-slot" });
}

function allowOnlyNumbersAndSpecialChars(event) {
  const allowedKeys = [8, 35, 36, 37, 39, 46, 109, 189, 191, 51]; // Backspace, End, Home, Left, Right, Delete, - and #
  const allowedNumber = /[0-9]/.test(event.key);
  //console.log(event.keyCode, event.key);
  if (!allowedKeys.includes(event.keyCode) && !allowedNumber) {
    event.preventDefault();
  }
}
</script>

<style scoped lang="scss">
:deep(.vuecal__body) {
  position: relative;
  overflow: hidden;
  max-height: calc(100vh - 31rem);
}

:deep(.booking--style) {
  background-color: var(--secondary-color-hover) !important;
  background-color: #3374ea99 !important;
  color: #fff;
  border-radius: 12px;
  font-size: clamp(0.5rem, 0.8vw, 0.9rem);
  text-align: start !important;
  .vuecal__event-title {
    text-align: start;
  }
  .vuecal__event-time {
    font-size: clamp(0.5rem, 0.8vw, 0.8rem);
  }
}

:deep(.not-available--style) {
  background-color: rgb(159 159 159 / 90%) !important;
  background-color: rgb(159 159 159 / 60%) !important;
  color: #fff;
  border-radius: 12px;
  font-size: clamp(0.5rem, 0.8vw, 0.9rem);
  text-align: start !important;
  .vuecal__event-title {
    text-align: start;
  }
  .vuecal__event-time {
    font-size: clamp(0.5rem, 0.8vw, 0.8rem);
  }
}

:deep(.vuecal__event) {
  padding-top: 1rem;
  background-color: #3374ea99;
  color: #fff;
  border-radius: 12px;
}

:deep(button) {
  &.vuecal__arrow.vuecal__arrow--next,
  &.vuecal__arrow--prev {
    display: none;
  }
}
:deep(.vuecal__title-bar) {
  .vuecal__title {
    > span {
      width: 100%;
    }
  }
}
.custom-bar {
  .p-button {
    box-shadow: none !important;
    border: none !important;
    color: #6d6d6d !important;
    &:focus {
      background-color: transparent !important;
      outline: none !important;
    }
  }
}
</style>
