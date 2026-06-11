<template>
  <div>
    <div name="main" class="py-4 pb-1">
      <div class="col-12">
        <div class="container">
          <div class="row">
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.asset_type')" :cols="[3, 9]">
                <InputText v-model="entity.asset_type_name_en" readonly />
              </form-field>
            </div>
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.category')" :cols="[3, 9]">
                <InputText v-model="entity.category_name_en" readonly />
              </form-field>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.brand')" :cols="[3, 9]">
                <InputText v-model="entity.brand_name_en" readonly />
              </form-field>
            </div>
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.model')" :cols="[3, 9]">
                <InputText v-model="entity.model_name" readonly />
              </form-field>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.ecri_code')" :cols="[3, 9]">
                <InputText v-model="entity.ecri_code" readonly />
              </form-field>
            </div>
            <div class="col-md-6 col-sm-12 col-xs-12">
              <form-field :label="$t('asset.qty')" :cols="[3, 9]">
                <InputText v-model="entity.qty" readonly />
              </form-field>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div class="pt-3 pb-1">
            <Button :label="$t('general.back')" @click="back" icon="pi pi-arrow-left" />
          </div>
        </div>
      </div>
    </div>
    <Card class="p-table-card p-4">
      <template #header>
        <span class="p-card-title mt-2 fw-semibold"> {{ $t("asset.asset_items") }} </span>
      </template>
      <template #content>
        <MyDataTable
          ref="mdt"
          lang="asset.field"
          idDelete="uuid"
          :tableFields="tableFields"
          :searchFunction="onSearchTable"
          :deleteFunction="onDelete"
          :editFunction="onEdit"
        >
          <template #asset_status="{ row }">
            <div class="text-center">
              <Badge :value="row.asset_status?.toUpperCase()" severity="success" />
            </div>
          </template>
        </MyDataTable>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { AssetItemsFormbody, AssetItemsList, OptionsList, AssetItemsDetailCriteriaDefault } from "@/model/AssetModel";
import { httpService } from "@/services";
import { setLoad, setPopup, swalMsg } from "@/utils";
import { h, reactive, ref } from "vue";
export default {
  setup() {
    const collapse = ref(false);

    const tableFields: any[] = [
      { field: "asset_type_name_en" },
      { field: "category_name_en" },
      { field: "ecri_code" },
      { field: "serial_no" },
      { field: "building_name" },
      { field: "asset_status", template: true, class: "text-center" },
    ];
    return { collapse, tableFields };
  },
  props: { formBody: Object },
  data: () => ({
    selectedAssetType: null,
    selectedAssetCategory: null,
    assetTypeList: null,
    assetCategoryList: null,
    entity: reactive({} as AssetItemsList),
    criteria: { ...AssetItemsDetailCriteriaDefault },
  }),
  async beforeMount() {
    setLoad(false);
    this.entity = (this.formBody as AssetItemsFormbody).listFromData || ({} as AssetItemsFormbody);
  },
  async mounted() {
    if (Object.keys(this.entity).length === 0) {
      this.back();
    }
    setLoad(true);
    await this.search();
  },
  methods: {
    search(): void {
      this.$refs.mdt.search(this.entity);
    },
    back() {
      this.$emit("back", this.formBody);
    },
    async getAssetTypeList() {
      let _res = await httpService.get("api/AssetType/Options");
      return _res.data as OptionsList[];
    },
    async getAssetCategoryList() {
      let _res = await httpService.get("api/AssetCategory/Options");
      return _res.data as OptionsList[];
    },
    async onSearchTable() {
      this.criteria.brand_name_en = this.entity.brand_name_en;
      this.criteria.model_name = this.entity.model_name;
      this.criteria.asset_type_name_en = this.entity.asset_type_name_en;
      this.criteria.category_name_en = this.entity.category_name_en;
      let res = await httpService.post<any>("api/AssetItems/ListByModel", this.criteria);
      if (res.statusCode === 200) return res;
      else throw new Error(res.data as string);
    },
    async onDelete(key: any) {
      swalMsg.confirm("Want to save it?", "Ok", async (r) => {
        if (r.isConfirmed) {
          setLoad(true);
          let res = await httpService.delete<any>(`api/AssetItems/${key}`);
          if (res.statusCode === 200) {
            this.$refs.mdt.search(this.entity);
          } else throw new Error(res.data as string);
        }
      });
    },
    onEdit(_, data: any) {
      const _uuid = data.uuid;
      this.$router.push({ name: "asset-edit", params: { uuid: _uuid } });
    },
  },
};
</script>
