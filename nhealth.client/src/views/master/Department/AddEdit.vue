<template>
    <Panel :header="createdMode ? $t('general.add') : $t('general.edit')" class="p-0 mb-3" :toggleable="true"
        :collapsed="collapse">
        <form class="middle form" ref="AddEditForm">
            <div class="col-12">
                <form-field :cols="[4, 5]" field="department_name"
                    :label="this.$t('department.master.department_name')" :v="formValidate$">
                    <InputText v-model="field.department_name" />
                </form-field>
                <!-- Any Input field -->
                <form-field>
                    <div class="mt-3">
                        <Button :label="$t('general.save')" icon="pi pi-check" @click="save" />
                        <Button :label="$t('general.cancel')" class="p-button-text ms-2" icon="pi pi-times"
                            @click="reset" />
                    </div>
                </form-field>
            </div>
        </form>
    </Panel>
    <div class="p-0 mb-5">
        <Button :label="$t('general.back')" class="" icon="pi pi-arrow-left" @click="goBack" />
    </div>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { watch } from "@vue/runtime-core";

export default {
    name: "master-department",
    setup: () => ({ formValidate$: useVuelidate() }),
    beforeMount() {
        this.formValidate$ = useVuelidate(this.validate, this.field);
        watch(() => [{ ...this.field }, this.formValidate$], touch);
    },
    async mounted() {
        if (!this.createdMode) {
            await this.getData(this.config_id);
        }
    },
    data() {
    return {
      collapse: false,
      config_id: String(this.$route.params.id),
      createdMode: !this.$route.params.id,
      field: {} as any,
      validate: {
        department_name: { required },
      },
    };
  },
  methods: {
    getData(config_id) {
      httpService.get(`api/Department/${config_id}`).then((res) => {
        this.field = res.data;
      });
    },
    async save() {
      const result = await this.formValidate$.$validate();
      if (!result) {
        swalMsg.warn("Please fill the data remaining");
        return;
      }
      let model = {};
      //Create
      if (this.createdMode) {
        const data = JSON.parse(JSON.stringify(this.field));
        model = {
            department_name: data.department_name,
        };
        httpService.post(`api/Department`, model).then((res) => {
          if (res.result) {
            if (res.data.department_name == "data is duplicate") {
              swalMsg.warn("Department Name was duplicate");
            } else {
              swalMsg.result(res, "Save Success", () => {
                this.goBack();
              });
            }
          }
        });
      }
      //update
      else {
        const data = JSON.parse(JSON.stringify(this.field));
        let model = {
          uuid: data.uuid,
          department_name: data.department_name,
        };
        httpService.put(`api/Department`, model).then((res) => {

          if (res.data.department_name == "data is duplicate") {
            swalMsg.warn("Department Name was duplicate");
          }
          else {
            swalMsg.result(res, "Save Success", () => {
            this.goBack();
          });
          }
        });
      }
    },
    reset() {
      this.$router.push({ path: "/master/master-department" });
    },
    goBack() {
      this.$router.push({ path: "/master/master-department" });
    },
  },


}
</script>

<style>

</style>