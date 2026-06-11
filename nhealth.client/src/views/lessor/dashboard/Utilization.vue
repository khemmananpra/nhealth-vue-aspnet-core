<template>
  <NHealthDashboardPage title="" :on-load="onLoad" style="background-color: rgb(216 221 227); min-height: calc(100vh - 56px - 150px) !important">
    <!-- tes -->
    <div class="row" id="utilization--dashboard">
      <div class="d-flex flex-wrap flex-md-nowrap">
        <div class="col-12 col-md-6 d-flex align-items-center ps-2 bg-white mb-3">
          <h5 class="fw-bold m-0">{{ $t("dashboard.utilization.master") }}</h5>
        </div>
        <div class="col-12 col-md-6 bg-white mb-3">
          <div class="d-flex input-group field--search justify-content-md-end align-items-baseline">
            <div class="d-flex flex-nowrap col-12 col-md-6">
              <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{
                $t("dashboard.utilization.time.period")
              }}</span>
              <Calendar
                v-model="dates"
                selectionMode="range"
                :showOnFocus="true"
                class="border-0"
                inputClass="rounded-0 border-0"
                dateFormat="M dd, yy"
                :numberOfMonths="1"
                @date-select="onDateSelected"
                @show="onCalenShow"
                inputId="date--period"
                :panelStyle="{marginTop:'8px'}"
              >
                <template #footer>
                  <div class="col-12 d-flex gap-2 justify-content-center align-items-center">
                    <Button severity="primary text-calenda" label="Last 7" @click="onSetLastDays(7)" />
                    <Button severity="primary text-calenda" label="Last 30" @click="onSetLastDays(30)" />
                    <Button severity="primary text-calenda" label="Last 90" @click="onSetLastDays(90)" />
                    <Button severity="primary text-calenda" label="Last 180" @click="onSetLastDays(180)" />
                  </div>
                </template>
              </Calendar>
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex flex-wrap flex-md-nowrap">
        <div class="flex-md-fill input-group mb-3 bg-white me-2 w-auto field--search">
          <Button
            class="input-group-text bg-transparent rounded-0 border-0 justify-content-center text-primary fw-bold btn-filter-dash"
            style="width: 100px; box-shadow: none"
            :label="$t('dashboard.filter')"
            @click="onSearch"
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.department") }}</span>
          <Dropdown
            v-model="formValue.department_id"
            optionLabel="name"
            optionValue="code"
            class="form-control rounded-0"
            :options="departmentOption"
            :placeholder="`ALL (${departmentOption?.length - 1 || 0})`"
            show-clear
            :filter="true"
            panelClass="dash--custom"
            @change="isFilter = false"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.asset_type") }}</span>
          <Dropdown
            v-model="formValue.asset_type_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="assetTypeOptions"
            :placeholder="`ALL (${assetTypeOptions?.length - 1 || 0})`"
            show-clear
            :filter="true"
            panelClass="dash--custom"
            @change="isFilter = false"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.category") }}</span>
          <Dropdown
            v-model="formValue.category_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="categoryOptions"
            :placeholder="`ALL (${categoryOptions?.length - 1 || 0})`"
            show-clear
            :filter="true"
            panelClass="dash--custom"
            @change="isFilter = false"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.brand") }}</span>
          <Dropdown
            v-model="formValue.brand_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="brandOption"
            :placeholder="`ALL (${brandOption?.length - 1 || 0})`"
            show-clear
            :filter="true"
            panelClass="dash--custom"
            @change="isFilter = false"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.model") }}</span>
          <Dropdown
            v-model="formValue.model_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="modelOption"
            :placeholder="`ALL (${modelOption?.length - 1 || 0})`"
            show-clear
            :filter="true"
            panelClass="dash--custom"
            @change="isFilter = false"
            reset-filter-on-hide
          />
        </div>
      </div>

      <div class="d-flex flex-wrap flex-md-nowrap" v-if="isFilter">
        <Card style="box-shadow: none !important" class="rounded-1 col-12 mb-3" content-class="py-3">
          <template #header>
            <div class="col-12 pt-4 px-4">
              <h5 class="fw-bold link m-0">
                {{ formValue?.asset_type || "ALL" }} > {{ formValue?.asset_category || "ALL" }} > {{ formValue?.brand || "ALL" }} >
                {{ formValue?.model || "ALL" }}
              </h5>
            </div>
          </template>
          <template #content>
            <div class="row py-2">
              <!-- <div class="col-12 col-md-2 d-flex justify-content-center"> -->
              <!-- <img :src="deviceImage" style="width: 10em; height: 10em; padding: 0.85rem;" /> -->
              <!-- </div> -->
              <div class="col-12 col-md-2 d-flex flex-column justify-content-center align-items-center">
                <p class="mb-0 text-center" style="font-size: 3.25rem; line-height: 2.5rem" v-format:number="brandChoose?.total"></p>
                <p class="text-center" style="font-size: 1.2rem">{{ $t("dashboard.utilization.total_device") }}</p>
              </div>
              <div class="col-12 col-md-10 d-flex justify-content-start align-items-start">
                <div class="d-flex flex-wrap gap-4 col-12 justify-content-center justify-content-md-start">
                  <template v-for="(item, i) in brandUse" :key="i">
                    <Button
                      severity="secondary"
                      :class="['btn-secondary-dash', 'text-uppercase', { 'btn--actived': item.asset_name == brandChoose?.asset_name }]"
                      rounded
                      :label="`${item.asset_name} (${item.total})`"
                      @click="onChooseAssetType(item?.asset_type_id || 0)"
                      style="width: 15em"
                    />
                  </template>
                </div>
              </div>
              <!-- <div class="col-2"></div> -->
            </div>
          </template>
        </Card>
      </div>

      <div class="d-flex flex-wrap flex-md-nowrap" v-if="isFilter">
        <Card style="box-shadow: none !important" class="rounded-1 col-12 mb-3">
          <template #header>
            <div class="col-12 pt-4 px-4">
              <h5 class="fw-bold m-0">{{ $t("dashboard.device") }}</h5>
            </div>
          </template>
          <template #content>
            <div class="row m-0">
              <div class="col-12 col-md-2">
                <div class="d-flex flex-column justify-content-center justify-content-md-start gap-4">
                  <div class="d-flex flex-column align-items-center p-2">
                    <Chart
                      ref="deviceChartRef"
                      type="doughnut"
                      :data="chartData"
                      :options="chartOptions"
                      :plugins="plugins"
                      style="width: 140px; cursor: pointer"
                    />
                  </div>
                  <div class="d-flex flex-column align-items-center align-items-md-start p-2" v-if="!!chartData">
                    <ul class="chart--reserve p-0 mb-1">
                      <li v-for="(item, i) in chartData.labels" :key="i" v-html="item" v-on:click="changeTab(i)" style="cursor: pointer"></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div class="col-12 col-md-10">
                <div class="row">
                  <div class="col">
                    <!-- <NHealthTabs :tabs="tabReserve" :default-selected-tab="selectTab" @change:tab="onChangeTab" class="py-1" /> -->
                    <!-- <NHealthTabs :default-selected-tab="selectTab" @change:tab="onChangeTab" class="py-1" /> -->

                    <!-- {{ selectTab }}
                    :: {{ active }} -->
                  </div>
                </div>
                <div class="row">
                  <div class="col">
                    <!-- <template v-if="!device.isMobile.value"> -->
                    <DataTable
                      :value="brandResvStatusDetail"
                      tableStyle="min-width: 50rem"
                      class="p-datatable-sm"
                      responsive-layout="scroll"
                      scrollable
                      scrollHeight="22vh"
                      style="min-height: 22vh"
                      removable-sort
                      sort-mode="single"
                      @sort="onSortColumn"
                    >
                      <Column :header="$t('dashboard.utilization.device_name')" field="asset_name"></Column>
                      <Column :header="$t('asset.brand')" field="brand"></Column>
                      <Column :header="$t('asset.serial_no')" field="serial_no"></Column>
                      <Column :header="$t('dashboard.utilization.total_usage_times')" field="total_usage_times" sortable></Column>
                      <Column :header="$t('dashboard.utilization.total_tran')" field="total_transaction" sortable></Column>

                      <Column :header="$t('dashboard.utilization.last_usege')" body-style="width: 160px">
                        <template #body="{ data }">
                          <span v-format:datetime="data.ret_date"></span>
                        </template>
                      </Column>
                      <Column :header="$t('asset.department')" field="dept_name"></Column>
                      <!-- <Column header="Building" field="building"></Column>
                      <Column header="Floor" field="floor"></Column>
                      <Column header="Room" field="room"></Column> -->

                      <template #empty> {{ $t("general.no.record") }}</template>
                    </DataTable>
                    <div ref="paginationRef" class="d-flex justify-content-end">
                      <Paginator
                        v-model:rows="pagination.page_size"
                        :first="paginationFirst"
                        :totalRecords="pagination.total_records"
                        template="CurrentPageReport PrevPageLink NextPageLink"
                        currentPageReportTemplate="{first}-{last}/{totalRecords}"
                        @page="onChangePage"
                      ></Paginator>
                    </div>
                    <!-- </template> -->
                    <!-- <template v-else> -->
                    <!-- <mobile-table-card ref="dataTableRef" :searchFunction="search" :seeDetailFunction="onClickDetail"> </mobile-table-card> -->
                    <!-- </template> -->
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>

      <div class="d-flex flex-wrap flex-md-nowrap" v-if="isFilter">
        <Card style="box-shadow: none !important" class="rounded-1 col-12 mb-3">
          <template #header>
            <div class="col-12 pt-4 px-4">
              <h5 class="fw-bold m-0">{{ $t("dashboard.utilization.device_tren_by_day") }}</h5>
            </div>
          </template>
          <template #content>
            <div class="row m-0">
              <div class="col-12 col-md-2">
                <div class="d-flex flex-column h-100 justify-content-center gap-3">
                  <div class="d-flex flex-column align-items-center aligns-items-md-start p-2 gap-3">
                    <p class="text-center m-0" style="font-size: 1.2rem">{{ $t("dashboard.utilization.total_tran") }}</p>
                    <p class="mb-0 text-center" style="font-size: 3.25rem; line-height: 2.5rem" v-format:number="chartUsageTransactionTotal"></p>
                  </div>
                  <div class="d-flex flex-column align-items-center aligns-items-md-start p-2 gap-3" v-if="!!chartTendData">
                    <ul class="chart--trend p-0 mb-1">
                      <li v-for="(item, i) in chartTendData.titles" :key="i" v-html="item"></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div class="col-12 col-md-10">
                <div class="row">
                  <div class="col">
                    <Chart type="line" :data="chartTendData" :options="chartTendOptions" class="h-40rem" />
                    <div class="w-100 d-flex justify-content-center py-1" style="background-color: var(--bs-gray-200)">
                      <span>{{ yearPeroid }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>

      <div class="col-md-12 col-sm-12 mt-2" v-if="isFilter">
        <Card v-if="chartDataUtilUsageDay">
          <template #header>
            <div class="row w-100 m-0 pt-4 px-4">
              <div class="col-12 col-md-6 p-0 mb-2">
                <h5 class="fw-bold link m-0">{{ $t("dashboard.utilization.device_usage") }}</h5>
              </div>
              <div class="col-12 col-md-6 p-0 mb-2">
                <div class="flex-md-fill input-group field--search justify-content-start justify-content-md-end">
                  <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1"
                    >{{ $t("general.year") }}:</span
                  >
                  <Dropdown
                    v-model="formValue.usage_year"
                    class="form-control rounded-0"
                    :options="yearOption"
                    placeholder="Select Year"
                    :showClear="false"
                    panelClass="dash--custom"
                    @change="onUsageYearChange"
                    style="width: unset; min-width: 200px; max-width: 200px"
                  />
                </div>
                <!-- <FormField label="Year:" labelType="none"> -->
                <!-- <div class="mt-3 row mt-2"> -->
                <!-- <label for="year" class="col-sm-4 col-form-label">Year:</label> -->
                <!-- <span>Year:</span> -->
                <!-- <div class="col-sm-8"> -->
                <!-- <Dropdown v-model="formValue.usage_year" :options="yearOption" placeholder="year" @change="onUsageYearChange" /> -->
                <!-- </div> -->
                <!-- </div> -->
                <!-- </FormField> -->
              </div>
            </div>
          </template>

          <template #content>
            <div class="row"></div>
            <calendarHeatmap
              :values="chartDataUtilUsageDay"
              tooltip-unit="Usage"
              :end-date="endChartUsageDay"
              :range-color="['#ebedf0', '#d7fbf1', '#93e3cb', '#75e1c1', '#49d7ac', '#03cf91']"
              class="px-5 py-4"
            />
          </template>
        </Card>
      </div>
    </div>
  </NHealthDashboardPage>
</template>
<script setup lang="ts">
import NHealthDashboardPage from "@/components/layout/NHealthDashboardPage.vue";
//import FormField from "@/components/content/FormField.vue";
import { computed, h, nextTick, ref } from "vue";
import { useCommonService } from "@/services/common.service";
import { useAssetService } from "@/services/asset.service";
import {
  GetUtilizationSearchReq,
  BrandUsage,
  BrandReserveStatus,
  BrandReserveStatusDetail,
  GetUtilizationPeriodSearchReq,
} from "@/services/model/dashboard-utilization.model";
import { useBuildingService } from "@/services/building.service";
import { Option, PagingNew } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { useDashboardService } from "@/services/dashboard.service";
import { useDashboardUtilizationService } from "@/services/dashboard-utilization.service";
import { useDataOptionService } from "@/services/data-options.service";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import moment from "moment/moment";
import { PageState } from "primevue/paginator";
import Chart from "primevue/chart";
import { DataTableSortEvent } from "primevue/datatable";
import { useDepartmentService } from "@/services/department.service";

const dataOptionService = useDataOptionService();
const commonService = useCommonService();
const dashboardService = useDashboardService();
const dashboardUtilizationService = useDashboardUtilizationService();
const assetService = useAssetService();
const buildingService = useBuildingService();
const notification = useNotification();
const formValue = ref<GetUtilizationSearchReq>({});
const criteriaValue = ref<GetUtilizationSearchReq>({});
const departmentOption = ref<Option[]>([]);
const departmentService = useDepartmentService();

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);

