<template>
  <div class="row">
    <div class="col-md-8">
      <slot name="searchTag"></slot>
      <p v-if="Object.keys(searchKeyword).length > 0" class="mt-3 text-muted">Total Results: {{ paging.totalRecords }} products</p>
    </div>
    <div class="col-md-4">
      <Paginator
        v-if="dataList.length > 0"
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
  <!-- <template :ref="refId"> </template> -->
  <div class="p-dataview-content">
    <div class="row row-cols-5">
      <template v-for="(item, index) of dataList" :key="index">
        <div class="my-2" :class="{ col: !device.isMobile.value, 'col-6': device.isMobile.value }">
          <router-link :to="{ name: 'product-detail', params: { uuid: item.uuid } }">
            <div class="product-box h-100">
              <div class="p-2 surface-border surface-card rounded-3 position-relative">
                <div style="height: 154px" class="mb-2">
                  <!-- product-image -->
                  <!-- style="max-height: 148px; max-width: 158px" max-height: 148px; -->
                  <div class="d-flex justify-content-center gap-3 py-2" style="max-width: 100%; width: 174px; max-height: 174px">
                    <img
                      class="w-100 mb-4"
                      :src="item.product_image_src"
                      :alt="item.product_name"
                      style="max-width: 148px; width: 100%; height: auto"
                    />
                  </div>
                </div>
                <div class="product-title mb-2" :title="item.product_name">
                  <p class="text-uppercase text-dark">
                    {{ item.product_name }}
                  </p>
                </div>
                <div class="product-detail-bottom">
                  <p class="mb-1 d-flex align-items-center" style="height: 36px; min-height: 1.75rem">
                    <span class="material-symbols-outlined me-1"> storefront </span>
                    <span
                      style="
                        letter-spacing: 0.25px;
                        display: -webkit-box;
                        max-width: 176px;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                        text-overflow: ellipsis;
                      "
                    >
                      {{ item.merchant.merchant_name }}</span
                    >
                  </p>
                  <p class="text-grey text-uppercase mb-1" style="line-height: 20px">
                    {{ item.brand.brand_name_en }}
                  </p>
                  <p class="text-primary mb-1">
                    <span v-if="item.is_daily_rental == 'Y'"
                      ><span class="fw-bold text-price">฿{{ item.price_day }}</span>
                      <span class="text-small" v-if="item.sales_type == 'rent'">/ Day</span></span
                    >
                  </p>
                  <p class="text-primary mb-1">
                    <span v-if="item.is_monthly_rental != 'N'"
                      ><span class="fw-bold text-price">฿{{ item.price }}</span>
                      <span class="text-small" v-if="item.sales_type == 'rent'">/ Month</span></span
                    >
                  </p>
                  <p class="text-grey text-capitalize mb-1" style="line-height: 20px">For {{ item.sales_type }}</p>
                </div>
              </div>
            </div>
          </router-link>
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
        v-if="dataList.length > 10"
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
import { getImage } from "@/services";
import { store } from "@/stores";
import { useDevice } from "@/stores/device.store";
import { useCommonService } from "@/services/common.service";

export default defineComponent({
  name: "ProductCardView",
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
    searchKeyword: { type: Object, default: {} },
  },
  data() {
    return {
      dataList: [] as any,
      paging: {
        rows: 20,
        first: 1,
        totalRecords: 0,
      },
    };
  },
  created() {},
  computed: {
    getTotalRecords() {
      if (this.paging.totalRecords) return this.paging.totalRecords;
      //  else return this.dataList ? this.dataList.length : 0;
    },
  },
  methods: {
    onPage(event) {
      this.paging.first = event.first;
      this.paging.rows = event.rows;
      this.$emit("update:first", this.paging.first);
      this.$emit("update:rows", this.paging.rows);
      this.$emit("page", event);
      if (typeof this.searchFunction === "function") {
        let page = event?.page + 1 || 0;
        this.search({ page_index: page, page_size: 20 });
      }
    },
    async onGetImage() {
      for (let product of this.dataList) {
        let img = "../assets/no-image.jpg";
        product.product_image_src = img;
        if (product.product_image) {
          this.commonService
            .getImage(product.product_image)
            .then((res) => {
              img = res;
              product.product_image_src = img;
            })
            .catch((error) => {});
        }
      }
    },
    async search(criteria = {}) {
      // let wrap = { ...criteria, ...this.filter };
      try {
        const response = await this.searchFunction(criteria);

        this.dataList = response.data;
        this.onGetImage();

        this.paging.rows = response.page_size || 20;

        this.paging.totalRecords = response.total_row || 0;
        this.paging.page = response.page_index + 1 || 0;
        this.paging.first = this.paging.rows * response.page_index - 1;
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
  background-color: var(--secondary-color-light-2);
  border: 0 none;
  color: var(--primary-color);
  min-width: 33px;
  height: 32px;
  margin: 0.143rem;
  padding: 0 0.5rem;
  font-size: 14px;
  border-radius: 8px;
  background-color: #ffffff;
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

.grid {
  display: flex;
  flex-wrap: wrap;
  margin-left: -0.5rem;
  margin-right: -0.5rem;
  margin-top: -0.5rem;
}

.grid > .col,
.grid > [class*="col"] {
  box-sizing: border-box;
}

.grid-nogutter {
  margin-left: 0;
  margin-right: 0;
  margin-top: 0;
}

.grid-nogutter > .col,
.grid-nogutter > [class*="col-"] {
  padding: 0;
}
.p-tag .pi {
  font-size: 12px;
}
</style>
