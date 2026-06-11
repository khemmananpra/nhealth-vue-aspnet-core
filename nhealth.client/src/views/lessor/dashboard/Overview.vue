<template>
  <NHealthDashboardPage title="" :on-load="onLoad" style="background-color: rgb(216 221 227); min-height: calc(100vh - 56px - 150px) !important">
    <div class="row" id="overview--dashboard">
      <div class="d-flex flex-wrap flex-md-nowrap">
        <div class="flex-md-fill input-group mb-3 bg-white me-2 w-auto field--search">
          <Button
            class="input-group-text bg-transparent rounded-0 border-0 justify-content-center text-primary fw-bold"
            style="width: 100px; box-shadow: none"
            @click="SearchPageALl()"
            :label="$t('dashboard.filter')"
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.department") }}</span>
          <Dropdown
            v-model="formValueDashboard.department_id"
            optionLabel="name"
            optionValue="code"
            class="form-control rounded-0"
            :options="departmentOption"
            :placeholder="departmentOption[0].name"
            :filter="true"
            :showClear="true"
            @change="onSearch"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.asset_type") }}</span>
          <Dropdown
            v-model="formValueDashboard.asset_type_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="assetTypeOptions"
            :placeholder="assetTypeOptions[0].name"
            :filter="true"
            :showClear="true"
            @change="onSearch"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.category") }}</span>
          <Dropdown
            v-model="formValueDashboard.category_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="categoryOptions"
            :placeholder="categoryOptions[0].name"
            :filter="true"
            :showClear="true"
            @change="onSearch"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.brand") }}</span>
          <Dropdown
            v-model="formValueDashboard.brand_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="brandOption"
            :placeholder="brandOption[0].name"
            :filter="true"
            :showClear="true"
            @change="onSearch"
            reset-filter-on-hide
          />
        </div>
        <div class="flex-md-fill input-group mb-3 field--search">
          <span class="input-group-text bg-transparent rounded-0 border-0 justify-content-end" id="basic-addon1">{{ $t("asset.model") }}</span>
          <Dropdown
            v-model="formValueDashboard.model_id"
            optionLabel="name"
            optionValue="key"
            class="form-control rounded-0"
            :options="modelOption"
            :placeholder="modelOption[0].name"
            :filter="true"
            :showClear="true"
            @change="onSearch"
            reset-filter-on-hide
          />
        </div>
      </div>
      <div class="row pe-0 rounded-1">
        <div class="col-12 col-sm-12 pe-0" v-if="!device.isMobile.value">
          <h5 class="fw-bold">| {{ $t("dashboard.inventory") }}</h5>
          <Card style="box-shadow: none !important" class="rounded-0">
            <template #title> </template>
            <template #content>
              <div class="row">
                <div class="col">
                  <h6 class="fw-bold">{{ $t("dashboard.total_device") }}</h6>
                  <h3 class="mb-0 text-dark">{{ totalDevice || 0 }}</h3>
                </div>
                <div class="col">
                  <h6 class="fw-bold">{{ $t("dashboard.ready") }}</h6>
                  <h3 class="mb-0 text-primary">{{ ready || 0 }}</h3>
                </div>
                <div class="col">
                  <h6 class="fw-bold">{{ $t("dashboard.not_ready") }}</h6>
                  <h3 class="mb-0 text-danger">{{ notReady || 0 }}</h3>
                </div>
                <div class="col">
                  <Divider layout="vertical" />
                </div>
                <div class="col">
                  <h6 class="fw-bold no-padding">{{ $t("dashboard.in_use") }}</h6>
                  <h3 class="mb-0 text-success">{{ borrow || 0 }}</h3>
                </div>
                <div class="col">
                  <h6 class="fw-bold no-padding">{{ $t("dashboard.avaliable") }}</h6>
                  <h3 class="mb-0" style="color: #3b82f6">{{ returned || 0 }}</h3>
                </div>
                <div class="col">
                  <h6 class="fw-bold">{{ $t("dashboard.requiring_return") }}</h6>
                  <h3 class="mb-0 text-warning">{{ withDueDate || 0 }}</h3>
                </div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-12 col-sm-12 pe-0" v-if="device.isMobile.value">
          <h5 class="fw-bold">| {{ $t("dashboard.inventory") }}</h5>
          <Card style="box-shadow: none !important" class="rounded-0">
            <template #title> </template>
            <template #content>
              <div class="row">
                <div class="col-4">
                  <h6 class="fw-bold">{{ $t("dashboard.total_device") }}</h6>
                  <h3 class="mb-0 text-dark">{{ totalDevice || 0 }}</h3>
                </div>
                <div class="col-4">
                  <h6 class="fw-bold">{{ $t("dashboard.ready") }}</h6>
                  <h3 class="mb-0 text-primary">{{ ready || 0 }}</h3>
                </div>
                <div class="col-4">
                  <h6 class="fw-bold">{{ $t("dashboard.not_ready") }}</h6>
                  <h3 class="mb-0 text-danger">{{ notReady || 0 }}</h3>
                </div>
                <hr class="mt-2 mb-2" />
                <div class="col-4">
                  <h6 class="fw-bold no-padding">{{ $t("dashboard.in_use") }}</h6>
                  <h3 class="mb-0 text-success">{{ borrow || 0 }}</h3>
                </div>
                <div class="col-4">
                  <h6 class="fw-bold no-padding">{{ $t("dashboard.avaliable") }}</h6>
                  <h3 class="mb-0" style="color: #3b82f6">{{ returned || 0 }}</h3>
                </div>
                <div class="col-4">
                  <h6 class="fw-bold">{{ $t("dashboard.requiring_return") }}</h6>
                  <h3 class="mb-0 text-warning">{{ withDueDate || 0 }}</h3>
                </div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-7 col-md-7 mt-3 pe-0" v-if="!device.isMobile.value">
          <Card class="h-40rem rounded-0">
            <template #title>
              <h6 class="fw-bold">
                {{
                  `${$t("dashboard.device_by")} ${$t("dashboard.type")} ${$t("asset.category")} ${$t("asset.brand")} ${$t("asset.model")} , ${$t(
                    "dashboard.readline_status"
                  )}`
                }}
              </h6>
            </template>
            <template #content>
              <div class="col">
                <MyDataTable
                  ref="dataTableDeviceRef"
                  hidden-header
                  hidden-view-button
                  hidden-delete-button
                  hidden-add-button
                  hidden-edit-button
                  :search-function="search"
                  @on:select="onRowSelect"
                >
                  <Column field="group_name" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickAssetType()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': !hiddenCategory,
                            'pi pi-plus pa-span': hiddenCategory,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("dashboard.type") }} </span>
                    </template>
                  </Column>
                  <Column field="category_name" :hidden="hiddenCategory" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickCategory()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': !hiddenBrand,
                            'pi pi-plus pa-span': hiddenBrand,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("asset.category") }} </span>
                    </template>
                  </Column>
                  <Column field="brand" :hidden="hiddenBrand" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickBrand()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': iconBrand === true,
                            'pi pi-plus pa-span': iconBrand === false,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("asset.brand") }} </span>
                    </template>
                  </Column>
                  <Column :header="$t('asset.model')" field="model" :hidden="hiddenModel" body-class="text-wrap"> </Column>
                  <Column :header="$t('dashboard.ready')" field="ready"> </Column>
                  <Column :header="$t('dashboard.not_ready')" field="not_ready"> </Column>
                </MyDataTable>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-12 mt-3 pe-0" v-if="device.isMobile.value">
          <Card class="h-40rem rounded-0">
            <template #title>
              <h6 class="fw-bold">
                {{
                  `${$t("dashboard.device_by")} ${$t("dashboard.type")} ${$t("asset.category")} ${$t("asset.brand")} ${$t("asset.model")} , ${$t(
                    "dashboard.readline_status"
                  )}`
                }}
              </h6>
            </template>
            <template #content>
              <div class="col">
                <MyDataTable
                  ref="dataTableDeviceRef"
                  hidden-header
                  hidden-view-button
                  hidden-delete-button
                  hidden-add-button
                  hidden-edit-button
                  :search-function="search"
                  @on:select="onRowSelect"
                >
                  <Column field="group_name" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickAssetType()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': !hiddenCategory,
                            'pi pi-plus pa-span': hiddenCategory,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("dashboard.type") }} </span>
                    </template>
                  </Column>
                  <Column field="category_name" :hidden="hiddenCategory" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickCategory()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': !hiddenBrand,
                            'pi pi-plus pa-span': hiddenBrand,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("asset.category") }} </span>
                    </template>
                  </Column>
                  <Column field="brand" :hidden="hiddenBrand" body-class="text-wrap">
                    <template #header>
                      <button class="p-panel-header-icon" @click="onClickBrand()">
                        <span
                          :class="{
                            'pi pi-minus pa-span': iconBrand === true,
                            'pi pi-plus pa-span': iconBrand === false,
                          }"
                        >
                        </span>
                      </button>
                      <span> &nbsp; {{ $t("asset.brand") }} </span>
                    </template>
                  </Column>
                  <Column :header="$t('asset.model')" field="model" :hidden="hiddenModel" body-class="text-wrap"> </Column>
                  <Column :header="$t('dashboard.ready')" field="ready"> </Column>
                  <Column :header="$t('dashboard.not_ready')" field="not_ready"> </Column>
                </MyDataTable>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-5 col-md-5 mt-3 pe-0" v-if="!device.isMobile.value">
          <Card class="rounded-0">
            <template #title>
              <h6 class="fw-bold">{{ $t("dashboard.untilization") }}</h6>
            </template>
            <template #content>
              <div class="row" style="">
                <!-- <div class="col-4 mt-4">
                  <p class="justify-content-center">
                    {{ formValueDashboard.group_name == "All" || formValueDashboard.group_name == null ? "All" : formValueDashboard.group_name }}
                  </p>
                </div> -->
                <div class="col-12">
                  <Chart type="bar" :data="chartDataUtilization" style="height: 250px" :options="chartOptionsUtil" />
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-1"></div>
                <div class="col-12 col-md-3 d-inline-flex align-items-center">
                  <span class="p-badge p-component p-badge-success min-h"> </span>
                  <p class="mt-3">&nbsp; {{ $t("dashboard.in_use") }}</p>
                </div>
                <div class="col-12 col-md-3 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-success p-badge-no-gutter min-h" style="background-color: #3b82f6"> </span>
                  <p class="mt-3">&nbsp; {{ $t("dashboard.avaliable") }}</p>
                </div>
                <div class="col-12 col-md-4 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-warning min-h"> </span>
                  <p class="mt-3">&nbsp; {{ $t("dashboard.requiring_return") }}</p>
                </div>
                <div class="col-12 col-md-1"></div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-12 mt-3 pe-0" v-if="device.isMobile.value">
          <Card class="rounded-0">
            <template #title>
              <h6 class="fw-bold">{{ $t("dashboard.untilization") }}</h6>
            </template>
            <template #content>
              <div class="row">
                <Chart :data="chartDataUtilization" :options="chartOptionsUtil" style="height: 250px" />
              </div>
              <div class="row">
                <div class="col-12 d-inline-flex align-items-center">
                  <span class="p-badge p-component p-badge-success min-h"> </span>
                  <p class="mt-3">&nbsp; {{ $t("dashboard.in_use") }} ({{ borrow || 0 }})</p>
                </div>
                <div class="col-12 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-success p-badge-no-gutter min-h" style="background-color: #3b82f6"> </span>
                  <p class="mt-3">{{ $t("dashboard.avaliable") }} ({{ returned || 0 }})</p>
                </div>
                <div class="col-12 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-warning min-h"> </span>
                  <p class="mt-3">&nbsp; {{ $t("dashboard.requiring_return") }} ({{ withDueDate || 0 }})</p>
                </div>
                <div class="col-12 col-md-1"></div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-7 col-md-7 mt-3 pe-0" v-if="!device.isMobile.value">
          <Card class="rounded-0">
            <template #title>
              <h6 class="fw-bold">
                {{ `${$t("dashboard.device.location")} ${$t("dashboard.util.status")}` }}
              </h6>
            </template>
            <template #content>
              <div class="col">
                <MyDataTable
                  ref="dataTableLocationRef"
                  hidden-header
                  hidden-view-button
                  hidden-delete-button
                  hidden-add-button
                  hidden-edit-button
                  :search-function="searchLocation"
                  @on:select="onRowSelectLocation"
                >
                  <Column field="department_name" body-class="text-wrap">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.department") }} </span>
                    </template>
                  </Column>
                  <Column field="building_name">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.building") }} </span>
                    </template>
                  </Column>
                  <Column field="floor">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.floor") }} </span>
                    </template>
                  </Column>
                  <Column field="room">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.room") }} </span>
                    </template>
                  </Column>
                  <Column
                    :header="$t('dashboard.device')"
                    field="asset_name"
                    body-style="max-width: 150px;overflow: hidden;text-overflow: ellipsis;"
                  ></Column>
                  <Column header="" field="in_use">
                    <template #header>
                      <span class="p-badge p-component p-badge-success min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="available">
                    <template #header>
                      <span class="p-badge p-component p-badge-primary min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="requiring_return">
                    <template #header>
                      <span class="p-badge p-component p-badge-warning min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="not_ready">
                    <template #header>
                      <span class="p-badge p-component p-badge-danger min-h"> </span>
                    </template>
                  </Column>
                </MyDataTable>
              </div>
              <div class="row">
                <div class="col-12 col-md-1 d-inline-flex gap-3 align-items-center"></div>
                <div class="col-12 col-md-2 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-success min-h"> </span>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.in_use") }}</p>
                </div>
                <div class="col-12 col-md-3 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-primary p-badge-no-gutter min-h"> </span>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.avaliable") }}</p>
                </div>
                <div class="col-12 col-md-3 d-inline-flex align-items-center">
                  <!-- <span class="p-badge p-component" style="background-color: #e9ecef"> </span> -->
                  <Badge value="" class="min-h p-badge-warning"></Badge>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.requiring_return") }}</p>
                </div>
                <div class="col-12 col-md-2 d-inline-flex align-items-center">
                  <Badge value="" class="min-h p-badge-danger"></Badge>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.not_ready") }}</p>
                </div>
                <div class="col-12 col-md-1 d-inline-flex gap-3 align-items-center"></div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-12 mt-3 pe-0" v-if="device.isMobile.value">
          <Card class="rounded-0">
            <template #title>
              <h6 class="fw-bold">{{ `${$t("dashboard.device.location")} ${$t("dashboard.util.status")}` }}</h6>
            </template>
            <template #content>
              <div class="col">
                <MyDataTable
                  ref="dataTableLocationRef"
                  hidden-header
                  hidden-view-button
                  hidden-delete-button
                  hidden-add-button
                  hidden-edit-button
                  :search-function="searchLocation"
                  :initial-pagination="stateDt.pagination?.value"
                  @on:select="onRowSelectLocation"
                >
                  <Column field="department_name" body-class="text-wrap">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp;{{ $t("asset.department") }} </span>
                    </template>
                  </Column>
                  <Column field="building_name">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.building") }} </span>
                    </template>
                  </Column>
                  <Column field="floor" body-class="text-wrap">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.floor") }} </span>
                    </template>
                  </Column>
                  <Column field="room" body-class="text-wrap">
                    <template #header>
                      <!-- <button class="p-panel-header-icon">
                        <span class="pi pi-minus pa-span"></span>
                      </button> -->
                      <span> &nbsp; {{ $t("asset.room") }} </span>
                    </template>
                  </Column>
                  <Column :header="$t('dashboard.device')" field="asset_name" body-class="text-wrap"> </Column>
                  <Column header="" field="in_use">
                    <template #header>
                      <span class="p-badge p-component p-badge-success min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="available">
                    <template #header>
                      <span class="p-badge p-component p-badge-primary min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="requiring_return">
                    <template #header>
                      <span class="p-badge p-component p-badge-warning min-h"> </span>
                    </template>
                  </Column>
                  <Column header="" field="not_ready">
                    <template #header>
                      <span class="p-badge p-component p-badge-danger min-h"> </span>
                    </template>
                  </Column>
                </MyDataTable>
              </div>
              <div class="row">
                <div class="col-6 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-success min-h"> </span>
                  <p class="mt-3">{{ $t("dashboard.in_use") }}</p>
                </div>
                <div class="col-6 d-inline-flex gap-3 align-items-center">
                  <span class="p-badge p-component p-badge-primary p-badge-no-gutter min-h"> </span>
                  <p class="mt-3">{{ $t("dashboard.avaliable") }}</p>
                </div>
                <div class="col-6 d-inline-flex align-items-center">
                  <!-- <span class="p-badge p-component" style="background-color: #e9ecef"> </span> -->
                  <Badge value="" class="min-h p-badge-warning"></Badge>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.requiring_return") }}</p>
                </div>
                <div class="col-6 d-inline-flex align-items-center">
                  <Badge value="" class="min-h p-badge-danger"></Badge>
                  <p class="mt-3">&nbsp;{{ $t("dashboard.not_ready") }}</p>
                </div>
              </div>
            </template>
          </Card>
        </div>

        <div class="col-5 col-md-5 mt-3" v-if="!device.isMobile.value">
          <h5 class="fw-bold">| {{ $t("dashboard.alert.overview") }}</h5>
          <div class="row">
            <div class="col-md-6 col-sm-12 pe-0">
              <Card class="rounded-0" style="height: 120px">
                <template #content>
                  <div class="row">
                    <div class="col-md-4 col-sm-12">
                      <Knob v-model="valueExpireWarranty" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-md-8 col-sm-12">
                      <p class="customline">{{ $t("dashboard.device.expire") }}</p>
                      <Button type="button" @click="onClickExpire" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 pe-0">
              <Card class="rounded-0" style="height: 120px">
                <template #content>
                  <div class="row">
                    <div class="col-md-4 col-sm-12">
                      <Knob v-model="valueRequiringReturn" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-md-8 col-sm-12 customline">
                      <p class="customline">{{ $t("dashboard.device.req_return") }}</p>
                      <Button type="button" @click="onClickReturn" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0" style="height: 120px">
                <template #content>
                  <div class="row">
                    <div class="col-md-4 col-sm-12">
                      <Knob v-model="valueRequiringPm" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-md-8 col-sm-12 customline">
                      <p class="customline">{{ $t("dashboard.device.req_pm") }}</p>
                      <Button type="button" @click="onClickPM" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0" style="height: 120px">
                <template #content>
                  <div class="row">
                    <div class="col-md-4 col-sm-12">
                      <Knob v-model="valueRequiringCalibration" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-md-8 col-sm-12 customline">
                      <p class="customline">{{ $t("dashboard.device.req_cal") }}</p>
                      <Button type="button" @click="onClickCalibration" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0" style="height: 120px">
                <template #content>
                  <div class="row">
                    <div class="col-md-4 col-sm-12">
                      <Knob v-model="valueCalUnderRepair" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-md-8 col-sm-12 customline">
                      <p class="customline">{{ $t("dashboard.device.under_repair") }}</p>
                      <Button type="button" @click="onClickRepair" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </div>

        <div class="col-12 mt-3" v-if="device.isMobile.value">
          <h5 class="fw-bold">| {{ $t("dashboard.alert.overview") }}</h5>
          <div class="row">
            <div class="col-md-6 col-sm-12 pe-0">
              <Card class="rounded-0">
                <template #content>
                  <div class="row">
                    <div class="col-6">
                      <Knob v-model="valueExpireWarranty" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-6">
                      <p>{{ $t("dashboard.device.expire") }}</p>
                      <Button type="button" @click="onClickExpire" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0">
                <template #content>
                  <div class="row">
                    <div class="col-6">
                      <Knob v-model="valueRequiringReturn" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-6">
                      <p>{{ $t("dashboard.device.req_return") }}</p>
                      <Button type="button" @click="onClickReturn" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0">
                <template #content>
                  <div class="row">
                    <div class="col-6">
                      <Knob v-model="valueRequiringPm" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-6">
                      <p>{{ $t("dashboard.device.req_pm") }}</p>
                      <Button type="button" @click="onClickPM" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0">
                <template #content>
                  <div class="row">
                    <div class="col-6">
                      <Knob v-model="valueRequiringCalibration" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-6">
                      <p>{{ $t("dashboard.device.req_cal") }}</p>
                      <Button type="button" @click="onClickCalibration" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
            <div class="col-md-6 col-sm-12 mt-2 pe-0">
              <Card class="rounded-0">
                <template #content>
                  <div class="row">
                    <div class="col-6">
                      <Knob v-model="valueCalUnderRepair" :size="60" valueTemplate="{value}%" style="pointer-events: none" />
                    </div>
                    <div class="col-6">
                      <p>{{ $t("dashboard.device.under_repair") }}</p>
                      <Button type="button" @click="onClickRepair" style="float: right" :label="$t('dashboard.view_all')" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </div>

        <Dialog :header="$t('dashboard.device.expire')" v-model:visible="expire_visible" modal class="" width="auto" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchExpireWarranty"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog :header="$t('dashboard.device.req_return')" v-model:visible="return_visible" modal class="" width="auto" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchRequiring"
              @on:select="onRowSelectLocationByDevice"
              class="col-4"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog :header="$t('dashboard.device.req_pm')" v-model:visible="pm_visible" modal class="" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchPM"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog :header="$t('dashboard.device.req_cal')" v-model:visible="calibration_visible" modal class="" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchCalibration"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog :header="$t('dashboard.device.under_repair')" v-model:visible="repair_visible" modal class="" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchRepair"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog :header="$t('dashboard.device.detail_by_type')" v-model:visible="devicetype_visible" modal class="" style="display: grid">
          <div class="row">
            <MyDataTable
              ref="dataTableAllDevRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchAllDevive"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.asset_name')" field="group_name"> </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
              <Column :header="$t('dashboard.ready')" field="ready"> </Column>
              <Column :header="$t('dashboard.not_ready')" field="not_ready"> </Column>
            </MyDataTable>
          </div>
        </Dialog>

        <Dialog
          :header="$t('dashboard.device.detail_by_type')"
          v-model:visible="devicetype_location_visible"
          modal
          class=""
          style="display: inline-grid"
        >
          <!-- href="/serviceportal/assets/view/eyJpZCI6ImMwZjUxOTg5LTkwNGYtNDk0ZC05ZDIzLWEwYzIxZjI2YmI1MyJ9" -->
          <div class="row">
            <MyDataTable
              ref="dataTableAlllocationRef"
              hidden-header
              hidden-view-button
              hidden-delete-button
              hidden-add-button
              hidden-edit-button
              :hidePaging="true"
              :search-function="searchAllLocationByDevive"
              @on:select="onRowSelectLocationByDevice"
            >
              <Column :header="$t('general.no')" field="rows"> </Column>
              <Column :header="$t('general.serial')" field="serial_no">
                <template #body="slotProps">
                  <a @click="gotoAsset(slotProps.data.uuid)" v-text="slotProps.data.serial_no" />
                </template>
              </Column>
              <Column :header="$t('asset.brand')" field="brand"> </Column>
              <Column :header="$t('asset.model')" field="model"> </Column>
              <Column :header="$t('asset.asset_name')" field="asset_name"> </Column>
              <Column header="" field="in_use">
                <template #header>
                  <span class="p-badge p-component p-badge-success min-h"> </span>
                </template>
              </Column>
              <Column header="" field="available">
                <template #header>
                  <span class="p-badge p-component p-badge-primary min-h"> </span>
                </template>
              </Column>
              <Column header="" field="requiring_return">
                <template #header>
                  <span class="p-badge p-component p-badge-warning min-h"> </span>
                </template>
              </Column>
              <Column header="" field="not_ready">
                <template #header>
                  <span class="p-badge p-component p-badge-danger min-h"> </span>
                </template>
              </Column>
            </MyDataTable>
          </div>
        </Dialog>
      </div>
    </div>
  </NHealthDashboardPage>