const isFilter = ref(false);

const deviceImage = ref();
const deviceImageUuid = ref();
//const dataTableRef = ref<MyDataTable | null>(null);
const deviceChartRef = ref<Chart | null>(null);

const tabReserve = ref([
  // { key: "borrowed", label: `<span style='min-width:200px;'>In use</span>`, value: "Not yet return" },
  // { key: "returned", label: `<span style='min-width:200px;'>Available</span>`, value: "Returned" },
  // { key: "with_due_date", label: `<span style='min-width:200px;'>Requiring Return</span>`, value: "Inform to return" },
  { key: "in_use", label: `<span style='min-width:200px;'>In use</span>`, value: "in use" },
  { key: "available", label: `<span style='min-width:200px;'>Available</span>`, value: "available" },
  // { key: "requiring_return", label: `<span style='min-width:200px;'>Requiring Return</span>`, value: "requiring return" },
]);

const pagination = ref({
  page_size: 5,
  page_index: 0,
  total_records: 0,
  sort_by: "",
});
const rowSelectedAll = ref<boolean | null>(null);
const paginationRef = ref<HTMLElement | null>(null);
const paginationFirst = ref<number>(0);

const selectTab = ref("");
const curDate = new Date();
const dates = ref([
  new Date(curDate.getFullYear(), curDate.getMonth(), curDate.getDate() - (7 - 1)),
  new Date(curDate.getFullYear(), curDate.getMonth(), curDate.getDate() - 0),
]);

