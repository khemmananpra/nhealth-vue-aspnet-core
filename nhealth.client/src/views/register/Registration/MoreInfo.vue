<template>
  <div class="more-info-box" style="min-height: calc(100vh - 27px * 2 - 65px - 231px)">
    <div class="container p-4" v-if="isLoaded">
      <div class="col-md-12 col-sm-12 col-xs-12 d-flex flex-wrap" v-if="resultLoaded.result">
        <FormField2 :label="$t('register.hospital_name')" :v="formValidate$" field="hospital_name" class="col-md-12 col-12">
          <InputText v-model="entity.hospital_name" name="hospital_name" />
        </FormField2>
        <FormField2 :label="$t('register.hospital_name_th')" :v="formValidate$" field="hospital_name_th" class="col-md-12 col-12">
          <InputText v-model="entity.hospital_name_th" name="hospital_name_th" />
        </FormField2>
        <FormField2 :label="$t('register.company_name')" :v="formValidate$" field="company_name" class="col-md-12 col-12">
          <InputText v-model="entity.company_name" name="company_name" />
        </FormField2>
        <FormField2 :label="$t('register.street_address')" :v="formValidate$" field="street_address" class="col-md-12 col-12">
          <InputText v-model="entity.street_address" name="street_address" />
        </FormField2>
        <FormField2 :label="$t('register.state')" :v="formValidate$" field="state" class="col-md-6 col-12">
          <ThailandAddressAutocomplete input="province_ref" v-model="entity.state" type="province" @selectOption="selected" placeholder="" />
        </FormField2>
        <FormField2 :label="$t('register.city')" :v="formValidate$" field="city" class="col-md-6 col-12">
          <ThailandAddressAutocomplete input="city_ref" v-model="entity.city" type="amphoe" @selectOption="selected" placeholder="" />
        </FormField2>
        <FormField2 :label="$t('register.sub_district')" :v="formValidate$" field="sub_district" class="col-md-6 col-12">
          <ThailandAddressAutocomplete input="district_ref" v-model="entity.sub_district" type="district" @selectOption="selected" placeholder="" />
        </FormField2>
        <FormField2 :label="$t('register.zip_code')" :v="formValidate$" field="zip_code" class="col-md-6 col-12">
          <ThailandAddressAutocomplete input="zipcode_ref" v-model="entity.zip_code" type="zipcode" @selectOption="selected" placeholder="" />
        </FormField2>
        <FormField2 :label="$t('register.tel_no')" :v="formValidate$" field="tel_no" class="col-md-6 col-12">
          <InputText v-model="entity.tel_no" />
        </FormField2>
        <FormField2 :label="$t('register.license_operate')" :v="formValidate$" field="attachment" class="col-md-12 col-12">
          <MyFileUpload
            image
            autoUpload
            multiple
            :message-infomation="messageInfomation"
            :accept="acceptFile"
            @SetFiles="setImageObjectFiles"
            @uploader="onUploadImage"
            @onRemoveUploadFile="removeUploadFile"
          />
        </FormField2>
        <FormField2 class="align-items-baseline mt-4">
          <div class="d-flex justify-content-between">
            <div class="d-flex justify-content-start gap-4"></div>
            <div class="d-flex justify-content-end gap-4">
              <Button type="button" class="p-button-secondary" icon="pi pi-times" :label="$t('general.clear')" @click="reset"></Button>
              <Button
                type="button"
                class="p-button-success"
                icon="pi pi-check"
                :label="$t('general.submit')"
                :disabled="uploading"
                @click="handleSubmit"
              />
            </div>
          </div>
        </FormField2>
      </div>
      <div class="col-md-12 col-sm-12 col-xs-12 d-flex flex-column" v-else>
        <span style="text-align: center; font-size: 40px; font-weight: 700; color: #777777; letter-spacing: 0.25px">{{
          resultLoaded.resultText
        }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { httpService, withFileUpload, getDownloadfile } from "@/services";
import { dynamicOriginUrl } from "@/services/httpServices";
import { setLoad, swalMsg, touch, toastMsg } from "@/utils";
import { Constant } from "@/utils/constant";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { computed, reactive, ref, watch } from "@vue/runtime-core";

import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue";
import MyFileUpload from "@/components/content/UploadFormV2.vue";
import FormField2 from "@/components/content/FormFieldV2.vue";
import { RegisterModel } from "@/model/RegisterModel";
export default {
  name: "moreinfo",
  components: {
    ThailandAddressAutocomplete,
    FormField2,
    MyFileUpload,
  },
  props: {},
  setup: () => {
    const toast = toastMsg();
    const acceptFile = "image/*,.pdf,.bmp";
    const validate = computed(() => {
      return {
        // hospital_code:{required},
        hospital_name: { required },
        hospital_name_th: { required },
        company_name: { required },
        street_address: { required },
        city: { required },
        state: { required },
        sub_district: { required },
        zip_code: { required },
        tel_no: { required },
        // attachment: { required },
      };
    });
    const messageInfomation = ["* Maximum upload size 3 MB.", "* JPG, PNG, BMP, PDF", "* Image Size 640*640 px (Recommend 1000 px)"];

    const formValidate$ = useVuelidate();
    const submited = ref(false);
    const uploading = ref(false);
    const resultLoaded = reactive({ resultText: "Data not found", result: false });
    return { formValidate$, validate, acceptFile, submited, uploading, resultLoaded, messageInfomation, toast };
  },
  data() {
    return {
      isLoaded: false,
      submitted: false,
      entity: {} as RegisterModel,
      imageObjectFiles: {},
      maxfile_size: 50000000,
    };
  },
  watch: {},
  computed: {},

  async beforeCreate() {},
  async beforeMount() {
    this.entity = reactive({ });
    this.formValidate$ = useVuelidate(this.validate, this.entity);
    watch(() => [{ ...this.entity }, this.formValidate$], touch);
  },
  mounted() {
    localStorage.removeItem(Constant.STORAGE_KEY_REDIRECT);
    //setLoad(false);
    this.getMoreInfo(String(this.$route.params.uuid)).then((more_info) => {
      if (more_info?.file_result.length > 0) {
        this.imageObjectFiles.uploadedFiles = more_info?.file_result.map((e) => ({
          name: e.file_name,
          size: e.file_size,
          type: e.content_type,
          result: true,
          uploaded: true,
          progress: true,
          ...e,
        }));
      }

      Object.assign(this.entity, more_info);

      this.entity.attachment = more_info?.file_result.map((m) => ({ file_uuid: m.uuid }));
      this.resultLoaded.result = !!more_info;

      this.isLoaded = true;
    });
  },
  methods: {
    uploadRemove(e) {
      setLoad(false);
      let fileName = e.file.name;
      httpService.post("api/HospitalRegister/RemoveFile", { license_operate: this.entity.license_operate, file: fileName });
      this.entity.license_operate = e.files.length > 0 ? this.entity.license_operate : null;
    },

    selected(address) {
      if (address && typeof address === "object") {
        this.entity.state = address?.province;
        this.entity.city = address?.amphoe;
        this.entity.sub_district = address?.district;
        this.entity.zip_code = (address?.zipcode as String) || "non zip code";
      }
    },

    async handleSubmit() {
      const vm = this;
      const isFormValid = await vm.formValidate$.$validate();
      this.submited = true;
      if (!isFormValid) {
        this.toast.warning("Update data success.");
        //swalMsg.warn("Please fill the data remaining");
        return;
      } else {
        delete this.entity["file_result"];
        let _res = await httpService.put<any, any>("api/HospitalRegister", this.entity);
        if (_res?.code === 200) {
          this.toast.success("Update data success.");
          //await swalMsg.fire({ icon: "success", text: "Update data success." });
          this.resultLoaded.result = false;
          this.resultLoaded.resultText = "Already updated the more information";
        }
      }
    },

    async getMoreInfo(uuid) {
      const res = await httpService.get("api/HospitalRegister/MoreInfo/" + uuid);
      return res?.data;
    },

    async reset(): Promise<void> {
      this.submited = false;
 
      //this.entity = { ...( {} as RegisterModel) };
      this.entity = { };
      this.imageObjectFiles.uploadedFiles = [];
      setTimeout(async () => {
        await this.formValidate$.$reset();
      }, 100);
    },

    setImageObjectFiles(event) {
      this.imageObjectFiles = Object.assign(event, this.imageObjectFiles);

      return this.imageObjectFiles;
    },

    async onUploadImage(formData) {
      return httpService.post("api/HospitalRegister/Upload", formData, { ...withFileUpload, load: false } as any).then((res) => {
        const data = res?.data;
        if (!!data) {
          const file_uuid = data?.file_result?.map((m) => ({ file_uuid: m.uuid }));
          this.entity.attachment = [...this.entity.attachment, ...file_uuid];
        }
        return res;
      });
    },

    async removeUploadFile(e) {
      const uuid = e.file?.uuid;
      const index = this.entity.attachment?.findIndex((f) => f.file_uuid == uuid);
      this.entity.attachment.splice(index, 1);
      //httpService.delete(`api/HospitalRegister/RemoveFile/${uuid}`, {load: false });
    },
  },
};
</script>
<style lang="scss" scoped>
:global(.swal2-shown.swal2-height-auto) {
  padding: 0px !important;
}
div[data-v-09939685] {
  .p-dropdown:not(.p-disabled).p-focus {
    box-shadow: 0 0 0 0.1rem #066a92 !important;
  }
  .p-invalid .p-dropdown:not(.p-disabled).p-focus {
    box-shadow: 0 0 0 0.1rem #ea002b !important;
  }
  input:read-only {
    background-color: #dcdee1 !important;
  }
  .p-autocomplete-panel .p-autocomplete-items .p-autocomplete-item {
    font-family: monospace;
  }
}
</style>
