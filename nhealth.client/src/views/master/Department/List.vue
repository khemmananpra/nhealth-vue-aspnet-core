<template>
  <Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form ref="searchForm" name="main" @reset="reset">
      <div class="col-12">
        <form-field :cols="[4, 5]" :label="this.$t('department.master.department_name')">
          <InputText v-model="criteria.department_name" />
        </form-field>
        <hr class="mt-2" />
        <div class="mt-3 text-end">
          <Button @click="$refs.mdt['search'](criteria)" class="p-button-success" icon="pi pi-search" :label="this.$t('general.search')" />
          <Button class="p-button-secondary ms-2" type="reset" icon="pi pi-times" :label="this.$t('general.clear')" />
        </div>
      </div>
      <div class="row">
        <div class="col-12"></div>
      </div>
    </form>
  </Panel>
  <Card style="" class="p-table-card">
    <template #header>
      <span class="p-card-title mt-2 fw-semibold"> {{ $t("department.list") }} </span>
      <div class="my-2">
        <Button @click="actionAddEdit()" icon="pi pi-plus" :label="this.$t('general.add')" />
      </div>
    </template>
    <template #content>
      <MyDataTable
        ref="mdt"
        :tableFields="tableFields"
        :searchFunction="getDataList"
        :editFunction="actionAddEdit"
        :deleteFunction="deleteByID"
        idDelete="uuid"
        lang="department.field"
      >
      </MyDataTable>
    </template>
  </Card>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { watch } from "@vue/runtime-core";
export default {
  name: "master-department",
  data() {
    return {
      collapse: false,
      criteria: {
        department_name: null,
      },
      tableFields: [{ field: "department_name" }, { field: "updated_by" }, { field: "updated_date" }],
      modal: {
        action: "",
        header: "",
        display: false,
        field: { config_name: "" },
        validate: {
          config_name: { required },
        },
      },
    };
  },
  async mounted() {
    this.$refs.mdt.search();
  },
  methods: {
    getDataList() {
      const search = {
        department_name: this.criteria.department_name,
      };
      return httpService.post("api/Department/List", search);
    },
    reset() {
      this.criteria = {};
      this.$refs.mdt.search();
    },
    actionAddEdit(action = "add", data: any = {}) {
      this.$router.push({ path: `/master/master-department/${action}${data?.uuid ? `/${data?.uuid}` : ""}` });
    },
    deleteByID(uuid) {
      this.$confirm.require({
        message: "Do you want to delete this record?",
        header: "Delete Confirmation",
        icon: "pi pi-info-circle",
        acceptClass: "p-button-danger",
        position: "center",
        accept: () => {
          httpService.delete(`api/Department/${uuid}`).then((res) => {
            swalMsg.result(res, "Delete complete", () => {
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