const yearPeroid = ref(`${curDate.getFullYear()}`);

const brandUse = ref<BrandUsage[]>([]);
const brandChoose = ref<BrandUsage>();

const brandResvStatus = ref<BrandReserveStatus[]>([]);
const brandResvStatusDetail = ref<BrandReserveStatusDetail[]>([]);

const chartData = ref();
const chartOptions = ref();
const selectedIndex = ref(0);

const active = ref(0);

const yearOption = ref();
const chartDataUtilUsageDay = ref();
const endChartUsageDay = ref();

const innerLabel = {
  id: "innerLabel",
  afterDatasetDraw(chart, args, pluginOptions) {
    const { ctx } = chart;
    const meta = args.meta;
    const xCoor = chart.chartArea.left + (chart.chartArea.right - chart.chartArea.left) / 2;
    const yCoor = chart.chartArea.top + (chart.chartArea.bottom - chart.chartArea.top) / 2 + 10;
    const perc = (meta?.total || 0) as number;
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = `${String(perc).length > 3 ? "1.8rem" : "2.1rem"} sans-serif`;
    ctx.fillText(Intl.NumberFormat().format(perc), xCoor, yCoor);
    ctx.restore();
  },
  beforeEvent(chart, args, pluginOptions) {
    const event = args.event;
    if (event.type === "click") {
      const { x, y } = event;
      if (x >= 40 && x <= 106 && y >= 40 && y <= 98) {
        // console.log({x, y}, pluginOptions);
        changeTab(-1);
      }
    }
  },
};
const plugins = [innerLabel]; 

