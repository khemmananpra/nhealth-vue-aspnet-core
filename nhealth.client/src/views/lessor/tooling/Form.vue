<template>
  <NHealthPage :title="`${$t(`cm.${mode}`)} ${$t('master.tooling')}`" :on-load="onLoad">
    <Card>
      <template #title></template>
      <template #content>
        <div class="container-xl container-fluid">
          <div class="row">
            <Divider align="left" type="solid">
              <b>Tooling info</b>
            </Divider>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.id_code')" path="id_code" :vee-validate="v$">
                <InputText v-model="formValue.id_code" :placeholder="$t('master.id_code', {pre:$t('cm.select')})" :disabled="mode !== 'create'" />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.serial')" path="serial_no" :vee-validate="v$">
                <InputText v-model="formValue.serial_no" :placeholder="$t('master.serial', {pre:$t('cm.select')})" :disabled="isview" />
              </FormField>
            </div>
            <div class="col col-md-6">
              <FormField :label="$t('master.type')" path="asset_type_id" :vee-validate="v$">
                <Dropdown
                  v-model="formValue.asset_type_id"
                  :options="assetTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('master.type', {pre:$t('cm.select')})"
                  :disabled="isview"
                  style="height: 40px"
                  filter
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.category')" path="category_id" :vee-validate="v$">
                <Dropdown
                  v-model="formValue.category_id"
                  :options="categoryOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('master.category', {pre:$t('cm.select')})"
                  :disabled="isview"
                  style="height: 40px"
                  filter
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.brand')" path="brand_id" :vee-validate="v$">
                <Dropdown
                  v-model="formValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('master.brand', {pre:$t('cm.select')})"
                  :disabled="isview"
                  style="height: 40px"
                  filter
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.model')" path="model_id" :vee-validate="v$">
                <Dropdown
                  v-model="formValue.model_id"
                  :options="modelOptionWrap"
                  :placeholder="$t('master.model', {pre:$t('cm.select')})"
                  :disabled="isview"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  filter
                  reset-filter-on-hide
                />
              </FormField>
            </div>        
          </div> 
          <div class="row" v-if="mode === 'create'">
            <Divider align="left" type="solid">
              <b>New calibration</b>
            </Divider>
            <div class="col-12">
              <FormCalibrate ref="calibrationRef" :vee-validate="v$"/> 
            </div> 
          </div>
          <div class="row" v-if="mode !== 'create'">
            <Divider align="left" type="solid">
              <b>Last calibration</b>
            </Divider>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.cal_date')">
                <InputText v-model="(formValue.cal_date as string)" :placeholder="$t('master.cal_date', {pre:$t('cm.select')})" disabled />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.next_cal_date')">
                <InputText v-model="(formValue.next_cal_date as string)" :placeholder="$t('master.next_cal_date', {pre:$t('cm.select')})" disabled />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.calibrated_by')">
                <InputText v-model="formValue.calibrated_by" :placeholder="$t('master.calibrated_by', {pre:$t('cm.enter')})" disabled />
              </FormField>
            </div>
            <div class="col-12 col-sm-6 col-md-6">
              <FormField :label="$t('master.certificate_no')">
                <InputText v-model="formValue.certificate_no" :placeholder="$t('master.certificate_no', {pre:$t('cm.enter')})" disabled />
              </FormField>
            </div>
            <div class="col-12 col-sm-12">
              <FormField :label="$t('master.cert_traceable_by')">
                <InputText v-model="formValue.cert_traceable_by" :placeholder="$t('master.cert_traceable_by', {pre:$t('cm.enter')})" disabled />
              </FormField>
            </div>
            <div class="col-12">
              <FormField :label="$t('master.certificate_file')" path="certificate_file" :vee-validate="v$">
                <InputText v-model="formValue.certificate_file" :placeholder="$t('master.certificate_file', {pre:$t('cm.enter')})" disabled />
              </FormField>
            </div>
            <div class="col-12">
              <Button v-if="!showCalibration && !isview" :label="$t('master.add_calibration')" link class="px-0 p-btn--link" @click="showCalibration = true"></Button>
            </div>
          </div>
          <div class="row">
            <transition name="bounce" appear>
              <div class="px-0 px-sm-3 px-md-5" v-if="!!showCalibration">
                <Card class="my-popup px-0" v-show="!!showCalibration">
                  <template #header>
                    <div class="d-flex w-100 p-1 bg-gray">
                      <div class="d-flex w-50 flex-1 justify-content-start align-items-center">
                        <span>{{ $t('master.add_calibration') }}</span>
                      </div>
                      <div class="d-flex w-50 flex-0 justify-content-end align-items-center">
                        <Button icon="pi pi-times" class="pop-close" @click.prevent="handleCloseTab()" /> 
                      </div>
                    </div>
                  </template> 
                  <template #content>
                    <div class="row">
                      <div class="col-12">
                        <FormCalibrate ref="calibrationRef" :vee-validate="v$"/> 
                      </div>
                    </div>
                  </template> 
                </Card>              
              </div>
            </transition>
          </div>


          <div class="row pt-4">
            <div class="col d-flex justify-content-end gap-3">
              <Button :label="$t('master.history_calibration')" severity="secondary" outlined v-if="mode !== 'create'" @click.prevent="showCalibrationHistory = true" />
              <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="!isview" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
            </div>
          </div>



        </div>
      </template>
    </Card>
    <Dialog
      v-model:visible="showCalibrationHistory"
      :draggable="false"
      :style="{ width: '50vw', marginTop: '60px' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :header="$t('master.history_calibration')"
      class="my-dialog"
      position="top"
      modal
    >
      <div class="container-xl container-fluid service-request-form-layout">
        <div class="row"> 
          <div v-show="!!showCalibrationHistory">
            <FormCalibrateHistory :uuid="(route.params.id as string)" />
          </div> 
        </div>
      </div> 
      <template #footer>
        <div class="row pt-4">
          <div class="col-12 d-flex justify-content-end gap-3"> 
            <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="showCalibrationHistory = false" />
          </div>
        </div>
      </template>
    </Dialog>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormCalibrate from "./FormCalibrate.vue";
