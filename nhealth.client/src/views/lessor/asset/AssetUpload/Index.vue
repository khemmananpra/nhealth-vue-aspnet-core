<template>
  <NHealthPage :title="$t('asset.upload')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Accordion multiple :activeIndex="activeIndexTabs">
          <AccordionTab :header="`1.` + $t('asset.upload_file')">
            <!-- <div class="container-xl container-fluid d-flex flex-column gap-3"> -->
            <div class="row">
              <div class="col">
                <MyFileUpload ref="fileUploadExcelRef" file-type="excel" :multiple="false" :upload-function="uploadFileAsset" :view-only="isView" :max-file-limit="1">
                  <template #header-left>
                    <Button
                      @click.prevent="downloadTemplate()"
                      icon="pi pi-download"
                      :label="$t('general.download_template')"
                      severity="secondary"
                      size="small"
                      outlined
                      :disabled="isView" 
                    ></Button>
                  </template>
                </MyFileUpload>
              </div>
            </div>
            <!-- </div> -->
          </AccordionTab>

          <!-- 2 upload image -->
          <AccordionTab :header="`2.` + $t('asset.upload_image')">
            <div class="row">
              <div class="col">
                <MyFileUpload
                  ref="fileUploadImageRef"
                  file-type="image"
                  :upload-function="onUploadImage"
                  :download-function="assetService.downloadImage"
                  :multiple="true"
                  :view-only="isView"
                  
                >
                </MyFileUpload>
              </div>
            </div>
          </AccordionTab>
        </Accordion>
      </div>
    </div>
    <div class="row">
      <div class="col d-inline-flex justify-content-end align-items-center gap-3">
        <!-- <Button v-if="isValidatePass" :label="$t('general.save')" icon="pi pi-check" @click.prevent="onClickSave" /> -->
        <Button :label="$t('general.save')" icon="pi pi-check" @click.prevent="onClickSave" />
        <Button :label="$t('general.clear')" severity="secondary" outlined icon="pi pi-times" @click.prevent="onClickReset" />
      </div>
    </div>
  </NHealthPage>
</template>
<script setup lang="ts">
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { toastMsg } from "@/utils";
import { useNotification } from "@/stores/notification.store";
import { capitalize, ref } from "vue";
import { useAssetService } from "@/services/asset.service";
import { AssetSubmitDataReq } from "@/services/model/asset.model";

const toast = toastMsg();
const activeIndexTabs = ref([0, 1]);
const notification = useNotification();
const isView = ref(false);
const isValidatePass = ref(false);
const fileUploadExcelRef = ref<typeof MyFileUpload | null>(null);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);

const assetService = useAssetService();
const formValue = ref<AssetSubmitDataReq>({});

async function onLoad() {
  try {
    onClickReset();
  } catch (err) {
    notification.error({ error: err });
  }
}
async function onClickSave() {
  try {
    formValue.value.uuid = undefined;
    const excelUploadFiles: FileItem[] = fileUploadExcelRef.value?.getFiles();
    if (excelUploadFiles.length > 0) {
      const file = excelUploadFiles[0];
      if (file.result.status === "success") {
        formValue.value.uuid = file.result.job;
      }
    }

    if (!formValue.value.uuid) {
      toast.warning("Please upload file or re-upload on Main Panel");
      return;
    }

    const imageUpdatedFiles: FileItem[] = fileUploadImageRef.value?.getFiles();
    if (imageUpdatedFiles.length === 0) {
      const confirmZeroImage = await notification.confirm("Do you want to Save Excel File without Image record?");
      if (!confirmZeroImage.isConfirmed) {
        return;
      }
    }

    let res = await assetService.submitDataWithUuid(formValue.value);
    onClickReset();
    toast.success("Save success");
    isValidatePass.value = false;
    // if (excelUploadFiles.length > 0) {
    //   const file = excelUploadFiles[0];
    //   if (file.result.status === "success") {
    //     let res = await assetService.submitData(file.original_file);
    //     if (res.data?.code == 200) {
    //       fileUploadExcelRef.value?.reset();
    //       toast.success("Save success");
    //       isValidatePass.value = false;
    //     }
    //   } else {
    //     toast.warning("Please upload file or re-upload on Main Panel");
    //   }
    // } else {
    //   toast.warning("Please upload file or re-upload on Main Panel");
    // }
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickReset() {
  formValue.value = {};
  fileUploadExcelRef.value?.reset();
  fileUploadImageRef.value?.reset();
  isValidatePass.value = false;
}

async function uploadFileAsset(file: File) {
  let res = (await assetService.uploadData(file).then((res) => res.data.data)) as any;
  const r = { ...res };
  if (res?.file_result[0]?.excel_fail?.length === 0) {
    isValidatePass.value = true;
    formValue.value.uuid = res?.job;
  } else {
    isValidatePass.value = false;
  }
  let file_result = {
    file_result: [
      {
        total_data: res?.file_result[0].total_data,
        success: res?.file_result[0].success,
        fail: res?.file_result[0].fail,
        excel_fail: [res?.file_result[0].excel_fail[0]],
        file_path: res?.file_result[0].file_path,
        file_name: res?.file_result[0].file_name,
        file_size: res?.file_result[0].file_size,
        file_folder: res?.file_result[0].file_folder,
        file_extension: res?.file_result[0].file_extension,
      },
    ],
    job: res?.job,
  };
  return res;
}

function downloadTemplate() {
  assetService.downloadTemplate();
}

function onUploadImage(file: File) {
  return assetService.uploadImage(file).then((res) => res.data.data);
}
</script>
