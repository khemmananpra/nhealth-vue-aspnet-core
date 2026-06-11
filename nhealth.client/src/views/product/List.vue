<template>
  <Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form ref="searchForm" name="main" @reset="reset">
      <div class="col-12">
        <div class="row">
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Name'" :cols="[3, 9]">
              <InputText v-model="criteria.product_name" placeholder="Search Product Name" />
              <!-- <Dropdown
                v-model="selectedAssetType"
                :options="assetTypeList"
                optionLabel="name"
                placeholder="Select Product Name ,Product Code, SKU code , Brands , Model"
                @change="listCriteria.asset_type_id = selectedAssetType.code"
              /> -->
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Asset Type'" :cols="[3, 9]">
              <Dropdown
                v-model="criteria.selected_asset_type"
                :options="asset_type_category"
                optionLabel="name"
                optionValue="code"
                placeholder="Select Product Asset Type"
              />
            </form-field>
          </div>
        </div>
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
      <span class="p-card-title mt-2 fw-semibold"> Product List </span>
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
  name: "product-action",
  data() {
    return {
      collapse: false,
      criteria: {
        product_name: null,
        selected_asset_type: null,
      },
      tableFields: [
        { field: "product_name" },
        { field: "product_code" },
        { field: "brand_name_en" },
        { field: "model_name" },
        { field: "price" },
        { field: "product_asset_type" },
        { field: "stock" },
        { field: "status" },
      ],
      modal: {
        action: "",
        header: "",
        display: false,
        field: { config_name: "" },
        validate: {
          config_name: { required },
        },
      },
      asset_type_category: [],
      selected_asset_type: null,
    };
  },
  async mounted() {
    this.$refs.mdt.search();
    this.assetTypeList();
  },
  methods: {
    getDataList() {
      const search = {
        product_type: this.criteria.selected_asset_type,
        product_name: this.criteria.product_name,
      };
      return httpService.post("api/Products/List", search);
    },
    async assetTypeList() {
      let _res = await httpService.get("api/AssetType/Options");
      this.asset_type_category = _res.data;
    },
    reset() {
      this.criteria = {};
      this.$refs.mdt.search();
    },
    actionAddEdit(action = "add", data: any = {}) {
      if (action == "edit") this.$router.push({ path: `product-action/${action}${data?.uuid ? `/${data?.uuid}` : ""}` });
      else this.$router.push({ path: `product-action/${action}${data?.uuid ? `/${data?.uuid}` : ""}` });
    },
    deleteByID(uuid) {
      this.$confirm.require({
        message: "Do you want to delete this record?",
        header: "Delete Confirmation",
        icon: "pi pi-info-circle",
        acceptClass: "p-button-danger",
        position: "center",
        accept: () => {
          httpService.delete(`api/Products/${uuid}`).then((res) => {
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