</template>
<script setup lang="ts">
import NHealthDashboardPage from "@/components/layout/NHealthDashboardPage.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import { ref } from "vue";
import { useAssetService } from "@/services/asset.service";
import { GetOverviewReq, GetOverviewSearchReq } from "@/services/model/dashboard.model";
import { useBuildingService } from "@/services/building.service";
import { useDepartmentService } from "@/services/department.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { useDashboardService } from "@/services/dashboard.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useDevice } from "@/stores/device.store";
import { useStateDataTable } from "@/stores/datatable.store";
import { AxiosError, AxiosResponse } from "axios";
import { dynamicOriginUrl } from "@/services/httpServices";
import { encode } from "js-base64";
import { useRouter } from "vue-router";

const toast = toastMsg();
const router = useRouter();
const stateDt = useStateDataTable("location-device");
const device = useDevice();
const dataOptionService = useDataOptionService();
const dashboardService = useDashboardService();
const assetService = useAssetService();
const departmentService = useDepartmentService();
const buildingService = useBuildingService();
const brandService = useBrandService();
const modelService = useModelService();
const notification = useNotification();
const formValue = ref<GetOverviewReq>({});
const formValueDashboard = ref<GetOverviewSearchReq>({});
const buildingOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const floorOption = ref<Option[]>([]);
const reserveSubDepartmentOption = ref<Option[]>([]);
const dataTableDeviceRef = ref<typeof MyDataTable | null>(null);
const dataTableLocationRef = ref<typeof MyDataTable | null>(null);
const dataTableAllDevRef = ref<typeof MyDataTable | null>(null);

