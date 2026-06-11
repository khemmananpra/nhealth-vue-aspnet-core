<template>
  <transition name="loadingFade" appear>
    <div :class="`overlay middle flex-column ${className}`" v-if="isLoading" :style="styles">
      <!-- <ClipLoader color="#00365a" size="130px" /> -->
      <div style="width: 60px; height: 60px;">
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
          style="background: rgba(255, 255, 255, 0); display: block;" width="100%" height="100%"
          viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">
          <g transform="rotate(0 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.875s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(45 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.75s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(90 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.625s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(135 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.5s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(180 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.375s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(225 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.25s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(270 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.125s"
                repeatCount="indefinite"></animate>
            </rect>
          </g>
          <g transform="rotate(315 50 50)">
            <rect x="44" y="16" rx="6" ry="6" width="12" height="12" fill="#dbdbdb">
              <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="0s" repeatCount="indefinite">
              </animate>
            </rect>
          </g>
        </svg>
      </div>

      <div class="loading-text" v-if="!!loadingText">
        <span>{{ loadingText }}</span>
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import ClipLoader from "vue-spinner/src/ClipLoader.vue";

export default {
  components: { ClipLoader },
  name: "loader",
  props: {
    isLoading: { type: Boolean, default: false },
    loadingText: { type: String },
    className: { type: String, default: "" },
    styles: { type: Object, default: {} },
  },
  methods: {},
  watch: {
    isLoading(val) {
      //https://loading.io/
      // console.log('isLoading', val);
    },
  }, 
  data() {
    return {};
  },
  mounted() {
    // console.log('month');
  },
  beforeUnmount() {
    // console.log('before unmount');
  },
};
</script>

<style lang="scss">
.overlay {
  position: absolute;
  // position: fixed;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  overflow: hidden;
  z-index: 1049;
  // background-color: rgba(163, 163, 163, 0.6);
  background-color: rgba(0, 0, 0, 0.25);
}

.v-clip {
  border-width: 12px !important;
}

.loading-text {
  font-size: 16px;
  letter-spacing: 0.25px;
  line-height: 24px;
  font-weight: 600;
  color: #222222;
  font-style: normal;
}</style>
