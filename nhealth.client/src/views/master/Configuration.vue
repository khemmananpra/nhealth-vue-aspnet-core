<template>
  <Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form ref="searchForm" name="main">
      <div class="col-12">
        <div class="middle">
          <form-field :label="$t('configuration.field.config_name')">
            <InputText v-model="criteria.config_name" />
          </form-field>
          <form-field :label="$t('configuration.field.config_value')">
            <InputText v-model="criteria.config_value" />
          </form-field>
        </div>
        <hr class="mt-2" />
        <div class="mt-3 text-end">
          <Button :label="$t('general.search')" class="p-button-success" icon="pi pi-search" @click="$refs.mdt.search(criteria)" />
          <Button :label="$t('general.reset')" class="p-button-secondary ms-2" icon="pi pi-times" @click="reset" />
        </div>
      </div>
      <div class="row">
        <div class="col-12"></div>
      </div>
    </form>
  </Panel>

  <Card style="" class="p-table-card">
    <template #header>
      <span class="p-card-title mt-2 fw-semibold"> Configuration List </span>
      <div class="my-2">
        <Button @click="actionPopup('add')" icon="pi pi-plus" :label="$t('general.add')" />
      </div>
    </template>
    <template #content>
      <MyDataTable
        ref="mdt"
        :tableFields="tableFields"
        :searchFunction="getDataList"
        :editFunction="actionPopup"
        :deleteFunction="deleteByID"
        idDelete="config_name"
      ></MyDataTable>
    </template>
  </Card>

  <Dialog :header="modal.header" v-model:visible="modal.display" :style="{ width: '70vw' }" :modal="true">
    <div>
      <form class="col-12 middle form">
        <form-field field="config_name" :v="formValidate$" :label="$t('configuration.field.config_name')">
          <InputText v-model="modal.field.config_name" :disabled="modal.action === 'edit'" />
        </form-field>
        <form-field field="config_value" :v="formValidate$" :label="$t('configuration.field.config_value')">
          <InputText v-model="modal.field.config_value" />
        </form-field>
      </form>
    </div>
    <template #footer>
      <Button :label="$t('general.save')" icon="pi pi-check" @click="Save" />
      <Button :label="$t('general.reset')" class="p-button-text ms-2" icon="pi pi-times" @click="reset" />
    </template>
  </Dialog>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { watch } from "@vue/runtime-core";

export default {
  name: "master-config",
  setup: () => ({ formValidate$: useVuelidate() }),
  data() {
    return {
      collapse: false,
      criteria: {},
      tableFields: [
        { field: "config_name", t: "configuration.field.config_name" },
        { field: "config_value", t: "configuration.field.config_value" },
        { field: "created_by" },
      ],
      modal: {
        action: "",
        header: "",
        display: false,
        field: {},
        validate: {
          config_name: { required },
          config_value: { required },
        },
      },
    };
  },
  beforeMount() {
    this.formValidate$ = useVuelidate(this.modal.validate, this.modal.field);
    watch(() => [{ ...this.modal.field }, this.formValidate$], touch);
  },
  async mounted() {
    this.$refs.mdt.search();
  },
  methods: {
    getDataList(params) {
      this.criteria = { ...this.criteria, ...params };

      // return httpService.get("api/configs", { params: this.criteria });
      return this.getData();
    },
    //test data
    async getData(config_id) {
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

      return data;
    },
    reset() {
      this.criteria = {};
      this.$refs.mdt.search();
    },
    actionPopup(action, data) {
      this.modal.action = action;
      this.formValidate$.$reset();
      if (action === "add") {
        this.modal.header = this.$t("general.add");
        this.modal.field = {};
      } else {
        this.modal.header = this.$t("general.edit");
        this.modal.field = { ...data };
      }
      this.modal.display = true;
      this.formValidate$ = useVuelidate(this.modal.validate, this.modal.field);
    },
    async modalSave(action) {
      const vm = this;
      const result = await vm.formValidate$.$validate();
      if (!result) {
        swalMsg.warn("Please fill the data remaining");
        return;
      }
      const conf =
        action === "add"
          ? { method: "post", api: "api/config", criteria: null }
          : {
              method: "put",
              api: `api/config/${this.modal?.field?.config_name}`,
              criteria: this.criteria,
            };

      httpService[conf.method](conf.api, {
        ...this.modal.field,
      }).then((res) => {
        swalMsg.result(res, "Save complete", () => {
          this.modal.display = false;
          this.$refs.mdt.search();
        });
      });
    },
    deleteByID(id) {
      this.$confirm.require({
        message: "Do you want to delete this record?",
        header: "Delete Confirmation",
        icon: "pi pi-info-circle",
        acceptClass: "p-button-danger",
        position: "center",
        accept: () => {
          httpService.delete(`api/config/${id}`).then((res) => {
            swalMsg.result(res, "Delete complete", () => {
              this.modal.display = false;
              this.$refs.mdt.search(this.criteria);
            });
          });
        },
      });
    },
  },
};
</script>

<style></style>