const criteriaValue = ref<GetOverviewSearchReq>({});
const chartOptions = ref();
const value = ref(0);
const valueRequiringCalibration = ref(0);
const valueRequiringPm = ref(0);
const valueRequiringReturn = ref(0);
const valueCalUnderRepair = ref(0);
const valueExpireWarranty = ref(0);
const chartDataUtilization = ref();
const chartOptionsUtil = ref();
const notReady = ref();
const ready = ref();
const totalDevice = ref();
const returned = ref();
const borrow = ref();
const withDueDate = ref();
const expire_visible = ref(false);
const return_visible = ref(false);
const pm_visible = ref(false);
const calibration_visible = ref(false);
const repair_visible = ref(false);
const devicetype_visible = ref(false);
const devicetype_location_visible = ref(false);
const showSearch = ref(false);
const hiddenAssetType = ref(false);
const hiddenCategory = ref(false);
const hiddenBrand = ref(false);
const hiddenModel = ref(false);
const iconBrand = ref(true);
const usesage_devices = ref();

const hidden_model = ref();
const hidden_brand = ref();
const hidden_group_name = ref();
const hidden_category = ref();
const hidden_sub_dept_name = ref();
const hidden_asset_name = ref();
const hidden_building_name = ref();
const hidden_floor = ref();
const hidden_room = ref();

