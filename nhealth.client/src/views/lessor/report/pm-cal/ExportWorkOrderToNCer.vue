<template>
	<NHealthPage :title="$t('report.exportWorkOrderToNcer')" :on-load="onLoad">
		<div class="row">
			<div class="col">
				<FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
					<div class="row">
						<div class="col-12 col-md-6">
							<FormField :label="$t('pm_cal.year')" path="year" :vee-validate="v$">
								<Calendar v-model="criteriaValue.year" view="year" showIcon dateFormat="yy"
									:placeholder="$t('pm_cal.year', { pre: $t('cm.select') })" />
							</FormField>
						</div>
						<div class="col-12 col-md-6">
							<FormField :label="$t('pm_cal.month')" path="month" :vee-validate="v$">
								<Calendar v-model="criteriaValue.month" view="month" showIcon dateFormat="M"
									panel-class="hide-head-navigate" :placeholder="$t('pm_cal.month', { pre: $t('cm.select') })" />
							</FormField>
						</div>
					</div>
					<div class="row">
					<div class="col-12 col-md-6">
						<FormField :label="$t('pm_cal.vendor')" path="vendors" :vee-validate="v$">
							<div class="multi-select-wrapper">
								<MultiSelect v-model="criteriaValue.vendors" :options="vendorOption" display="chip"
									class="w-full" :placeholder="$t('pm_cal.vendor', { pre: $t('cm.select') })" :filter="true"
									option-label="name" option-value="code" />
							</div>
						</FormField>
					</div>
				</div>
				</FormSearch>
			</div>
		</div>

		<div class="row">
			<div class="col">
				<Card>
					<template #content>
						<div class="container-xl container-fluid">
							<div class="row">
								<div class="col">
									<MyDataTable ref="dataTableRef" :search-function="search" :initial-search="false"
										:initial-pagination="stateDt.pagination?.value" hidden-add-button hidden-action-button
										show-row-number>
										<Column :header="$t('report.pmcal_workorder_ncer.work_order_pm')" field="work_order_pm"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.work_order_cal')" field="work_order_cal"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.code')" field="code"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.asset_id')" field="asset_id"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.department')" field="department_name"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.category')" field="category_name_en"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.brand')" field="brand_name_en"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.model')" field="model_name"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.serial_no')" field="serial_no"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.risk_level')" field="risk_level"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.status')" field="asset_status"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.cal_type')" field="cal"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.pm_type')" field="pm"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.jan')" field="jan"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.feb')" field="feb"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.mar')" field="mar"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.apr')" field="apr"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.may')" field="may"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.jun')" field="jun"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.jul')" field="jul"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.aug')" field="aug"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.sep')" field="sep"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.oct')" field="oct"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.nov')" field="nov"></Column>
										<Column :header="$t('report.pmcal_workorder_ncer.dec')" field="dec"></Column>
										<!-- <Column :header="$t('report.pmcal_workorder_ncer.annotation')" field="annotation"></Column> -->

										<template #header-right>
											<Button icon="pi pi-file-excel" severity="secondary" outlined size="small"
												:label="$t('general.download_report')" @click.prevent="exportData" />
										</template>
									</MyDataTable>
								</div>
							</div>
						</div>
					</template>
				</Card>
			</div>
		</div>
	</NHealthPage>
</template>

<script setup lang="ts">
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import { computed, ref } from "vue";
import { useNotification } from "@/stores/notification.store";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { PmCalWorkOrderToNCerReq, PmCalWorkOrderToNCerRes } from "@/services/model/pm-cal.model";
import { required } from "@vuelidate/validators";
import moment from "moment";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { useStateDataTable } from "@/stores/datatable.store";
import { useDataOptionService } from "@/services/data-options.service";
import { Option } from "@/services/model/common.model";

const criteriaValue = ref<PmCalWorkOrderToNCerReq>({
	year: new Date(),
	month: new Date(),
	vendors: []
});

const formRules = computed<ValidationArgs>(() => ({
	year: { required },
	month: { required },
	vendors: { required }
}));
const stateDt = useStateDataTable("pm-cal-report-work-order-to-ncer");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });
const notification = useNotification();
const dataOptionService = useDataOptionService();

const pmcalPlanService = usePmCalAssetService();
const vendorOption = ref<Option[]>([]);

async function onLoad() {
	try {
		const [vendorOptionRes] = await Promise.all([dataOptionService.getVendor()]);
		vendorOption.value = vendorOptionRes.data.data;
	} catch (err) {
		notification.error({ error: err });
	}
}

async function search(criteria: any) {
	const searchValid = await v$.value.$validate();
	if (!searchValid) {
		const msg = "Please fill the data required";
		// toast.warning(msg);
		throw new Error(msg);
	}

	const response = await pmcalPlanService.searchPmCalWorkOrderToNCer({
		...criteria,
		...criteriaValue.value,
		year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
		month: (!!criteriaValue.value?.month && Number(moment(criteriaValue.value.month).format("MM"))) || (new Date().getMonth()),
	});
	stateDt!.updateLastSearch(criteria, criteriaValue.value);
	return response.data;
}

function clear() {
	criteriaValue.value = {
		year: new Date(),
		month: new Date(),
		vendors: []
	};
	dataTableRef.value?.clear();
	// dataTableRef.value?.search({ page_index: 0 });
}

async function exportData(criteria: any) {
	const searchValid = await v$.value.$validate();
	if (!searchValid) {
		const msg = "Please fill the data required";
		// toast.warning(msg);
		new Promise(() => { throw new Error(msg); });
	}

	void pmcalPlanService.exportPmCalWorkOrderToNCer({
		...criteria,
		...criteriaValue.value,
		year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
		month: (!!criteriaValue.value?.month && Number(moment(criteriaValue.value.month).format("MM"))) || (new Date().getMonth()),
	});
}
</script>

<style lang="scss">
.multi-select-wrapper {
    display: flex;
    flex-wrap: wrap;
    max-width: 100%;
}

.multi-select-wrapper .p-multiselect .p-multiselect-label {
    white-space: normal;
}

.p-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem; /* Adjust spacing between chips */
}

.p-chip {
    margin-bottom: 0.5rem; /* Adjust spacing for new lines */
}

</style>


