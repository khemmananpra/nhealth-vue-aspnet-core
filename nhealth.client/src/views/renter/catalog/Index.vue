<template>
  <div class="py-5">
    <div class="container-xl">
      <div class="row">
        <div class="col-12">
          <div
            class="card mb-4 border-0 d-flex justify-content-center align-items-center"
            style="background: linear-gradient(94.52deg, var(--primary-color) 0%, var(--secondary-color) 100%); height: 80px"
          >
            <p
              class="text-white mb-0 fw-semibold"
              style="font-size: clamp(16px, 1.6vw, 30px); line-height: 40px; letter-spacing: 0.5px; text-transform: capitalize; color: #ffffff"
            >
              {{ $t("general.welcome.smart.plus") }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row">
        <template v-if="!device.isMobile.value">
          <div class="col-2">
            <template v-if="options.product_sale_type.length > 0">
              <p class="my-2 fw-bold fs-4">{{ $t("product.type") }}</p>
              <hr class="my-3" />
              <div class="mx-2" style="word-wrap: break-word">
                <template v-for="(saleType, i) in options.product_sale_type" :key="i">
                  <p @click="onSearchSaleType(saleType.code)" style="cursor: pointer">{{ saleType.name }}</p>
                </template>
              </div>
            </template>

            <template v-if="network_group.length > 0">
              <p class="my-2 fw-bold fs-4">{{ $t("network_group.network_group") }}</p>
              <hr class="my-3" />
              <div class="mx-2" style="word-wrap: break-word">
                <template v-for="(ng, i) in network_group" :key="i">
                  <p @click="onSearchNetworkGroup(ng.group_name)" style="cursor: pointer">{{ ng.group_name }}</p>
                </template>
              </div>
              <p
                class="text-primary fs-6"
                style="cursor: pointer"
                @click="getShowmore('network_group')"
                v-if="showmore.network_group_total !== network_group.length"
              >
                {{ $t("general.show.more") }}
              </p>
            </template>

            <template v-if="categories.length > 0"> </template>
            <p class="my-2 fw-bold fs-4">{{ $t("product.category") }}</p>
            <hr class="my-3" />
            <div class="mx-2" style="word-wrap: break-word">
              <template v-for="(category, i) in categories" :key="i">
                <p @click="onSearchCategory(category.category_name_en)" style="cursor: pointer">{{ category.category_name_en }}</p>
              </template>
            </div>
            <p
              class="text-primary fs-6"
              style="cursor: pointer"
              @click="getShowmore('category')"
              v-if="showmore.category_total !== categories.length"
            >
              {{ $t("general.show.more") }}
            </p>

            <template v-if="brands.length > 0">
              <p class="my-2 fw-bold fs-4">{{ $t("general.brand") }}</p>
              <hr class="my-3" />
              <div class="mx-2" style="word-wrap: break-word">
                <template v-for="(brand, i) in brands" :key="i">
                  <p @click="onSearchBrand(brand.brand_name_en)" style="cursor: pointer">{{ brand.brand_name_en }}</p>
                </template>
              </div>

              <p class="text-primary fs-6" style="cursor: pointer" v-if="showmore.brand_total !== brands.length" @click="getShowmore('brand')">
                {{ $t("general.show.more") }}
              </p>
            </template>
          </div>
        </template>
        <template v-else>
          <div class="col-12 d-grid gap-2 mb-3">
            <Button class="p-button p-component p-button-outlined fw-bold" @click="mobile_display.category = !mobile_display.category">
              <span class="material-symbols-outlined me-2"> </span>
              {{ $t("product.category") }} & {{ $t("general.brand") }}
            </Button>
          </div>
        </template>

        <div class="col-12 col-md-10">
          <form
            ref="searchForm"
            name="main"
            class="p-2 transition-ease-in-out transition-duration-400 transition-all"
            style="background: #f5f5f5; border-radius: 8px"
          >
            <div class="row">
              <div class="col-md-6"></div>
              <div class="col-md-6 col-12 text-end d-inline-flex align-items-center justify-content-end gap-3">
                <span class="fw-semibold text-dark">{{ $t("general.sort_by") }}:</span>
                <Dropdown
                  v-model="criteria.sort_by"
                  optionLabel="name"
                  optionValue="code"
                  :options="options.sortOptions"
                  :placeholder="`sort`"
                  @change="this.$refs.pdl.search(criteria)"
                  showClear
                  style="width: 50%"
                />
              </div>
            </div>
          </form>
          <product-card-view ref="pdl" :searchFunction="getDataList" :search-keyword="keyword" @page="onChangePage($event)">
            <template #searchTag>
              <div class="d-flex flex-row flex-wrap gap-2 mt-2">
                <template v-for="(key, i) in Object.keys(keyword)" :key="i">
                  <Tag
                    style="background: #ffffff; border: 1px solid #dbdbdb; border-radius: 8px; padding: 6px 12px; gap: 4px; color: #000000"
                    class=""
                    v-if="['product', 'brand', 'category', 'sales_type', 'network_group'].includes(key)"
                  >
                    <span class="material-symbols-outlined" v-if="key === 'product'"> search </span>
                    <span class="material-symbols-outlined" v-if="key === 'category'"> category </span>
                    <span class="material-symbols-outlined" v-if="key === 'brand'"> more </span>
                    <span class="material-symbols-outlined" v-if="key === 'sales_type'"> dashboard </span>
                    <span class="material-symbols-outlined" v-if="key === 'network_group'"> lan </span>
                    <p class="mb-0 text-uppercase" style="line-height: 23px">{{ keyword[key] }}</p>
                    <i class="pi pi-times text-xs" @click="resetSearch(key)" style="cursor: pointer"></i>
                  </Tag>
                </template>
              </div>
            </template>
          </product-card-view>
        </div>
      </div>
    </div>
  </div>
  <Dialog
    id="modalCate"
    v-model:visible="mobile_display.category"
    modal
    header="Category & Brand"
    :style="{ width: '100vw' }"
    position="top"
    class="m-0 full-modal"
  >
    <template #header>
      <div class="w-100 h-100 d-flex align-items-center">
        <h4 class="fw-bold text-white mb-0">{{ $t("product.category") }} & {{ $t("general.brand") }}</h4>
      </div>
    </template>
    <template #default>
      <template v-if="options.product_sale_type.length > 0">
        <p class="my-2 fw-bold fs-4">{{ $t("product.type") }}</p>
        <hr class="my-3" />
        <div class="mx-2" style="word-wrap: break-word">
          <template v-for="(saleType, i) in options.product_sale_type" :key="i">
            <p @click="onSearchSaleType(saleType.code)" style="cursor: pointer">{{ saleType.name }}</p>
          </template>
        </div>
      </template>

      <template v-if="network_group.length > 0">
        <p class="my-2 fw-bold fs-4">{{ $t("network_group.network_group") }}</p>
        <hr class="my-3" />
        <div class="mx-2" style="word-wrap: break-word">
          <template v-for="(ng, i) in network_group" :key="i">
            <p @click="onSearchNetworkGroup(ng.group_name)" style="cursor: pointer">{{ ng.group_name }}</p>
          </template>
        </div>
        <p
          class="text-primary fs-6"
          style="cursor: pointer"
          @click="getShowmore('network_group')"
          v-if="showmore.network_group_total !== network_group.length"
        >
          {{ $t("general.show.more") }}
        </p>
      </template>

      <template v-if="categories.length > 0">
        <p class="my-2 fw-bold fs-4">{{ $t("product.category") }}</p>
        <hr class="my-3" />
        <div class="mx-2" style="word-wrap: break-word">
          <template v-for="(category, i) in categories" :key="i">
            <p @click="onSearchCategory(category.category_name_en)" style="cursor: pointer">{{ category.category_name_en }}</p>
          </template>
        </div>
        <p class="text-primary fs-6" style="cursor: pointer" @click="getShowmore('category')" v-if="showmore.category_total !== categories.length">
          {{ $t("general.show.more") }}
        </p>
      </template>

      <template v-if="brands.length > 0">
        <p class="my-2 fw-bold fs-4">{{ $t("general.brand") }}</p>
        <hr class="my-3" />
        <div class="mx-2" style="word-wrap: break-word">
          <template v-for="(brand, i) in brands" :key="i">
            <p @click="onSearchBrand(brand.brand_name_en)" style="cursor: pointer">{{ brand.brand_name_en }}</p>
          </template>
        </div>

        <p class="text-primary fs-6" style="cursor: pointer" v-if="showmore.brand_total !== brands.length" @click="getShowmore('brand')">
          {{ $t("general.show.more") }}
        </p>
      </template>
    </template>
  </Dialog>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { defineComponent, nextTick } from "vue";
import { useDevice } from "@/stores/device.store";
import { useUserStore } from "@/stores/user.store";
import { useCatalogService } from "@/services/catalog.service";
import { useBrandService } from "@/services/brands.service";
import { useAssetService } from "@/services/asset.service";
import { useDataOptionService } from "@/services/data-options.service";
export default defineComponent({
  name: "renter-entrance",
  setup: () => ({
    device: useDevice(),
    catalogService: useCatalogService(),
    brandService: useBrandService(),
    assetService: useAssetService(),
    dataService: useDataOptionService(),
    userStore: useUserStore(),
  }),
  data() {
    return {
      criteria: { page_index: 1, page_size: 20 } as any,
      options: {
        sortOptions: [] as any,
        product_sale_type: [] as any,
      },
      categories: [] as any,
      brands: [] as any,
      network_group: [] as any,
      keyword: {} as any,
      mobile_display: {
        sort: false,
        category: false,
      },
      showmore: {
        category: 1,
        category_total: 0,
        brand: 1,
        brand_total: 0,
        network_group: 1,
        network_group_total: 0,
      },
    };
  },
  beforeMount() {
    let query = this.$route.query;

    if (query?.product || query?.category || query?.brand || query?.network_group) {
      this.keyword = { ...query };
    }
  },
  watch: {
    "$route.query.product"(val) {
      if (val && val !== "" && typeof val !== "undefined") {
        this.keyword = { ...this.keyword, product: val };
        // this.keyword.product = val;

        this.$refs.pdl.search({ page_index: 1 });
        // this.$refs.pdl.search();
      }
    },
  },
  computed: {
    searchtag() {
      return Object.keys(this.keyword).length !== 0 ? this.keyword[Object.keys(this.keyword)[0]] : null;
    },
  },
  async mounted() {
    await this.getSortOption();
    await this.getCategory();
    await this.getBrand();
    await this.getSaleType();

    if (!!this.userStore.token.value) {
      await this.getNetworkGroup();
    }
    // await Promise.all([
    //   this.getSortOption(),
    //   this.getCategory(),
    //   this.getBrand(),
    //   this.getSaleType(),
    //   this.getNetworkGroup(),
    // ])
    this.$refs.pdl.search();
  },
  created() {},
  methods: {
    async getSortOption() {
      let _res = await this.dataService.getSortingOptions();

      this.options.sortOptions = _res.data?.data;
    },
    async getCategory(criteria) {
      if (!criteria) criteria = { page_index: 1, page_accumulate: 8 };
      let _res = await this.catalogService.getCategoryList(criteria);

      this.showmore.category_total = _res.total_row;
      this.categories = _res.data;
    },
    async getBrand(criteria) {
      if (!criteria) criteria = { page_index: 1, page_accumulate: 8 };
      let _res = await this.catalogService.getBrandList(criteria);
      this.showmore.brand_total = _res.total_row;
      this.brands = _res.data;
    },
    async getNetworkGroup(criteria) {
      if (!criteria) criteria = { page_index: 1, page_accumulate: 8 };
      let _res = await this.catalogService.getNetworkGroupList(criteria);
      this.showmore.network_group_total = _res.total_row;
      this.network_group = _res.data;
    },

    async getDataList(params) {
      let criteria = { ...this.criteria, ...params, ...this.keyword };
      return this.catalogService.searchCatalog(criteria);
    },
    onSearchCategory(category) {
      this.keyword = { ...this.keyword, category: category };
      this.mobile_display.category = false;
      this.criteria!.page_index = 1;
      this.$nextTick(() => {
        // delete this.keyword.brand;

        this.$refs.pdl.search();
      });
    },
    onSearchBrand(brand) {
      this.keyword = { ...this.keyword, brand: brand };
      this.mobile_display.category = false;
      this.criteria!.page_index = 1;
      this.$nextTick(() => {
        // delete this.keyword.category;

        this.$refs.pdl.search();
      });
    },
    onSearchSaleType(saleType) {
      this.keyword = { ...this.keyword, sales_type: saleType };
      this.mobile_display.category = false;
      this.criteria!.page_index = 1;
      this.$nextTick(() => {
        // delete this.keyword.category;
        this.$refs.pdl.search();
      });
    },
    onSearchNetworkGroup(network) {
      this.keyword = { ...this.keyword, network_group: network };
      this.mobile_display.category = false;
      this.criteria!.page_index = 1;
      this.$nextTick(() => {
        // delete this.keyword.category;
        this.$refs.pdl.search();
      });
    },

    resetSearch(key) {
      delete this.keyword[key];
      // this.keyword = {};
      // this.$refs.pdl.search();
      // this.$refs.pdl.search({page_index:1, page_size:20});

      // this.criteria!.page_index = 1;
      this.$refs.pdl.search({ page_index: 1 });
      this.$router.push({ name: "product-list" });
    },
    getShowmore(type) {
      this.showmore[type]++;

      let accumulate = { page_index: this.showmore[type], page_accumulate: 8 };
      if (type === "brand") {
        this.getBrand(accumulate);
      } else if (type === "category") {
        this.getCategory(accumulate);
      } else if (type === "network_group") {
        this.getNetworkGroup(accumulate);
      }
    },
    onChangePage(e) {
      this.criteria!.page_index = e?.page + 1 || 0;
    },
    async getSaleType() {
      let _res = await this.dataService.getSaleType();

      this.options.product_sale_type = _res.data?.data;
    },
  },
});
</script>