const hidden_model_id = ref();
const hidden_brand_id = ref();
const hidden_category_id = ref();
const hidden_asset_type_id = ref();
const hidden_department_id = ref();

const rte = dynamicOriginUrl();
function onClickAssetType() {
  if (hiddenAssetType.value) {
    hiddenAssetType.value = false;
    hiddenCategory.value = true;
    hiddenBrand.value = true;
    hiddenModel.value = true;
    iconBrand.value = false;
  } else {
    hiddenAssetType.value = true;
    hiddenCategory.value = false;
  }

  dataTableDeviceRef.value?.search();
}
function onClickCategory() {
  hiddenBrand.value = !hiddenBrand.value;
  if (hiddenCategory.value) {
    hiddenCategory.value = true;
  } else {
    hiddenCategory.value = false;
    iconBrand.value = false;
  }
  if (hiddenBrand.value) {
    hiddenModel.value = true;
  } else {
    hiddenModel.value = true;
  }
  dataTableDeviceRef.value?.search();
}
function onClickBrand() {
  if (hiddenBrand.value) {
    hiddenBrand.value = false;
    hiddenModel.value = true;
  } else {
    hiddenBrand.value = false;
    hiddenModel.value = false;
  }
  if (iconBrand.value) {
    iconBrand.value = false;
    hiddenModel.value = true;
  } else {
    iconBrand.value = true;
  }

  dataTableDeviceRef.value?.search();
}

