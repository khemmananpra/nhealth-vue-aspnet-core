<template>
  <UnAuthLayout>
    <div class="pb-4">
      <div class="m-2 fs-5">Error code</div>
      <div class="m-2" style="font-size: 6rem; font-weight: 600; line-height: 1">404</div>
      <p>Page not found</p>
      <Divider class="p-2" />
      <div>
        <Button class="" label="Go Back Home" @click="linkTo" />
      </div>
    </div>
  </UnAuthLayout>
</template>

<script lang="ts">
export default {
  watch: {},
  name: 'error-404',
  data() {
    return {};
  },
  methods: {
    linkTo(e) {
      this.$router.push({ path: '/' });
    },
  },
};
</script>
