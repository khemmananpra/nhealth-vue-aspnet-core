<template>
  <div class="col-sm-12 middle-right my-2">
    <div>
      <Button :label="$t('general.save')" class="p-button-success" :disabled="isValidate" icon="pi pi-check" @click="save" />
      <Button :label="$t('general.clear')" class="p-button-danger ms-2" icon="pi pi-times" @click="reset" />
    </div>
  </div>
  <Panel header="1. Upload Excel" class="p-0 mb-3" :toggleable="true" :collapsed="collapseFile">
    <div class="col-sm-12">
      <div class="row">
        <div class="col-sm-6">
          <MyFileUpload excel autoUpload @setFiles="setExcelObjectFiles" @uploader="onUploadExcel" accept=".xlsx">
            <template #DownloadTemplateExcel> </template>
          </MyFileUpload>
          <div class="text-left mt-2">
            <Button label="Download Template" class="p-button-primary" icon="pi pi-download" @click="downloadTemplate" />
          </div>
        </div>
        <div class="col-sm-6">
          <form ref="AddEditForm">
            <div class="col-sm-12">
              <div class="col-sm-3">
                <span class="font-semibold">Sales Type :</span>
              </div>
              <div class="col-sm-9">
                <template v-for="(data, index) of sales_type_list" :key="index">
                  <input type="radio" class="d-none" name="sales_type" :value="data.name" :checked="index == checkId" />
                  <Button
                    @click="toggle(index, data.name)"
                    v-model="data.code"
                    class="p-togglebutton p-button w-8rem no-shadow col-sm-3"
                    :label="data.name"
                    :off-label="data.name"
                  />
                  &nbsp;
                </template>
              </div>
            </div>
            <div class="col-sm-12">
              <div class="col-sm-3 mt-1">
                <span class="font-semibold">Product Asset Type :</span>
              </div>
              <div class="col-sm-5">
                <InputText class="p-button p-component p-togglebutton" v-model="product_asset_type" :disabled="true" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Panel>
  <Panel header="2. Upload Image" class="p-0 mt-1" :toggleable="true" :collapsed="collapseImage">
    <div class="panel-upload">
      <div class="row">
        <div class="col-sm-12">
          <MyFileUpload
            image
            autoUpload
            multiple
            accept="image/*"
            @setFiles="setImageObjectFiles"
            @uploader="onUploadImage"
            @onRemoveUploadFile="removeUploadFile"
            @onDownloadImage="DownloadImage"
          />
        </div>
      </div>
    </div>
  </Panel>
</template>

<script lang="ts">
import { httpService, withFileUpload, getDownloadfile } from "@/services";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { watch } from "@vue/runtime-core";
import { required } from "@vuelidate/validators";
import RadioButton from "primevue/radiobutton";

export default {
  name: "product-upload",
  setup: () => ({ formValidate$: useVuelidate() }),
  beforeMount() {
    this.formValidate$ = useVuelidate(this.validate, this.field);
    watch(() => [{ ...this.field }, this.formValidate$], touch);
  },
  watch: {},
  async mounted() {
    await this.getSalesTypeOptions();
    await this.getProductAssetTypeOptions();
  },
  data() {
    return {
      // imageObject: null,
      field: {
        sales_type: null,
      },
      validate: {
        sales_type: { required },
      },
      excelObjectFiles: {},
      imageObjectFiles: {},
      collapseImage: false,
      collapseFile: false,
      isValidate: true,
      uuid: null,
      lengthUploaded: 0,
      sales_type: null,
      sales_type_list: [],
      product_asset_type: null,
      product_asset_type_code: null,
      product_asset_type_list: [],
      showCreditCard: true,
      checkId: 0,
    };
  },
  methods: {
    setExcelObjectFiles(event) {
      this.excelObjectFiles = event;
    },
    setImageObjectFiles(event) {
      this.imageObjectFiles = event;
    },
    toggle(id, name) {
      this.checkId = id;
      this.field.sales_type = name;
    },
    async getSalesTypeOptions() {
      await httpService.get(`api/DataOptions/SalesType`).then((res) => {
        if (res.data.length > 0) {
          this.sales_type_list = res.data;
          this.field.sales_type = res.data[0].name;
        }
      });
    },
    async getProductAssetTypeOptions() {
      await httpService.get(`api/DataOptions/ProductAssetType`).then((res) => {
        if (res.data.length > 0) {
          this.product_asset_type = res.data[0].name;
          this.product_asset_type_code = res.data[0].code;
        }
      });
    },
    async downloadTemplate() {
      //`${dynamicOriginUrl()}/api/Products/Template`;
      //window.location.href = `${dynamicOriginUrl()}/api/Products/Template`;
      getDownloadfile("api/Products/Template");
    },
    async onUploadImage(formData) {
      return httpService.post("api/Products/UploadImage", formData, { ...withFileUpload, load: false }).then((res) => {
        return res;
      });
    },
    async onUploadExcel(formData) {
      return httpService.post("api/Products/UploadData", formData, { ...withFileUpload, load: false }).then((res) => {
        if (res.result) {
          if (res.data.file_result[0].excel_fail.length === 0) {
            this.isValidate = false;
            this.uuid = res.data.job;
          } else {
            this.isValidate = true;
          }
        } else {
          this.isValidate = true;
        }
        return res;
      });
    },
    async removeUploadFile(e) {
      this.lengthUploaded = e.files.length;
      // let fileName = e.file.file_name;
      // let uuid = e.file.uuid;
      // const obj_param = {
      //   file_name: fileName,
      //   uuid: uuid,
      // };
      // return httpService.post("api/Products/RemoveImage", obj_param).then((res) => {
      //   return res;
      // });
    },
    async DownloadImage(e) {
      const obj_param = {
        file_path: e.file_path,
        file_name: e.file_name,
        content_type: e.content_type,
      };
      getDownloadfile("api/Products/DownloadImage", { ...obj_param });
    },
    save() {
      const imageSuccessFiles = this.imageObjectFiles.uploadedFiles.map((e) => e.result).filter((e) => e).length;
      var sales_type = this.field.sales_type;
      if (sales_type === null || sales_type === undefined) {
        swalMsg.warn("Please input Sales Types");
        return;
      }
      const obj_param = {
        uuid: this.uuid,
        product_asset_type: this.product_asset_type_code,
        sales_type: sales_type,
      };
      if (imageSuccessFiles === 0) {
        this.$confirm.require({
          message: "Do you want to Save Excel File without Image record?",
          header: "Warning Confirmation",
          icon: "pi pi-info-circle",
          acceptClass: "p-button-warning",
          position: "center",
          accept: () => {
            return httpService.put("api/Products/SubmitData", { ...obj_param }).then((res) => {
              if (res.result) {
                swalMsg.result(res, "Save Success", () => {
                  this.reset();
                });
              }
            });
          },
        });
      } else {
        return httpService.put("api/Products/SubmitData", { ...obj_param }).then((res) => {
          if (res.result) {
            swalMsg.result(res, "Save Success", () => {
              this.reset();
            });
          }
        });
      }
    },
    reset() {
      this.excelObjectFiles.uploadedFiles = [];
      this.imageObjectFiles.uploadedFiles = [];
      this.isValidate = true;
      this.field.sales_type = null;
    },
  },
};
</script>
<style scoped>
.p-panel.p-panel-toggleable .p-panel-header {
  padding: 0px !important;
}

input[type="radio"]:checked[name="sales_type"] + button {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: #ffffff;
}
.p-togglebutton.p-button:not(.p-disabled):not(.p-highlight):hover {
  background: var(--primary-color);
  color: #ffffff;
}
</style>