const cacheSearchOverview = ref<any[] | null>(null);

async function search(criteria: any) {
  if (cacheSearchOverview.value === null) {
    let criteriaReq: GetOverviewSearchReq = {
      asset_type_id:
        formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
          ? undefined
          : formValueDashboard.value.asset_type_id,
      category_id:
        formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
          ? undefined
          : formValueDashboard.value.category_id,
      model_id:
        formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
      brand_id:
        formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
      department_id:
        formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
          ? undefined
          : formValueDashboard.value.department_id,
    };
    cacheSearchOverview.value = (await dashboardService.getAssetDevice(criteriaReq)).data.data;
  }

  const fields: string[] = ["group_name"];
  if (!hiddenCategory.value) fields.push("category_name");
  if (!hiddenBrand.value) fields.push("brand");
  if (!hiddenModel.value) fields.push("model");

  if (!(formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null)) fields.push("department_id");
  if (!(formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null)) fields.push("asset_type_id");
  if (!(formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null)) fields.push("brand_id");
  if (!(formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null)) fields.push("category_id");
  if (!(formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null)) fields.push("model_id");

  // collect group
  const groups: { [key: string]: { not_ready: number; ready: number } } = {};

  for (const item of cacheSearchOverview.value!) {
    const group: Record<string, any> = {};
    for (const field of fields) {
      group[field] = item[field];
    }
    const key = JSON.stringify(group);
    let groupValue: { not_ready: number; ready: number } = { not_ready: 0, ready: 0 };
    if (groups[key]) {
      groupValue = groups[key];
    }

    groupValue.not_ready += item.not_ready;
    groupValue.ready += item.ready;

    groups[key] = groupValue;
  }

  const final: any[] = [];
  for (const key in groups) {
    const value = groups[key];
    final.push({ ...JSON.parse(key), ...value, uuid: key });
  }
  return {
    data: final,
  } as any;
}

