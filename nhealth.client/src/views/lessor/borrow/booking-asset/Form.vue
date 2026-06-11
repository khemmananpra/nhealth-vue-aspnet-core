<template>
  <NHealthPage :title="$t('borrow.booking_asset', {mode: $t(`cm.${mode}`)})" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Accordion multiple :active-index="activeIndexTabs">
          <AccordionTab :header="$t('borrow.request_info')">
            <div class="container-xl container-fluid">
              <div class="row" v-if="!!deviceImage">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.booking_image')">
                    <div class="col-12 col-md-2 d-flex justify-content-center">
                      <img :src="deviceImage" style="width: 10em; height: 10em; padding: 0.85rem" />
                    </div>
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.asset_type_name')">
                    <InputText v-model="requestValue.asset_type_name" :placeholder="$t('borrow.asset_type_name', {select:$t('cm.select')})" disabled="true" />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.category_name')">
                    <InputText v-model="requestValue.category_name" :placeholder="$t('borrow.category_name', {select:$t('cm.select')})" disabled="true" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.brand_name')">
                    <InputText v-model="requestValue.brand_name" :placeholder="$t('borrow.brand_name', {select:$t('cm.select')})" disabled="true" />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('borrow.model_name')">
                    <InputText v-model="requestValue.model_name" :placeholder="$t('borrow.model_name', {select:$t('cm.select')})" disabled="true" />
                  </FormField>
                </div>
              </div>
            </div>
          </AccordionTab>
          <AccordionTab :header="$t('borrow.booking_info')">
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.dateTimeFrom')">
                    <Calendar id="form-24h" v-model="formValue.from_date" showTime hourFormat="24" dateFormat="dd/mm/yy" show-icon :disabled="true" />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.dateTimeTo')">
                    <Calendar id="to-24h" v-model="formValue.to_date" showTime hourFormat="24" dateFormat="dd/mm/yy" show-icon :disabled="true" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.department_name')" path="department_id" :vee-validate="v$">
                    <Dropdown
                      v-model="formValue.department_id"
                      optionLabel="name"
                      optionValue="code"
                      style="height: 40px"
                      :options="departmentOption"
                      :placeholder="$t('cm.department_name', {select: $t('cm.select')})"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('cm.sub_department_name')" path="sub_department_id">
                    <Dropdown
                      v-model="formValue.sub_department_id"
                      optionLabel="name"
                      optionValue="code"
                      style="height: 40px"
                      :options="subDepartmentOptionWrap"
                      :placeholder="$t('cm.sub_department_name', {select: $t('cm.select')})"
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
                      :placeholder="$t('cm.building', {select: $t('cm.select')})"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-3">
                  <FormField :label="$t('cm.floor')" path="floor" :vee-validate="v$">
                    <InputText v-model="formValue.floor" :placeholder="$t('cm.floor', {select: $t('cm.select')})" />
                  </FormField>
                </div>
                <div class="col-12 col-md-3">
                  <FormField :label="$t('cm.room')" path="room" :vee-validate="v$">
                    <InputText v-model="formValue.room" :placeholder="$t('cm.room', {select: $t('cm.select')})" />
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
            <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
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
import { Option, FileUploadImageResItem } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, minValue, maxValue, minLength, maxLength } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { decode } from "js-base64";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { useCommonService } from "@/services/common.service";
import { useBuildingService } from "@/services/building.service";

import moment from "moment";
const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const bookingAssetService = useBookingAssetService();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();
const commonService = useCommonService();
const buildingService = useBuildingService();

const mode = ref<string>(route.params.mode as string);
const routeParam = ref<(GetBookingAssetListReq & { id?: string }) | null>(null);

const activeIndexTabs = ref([0, 1]);
const formValue = ref<BookingAsset>({});
const requestValue = ref<GetBookingAssetWithModelRes>({});
const departmentOption = ref<Option[]>([]);
const subDepartmentOption = ref<Option[]>([]);
const buildingOption = ref<Option[]>([]);
const deviceImage = ref();

const formRules = computed<ValidationArgs>(() => ({
  department_id: { required },
  // sub_department_id: { required },
  booking_qty: { required, minValue: minValue(1), maxValue: maxValue(requestValue.value?.stock || 0) },
  receiver: { required },
  tel_no: { required, minLength: minLength(10), maxLength: maxLength(15) },
  from_date: { required },
  to_date: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (route.params.param) {
      const param = route.params.param as string;
      routeParam.value = JSON.parse(decode(param));
      Object.assign(formValue.value, {
        ...routeParam.value,
        from_date: new Date(String(routeParam.value?.from_date)),
        to_date: new Date(String(routeParam.value?.to_date)),
      });

      await onInitialData();
      onInitialOptions();
    }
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
  let parm = { ...formValue.value };
  let response = await bookingAssetService.getฺBookingAssetWithModel({
    ...parm,
    model_uuid: routeParam.value?.id,
    category_uuid: routeParam.value?.category_uuid,
  });
  const { data } = response.data;

  requestValue.value = data;
  formValue.value.booking_qty = 1;

  getImage(requestValue.value?.model_file_uuid);
}

async function onInitialOptions() {
  const [
    departmentOptionRes, 
    subDepartmentOptionRes,
    buildingOptionRes,
  ] = await Promise.all([
    departmentService.getOption(), 
    subDepartmentService.getOption(),
    buildingService.getOption(),
  ]);

  departmentOption.value = departmentOptionRes.data.data;
  subDepartmentOption.value = subDepartmentOptionRes.data.data;
  buildingOption.value = buildingOptionRes.data.data;
}

async function getImage(key?: string | null) {
  //   let img = "../../../assets/no-image.jpg";
  let img = "";
  deviceImage.value = img;
  if (!key) return;
  commonService
    .getImage(key)
    .then((res) => {
      img = res;
      deviceImage.value = img;
    })
    .catch((error) => {
      deviceImage.value = null;
    });
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      if (mode.value === "create") {
        (formValue.value.from_date = formValue.value?.from_date),
          (formValue.value.to_date = formValue.value?.to_date),
          await bookingAssetService.create({ ...requestValue.value, ...formValue.value });
      } // else {
      //   await bookingAssetService.update(formValue.value);
      // }

      toast.success("Save Success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClickBack() {
  void router.back();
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

<style></style>
