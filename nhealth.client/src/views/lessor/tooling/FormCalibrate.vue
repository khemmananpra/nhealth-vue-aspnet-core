<template>
  <div class="row">
    <div class="col-12 col-sm-6 col-md-6 col-lg-6">
      <FormField :label="$t('master.cal_date')" path="cal_date" :vee-validate="v$">
        <Calendar
          v-model="formValue.cal_date"
          :dateFormat="DATEFORMAT"
          show-icon
          :placeholder="$t('master.cal_date', { pre: $t('cm.select') })" 
        />
      </FormField>
    </div>
    <div class="col-12 col-sm-6 col-md-6 col-lg-6">
      <FormField :label="$t('master.next_cal_date')" path="next_cal_date" :vee-validate="v$">
        <Calendar
          v-model="formValue.next_cal_date"
          :dateFormat="DATEFORMAT"
          show-icon
          :placeholder="$t('master.next_cal_date', { pre: $t('cm.select') })" 
        />
      </FormField>
    </div>
    <div class="col-12 col-sm-6 col-md-6 col-lg-6">
      <FormField :label="$t('master.calibrated_by')" path="calibrated_by" :vee-validate="v$">
        <InputText
          v-model="( formValue.calibrated_by as any )"
          :placeholder="$t('master.calibrated_by', { pre: $t('cm.enter')})"
        />
      </FormField>
    </div>
    <div class="col-12 col-sm-6 col-md-6 col-lg-6">
      <FormField :label="$t('master.certificate_no')" path="certificate_no" :vee-validate="v$">
        <InputText
          v-model="( formValue.certificate_no as any )"
          :placeholder="$t('master.certificate_no', { pre: $t('cm.enter')})"
        />
      </FormField>
    </div>
    <div class="col-12 col-md-12">
      <FormField :label="$t('master.cert_traceable_by')" path="cert_traceable_by" :vee-validate="v$">
        <InputText
          v-model="( formValue.cert_traceable_by as any )"
          :placeholder="$t('master.cert_traceable_by', { pre: $t('cm.enter')})"
        />
      </FormField>
    </div>
        
    <div class="col-12 col-md-12">
      <!-- <FormField label="Certificate file" path="files"> -->
        <label class="required mb-2">Certificate file</label>
        <div :class="`${ !formValue.file_uuid && submited ? 'border border-danger' : '' }`" style="border-radius: 6px;">
          <MyFileUpload
            ref="fileUploadImageRef"
            file-type="image"
            :initial-files="mainFileUpload"
            :upload-function="onUploadImage"
            :multiple="false"
            :max-file-limit="1"
            :download-function="assetService.downloadAssetImage"
            accept-files=".jpg,.jpeg,.png,.pdf"
            class="valid"
          >
            <template #message>
              <!-- <span class="text-danger" style="font-size: 0.8em">** Only one file with maximum upload size 3MB</span> -->
              <span class="text-danger text-center" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</span>
              <span class="text-danger text-center" style="font-size: 0.8em">* JPG, PNG, PDF</span>
            </template>
          </MyFileUpload> 
        </div>
      <!-- </FormField> -->
    </div>
  </div>  
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import { useAssetService } from "@/services/asset.service";
import { toastMsg } from "@/utils";
import { PropType, computed, onMounted, ref } from "vue";
import { Tooling, ToolingListResponse, CalibrationListResponse } from "@/services/model/tooling.model";
import { useToolingService } from "@/services/tooling.service";
import { FileItem } from "@/components/content/interface";
import { numberWithComma } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import InputText from "primevue/inputtext";
const DATEFORMAT = "dd/mm/yy";
const toast = toastMsg();
const assetService = useAssetService();
const toolingService = useToolingService();

const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);
  
const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
}>();

const submited = ref<boolean>(false);
const formValue = ref<Tooling>({});
const mainFileUpload = ref<FileItem[]>([]);
const sourceValue = ref<CalibrationListResponse>({});
const role = ref({
  cal_date: { required },
  // repair_cost: { required },
  next_cal_date: { required },
  calibrated_by: { required },
  certificate_no: { required },
  cert_traceable_by: { required },
});
const formRules = computed<ValidationArgs>(() => (role));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });
 

async function onUploadImage(file: File) {
  return toolingService.uploadCert(file)
    .then((res) => {
      const { data: f } = res.data as any; 
      formValue.value.file_uuid = f.file_uuid;
      return { file_result: [{ ...f, result: true, uuid: f.file_uuid }] };
    })
    .catch(() => ({ file_result: [{ result: false }] }));
}

defineExpose({
  getValues,
  hasValues,
});
async function hasValues() {
  const val = formValue.value;

  return !!Object.keys(val)?.some( s => !!val[s] );
}

async function getValues() {
  const val = formValue.value;
  const files = fileUploadImageRef.value?.getFiles();
  const [file] = files;
  const valid = await v$.value.$validate();
  submited.value = true;
  if (!valid) {
    // toast.error("Please fill in required fields.");
    return undefined;
  }

  if (!file) {
    toast.error("Please upload certificate file.");
    return undefined;
  }

  try {
    // const [result] = !!file ? file?.result?.file_result : [];
    const payload = {
      ...val,
      file: file
      // file_uuid: result?.uuid || null
    };

    emit("on:save", payload); 
    return payload;
  } catch (err) {
    toast.error("Request Error");
  }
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
</style>