function gotoAsset(uuid: string) {
  if (uuid == null || uuid == undefined) {
    toast.warning("Can't go to Asset Page!");
  } else {
    void router.push({
      name: "lessor-asset-management-form",
      params: {
        mode: "view",
        param: encode(
          JSON.stringify({
            id: uuid,
          })
        ),
      },
    });
  }
}

async function onRowSelect(e) {
  devicetype_visible.value = true;
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id: e.data.asset_type_id == "All" || e.data.asset_type_id == null ? undefined : e.data.asset_type_id,
    category_id: e.data.category_id == "All" || e.data.category_id == null ? undefined : e.data.category_id,
    model_id: e.data.model_id == "All" || e.data.model_id == null ? undefined : e.data.model_id,
    brand_id: e.data.brand_id == "All" || e.data.brand_id == null ? undefined : e.data.brand_id,
    department_id: e.data.department_id == "All" || e.data.department_id == null ? undefined : e.data.department_id,
  };
  hidden_model.value = e.data.model;
  hidden_brand.value = e.data.brand;
  hidden_group_name.value = e.data.group_name;
  hidden_category.value = e.data.category_name;

  hidden_model_id.value = e.data.model_id;
  hidden_brand_id.value = e.data.brand_id;
  hidden_category_id.value = e.data.category_id;
  hidden_asset_type_id.value = e.data.asset_type_id;
  hidden_department_id.value = e.data.department_id;
  //await searchAllDevive(criteriaReq);
}
async function onRowSelectLocation(e) {
  devicetype_location_visible.value = true;
  hidden_asset_name.value = e.data.asset_name;
  hidden_sub_dept_name.value = e.data.sub_department_name;
  hidden_department_id.value = e.data.department_id;
  hidden_category_id.value = e.data.category_id;
  hidden_building_name.value = e.data.building_name;
  hidden_floor.value = e.data.floor;
  hidden_room.value = e.data.room;
}

async function searchLocation(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    ...criteria,
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceLocation(criteriaReq);
  return response.data.data;
}

async function searchExpireWarranty(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceExpireWarrantyDetail(criteriaReq);
  return response.data;
}

async function searchRequiring(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceRequiringDetail(criteriaReq);
  return response.data;
}

async function searchPM(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceRequiringPmDetail(criteriaReq);
  return response.data;
}

async function searchCalibration(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceRequiringCalibrationDetail(criteriaReq);
  return response.data;
}

async function searchRepair(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  const response = await dashboardService.getAssetDeviceCalunderRepairDetail(criteriaReq);
  return response.data;
}

async function searchAllDevive(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    ...criteria,
    category_name: hidden_category.value || undefined,
    model: hidden_model.value || undefined,
    brand: hidden_brand.value || undefined,
    group_name: hidden_group_name.value || undefined,
    category_id: hidden_category_id.value || undefined,
    model_id: hidden_model_id.value || undefined,
    brand_id: hidden_brand_id.value || undefined,
    asset_type_id: hidden_asset_type_id.value || undefined,
    department_id: hidden_department_id.value || undefined,
  };
  const response = await dashboardService.getALlAssetDeviceByCriteria(criteriaReq);
  return response.data;
}

async function searchAllLocationByDevive(criteria: any) {
  let criteriaReq: GetOverviewSearchReq = {
    ...criteria,
    sub_department_name: hidden_sub_dept_name.value || undefined,
    category_name: hidden_asset_name.value || undefined,
    department_id: hidden_department_id.value || undefined,
    category_id: hidden_category_id.value || undefined,
    building_name: hidden_building_name.value || undefined,
    floor: hidden_floor.value || undefined,
    room: hidden_room.value || undefined,
  };

  const response = await dashboardService.getALlAssetDeviceLocationByCriteria(criteriaReq);
  return response.data;
}