const setChartData = (data: BrandReserveStatus[]) => {
  const dat = data?.reduce(
    (acc, v) => {
      return {
        in_use: (acc?.in_use || 0) + (v?.in_use || 0),
        available: (acc?.available || 0) + (v?.available || 0),
        // requiring_return: (acc?.requiring_return || 0) + (v?.requiring_return || 0),
      };
    },
    { in_use: 0, available: 0, requiring_return: 0 }
  ) as BrandReserveStatus;

  tabReserve.value[0].label = `<span style='min-width:200px;'>In use (${dat?.in_use || 0})</span>`;
  tabReserve.value[1].label = `<span style='min-width:200px;'>Available (${dat?.available || 0})</span>`;
  // tabReserve.value[2].label = `<span style='min-width:200px;'>Requiring Return (${dat?.requiring_return || 0})</span>`;
  const documentStyle = getComputedStyle(document.body);

  const borrowColor = documentStyle.getPropertyValue("--success-color");
  const returnedColor = documentStyle.getPropertyValue("--secondary-color");
  const withDueDateColor = documentStyle.getPropertyValue("--warning-color");

  return {
    labels: [
      `<a class="d-flex gap-1" ><span clr style="color:${borrowColor}"></span><span>${dat?.in_use || 0} </span>  Devices In use </a>`,
      `<a class="d-flex gap-1"><span clr style="color:${returnedColor}"></span><span>${dat?.available || 0}</span> Devices Available </a>`,
      // ,
      // `<a class="d-flex gap-1"><span clr style="color:${withDueDateColor}"></span><span>${
      //   dat?.requiring_return || 0
      // }</span> Devices Requiring Return </a>`,
    ],
    datasets: [
      {
        data: [dat?.in_use || 0, dat?.available || 0, dat?.requiring_return || 0],
        backgroundColor: [borrowColor, returnedColor, withDueDateColor],
        hoverBackgroundColor: [borrowColor, returnedColor, withDueDateColor],
        borderWidth: 0,
      },
    ],
  };
};

