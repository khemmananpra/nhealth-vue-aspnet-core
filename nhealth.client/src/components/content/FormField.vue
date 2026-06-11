<template>
  <div
    ref="fieldRef"
    class="flex flex-column gap-2 w-100"
    :class="{
      'pt-1 py-1 py-sm-3': props.labelType === 'static',
      'pt-3 py-4': props.labelType === 'float-label',
      'pb-0': props.rowColumn
    }"
    :style="`${props.rowColumn ? 'padding-bottom: 0px !important; padding-top: .85rem !important;' : ''}`"
  >

    <template v-if="props.labelType === 'static'">
      <label :for="fieldId" class="me-3" :class="[{ required: showRequired}, labelClass]">
        {{ props.label }} <template v-if="!props.label">&nbsp;</template> 
        <slot name="subfixLabel"></slot>
      </label>
      <div :id="`form-field-${path}`" >
        <slot :id="fieldId" />
      </div>
      <slot name="info"></slot>
    </template>

    <template v-else-if="props.labelType === 'float-label'">
      <span class="p-float-label">
        <slot :id="fieldId" />
        <label :for="fieldId">{{ props.label }}</label>
      </span>
    </template>

    <template v-else-if="['none', 'custom'].includes(props.labelType)">
      <slot />
    </template>

    <!-- errors message --> 
    <template v-if="props.forceShowError || props.labelType !== 'none'">
      <div class="d-flex flex-column gap-0 pt-1" v-if="fieldVRef !== null && fieldVRef.$invalid && fieldVRef.$errors">
        <template v-for="error in fieldVRef.$errors" :key="error.$uid">
          <template v-if="typeof error.$message === 'string' && error.$message.includes('|')">
            <template v-for="(message, msgIdx) in error.$message.split('|')" :key="msgIdx">
              <span class="p-error">{{ message }}</span>
            </template>
          </template>
          <template v-else>
            <span class="p-error"> {{ error.$message }} </span>
          </template>
        </template>
      </div>
      <div class="d-flex flex-column gap-0 pt-1" v-if="(!(fieldVRef !== null && fieldVRef.$invalid && fieldVRef.$errors)) && rowColumn">&nbsp;</div>
    </template> 
    <!-- <template v-else>
      <div class="d-flex flex-column gap-0 pt-1">&nbsp;</div>
    </template> -->
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUpdated, PropType, ref } from "vue";
import { Validation } from "@vuelidate/core";
import { random } from "@/utils";
import { useDebounceFn } from "@vueuse/core";

const props = defineProps({
  veeValidate: { type: Object as PropType<Validation>, required: false },
  labelType: { type: String as PropType<"float-label" | "static" | "none" | "custom">, default: "static" },
  label: { type: String, required: false },
  path: { type: String, required: false },
  forceShowError: { type: Boolean, default: false },
  labelClass: { type: Array as PropType<string[]>, required: false },
  rowColumn: { type: Boolean, defaule: false },
});

const fieldRef = ref<HTMLDivElement | null>(null);
const fieldId = ref<string>(`field_${random(10)}`);
const errors = ref<string[]>([]);

const fieldVRef = computed<Validation | null>(() => {
  if (props.veeValidate && props.path) {
    let found = false;
    let ret: Validation = props.veeValidate;
    for (const path of props.path.split(".")) {
      if (ret[path]) {
        ret = ret[path];
        found = true;
      }
    }

    if (found) {
      return ret;
    }
  }

  return null;
});
const showRequired = ref(false);

onMounted(() => {
  onUpdateComponent();
});

const onUpdateComponent = useDebounceFn(() => {
  let inputRef = fieldRef.value?.querySelector(".p-inputwrapper") as HTMLElement | any;
  if (!inputRef) {
    inputRef = fieldRef.value?.querySelector(".p-inputtext");
  }
  if (!inputRef) {
    inputRef = fieldRef.value?.querySelector('.p-inputtextarea');
  }

  if (fieldVRef.value) {
    if (inputRef) {
      if (fieldVRef.value.$invalid) {
        inputRef.classList.add("p-invalid");
      } else {
        inputRef.classList.remove("p-invalid");
      }
    }
  }

  if (!!inputRef) {
    // console.log("fieldVRef", fieldVRef.value);ว
    const isDisabled = inputRef?.disabled || inputRef.classList.contains('p-disabled');
    showRequired.value = fieldVRef.value?.required && !isDisabled && !inputRef.readOnly;
  }
}, 100);

onUpdated(() => {
  onUpdateComponent();
});
</script>
