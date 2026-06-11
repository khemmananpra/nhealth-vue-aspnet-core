<template>
	<div>
		<Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
			<form name="main">
				<div class="col-12">
					<div class="container">
						<div class="row">
							<div class="col-md-6 col-sm-12 col-xs-12">
								<form-field :label="$t('asset.asset_type')" :cols="[3, 9]">
									<Dropdown v-model="selectedAssetType" :options="assetTypeList" optionLabel="name"
										placeholder="Select Asset Type"
										@change="listCriteria.asset_type_id = selectedAssetType.code" />
								</form-field>
							</div>
							<div class="col-md-6 col-sm-12 col-xs-12">
								<form-field :label="$t('asset.category')" :cols="[3, 9]">
									<Dropdown v-model="selectedAssetCategory" :options="assetCategoryList"
										optionLabel="name" placeholder="Select a Category"
										@change="listCriteria.category_id = selectedAssetCategory.code" />
								</form-field>
							</div>
						</div>
						<div class="row">
							<div class="col-md-6 col-sm-12 col-xs-12">
								<form-field :label="$t('asset.item_no')" :cols="[3, 9]">
									<InputText v-model="listCriteria.item_no" placeholder="Input Item No" />
								</form-field>
							</div>
							<div class="col-md-6 col-sm-12 col-xs-12">
								<form-field :label="$t('asset.code')" :cols="[3, 9]">
									<InputText v-model="listCriteria.code" placeholder="Input Code" />
								</form-field>
							</div>
						</div>
					</div>
					<hr class="my-2 pb-2" />
					<div class="container">
						<div class="row">
							<div class="col-md-6 col-sm-12 col-xs-12 d-flex justify-content-start"></div>
							<div class="col-md-6 col-sm-12 col-xs-12 d-flex justify-content-end gap-3">
								<Button :label="$t('general.search')" class="p-button-success" icon="pi pi-search" @click="search" />
								<Button :label="$t('general.reset')" class="p-button-secondary" icon="pi pi-times" @click="reset" />
							</div>
						</div>
						<!-- <Button :label="$t('general.search')" class="p-button-success" icon="pi pi-search" @click="$refs.mdt.search(criteria)" /> -->
						<!-- <Button :label="$t('general.reset')" class="p-button-secondary ms-2" icon="pi pi-times" @click="reset" /> -->
					</div>
				</div>
			</form>
		</Panel>
		<Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="false" :collapsed="collapse">
			<template #header>
				<div class="col-12 d-flex file-column align-items-baseline justify-content-between">
					<div class="d-flex justify-content-start">
						<span class="p-card-title mt-2 fw-semibold">{{
							$t("asset.asset_items")
						}}</span>
					</div>
					<div class="d-flex justify-content-end">
						<Button @click="$router.push({ name: 'asset-add' })" icon="pi pi-plus" :label="$t('general.add')" />
					</div>
				</div>
			</template>
			<MyDataTable ref="mdt" :tableFields="tableFields" :searchFunction="onSearchTable" lang="asset.field" idDelete="config_id">
				<Column class="text-center">
					<template #header>
						<div class="text-center">
							<strong>{{ $t("asset.field.action") }}</strong>
						</div>
					</template>
					<template #body="slotProps">
						<div class="text-center">
							<Button type="button" icon="pi pi-file" class="p-button-warning" @click="onDetail(slotProps.data)" />
						</div>
					</template>
				</Column>
			</MyDataTable>
		</Panel>
</div>
</template>

<script lang="ts">

import {
	AssetItemsDetailCriteriaDefault,
	AssetItemsListCriteriaDefault,
	OptionsList,
	AssetItemsFormbody,
	AssetItemsFormbodyDefault,
} from "@/model/AssetModel";
import { httpService } from "@/services";
import { setLoad } from "@/utils";
import { h, reactive, ref } from "vue";
export default {
	setup() {
		const collapse = ref(false);

		const tableFields: any[] = [
			{ field: "asset_type_name_en" },
			{ field: "category_name_en" },
			{ field: "ecri_code" },
			{ field: "brand_name_en" },
			{ field: "model_name" },
			{ field: "qty" },
		];
		return { collapse, tableFields };
	},
	props: { formBody: Object },
	data: () => ({
		selectedAssetType: null,
		selectedAssetCategory: null,
		assetTypeList: null,
		assetCategoryList: null,
		listCriteria: { ...AssetItemsListCriteriaDefault },
		detailCriteria: { ...AssetItemsDetailCriteriaDefault },
	}),
	async beforeMount() {
		setLoad(false);
		this.getAssetTypeList().then((r: any) => {
			this.assetTypeList = r;
		});
		this.getAssetCategoryList().then((r: any) => {
			this.assetCategoryList = r;
		});
		//Object.assign(this.criteria, this.formBody.listCriteria);
	},
	async mounted() {
		setLoad(true);
		this.search();
	},
	methods: {
		async search() {
			await this.$refs.mdt?.search(this.listCriteria);
		},
		reset(): void {
			this.listCriteria = { ...AssetItemsListCriteriaDefault };
			this.selectedAssetType = null;
			this.selectedAssetCategory = null;
		},
		async getAssetTypeList() {
			let _res = await httpService.get("api/AssetType/Options");
			return _res.data as OptionsList[];
		},
		async getAssetCategoryList() {
			let _res = await httpService.get("api/AssetCategory/Options");
			return _res.data as OptionsList[];
		},
		async onActionTable(e) { },
		async onSearchTable(e: any) {
			let res = await httpService.post("api/AssetItems/List", e);
			if (res.statusCode === 200) return res;
			else throw new Error(res.data as string);
		},
		async onDetail(d: any) {
			Object.assign(this.detailCriteria, d);
			const _fromData = {
				listCriteria: this.criteria,
				listFromData: d,
			} as AssetItemsFormbody;
			this.$emit("showDetail", _fromData);
		},
	},
};
</script>