const setChartDataOption = () => {
  return {
    cutout: "70%",
    drawBorder: false,
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
    onClick: (event, chartElements) => {
      if (chartElements && chartElements.length > 0) {
        const segmentIndex = chartElements[0].index;
        changeTab(segmentIndex);
      }
    },
  };
};

const chartUsageDeviceTotal = ref(0);
const chartUsageTransactionTotal = ref(0);
const chartTendData = ref();
const chartTendOptions = ref();

const setChartTendData = (label, data) => {
  const documentStyle = getComputedStyle(document.documentElement);
  const transactionColor = documentStyle.getPropertyValue("--success-color");
  const deviceColor = documentStyle.getPropertyValue("--primary-color");
  return {
    labels: label,
    datasets: [
      {
        label: "Transaction",
        data: data?.transaction,
        fill: false,
        borderColor: transactionColor,
        borderWidth: 1,
        tension: 0.1,
        pointBackgroundColor: transactionColor,
        spanGaps: true,
        pointRadius: data?.transaction.length > 62 ? 1 : 3,
      },
      {
        label: "Device",
        data: data?.device,
        fill: false,
        borderColor: deviceColor,
        borderWidth: 1,
        tension: 0.1,
        pointBackgroundColor: deviceColor,
        spanGaps: true,
        pointRadius: data?.device.length > 62 ? 1 : 3,
      },
    ],
    titles: [
      `<span clr style="color:${transactionColor}"></span> Transactions`,
      `<span clr style="color:${deviceColor}"></span> Total In usage Devices`,
    ],
  };
};

const setChartTendOptions = () => {
  const documentStyle = getComputedStyle(document.documentElement);
  const textColor = documentStyle.getPropertyValue("--text-color");
  const textColorSecondary = documentStyle.getPropertyValue("--text-color-secondary");
  const surfaceBorder = documentStyle.getPropertyValue("--surface-border");

  return {
    maintainAspectRatio: false,
    aspectRatio: 0.6,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        ticks: { color: textColorSecondary },
        grid: { color: surfaceBorder },
      },
      y: {
        grid: { display: false },
        //display:false,
        min: 0,
      },
    },
  };
};

async function onLoad() {
  try {
    const [departmentOptionRes, assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] = await Promise.all([
      departmentService.getOption(),
      dataOptionService.getAssetTypeDashboard(),
      dataOptionService.getAssetCategoryDashboard(),
      dataOptionService.getBrandDashboard(),
      dataOptionService.getModelDashboard(),
    ]);
    departmentOption.value = [{ code: "All", name: `ALL (${departmentOptionRes.data.data.length})` }, ...departmentOptionRes.data.data];
    assetTypeOptions.value = [{ code: "All", name: `ALL (${assetTypeRes.data.data.length})` }, ...assetTypeRes.data.data];
    categoryOptions.value = [{ code: "All", name: `ALL (${categoryRes.data.data.length})` }, ...categoryRes.data.data];
    brandOption.value = [{ code: "All", name: `ALL (${brandOptionRes.data.data.length})` }, ...brandOptionRes.data.data];
    modelOption.value = [{ code: "All", name: `ALL (${modelOptionRes.data.data.length})` }, ...modelOptionRes.data.data];

    // formValue.value.department_name = departmentOption.value[0].code;
    // formValue.value.asset_type = assetTypeOptions.value[0].code;
    // formValue.value.asset_category = categoryOptions.value[0].code;
    // formValue.value.brand = brandOption.value[0].code;
    // formValue.value.model = modelOption.value[0].code;

    criteriaValue.value.asset_type = formValue.value.asset_type == "All" ? null : formValue.value.asset_type;
    criteriaValue.value.brand = formValue.value.brand == "All" ? null : formValue.value.brand;
    criteriaValue.value.model = formValue.value.model == "All" ? null : formValue.value.model;
    criteriaValue.value.department_name = formValue.value.department_name == "All" ? null : formValue.value.department_name;
    criteriaValue.value.asset_category = formValue.value.asset_category == "All" ? null : formValue.value.asset_category;
    criteriaValue.value.from_date = moment(dates.value[0]).format("YYYY-MM-DD HH:mm:ss");
    criteriaValue.value.to_date = moment(dates.value[1]).format("YYYY-MM-DD HH:mm:ss");
    // formValue.value.department_name = departmentOption.value.length === 2 ? departmentOption.value[1].code : departmentOption.value[0].code;
    // formValue.value.asset_type = assetTypeOptions.value.length === 2 ? assetTypeOptions.value[1].code : assetTypeOptions.value[0].code;
    // formValue.value.asset_category = categoryOptions.value.length === 2 ? categoryOptions.value[1].code : categoryOptions.value[0].code;
    // formValue.value.brand = brandOption.value.length === 2 ? brandOption.value[1].code : brandOption.value[0].code;
    // formValue.value.model = modelOption.value.length === 2 ? modelOption.value[1].code : modelOption.value[0].code;
    getYearOptions();

    //getImage("DASHBOARD_IMAGE");

    chartTendOptions.value = setChartTendOptions();
    onSearch();
  } catch (err) {
    notification.error({ error: err });
  }
}

