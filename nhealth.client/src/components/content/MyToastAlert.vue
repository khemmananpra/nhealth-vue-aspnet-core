<template>
  <Toast :position="( props.position as any)">
    <template #message="{ message }">
      <div class="content-left">
        <span class="material-symbols-sharp"> {{ icons[message.severity] }} </span>
        <span class="fw-bold" v-if="!!message.summary">{{ message.summary }} : </span>
        <span>{{ message.detail }} </span>
      </div>
      <div class="content-right"></div>
    </template>
  </Toast>
</template>

<script lang="ts" setup>
import { PropType, ref } from "vue";
const icons = ref<any>({
  success: "check_circle",
  info: "info",
  error: "cancel",
  warn: "warning",
});
const props = defineProps({
  position: {
    type: String as PropType<"center" | "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | null>,
    default: "bottom-right",
  },
});
</script>

<style lang="scss">
.p-toast-top-right {
  top: 20px;
  right: 20px;
}

.p-toast {
  position: fixed;
  width: unset;
  opacity: 1;
  width: unset !important;
  min-width: 328px !important;
}

.p-toast .p-toast-message {
  margin: 0 0 1rem 0;
  border-radius: 8px;
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.1);
  border: none !important;
  border-width: unset !important;
  color: #000 !important;
}

.p-toast .p-toast-message.p-toast-message-info {
  background: var(--toast-info);
  .material-symbols-sharp {
    color: var(--toast-icon-info);
  }
}
.p-toast .p-toast-message.p-toast-message-error {
  background: var(--toast-error);
  .material-symbols-sharp {
    color: var(--toast-icon-error);
  }
}
.p-toast .p-toast-message.p-toast-message-success {
  background: var(--toast-success);
  .material-symbols-sharp {
    color: var(--toast-icon-success);
  }
}
.p-toast .p-toast-message.p-toast-message-warn {
  background: var(--toast-warning);
  .material-symbols-sharp {
    color: var(--toast-icon-warning);
  }
}

.p-toast .p-toast-message .p-toast-message-content {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px;
  border-width: 0px;
  min-height: 37px;
}

.content-left {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 8px;
}
.p-toast .p-toast-icon-close {
  color: #000000 !important;
}

.p-toast .p-toast-message .p-toast-icon-close:focus {
  outline: 0 none;
  outline-offset: 0;
  box-shadow: 0 0 0 0.2rem #99f6e300;
}

.p-toast .p-toast-message .p-toast-icon-close:hover {
  background: rgb(255 255 255 / 0%);
}
.p-toast .p-toast-message .p-toast-icon-close .pi {
  font-weight: bold;
  font-size: 16px;
}
.p-toast-top-left,
.p-toast-top-right {
  top: 40px !important;
}
.p-toast-bottom-left,
.p-toast-bottom-right {
  bottom: 40px !important;
}
</style>