async function onLoad() {
  try {
    const [
      departmentOptionRes,
      buildingOptionRes,
      assetTypeRes,
      categoryRes,
      brandOptionRes,
      modelOptionRes,
      floorOptionsRes,
      reserveDepartmentOptionRes,
    ] = await Promise.all([
      departmentService.getOption(),
      buildingService.getOption(),
      dataOptionService.getAssetTypeDashboard(),
      dataOptionService.getAssetCategoryDashboard(),
      dataOptionService.getBrandDashboard(),
      dataOptionService.getModelDashboard(),
      assetService.getFloorOptions(),
      dataOptionService.getDepartmentDashboard(),
    ]);

    buildingOption.value = buildingOptionRes.data.data;
    assetTypeOptions.value = [{ code: "All", name: `All (${assetTypeRes.data.data.length})` }, ...assetTypeRes.data.data];
    categoryOptions.value = [{ code: "All", name: `All (${categoryRes.data.data.length})` }, ...categoryRes.data.data];
    brandOption.value = [{ code: "All", name: `All (${brandOptionRes.data.data.length})` }, ...brandOptionRes.data.data];
    modelOption.value = [{ code: "All", name: `All (${modelOptionRes.data.data.length})` }, ...modelOptionRes.data.data];
    floorOption.value = floorOptionsRes.data.data;
    departmentOption.value = [{ code: "All", name: `All (${departmentOptionRes.data.data.length})` }, ...departmentOptionRes.data.data];
    let criteriaReq: GetOverviewSearchReq = {
      // asset_name: formValueDashboard.value.asset_name || undefined,
      // dept_name: formValueDashboard.value.dept_name || undefined,
      // category_name: formValueDashboard.value.category_name || undefined,
      // model: formValueDashboard.value.model || undefined,
      // brand: formValueDashboard.value.brand || undefined,
      // sub_department_name: formValueDashboard.value.sub_department_name || undefined,
      // group_name: formValueDashboard.value.group_name || undefined,
      asset_type_id: formValueDashboard.value.asset_type_id || undefined,
      category_id: formValueDashboard.value.category_id || undefined,
      model_id: formValueDashboard.value.model_id || undefined,
      brand_id: formValueDashboard.value.brand_id || undefined,
      department_id: formValueDashboard.value.department_id || undefined,
    };
    onLoadPage(criteriaReq);
  } catch (err) {
    notification.error({ error: err });
  }

  chartOptions.value = setChartOptions();
}

function SearchPageALl() {
  showSearch.value = true;
}

async function onLoadPage(riteria: GetOverviewSearchReq) {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }

  let criteriaReq: GetOverviewSearchReq = {
    asset_type_id:
      formValueDashboard.value.asset_type_id == "All" || formValueDashboard.value.asset_type_id == null
        ? undefined
        : formValueDashboard.value.asset_type_id,
    category_id:
      formValueDashboard.value.category_id == "All" || formValueDashboard.value.category_id == null
        ? undefined
        : formValueDashboard.value.category_id,
    model_id: formValueDashboard.value.model_id == "All" || formValueDashboard.value.model_id == null ? undefined : formValueDashboard.value.model_id,
    brand_id: formValueDashboard.value.brand_id == "All" || formValueDashboard.value.brand_id == null ? undefined : formValueDashboard.value.brand_id,
    department_id:
      formValueDashboard.value.department_id == "All" || formValueDashboard.value.department_id == null
        ? undefined
        : formValueDashboard.value.department_id,
  };
  await setOverallSumDevice(criteriaReq);
  await setUseageDetailDevice(criteriaReq);
  await getAssetDeviceRequiring(criteriaReq);
  await getAssetDeviceRequiringPM(criteriaReq);
  await getAssetDeviceRequiringCalibration(criteriaReq);
  await getAssetDeviceCalunderRepair(criteriaReq);
  await getAssetDeviceWithExpireWarrranty(criteriaReq);

  cacheSearchOverview.value = (await dashboardService.getAssetDevice(criteriaReq)).data.data;
  //dataTableExpireRef.value.search();
  //await getAssetDevice(criteriaReq);
  chartDataUtilization.value = setchartDataUtilization();
  chartOptionsUtil.value = setChartOptionsUtil();
}

async function onSearch(criteria: any) {
  onLoadPage(criteria);
  dataTableDeviceRef.value?.search();
  dataTableLocationRef.value?.search();
}

const setchartDataUtilization = () => {
  const documentStyle = getComputedStyle(document.documentElement);
  let label: string[] = [];
  let data_returned: number[] = [];
  let data_borrow: number[] = [];
  let data_with_due_date: number[] = [];
  for (let useage of usesage_devices.value) {
    label.push(useage.group_name);
    data_returned.push(useage.available);
    data_borrow.push(useage.in_use);
    data_with_due_date.push(useage.requiring_return);
  }
  const initialValueRetrun = 0;
  const sumWithInitialReturn = data_returned.reduce((accumulator, currentValue) => accumulator + currentValue, initialValueRetrun);

  const initialValueBorrow = 0;
  const sumWithInitialBorrow = data_borrow.reduce((accumulator, currentValue) => accumulator + currentValue, initialValueBorrow);

  const initialValueWithDueDate = 0;
  const sumWithInitialDueDate = data_with_due_date.reduce((accumulator, currentValue) => accumulator + currentValue, initialValueWithDueDate);
  borrow.value = sumWithInitialBorrow;
  returned.value = sumWithInitialReturn;
  withDueDate.value = sumWithInitialDueDate;
  return {
    labels: label,
    datasets: [
      {
        type: "bar",
        backgroundColor: documentStyle.getPropertyValue("--green-500"),
        data: data_borrow,
        maxBarThickness: 20,
      },
      {
        type: "bar",
        backgroundColor: documentStyle.getPropertyValue("--blue-500"),
        data: data_returned,
        maxBarThickness: 20,
      },
      {
        type: "bar",
        backgroundColor: documentStyle.getPropertyValue("--yellow-500"),
        data: data_with_due_date,
        maxBarThickness: 20,
      },
    ],
  };
};