function handleChartClick(clickedSegment) {
  //console.log("Clicked Segment:", clickedSegment);
}

async function changeTab(index: number) {
  let key = "";
  if (index === 0) {
    key = "in_use";
  } else if (index === 1) {
    key = "available";
  } else if (index === 2) {
    key = "requiring_return";
  }

  pagination.value.page_index = 0;
  selectTab.value = key;
  selectedIndex.value = index;
  await onSearchReserveStatusDetail(selectTab.value);
}
async function onSearch() {
  criteriaValue.value.asset_type_id = formValue.value.asset_type == "All" ? null : formValue.value.asset_type_id;
  criteriaValue.value.brand_id = formValue.value.brand == "All" ? null : formValue.value.brand_id;
  criteriaValue.value.model_id = formValue.value.model == "All" ? null : formValue.value.model_id;
  criteriaValue.value.department_id = formValue.value.department_name == "All" ? null : formValue.value.department_id;
  criteriaValue.value.category_id = formValue.value.asset_category == "All" ? null : formValue.value.category_id;
  criteriaValue.value.from_date = moment(dates.value[0]).format("YYYY-MM-DD HH:mm:ss");
  criteriaValue.value.to_date = moment(dates.value[1]).format("YYYY-MM-DD HH:mm:ss");
  const diffCheck = await onCheckDiffDate(dates.value[0], dates.value[1]);
  if (diffCheck) return;
  else
    dashboardUtilizationService.getBrandDeviceUsage(criteriaValue.value).then((res) => {
      brandUse.value = res.data.data;
      const allBrandUsage = brandUse.value?.reduce((acc, v) => acc + (v.total || 0), 0);
      brandUse.value = [{ asset_name: "All", asset_type_id: 0, total: allBrandUsage }, ...res.data.data];
      brandChoose.value = brandUse.value[0];

      onChooseAssetType(0);
      onSearchBrandDeviceUsagePeriod();
      getChartUsageData();
      isFilter.value = true;
    });
}

function getYearOptions() {
  let currYear = new Date().getFullYear();
  let previous = currYear - 1;

  let option = new Array(currYear, previous);

  yearOption.value = option;
  formValue.value.usage_year = currYear;
}

async function getChartUsageData(year: number | undefined = undefined) {
  year = year ? year : new Date().getFullYear();
  const dateDefault = new Date();
  let criteriaReq: GetUtilizationPeriodSearchReq = {
    ...criteriaValue.value,
    year: String(year),
  };

  const response = await dashboardUtilizationService.getUtilizationDeviceUsageDay(criteriaReq);
  // [{ date: '2018-9-22', count: 6 },{ date: '2018-2-22', count: 2 }]
  let dateset = Object.keys(response.data.data);
  let usagedata = [] as any;

  for (let set of dateset) {
    usagedata.push({ date: set, count: response.data.data[set] });
  }

  chartDataUtilUsageDay.value = usagedata;
  endChartUsageDay.value = moment(new Date(`${year}-${dateDefault.getMonth() + 1}-${dateDefault.getDate()}`)).format("YYYY-MM-DD");
  if (dateset.length > 0) endChartUsageDay.value = dateset[dateset.length - 1];
}

function onUsageYearChange() {
  getChartUsageData(formValue.value.usage_year);
}