import FormCalibrateHistory from "./FormCalibrateHistory.vue";

import { useAssetService } from "@/services/asset.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service"; 
import { useToolingService } from "@/services/tooling.service";

import { Tooling } from "@/services/model/tooling.model";
import { Option } from "@/services/model/common.model";
import { FileItem } from "@/components/content/interface";

import { useNotification } from "@/stores/notification.store";
import { swalMsg, toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import moment from "moment"; 
const DATEFORMAT = "dd/mm/yy";
const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const assetService = useAssetService();
const brandService = useBrandService();
const modelService = useModelService();
const toolingService = useToolingService();

const calibrationRef = ref<typeof FormCalibrate | null>(null);
const mode = ref<string>(route.params.mode as string);
const isview = ref<boolean>(route.params.mode as string === 'view');

const formValue = ref<Tooling & {certificate_file?: string | null}>({});

const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);

const showCalibration = ref<boolean>(false);
const showCalibrationHistory = ref<boolean>(false);

const formRules = computed<ValidationArgs>(() => ({
  id_code: { required },
  serial_no: { required }, 
  asset_type_id: {required },
  category_id: {required },
  brand_id: {required },
  model_id: {required }, 
  // last_cal_date:  { required }, 
  // next_cal_date:  { required },
  // calibrated_by:  { required },
  // certificate_no: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const categoryOptionWrap = computed(() => {
  const filters = categoryOption.value.filter((option) => option.key === formValue.value.asset_type_id);
  if (filters.length === 1) {
    formValue.value.category_id = parseInt(String(filters[0].code!));
  }
  return filters;
});

const modelOptionWrap = computed(() => {
  const filters = modelOption.value.filter((option) => option.key === formValue.value.brand_id);
  if (filters.length === 1) {
    formValue.value.model_id = parseInt(String(filters[0].code!));
  }
  return filters;
});

async function onLoad() {
  try {
    if (mode.value !== "create" && route.params.id) {
      const response = await toolingService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;

      formValue.value.cal_date = moment(data.cal_date).format("DD/MM/YYYY");
      formValue.value.next_cal_date = moment(data.next_cal_date).format("DD/MM/YYYY");
    }
    
    initial();
  } catch (err) {
    notification.error({ error: err });
  }
}

async function initial(){
  const [
      assetTypeOptionRes,
      categoryOptionRes,
      brandOptionRes,
      modelOptionRes,
    ] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);

    assetTypeOption.value = assetTypeOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
}

