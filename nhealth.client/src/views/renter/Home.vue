<template>
  <div class="container-fluid">
    <div class="row bg-banner home-box text-white">
      <div class="col-md-8 col-12">
        <h3 class="fw-bold">{{ $t('cm.welcomeTo') }} N Health Marketplace</h3>
        <p>
          N Health ผู้ให้บริการด้านการสนับสนุนบริการทางการแพทย์และธุรกิจโรงพยาบาล ให้กับโรงพยาบาลชั้นนำ ทั้งในและต่างประเทศ
          ด้วยเทคโนโลยีและระบบการทำงานแบบมาตรฐานสากล
        </p>
      </div>
    </div>
  </div>
  <div class="container p-5">
    <div class="row">
      <div class="col-6">
        <h3 class="fw-bold mb-4">{{ $t('cm.category') }}</h3>
      </div>
      <div class="col-6 text-end">
        <router-link :to="{ name: 'product-list' }">
          <span class="text-primary fw-bold fs-6"> {{ $t('cm.seeAll') }} </span>
        </router-link>
      </div>
      <!-- style="cursor: pointer" @click="onGetCategories({ page_index: 1, page_accumulate: totalCategories })" -->
      <div class="col-6 col-md-3 mb-4" v-for="cat in categories" :key="cat.asset_type_id">
        <router-link :to="{ name: 'product-list', query: { category: cat.category_name_en } }">
          <div class="home-list-box">
            <Card>
              <template #content>
                <div class="d-flex align-items-center justify-content-center text-center catgory-blog" style="height: 100px">
                  <p class="fs-6 mb-0" style="word-wrap: break-word">{{ cat.category_name_en }}</p>
                </div>
              </template>
            </Card>
          </div>
        </router-link>
      </div>
      <div class="col-12 d-flex justify-content-center my-4" v-if="totalCategories > 8">
        <Button severity="secondary" outlined @click="onGetCategories({ page_index: 1, page_accumulate: 8 })" v-if="totalCategories === categories.length" >
          <span class="material-symbols-outlined"> remove </span> 
          {{ $t('cm.show', {msg:$t('cm.less')}) }}
        </Button>
        <Button severity="secondary" outlined @click="onGetCategories({ page_index: 1, page_accumulate: totalCategories })" v-else>
          <span class="material-symbols-outlined"> add </span> 
          {{ $t('cm.show', {msg:$t('cm.more')}) }}
        </Button>
      </div>
    </div>
  </div>

  <div class="container">
    <Divider class="mb-5" />
    <div class="row p-5">
      <div class="col-8">
        <h3 class="fw-bold mb-4">{{ $t('cm.shopByBrand') }}</h3>
      </div>
      <div class="col-4 text-end">
        <router-link :to="{ name: 'product-list' }">
          <span class="text-primary fw-bold fs-6"> {{ $t('cm.seeAll') }} </span>
        </router-link>
      </div>
      <div class="col-6 col-md-3 mb-4" v-for="bnd in brands" :key="bnd.uuid">
        <router-link :to="{ name: 'product-list', query: { brand: bnd.brand_name_en } }">
          <div class="home-list-box">
            <Card>
              <template #content>
                <div class="d-flex align-items-center justify-content-center text-center catgory-blog" style="height: 100px">
                  <Image v-if="bnd.file_uuid && bnd.img_src" :src="bnd.img_src" :alt="bnd.brand_name_en" image-class="responsive" />
                  <p v-else class="fs-6 mb-0" style="word-wrap: break-word">{{ bnd.brand_name_en }}</p>
                </div>
              </template>
            </Card>
          </div>
        </router-link>
      </div>

      <div class="col-12 d-flex justify-content-center my-4" v-if="totalBrands > 8">
        <Button severity="secondary" outlined @click="onGetBrands({ page_index: 1, page_accumulate: 8 })" v-if="totalBrands === brands.length">
          <span class="material-symbols-outlined"> remove </span>
          {{ $t('cm.show', {msg:$t('cm.less')}) }}
        </Button>
        <Button severity="secondary" outlined @click="onGetBrands({ page_index: 1, page_accumulate: totalBrands })" v-else>
          <span class="material-symbols-outlined"> add </span>
          {{ $t('cm.show', {msg:$t('cm.more')}) }}
        </Button>
      </div>
      <div class="col-12 d-flex justify-content-center my-4">
        <Button type="button" rounded @click="scrollToTop" class="p-button-icon-only p-button-rounded" style="position: absolute; right: 50px">
          <span class="material-symbols-outlined fs-4"> vertical_align_top </span>
        </Button>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import UserButton from "@/components/layout/NHealthUserButton.vue";
import { useUserStore } from "@/stores/user.store";
import { useAssetService } from "@/services/asset.service";
import { useBrandService } from "@/services/brands.service";
import { useCommonService } from "@/services/common.service";
import { useCatalogService } from "@/services/catalog.service";

export default {
  name: "home",
  components: { UserButton, NHealthFooter, NHealthToolbar },
  setup() {
    const userStore = useUserStore();
    const assetService = useAssetService();
    const brandService = useBrandService();
    const commonService = useCommonService();
    const catalogService = useCatalogService();

    return {
      userStore,
      assetService,
      brandService,
      commonService,
      catalogService,
    };
  },
  data() {
    return {
      categories: [] as any,
      totalCategories: 0,
      brands: [] as any,
      totalBrands: 0,
    };
  },
  created() {
    this.onGetCategories();
    this.onGetBrands();
  },
  methods: {
    register() {
      this.$router.push({ name: "register" });
    },
    login() {
      this.$router.push({ name: "login" });
    },
    async onGetCategories(criteriaReq: any) {
      this.categories = [];
      if (!criteriaReq) criteriaReq = { page_index: 1, page_accumulate: 8 };
      const response = await this.catalogService.getCategoryList(criteriaReq);
      this.categories = response.data;
      this.totalCategories = response.total_row;
    },
    async onGetBrands(criteriaReq: any) {
      this.brands = [];
      if (!criteriaReq) criteriaReq = { page_index: 1, page_accumulate: 8 };
      const response = await this.catalogService.getBrandList(criteriaReq);

      this.brands = response.data;
      this.totalBrands = response.total_row;

      for (let bnd of this.brands) {
        if (bnd.file_uuid) {
          this.commonService.getImage(bnd.file_uuid).then((res) => {
            bnd.img_src = res;
          });
        }
      }
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  },
};
</script>

<style>
.bg-banner {
  /* background: linear-gradient(94.52deg, rgb(66, 61, 225) 0%, rgba(66, 61, 225, 0.75) 50%, rgb(231 47 115 / 38%) 100%); */
  background: linear-gradient(94.52deg, rgb(22 89 255) 0%, rgb(22 89 255 / 75%) 50%, rgb(231 56 47 / 75%) 100%);
}
.home-box {
  height: 40vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.welcome {
  display: flex;
  align-items: baseline;
  font-size: clamp(18px, 2.4vw, 48.5px);
  justify-content: center;
  font-weight: 600;
  gap: clamp(10px, 1.8vw, 35px);
}
.catgory-blog {
  word-break: break-word;
  font-weight: 700;
  color: #222222;
}
.home-list-box:hover {
  box-shadow: 0px 0px 16px rgba(22, 89, 255, 0.25);
  border-radius: 8px;
}
.home-list-box:hover p {
  color: #1659d4;
}
.responsive {
  width: 100%;
  max-width: 200px;
  max-height: 100px;
  height: auto;
}
</style>
