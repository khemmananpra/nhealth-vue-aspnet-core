<template>
    <NHealthPage :title="`${$t('pm_cal.title.upload_plan')}`" :on-load="onLoad" class="nhealth-pm-cal" :loading="loading">
      <div class="row gap-3">
        <Card class="p-0">
            <template #header>
                <div class="w-100 px-3 py-3 border-bottom bg-light">
                    <div class="row">
                        <div class="col-12 col-md-6">
                            <span class="fw-bold" style="font-size: clamp(12px, 1vw, 18px );">{{$t('general.download_template')}}</span>
                        </div>
                        <div class="col-12 col-md-6">
                            <!--  -->
                        </div>
                    </div> 
                </div>
            </template>
            <template #content>
                <div class="container-xl container-fluid"> 
                    <div class="d-flex col-12 col-md-6 gap-2">
                        <div class="d-flex flex-grow-1"> 
                            <FormField :label="$t('pm_cal.year')" path="year" :vee-validate="v$">
                                <Calendar
                                    v-model="(formValue.year as Date)"
                                    view="year"
                                    dateFormat="yy"
                                    :minDate="new Date()"
                                    :placeholder="$t('pm_cal.year', { pre: $t('cm.select') })"
                                />
                            </FormField>
                        </div>
                        <div class="d-flex">
                            <FormField>
                                <div class="d-flex align-items-center">
                                    <Button
                                        @click="handleDowloadTemplate"
                                        icon="pi pi-download"
                                        style="height: 40px;"
                                        :label="$t('general.download_template')"
                                        severity="secondary"
                                        size="small"
                                        outlined
                                    ></Button>
                                </div>
                            </FormField>
                        </div>
                    </div> 
                </div>
            </template>
        </Card>
        <Card class="p-0">
          <template #header>
                <div class="w-100 px-3 py-3 border-bottom bg-light">
                    <div class="row">
                        <div class="col-12 col-md-6">
                            <span class="fw-bold" style="font-size: clamp(12px, 1vw, 18px );">{{$t('pm_cal.title.upload_plan')}}</span>
                        </div>
                        <div class="col-12 col-md-6">
                            <!--  -->
                        </div>
                    </div> 
                </div>
            </template>          
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <MyFileUpload ref="fileUploadExcelRef" file-type="excel" :multiple="false" :max-file-limit="1" :upload-function="onUploadFile" @on:deleted="onCancelUpload" />
              </div>
            </div>
          </template>
        </Card>
      </div>
      <div class="row">
        <div class="col d-flex justify-content-end gap-3 p-0">
          <Button :label="$t('general.save')" @click.prevent="onClickSave" :disabled="!job" />
          <Button severity="secondary" outlined :label="$t('general.clear')" @click="onClickBack" />
        </div>
      </div>
    </NHealthPage>
  </template>
  
  <script setup lang="ts">
  import FormField from "@/components/content/FormField.vue";
  import MyFileUpload from "@/components/content/MyFileUpload.vue";
  import NHealthPage from "@/components/layout/NHealthPage.vue";
  
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import useVuelidate, { ValidationArgs } from "@vuelidate/core";
  import { required } from "@vuelidate/validators";
  import { computed, ref } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { usePmCalAssetService } from "@/services/pm-cal.service";
  import { PmCalPlanTempateCriteria } from "@/services/model/pm-cal.model";
  import { useAssetService } from "@/services/asset.service";
  
  import moment from "moment";
  import { AssetSubmitDataReq } from "@/services/model/asset.model";
  import { FileItem } from "@/components/content/interface";
  const route = useRoute();
  const router = useRouter();
  
  const pmCalService = usePmCalAssetService();
  const assetService = useAssetService();
  
  const notification = useNotification();
  const toast = toastMsg();
  const loading = ref<boolean>(false);
 
  const formValue = ref<PmCalPlanTempateCriteria>({});
  
  const job = ref<string | undefined | null>(undefined);
  const fileUploadExcelRef = ref<typeof MyFileUpload | null>(null);
  const formRules = computed<ValidationArgs>(() => ({
    year: { required }, 
  }));
  
  const submited = ref<boolean>(false);
  const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });
  
  async function onLoad() {
    try {
      formValue.value.year = new Date();
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function onClickSave() {
    submited.value = true;
    if (!job.value) return;

    loading.value = true;
    try {  
      await assetService.submitDataWithUuid( { uuid : job.value } as AssetSubmitDataReq );

      toast.success("submit data success");
      clear()
      //onClickBack();
    } catch (err) {
      notification.error({ error: err });
    } finally {
      loading.value = false;
    }
  }
  
  async function onUploadFile(file: File) {
    loading.value = true;
    try {
      const res = await pmCalService.uploadPlan(file); 
      const { data: f } = res.data as any; 
      job.value = f?.uuid;
      return { file_result: [{ ...f, result: true }] }; 
    } catch(e:any) {
      const { message } = e.response?.data; 
      return { file_result: [{ result: false, excel_fail:[{detail: message || "erroe request"}] }] };
    } finally {
      loading.value = false;
    }
  }

  async function onCancelUpload(file: FileItem){
    loading.value = true;
    try {
      const { result } = file;
      const [ thisFile ] = result?.file_result;

      if( !thisFile?.uuid ) return;
      await pmCalService.cancelUploadPlan(thisFile?.uuid).then( r => {
        toast.success("cancel upload success.");
      });
      
    } catch(e:any) {
      const { message } = e.response?.data; 
      toast.error(message || "request fail");
    } finally {
      loading.value = false;
    }    
  }

  async function handleDowloadTemplate(){
    const valid = await v$.value.$validate();
    if (!valid) {
        toast.error("Please fill in required fields for download template.");
        return;
    }
    try {
        loading.value = true;
        const payload = { 
            year: Number( moment(formValue.value.year ).format("YYYY") ),
        } as PmCalPlanTempateCriteria; 
        
        await pmCalService.downloadPlanTemplate(payload).then( _ => {

          toast.success("Save Success");
        })

    } catch (err) {
        notification.error({ error: err });
    } finally {
        loading.value = false;
    }
    
  }
  
  function onClickBack() {
    void router.push({ name: "lessor-master-internal-approval" });
  }

  function clear() {
    formValue.value = { year: new Date() };
    fileUploadExcelRef.value?.reset(); 
    submited.value = false;
    job.value = undefined;
  }

 
  </script>
  
  <style lang="scss">
  .nhealth-internal-approval .p-datatable tr:nth-child(1) th:nth-last-child(1),
  .nhealth-internal-approval .p-datatable .p-datatable-tbody tr td:nth-last-child(1) {
    width: 90px !important;
  }
  .p-datatable tr:nth-child(1) th:nth-child(1) {
    width: 120px !important;
  }
  </style>
  