function onClickExpire() {
  expire_visible.value = true;
}

function onClickReturn() {
  return_visible.value = true;
}

function onClickPM() {
  pm_visible.value = true;
}

function onClickCalibration() {
  calibration_visible.value = true;
}

function onClickRepair() {
  repair_visible.value = true;
}

const getAssetDeviceWithExpireWarrranty = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getAssetDeviceExpireWarranty(criteriaReq);
    let expireWaranty = res?.data?.data || [];
    if (expireWaranty.percent === "NaN") expireWaranty.percent = 0;
    valueExpireWarranty.value = expireWaranty.percent;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

const getAssetDeviceCalunderRepair = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getAssetDeviceCalunderRepair(criteriaReq);
    let calUnderRepair = res?.data?.data || [];
    valueCalUnderRepair.value = calUnderRepair?.percent;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

const getAssetDeviceRequiringCalibration = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getAssetDeviceRequiringCalibration(criteriaReq);
    let requiringCalibration = res?.data?.data || [];
    valueRequiringCalibration.value = requiringCalibration?.percent;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

const getAssetDeviceRequiringPM = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getAssetDeviceRequiringPm(criteriaReq);
    let requiringPm = res?.data?.data || [];
    valueRequiringPm.value = requiringPm?.percent;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

const getAssetDeviceRequiring = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getAssetDeviceRequiring(criteriaReq);
    let requiring = res?.data?.data || [];
    valueRequiringReturn.value = requiring?.percent;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

async function setOverallSumDevice(criteriaReq: any) {
  try {
    let res = await dashboardService.getOverallDevice(criteriaReq);
    let device = res?.data?.data || [];
    notReady.value = device[0]?.not_ready;
    ready.value = device[0]?.ready;
    totalDevice.value = device[0]?.total_device;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
}

const setUseageDetailDevice = async (criteriaReq: any) => {
  try {
    let res = await dashboardService.getUseageDetailDevice(criteriaReq);
    let usesage_device = (usesage_devices.value = res?.data?.data || []);
    borrow.value = usesage_device[0]?.borrow;
    withDueDate.value = usesage_device[0]?.with_due_date;
    returned.value = usesage_device[0]?.returned;
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
    }
  }
};

const getAssetDevice = async (criteriaReq: any) => {
  let res = await dashboardService.getAssetDevice(criteriaReq);
  return res.data;
};

function onRowSelectLocationByDevice(e) {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "view",
      param: encode(
        JSON.stringify({
          id: e.data.uuid,
        })
      ),
    },
  });
}

const setChartOptionsUtil = () => {
  const documentStyle = getComputedStyle(document.documentElement);
  const textColor = documentStyle.getPropertyValue("--text-color");
  const textColorSecondary = documentStyle.getPropertyValue("--text-color-secondary");
  const surfaceBorder = documentStyle.getPropertyValue("--surface-border");

  return {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 0.8,
    plugins: {
      tooltips: {
        mode: "x-axis",
        intersect: false,
      },
      legend: {
        labels: {
          color: textColor,
        },
        display: false,
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: textColorSecondary,
        },
        grid: {
          color: surfaceBorder,
        },
        display: false,
      },
      y: {
        stacked: true,
        ticks: {
          color: textColorSecondary,
        },
        grid: {
          color: surfaceBorder,
          display: false,
        },
      },
    },
  };
};

const setChartOptions = () => {
  const documentStyle = getComputedStyle(document.documentElement);
  const textColor = documentStyle.getPropertyValue("--text-color");
  const textColorSecondary = documentStyle.getPropertyValue("--text-color-secondary");
  const surfaceBorder = documentStyle.getPropertyValue("--surface-border");

  return {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 0.8,
    plugins: {
      legend: {
        labels: {
          fontColor: textColor,
        },
        display: false,
      },
    },
    scales: {
      x: {
        ticks: {
          color: textColorSecondary,
          display: false,
        },
        grid: {
          display: false,
          drawBorder: false,
        },
        display: false,
      },
      //use here
      y: {
        scaleLabel: {
          display: true,
          labelString: "probability",
        },
        ticks: {
          color: textColorSecondary,
          font: {
            size: 10,
          },
        },
        grid: {
          color: surfaceBorder,
        },
        crossAlign: "far",
        position: "left",
        width: 5,
      },
    },
  };
};
</script>
<style scoped lang="scss">
div#overview--dashboard {
  .no-padding {
    padding-right: 2px;
    padding-left: 2px;
  }
  .max-width {
    max-width: 1600px !important;
    background-color: #f8f9fa;
    color: #343a40;
  }
  .min-h {
    min-width: 1rem !important;
    height: 1rem !important;
  }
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
  }
  li.p-dropdown-items {
    font-size: 12px !important;
  }
  .rounded-0 {
    border-radius: 0pc !important;
  }
  .p-panel-header-icon {
    border-radius: 3px !important;
    border: 1px solid;
  }
  .pa-span {
    font-size: 0.75rem !important;
    line-height: 1rem !important;
    font-weight: 100 !important;
  }
  .customline {
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2; /* number of lines to show */
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}
</style>
