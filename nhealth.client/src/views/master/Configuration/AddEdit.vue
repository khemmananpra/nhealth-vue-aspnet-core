<template>
  <Panel :header="createdMode ? $t('general.add') : $t('general.edit')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form class="middle form" ref="AddEditForm">
      <div class="col-12">
        <!-- Any Input field -->
        <form-field :cols="[4, 5]" field="config_name" :v="formValidate$" :label="$t('configuration.field.config_name')">
          <InputText v-model="field.config_name" :disabled="!createdMode" />
        </form-field>
        <form-field :cols="[4, 5]" field="config_value" :v="formValidate$" :label="$t('configuration.field.config_value')">
          <InputText v-model="field.config_value" />
        </form-field>
        <form-field :cols="[4, 5]" field="config_files" :v="formValidate$">
          <!-- <MyFileUpload @setFiles="setFiles" :showCancelButton="false" /> -->
          <MyFileUpload @setFiles="setFiles" />
        </form-field>
        <!-- Any Input field -->
        <form-field>
          <div class="mt-3">
            <Button :label="$t('general.save')" icon="pi pi-check" @click="Save" />
            <Button :label="$t('general.reset')" class="p-button-text ms-2" icon="pi pi-times" @click="reset" />
          </div>
        </form-field>
      </div>
    </form>
  </Panel>
</template>

<script lang="ts">
import { httpService, withFileUpload } from "@/services";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { watch } from "@vue/runtime-core";

export default {
  name: "master-config",
  setup: () => ({ formValidate$: useVuelidate() }),
  beforeMount() {
    this.formValidate$ = useVuelidate(this.validate, this.field);
    watch(() => [{ ...this.field }, this.formValidate$], touch);
  },
  mounted() {
    //console.log(this.config_id);
    if (this.config_id) {
      this.getData(this.config_id);
    }
  },
  data() {
    return {
      collapse: false,
      config_id: String(this.$route.params.id),
      createdMode: !this.$route.params.id,
      field: {},
      validate: {
        config_name: { required },
        config_value: { required },
      },
      fileRef: {},
    };
  },
  methods: {
    getData(config_id) {
      let data = {
        data: {
          content: [
            {
              config_id: 1,
              config_name: "name1",
              config_value: "1111",
              created_by: "Admin",
            },
            {
              config_id: 2,
              config_name: "name2",
              config_value: "2222",
              created_by: "Admin",
            },
            {
              config_id: 3,
              config_name: "name3",
              config_value: "3333",
              created_by: "Admin",
            },
          ],
        },
      };

      let dataEdit = data.data.content.filter((e) => e.config_id == config_id);
      if (dataEdit.length === 1) {
        this.field.config_name = dataEdit[0].config_name;
        this.field.config_value = dataEdit[0].config_value;
      }

      return data;
    },
    // async Save() {
    //   const result = await this.formValidate$.$validate();
    //   if (!result) {
    //     swalMsg.warn("Please fill the data remaining");
    //     return;
    //   }

    //   //test dialog
    //   swalMsg.result({ result: true, message: "true" }, "Save complete", true, () => {
    //     this.$router.push({ name: "master-config-list" });
    //   });

    //   // const conf =
    //   //   action === "add"
    //   //     ? { method: "post", api: "api/config", criteria: null }
    //   //     : {
    //   //         method: "put",
    //   //         api: `api/config/${this.modal?.field?.config_name}`,
    //   //         criteria: this.criteria,
    //   //       };

    //   // httpService[conf.method](conf.api, {
    //   //   ...this.modal.field,
    //   // }).then((res) => {
    //   //   swalMsg.result(res, "Save complete", true, () => {
    //   //     this.modal.display = false;
    //   //     this.$refs.mdt.search();
    //   //   });
    //   // });
    // },
    async Save() {
      const result = await this.formValidate$.$validate();
      if (!result) {
        swalMsg.warn("Please fill the data remaining");
        return;
      }

      let event = this.fileRef;
      const formData = new FormData();
      if (event.files.length === 0) {
        swalMsg.warn("Please upload file");
        return;
      }
      formData.append("file", event.files[0]);

      httpService.post("api/config", formData, { ...withFileUpload }).then((res) => {
        //test dialog
        swalMsg.result(res, "Save complete", (res) => {
          event.files = [];
          this.$router.push({ name: "master-config-list" });
        });
      });
    },
    reset() {
      this.formValidate$.$validate();
      this.formValidate$.$reset();
      this.field = { config_name: this.field?.config_name };
      this.formValidate$ = useVuelidate(this.validate, this.field);
    },
    setFiles($event) {
      this.fileRef = $event;
    },
  },
};
</script>

<style></style>
