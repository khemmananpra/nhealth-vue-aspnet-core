<template>
  <div class="container-fluid">
    <div class="row home-box bg-white">
      <div class="col-md-8 col-12">
        <h3 class="fw-bold">{{ $t('cm.welcomeTo') }}  N Health Marketplace</h3>
        <p>
          N Health ผู้ให้บริการด้านการสนับสนุนบริการทางการแพทย์และธุรกิจโรงพยาบาล ให้กับโรงพยาบาลชั้นนำ ทั้งในและต่างประเทศ
          ด้วยเทคโนโลยีและระบบการทำงานแบบมาตรฐานสากล
        </p>
      </div>
    </div>
  </div>
  <!-- <div class="d-flex flex-column">   
    <div class="home-box bg-white">
      <div class="welcome">
        <span>Welcome to </span>
        <img src="/n-health-logo.png" class="" />
        <span>Enterprise Asset Management</span>
      </div>
    </div>
  </div> -->
</template>

<script>
export default {
  name: "Home",
};
</script>

<style scoped>
.home-box {
  height: 60vh;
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
</style>
