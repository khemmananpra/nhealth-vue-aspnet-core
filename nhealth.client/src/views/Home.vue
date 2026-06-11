<template>
  <div class="container-fluid">
    <div class="row home-box text-white">
      <div class="col-md-8 col-12">
        <h3 class="fw-bold">{{ $t('cm.welcomeTo') }} Health Marketplace</h3>
        <p>
          N Health ผู้ให้บริการด้านการสนับสนุนบริการทางการแพทย์และธุรกิจโรงพยาบาล ให้กับโรงพยาบาลชั้นนำ ทั้งในและต่างประเทศ
          ด้วยเทคโนโลยีและระบบการทำงานแบบมาตรฐานสากล
        </p>
      </div>
      <!-- <div class="col-md-6 col-12"><img src="/n-health-logo.png" class="" /></div>
      <div class="col-md-3 col-12"><h3>Enterprise Asset Management</h3></div> -->
    </div>
  </div>
</template>
<script lang="ts">
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import UserButton from "@/components/layout/NHealthUserButton.vue";
import { useUserStore } from "@/stores/user.store";
import { useAssetService } from "@/services/asset.service";
import { useCatalogService } from "@/services/catalog.service";

export default {
  name: "home",
  components: { UserButton, NHealthFooter, NHealthToolbar },
  setup() {
    const userStore = useUserStore();
    const assetService = useAssetService();
    const catalogService = useCatalogService();
    return {
      userStore,
      assetService,
      catalogService,
    };
  },
  data() {
    return {
      categories: [],
      totalCategories: 0,
    };
  },
  created() {
    this.onGetCategories();
  },
  methods: {
    register() {
      this.$router.push({ name: "register" });
    },
    login() {
      this.$router.push({ name: "login" });
    },
    async onGetCategories(criteriaReq: any) {
      if (!criteriaReq) criteriaReq = { page_index: 1, page_accumulate: 20 };
      const response = await this.catalogService.getCategoryList(criteriaReq);

      this.categories = response.data;
      this.totalCategories = response.total_row;
    },
  },
};
</script>

<style>
.home-box {
  height: 40vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(94.52deg, #1659a2 0%, rgba(22, 89, 255, 0.75) 50%, rgba(231, 56, 47, 0.75) 100%);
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
}
</style>
