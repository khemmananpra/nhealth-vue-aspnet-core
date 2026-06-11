<template>
  <div class="p-dataview-content">
    <div class="row">
      <template v-for="(item, index) of dataList" :key="index">
        <div class="card border-0 shadow-sm mb-3 p-3">
          <div class="">
            <div class="row">
              <div class="col-6">
                <p class="mb-1">{{ $t("order.id") }}</p>
                <p class="fs-6 text-dark">{{ item.order_id }}</p>
              </div>
              <div class="col-6">
                <p class="mb-1">{{ $t("items.in.order") }}</p>
                <p class="fs-6 text-dark">{{ item.total_items }} items</p>
              </div>
              <div class="col-6">
                <p class="mb-1">{{ $t("order.delivery.date") }}</p>
                <p class="fs-6 text-dark" v-format:datetime="item.delivered_date"></p>
              </div>
              <div class="col-6">
                <p class="mb-1">{{ $t("order.last.update") }}</p>
                <p class="fs-6 text-dark" v-format:datetime="item.updated_date"></p>
              </div>
              <div class="col-6">
                <p class="mb-1">{{ $t("general.status") }}</p>
                <product-status :status="item.status" />
              </div>
              <div class="col-6 d-flex align-items-end">
                <div class="" @click.prevent="onClickDetail(item)">
                  <span class="text-primary fw-bold">{{ $t("general.detail") }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
    <template v-if="dataList.length === 0">
      <no-results-found />
    </template>
  </div>

  <div class="row">
    <div class="col-md-6"></div>
    <div class="col-md-6">
      <Paginator
        v-if="paging.totalRecords > 15"
        class="product-paginator d-flex justify-content-end"
        :rows="paging.rows"
        :first="paging.first"
        :totalRecords="paging.totalRecords"
        :pageLinkSize="5"
        template="PrevPageLink PageLinks NextPageLink"
        :currentPageReportTemplate="'{currentPage}'"
        @page="onPage($event)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useDevice } from "@/stores/device.store";
import { useCommonService } from "@/services/common.service";

export default defineComponent({
  name: "MobileTableCard",
  setup: () => ({
    device: useDevice(),
    commonService: useCommonService(),
  }),
  watch: {
    first(newValue) {
      this.paging.first = newValue;
    },
    rows(newValue) {
      this.paging.row = newValue;
    },
  },
  props: {
    ref: String,
    value: {
      type: Array,
      default: null,
    },
    searchFunction: { type: Function, default: undefined },
    seeDetailFunction: { type: Function, default: undefined },
  },
  data() {
    return {
      dataList: [],
      paging: {
        rows: 15,
        first: 1,
        totalRecords: 0,
      },
    };
  },
  mounted() {
    this.search();
  },
  computed: {
    getTotalRecords() {
      if (this.paging.totalRecords) return this.paging.totalRecords;
      //  else return this.dataList ? this.dataList.length : 0;
    },
  },
  methods: {
    onClickDetail(data) {
      this.seeDetailFunction(data);
    },
    onPage(event) {
      this.paging.first = event.first;
      this.paging.rows = event.rows;
      this.$emit("update:first", this.paging.first);
      this.$emit("update:rows", this.paging.rows);
      this.$emit("page", event);
      if (typeof this.searchFunction === "function") {
        let page = event?.page + 1 || 0;
        this.search({ page_index: page, page_size: 15 });
      }
    },
    async search(criteria = {}) {
      try {
        const response = await this.searchFunction(criteria).then((res) => {
          return res;
        });

        this.dataList = response.data;
        this.paging.rows = response.page_size || 15;

        this.paging.totalRecords = response.total_row || 0;
        this.paging.page = response.page_index - 1 || 0;
      } catch (err) {
        console.error(err);
      }
    },
  },
});
</script>
<style>
.product-paginator .p-paginator .p-paginator-current,
.product-paginator .p-paginator .p-paginator-pages .p-paginator-page.p-highlight {
  background-color: #005aa2;
  border: 0 none;
  color: #ffffff;
  min-width: 33px;
  height: 32px;
  margin: 0.143rem;
  padding: 0 0.5rem;
  font-size: 14px;
  border-radius: 8px;
}
.p-paginator .p-paginator-first,
.p-paginator .p-paginator-prev,
.p-paginator .p-paginator-next,
.p-paginator .p-paginator-last {
  background-color: transparent;
  border: 0 none;
  color: #000000;
  min-width: 3rem;
  height: 3rem;
  margin: 0.143rem;
  transition: box-shadow 0.2s;
  border-radius: 50%;
}
.col-half-offset {
  margin-left: 4.166666667%;
}
.product-image {
  max-height: 148px;
  max-width: 148px;
}
.product-box {
  background: #ffffff;
  box-shadow: 0px 0px 8px rgba(22, 89, 255, 0.1);
  border-radius: 8px;
  position: relative;
}
.product-box:hover {
  cursor: pointer;
  box-shadow: 0px 0px 16px rgba(22, 89, 255, 0.25);
}
.product-title {
  flex-grow: 1;
  height: 36px;
  min-height: 1.75rem;

  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 18px;
  /* or 112% */

  letter-spacing: 0.25px;
  color: #000000;
  display: -webkit-box;
  max-width: 176px;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.product-category-title {
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 18px;
  /* or 112% */

  letter-spacing: 0.25px;
  color: #000000;
}
.product-detail-bottom {
  color: #777777;

  font-size: 12px;
  font-weight: 400;
  line-height: 21px;
  letter-spacing: 0.5px;
  text-align: left;
}

.text-price {
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.p-tag .pi {
  font-size: 12px;
}
</style>
