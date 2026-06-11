<template>
  <Panel :header="$t('general.search')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form ref="searchForm" name="main" @reset="reset">
      <div class="col-12">
        <div class="middle-left">
          <form-field :cols="[4, 6]" :label="$t('jobs.field.detail')" class="col-sm-6">
            <Dropdown
              v-model="criteria.file_name"
              :options="detailOptionList"
              optionLabel="name"
              optionValue="code"
              :filter="true"
              :autoFilterFocus="true"
              :placeholder="$t('jobs.field.detail.placeholder')"
              :showClear="true"
            />
          </form-field>
          <form-field :cols="[4, 6]" :label="$t('jobs.field.job_type')" class="col-sm-6">
            <Dropdown
              v-model="criteria.job_type"
              :options="jobTypeOptionList"
              optionLabel="name"
              optionValue="code"
              :filter="true"
              :autoFilterFocus="true"
              :placeholder="$t('jobs.field.job_type.placeholder')"
              :showClear="true"
            />
          </form-field>
        </div>

        <div class="middle-left">
          <form-field :cols="[4, 6]" :label="$t('jobs.field.status')" class="col-sm-6">
            <Dropdown
              v-model="criteria.status"
              :options="statusOptionList"
              optionLabel="name"
              optionValue="code"
              :filter="true"
              :autoFilterFocus="true"
              :placeholder="$t('jobs.field.status.placeholder')"
              :showClear="true"
            />
          </form-field>
        </div>
        <hr class="mt-2" />

        <div class="mt-3 text-end">
          <Button @click="$refs.mdt['search'](criteria)" class="p-button" icon="pi pi-search" :label="this.$t('general.search')" />
          <Button class="p-button-outlined ms-2" type="reset" icon="pi pi-times" :label="this.$t('general.clear')" />
        </div>
      </div>
      <div class="row">
        <div class="col-12"></div>
      </div>
    </form>
  </Panel>

  <Card style="" class="p-table-card">
    <template #header>
      <span class="p-card-title my-3 fw-semibold"> {{ $t("jobs.list") }}</span>
      <div class="my-2">
        <!-- <Button @click="actionPopup('add')" icon="pi pi-plus" label="add" /> -->
        <!-- <Button @click="actionAddEdit()" icon="pi pi-plus" :label="this.$t('general.add')" /> -->
      </div>
    </template>
    <template #content>
      <MyDataTable ref="mdt" :tableFields="tableFields" :searchFunction="getDataList" idDelete="uuid" lang="jobs.table.field" >
				<Column class="text-center">
					<template #header>
						<div class="text-center">
							<strong>{{ $t("asset.field.action") }}</strong>
						</div>
					</template>
					<template #body="slotProps">
						<div class="text-center">
							<Button type="button" icon="pi pi-download" class="p-button-secondary p-button-sm" @click="downloadImage(slotProps.data)" />
						</div>
					</template>
				</Column>
      </MyDataTable>
    </template>
  </Card>
</template>

<script lang="ts">
import { httpService, getDownloadfile } from "@/services";
import { touch, swalMsg } from "@/utils";

export default {
  name: "product-jobs",
  setup: () => {},
  data() {
    return {
      detailOptionList: [],
      jobTypeOptionList: [],
      statusOptionList: [],
      criteria: {} as any,
      collapse: false,
      tableFields: [
        { field: "id" },
        { field: "job_type" },
        { field: "file_name" },
        { field: "status" },
        { field: "total_record" },
        { field: "success" },
        { field: "error" },
        { field: "created_by" },
        { field: "created_date" },
      ],
    };
  },
  beforeMount() {},
  async mounted() {
    this.getDetailOptionList();
    this.getJobTypeOptionList();
    this.getStatusOptionList();
    this.$refs.mdt.search(this.criteria);
  },
  methods: {
    async getDataList(params) {
      this.criteria = { ...this.criteria, ...params };
      return httpService.post("api/Jobs/List", { ...this.criteria });
    },
    reset() {
      this.criteria = {};
      this.$refs.mdt.search();
    },
    // actionAddEdit(action = "add", data: any = {}) {
    //   this.$router.push({ path: `/product/product-jobs/${action}${data?.uuid ? `/${data?.uuid}` : ""}` });
    // },
    async getDetailOptionList() {
      let res = await httpService.get("api/Jobs/DetailOption");
      this.detailOptionList = res.data;
    },
    async getJobTypeOptionList() {
      let res = await httpService.get("api/Jobs/JobTypeOption");
      this.jobTypeOptionList = res.data;
    },
    async getStatusOptionList() {
      let res = await httpService.get("api/Jobs/StatusOption");
      this.statusOptionList = res.data;
    },
    async downloadImage(e) {
      const uuid = e?.uuid;
      getDownloadfile(`api/Products/ExportData/${uuid}`);
    },
    // deleteById(uuid: any) {
    //   this.$confirm.require({
    //     message: "Do you want to delete this record?",
    //     header: "Delete Confirmation",
    //     icon: "pi pi-info-circle",
    //     acceptClass: "p-button-danger",
    //     position: "center",
    //     accept: async () => {
    //       let res = await httpService.delete(`product/jobs/${uuid}`);
    //       if (res.statusCode !== 200) swalMsg.fire({ title: "Delete jobs fail", text: "", icon: "error" });

    //       await swalMsg.fire({ title: "Delete jobs success", text: "", icon: "success" });
    //       this.$refs.mdt.search(this.criteria);
    //     },
    //   });
    // },
  },
};
</script>

<style></style>