async function handleCloseTab() {
  const has = !!calibrationRef.value && await calibrationRef.value?.hasValues();
  if( !!has ){
    swalMsg.confirm("Do you want to close this tab? Unsaved data will be lost.", "Ok", async (r) => { 
      showCalibration.value = !r.isConfirmed;
    });
  } else showCalibration.value = false;
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  const cal = !!calibrationRef.value && await calibrationRef.value?.getValues();
  if (!valid) {
    toast.error("Please fill in required fields for tooling info.");
    return;
  }
 
  if ( (!cal && showCalibration.value) || (!cal && mode.value === "create") ) {
    toast.error("Please fill in required fields for calibration info.");
    return;
  } 

  try {
    const tooling = { 
      id_code: formValue.value.id_code,
      serial_no: formValue.value.serial_no,
      asset_type_id: formValue.value.asset_type_id,
      category_id: formValue.value.category_id,
      brand_id: formValue.value.brand_id,
      model_id: formValue.value.model_id,
      uuid: formValue.value.uuid || null
    }
    const calibration = { 
      cal_date: cal?.cal_date,
      next_cal_date: cal?.next_cal_date,
      calibrated_by: cal?.calibrated_by,
      certificate_no: cal?.certificate_no,
      file_uuid: cal?.file_uuid,
      cert_traceable_by: cal?.cert_traceable_by,
    } 
    const payload = { ...tooling };
    if( !Object.values(calibration).some( s => !s) )
      payload["calibration"] = calibration
    // console.log( payload );
    await toolingService[mode.value](payload);
    // if (mode.value === "create") {
    //   await toolingService.create(formValue.value);
    // } else {
    //   await toolingService.update(formValue.value);
    // }

    // const cal = calibrationRef.value?.getValue();

    toast.success("Save Success");
    back();
  } catch (err) {
    notification.error({ error: err });
  } 
}

// async function createValidate(){
//   const valid = await v$.value.$validate();
//   const cal = calibrationRef.value && await calibrationRef.value?.getValues();

//   if (!valid) {
//     toast.error("Please fill in required fields for tooling info.");
//     return;
//   }
 
//   if ((!cal && showCalibration)) {
//     toast.error("Please fill in required fields for calibration info.");
//     return;
//   }

//   return {...formValue.value, ...cal}
// }

// async function updateValidate(){
//   const valid = await v$.value.$validate();
//   const cal = calibrationRef.value && await calibrationRef.value?.getValues();

//   if (!valid) {
//     toast.error("Please fill in required fields for tooling info.");
//     return;
//   }
 
//   if (!cal && showCalibration) {
//     toast.error("Please fill in required fields for calibration info.");
//     return;
//   }

//   return {...formValue.value, ...cal}
// }

// function handleSaveCalibrated( val: any){
//   formValue.value = {
//     ...formValue.value,
//     ...val
//   }


//   console.log( formValue.value );
// }

// async function onUploadImage(file: File) {
//   return toolingService.uploadCert(file)
//     .then((res) => {
//       const { data: f } = res.data as any; 
//       return { file_result: [{ ...f, result: true, uuid: f.file_uuid }] };
//     })
//     .catch(() => ({ file_result: [{ result: false }] }));
// }

function back() {
  void router.push({ name: "lessor-master-tooling" });
}
</script>

<style lang="scss">
.txt-end {
  text-align: right !important;
  padding-right: 1.3rem !important;

  .p-column-header-content {
    justify-content: end;
  }
}

.p-dialog {
  max-height: calc(95% - 60px) !important;
}

.bn-sub:hover {
  background: var(--primary-color-hover) !important;
  color: #ffffff !important;
  border: 1px solid var(--primary-color-hover) !important;
}

.my-popup {
  .p-card-header{
    --my-popup-bg: #e0e1e2;
    background: var(--my-popup-bg);
    padding-inline: 1.25rem;
    padding-block: .425rem;
    border: 1px solid var(--my-popup-bg);
    color: #343a40; 
    border-top-right-radius: 6px;
    border-top-left-radius: 6px;
    gap: 0.5rem;
    button.pop-close{
      width: 2.2rem !important;
      height: 2.2rem !important;
      padding: 0px;
      background: transparent;
      border: 2px solid var(--my-popup-bg);
      box-shadow: none !important;
      /* border-radius: 14px; */
      align-items: center;
      color: #434242;
      .pi {
        font-size: .8rem;
      }
    }
  }
}

.my-dialog{
  height: 100% !important;
  .p-dialog-content{
    height: 100%;
  }
}
</style>