function onChooseAssetType(b: number) {
  brandChoose.value = brandUse.value.find((f) => f.asset_type_id === b);
  // console.log(brandChoose.value, b, 1, criteriaValue.value.brand, formValue.value.brand);
  criteriaValue.value.asset_type_id =
    brandChoose.value?.asset_type_id != 0
      ? brandChoose.value?.asset_type_id?.toString()
      : formValue.value.asset_type_id != null && b == 0
      ? formValue.value.asset_type_id
      : null;
  let parm = { ...criteriaValue.value };

  // console.log(brandChoose.value, b, parm, 2, criteriaValue.value.brand);
  //parm.brand = brandChoose.value?.brand == "All"  ? null : brandChoose.value?.brand;

  dashboardUtilizationService.getBrandDeviceReserveStatus(parm).then((res) => {
    brandResvStatus.value = res.data.data;

    chartData.value = setChartData(brandResvStatus.value);
    chartOptions.value = setChartDataOption();
    onSearchReserveStatusDetail(selectTab.value);
    //BrandUsageChartOption.plugins = conf;

    //console.log(BrandUsageChartOption);
    //deviceChartRef.update();
  });
}

async function onSearchReserveStatusDetail(s: string) {
  let status = tabReserve.value.find((f) => f.key == s);
  criteriaValue.value.reserve_status = status?.value;
  let parm = {
    ...criteriaValue.value,
    page_size: pagination.value.page_size,
    page_index: pagination.value.page_index + 1,
    sort_by: pagination.value.sort_by,
  };
  dashboardUtilizationService.getBrandDeviceReserveStatusDetail(parm).then((res) => {
    //pagination.value.page_index = res.data.data.page_index;

    void nextTick(() => {
      brandResvStatusDetail.value = res.data.data.data;
      pagination.value.total_records = res.data.data.total_row;
      //showPagination.value = true;
      paginationFirst.value = pagination.value.page_index * pagination.value.page_size;
    });
  });
}

async function onSearchBrandDeviceUsagePeriod() {
  const [usageDevice, usageTransaction] = await Promise.all([
    dashboardUtilizationService.getBrandDeviceUsagePeriod(criteriaValue.value),
    dashboardUtilizationService.getBrandDeviceUsageTransactionsPeriod(criteriaValue.value),
  ]);

  //dashboardUtilizationService.getBrandDeviceUsagePeriod(criteriaValue.value).then( (res) => {

  let userDeviceDays = usageDevice.data.data;
  let userTransactionDays = usageTransaction.data.data;
  // console.log({ userDeviceDays, userTransactionDays });
  let date_1 = moment(dates.value[0]).format("YYYY-MM-DD");
  let date_2 = moment(dates.value[1]).format("YYYY-MM-DD");
  let labelDay = dashboardUtilizationService.getDaysArray(date_1, date_2).map((m) => moment(m).format("YYYY-MM-DD"));

  let label = labelDay.map((m) => moment(m).format("M/D"));
  let device = labelDay.map((m) => userDeviceDays[m] || 0);
  let trans = labelDay.map((m) => userTransactionDays[m] || 0);

  chartUsageDeviceTotal.value = device.reduce((acc, v) => acc + v, 0);
  chartUsageTransactionTotal.value = trans.reduce((acc, v) => acc + v, 0);
  chartTendData.value = setChartTendData(label, { device: device, transaction: trans });
  //});
}

async function onChangeTab(key: string) {
  pagination.value.page_index = 0;
  selectTab.value = key;
  await onSearchReserveStatusDetail(selectTab.value);
}

async function onChangePage(event: PageState) {
  pagination.value.page_index = event.page;
  pagination.value.page_size = event.rows;

  await onSearchReserveStatusDetail(selectTab.value);
}

// async function getImage(key: string) {
//   let img = "../../../assets/no-image.jpg";
//   deviceImage.value = img;
//   commonService
//     .getImage(key)
//     .then((res) => {
//       img = res;
//       deviceImage.value = img;
//     })
//     .catch((error) => {
//       deviceImage.value = img;
//     });
// }

async function onDateSelected(event) {
  if (!dates.value[0] || !dates.value[1]) return;
  else {
    let from = moment(dates.value[0]);
    let to = moment(dates.value[1]);
    if (await onCheckDiffDate(from, to)) return;
    else {
      yearPeroid.value = [...new Set([dates.value[0].getFullYear(), dates.value[1].getFullYear()])].join(" / ");
      isFilter.value = false;
    }
  }

  //console.log(to.diff(from, 'days'));
}

function onSetLastDays(day: number) {
  dates.value[0] = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - (day - 1));
  dates.value[1] = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 0);
  const inp = document.getElementById("date--period") as HTMLInputElement | null;
  inp!.value = `Last ${day} Days (${moment(dates.value[0]).format("MMM DD, YYYY")} - ${moment(dates.value[1]).format("MMM DD, YYYY")})`;

  isFilter.value = false;
}

function onCalenShow() {
  const inp = document.getElementById("date--period") as HTMLInputElement | null;
  inp!.value = inp!.value;
}

