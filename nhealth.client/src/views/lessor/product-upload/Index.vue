<template>
  <NHealthPage :title="$t('product.upload')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Accordion multiple :active-index="activeIndexTabs">
          <!-- 1 upload excel -->
          <AccordionTab :header="`1.` + $t('product.upload_file')">
            <div class="d-flex flex-column gap-3">
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('product.sale_type')" path="sales_type" :vee-validate="v$">
                    <Dropdown
                      v-model="formValue.sales_type"
                      :options="saleTypeOption"
                      optionValue="code"
                      optionLabel="name"
                      :placeholder="`${$t('general.choose')} ${$t('product.sale_type')}`"
                      :disabled="isView"
                      style="height: 44px"
                      @change="handleSaleTypeChange"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('product.sale_type')" path="product_asset_type">
                    <Dropdown
                      v-model="formValue.product_asset_type"
                      :options="productAssetTypeOption"
                      option-label="name"
                      option-value="code"
                      style="height: 44px"
                      :disabled="true"
                    />
                  </FormField>
                </div>
              </div>
              <BlockUI :blocked="!formValue.sales_type" style="border-radius: 8px">
                <div class="row">
                  <div class="col">
                    <MyFileUpload
                      ref="fileUploadExcelRef"
                      file-type="excel"
                      :upload-function="uploadFileProduct"
                      :max-file-limit="1"
                      multiple
                      :view-only="isView"
                    >
                      <template #header-left>
                        <!-- <Button
                          @click.prevent="downloadTemplate()"
                          icon="pi pi-download"
                          label="Download Template"
                          severity="secondary"
                          size="small"
                          outlined
                          :disabled="isView"
                        ></Button> -->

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
              </BlockUI>
              <!-- <div class="row align-items-center">
                <div class="col-3 fw-semibold">Sales Type :</div>
                <div class="col-9 d-inline-flex gap-3">
                  <template v-for="(saleType, index) in saleTypeOption" :key="saleType.code">
                    <ToggleButton
                      :model-value="formValue.sales_type === saleType.code"
                      :on-label="capitalize(saleType?.name || '')"
                      :off-label="capitalize(saleType?.name || '')"
                      @change="formValue.sales_type = saleType.code"
                    />
                  </template>
                </div>
              </div>
              <div class="row align-items-center">
                <div class="col-3 fw-semibold">Product Asset Type :</div>
                <div class="col-9 d-inline-flex gap-3">
                  <Dropdown
                    v-model="formValue.product_asset_type"
                    :options="productAssetTypeOption"
                    option-label="name"
                    option-value="code"
                    style="max-width: 300px"
                    :disabled="true"
                  />
                </div>
              </div> -->
            </div>
          </AccordionTab>

          <!-- 2 upload image -->
          <AccordionTab :header="`2.` + $t('product.upload_image')">
            <div class="row">
              <div class="col">
                <MyFileUpload
                  ref="fileUploadImageRef"
                  file-type="image"
                  :upload-function="onUploadImage"
                  :download-function="productService.downloadImage"
                  multiple
                  :view-only="isView"
                  :max-file-limit="1"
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
        <Button v-if="!isView" :label="$t('general.save')" icon="pi pi-check" @click.prevent="onClickSave" />
        <Button :label="$t('general.clear')" severity="secondary" outlined icon="pi pi-times" @click.prevent="onClickReset" />
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useContractService } from "@/services/contract.service";
import { useDataOptionService } from "@/services/data-options.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { ProductSubmitDataReq } from "@/services/model/product.model";
import { useProductService } from "@/services/product.service";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { AxiosError, AxiosResponse } from "axios";
import { capitalize, computed, ref } from "vue";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";

const toast = toastMsg();
const notification = useNotification();
const productService = useProductService();
const dataOptionService = useDataOptionService();
const contractService = useContractService();

const activeIndexTabs = ref([0, 1]);

const saleTypeOption = ref<Option[]>([]);
const productAssetTypeOption = ref<Option[]>([]);

const formValue = ref<ProductSubmitDataReq>({});
const formRules = computed<ValidationArgs<ProductSubmitDataReq>>(() => ({
  product_asset_type: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const isView = ref(false);

const fileUploadExcelRef = ref<typeof MyFileUpload | null>(null);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);

async function onLoad() {
  try {
    await verifyContract();

    const [saleTypeOptionRes, productAssetTypeOptionRes] = await Promise.all([
      dataOptionService.getSaleType(),
      dataOptionService.getProductAssetType(),
    ]);

    saleTypeOption.value = saleTypeOptionRes.data.data;
    productAssetTypeOption.value = productAssetTypeOptionRes.data.data;

    onClickReset();
  } catch (err) {
    notification.error({ error: err });
  }
}

async function verifyContract() {
  try {
    await contractService.getContractHospital();
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
      if (response.data.code === 510) {
        notification.warn(response.data.message as string);
        isView.value = true;
      }
    }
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

    await productService.submitData(formValue.value);
    onClickReset();
    toast.success("Save success");
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickReset() {
  formValue.value = {};

  formValue.value.sales_type = undefined;
  // if (saleTypeOption.value.length > 0) {
  //   formValue.value.sales_type = saleTypeOption.value[0].code;
  // }
  if (productAssetTypeOption.value.length > 0) {
    formValue.value.product_asset_type = String(productAssetTypeOption.value[0]?.code || "");
  }

  fileUploadExcelRef.value?.reset();
  fileUploadImageRef.value?.reset();
}

// upload excel

function downloadTemplate() {
  productService.downloadTemplate();
}

function uploadFileProduct(file: File) {
  const formData = new FormData();
  const { sales_type } = formValue.value;
  formData.append("files", file);
  if (!!sales_type) formData.append("sales_type", sales_type);

  return productService.uploadData(formData).then((res) => res.data.data);
}

// upload image

function onUploadImage(file: File) {
  return productService.uploadImage(file).then((res) => res.data.data);
}

function handleSaleTypeChange() {
  // if (productAssetTypeOption.value.length > 0) {
  //   formValue.value.product_asset_type = productAssetTypeOption.value[0].code;
  // }

  fileUploadExcelRef.value?.reset();
  // fileUploadImageRef.value?.reset();
}
// function onDownloadImage(data) {
//   productService.downloadImage(data);
// }
</script>
