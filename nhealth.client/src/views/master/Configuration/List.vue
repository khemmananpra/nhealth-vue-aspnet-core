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
        <!-- <Button @click="actionPopup('add')" icon="pi pi-plus" label="add" /> -->
        <Button @click="actionAddEdit" icon="pi pi-plus" :label="$t('general.add')" />
      </div>
    </template>
    <template #content>
      <MyDataTable
        ref="mdt"
        :tableFields="tableFields"
        :searchFunction="getDataList"
        :editFunction="actionAddEdit"
        :viewFunction="deleteByID"
        idDelete="config_id"
      ></MyDataTable>
    </template>
  </Card>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { swalMsg } from "@/utils";

export default {
  name: "master-config",
  data() {
    return {
      collapse: false,
      criteria: {},
      tableFields: [
        { field: "config_name", t: "configuration.field.config_name" },
        { field: "config_value", t: "configuration.field.config_value" },
        { field: "created_by" },
      ],
    };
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
    actionAddEdit(action, data) {
      if (action === "edit") this.$router.push({ name: "master-config-edit", params: { id: data.config_id } });
      else this.$router.push({ name: "master-config-add" });
    },
    deleteByID(id) {
      this.$confirm.require({
        message: "Do you want to delete this record?",
        header: "Delete Confirmation",
        icon: "pi pi-info-circle",
        acceptClass: "p-button-danger",
        position: "center",
        accept: () => {
          // httpService.delete(`api/config/${id}`).then((res) => {
          //   swalMsg.result(res, "Delete complete", true, () => {
          //     this.$refs.mdt.search(this.criteria);
          //   });
          // });
        },
      });
    },
  },
};
</script>

<style></style>