async function onCheckDiffDate(f, t) {
  // let from = moment(f || t);
  // let to = moment(t || f);
  // if (to.diff(from, "days") < 7 - 1) {
  //   await notification.error({ message: "Please select period more than 7 Day." });
  //   dates.value[0] = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - (7 - 1));
  //   dates.value[1] = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 0);
  //   const inp = document.getElementById("date--period") as HTMLInputElement | null;
  //   inp!.value = `${moment(dates.value[0]).format("MMM DD, YYYY")} - ${moment(dates.value[1]).format("MMM DD, YYYY")}`;
  //   return true;
  // } else false;
  return false;
}

async function onSortColumn(event: DataTableSortEvent) {
  let order = event.sortOrder === 1 ? "asc" : "desc";
  pagination.value.sort_by = `${event.sortField}${order}`;

  onSearchReserveStatusDetail(selectTab.value);
}
</script>
<style lang="scss" scoped>
#utilization--dashboard {
  .field--search {
    * {
      display: flex;
      font-size: 12px !important;
      height: 34px;
      color: var(--primary-color) !important;
    }
    span.input-group-text {
      text-transform: uppercase;
      min-width: 100px;
    }
    .p-calendar {
      //width: unset;
      //min-width: 200px;
      :deep(input.p-inputtext) {
        font-size: 12px !important;
        height: 34px !important;
      }
    }
  }

  .link {
    text-transform: lowercase;
    display: inline-block;
  }

  .link::first-line {
    text-transform: capitalize;
  }

  .rounded-0 {
    border-radius: 0pc !important;
  }

  .btn-secondary-dash {
    background-color: var(--surface-d);
    color: var(--primary-color) !important;
    box-shadow: none !important;
    border: 1px solid var(--surface-d);
    &:hover,
    &:active,
    &:focus:active,
    &:focus {
      border: 1px solid var(--primary-color) !important;
      background-color: var(--surface-d) !important;
      outline: 1px solid var(--secondary-color) !important;
    }
  }

  .btn-filter-dash {
    background-color: var(--surface-d);
    color: var(--primary-color) !important;
    box-shadow: none !important;
    border: 1px solid var(--surface-d);
    &:hover,
    &:active,
    &:focus:active,
    &:focus {
      border: none !important;
      background-color: transparent !important;
      outline: 2px solid var(--secondary-color) !important;
    }
  }

  .btn--actived {
    border: none !important;
    //background-color: transparent !important;
    outline: 2px solid var(--secondary-color) !important;
  }

  .p-card,
  .p-fileupload {
    border-radius: 2px !important;
  }

  :deep(.p-card .p-card-body) {
    padding: 0.25rem !important;
  }

  :deep(.nhealth-tab.label-tabs) {
    padding: 0.25rem !important;
  }

  .chart--reserve {
    list-style: none;
    li {
      display: flex;
      gap: 5px;
      font-size: 0.9rem;
      :deep(span) {
        display: flex;
        justify-content: end;
        // min-width: 24px;
        position: relative;
      }
      :deep(span:nth-child(2)) {
        display: flex;
        justify-content: end;
        min-width: 40px;
        position: relative;
      }
      :deep(span[clr]) {
        justify-content: end;
        &:before {
          content: "\25CF";
          font-size: 2.25rem;
          line-height: 1rem;
        }
      }
    }
  }

  .chart--trend {
    list-style: none;
    li {
      display: flex;
      gap: 5px;
      font-size: 0.9rem;
      line-height: 1.4rem;
      :deep(span) {
        display: flex;
        justify-content: end;
        min-width: 30px;
        position: relative;
      }
      :deep(span[clr]) {
        justify-content: end;
        &:before {
          content: "\2014";
          font-size: 2.25rem;
          line-height: 1.4rem;
        }
      }
    }
  }

  :deep(.p-datatable .p-datatable-tbody tr td) {
    padding: 4px 8px !important;
    height: 30.8px !important;
    font-size: 0.87rem;
    white-space: nowrap;
  }
  
}
.text-calenda {
  font-size: clamp(0.7rem, 0.6vw, 1rem);
  font-weight: 400 !important;
}
:global(.dash--custom) {
  .p-dropdown-item {
    font-size: 0.9rem !important;
  }
}

:deep(.vch__container .vch__legend) {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
:deep(.p-component text.vch__month__label) {
  font-size: 8px;
}
:deep(.vch__day__label) {
  font-size: 8px;
}
:deep(.vch__legend) {
  gap: 1rem;
}
:deep(.vch__container .vch__external-legend-wrapper) {
  margin: 0 8px;
}
:deep(.label-tab) {
  width: unset !important;
  min-width: 164px !important;
}
</style>
