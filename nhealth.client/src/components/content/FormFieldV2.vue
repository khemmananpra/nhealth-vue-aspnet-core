<template>
  <div v-if="floatLabel" :class="`my-3 form-field`">
    <div :class="`col-12`">
      <span class="field-slot p-float-label field">
        <slot></slot>
        <label :for="fieldLabel" :class="[{ required: !!fieldValidate?.required || required }, ` label text-nowrap overflow-hidden text-truncate`]">
          {{ fieldLabel }}
        </label>
      </span>
      <transition name="message" appear>
        <small v-if="fieldError" class="p-error mt-1 ms-1">
          <span v-if="!!fieldValidate?.required">{{ fieldValidate?.required?.$message }}</span>
        </small>
      </transition>
    </div>
  </div>
  <div v-else-if="custom" :class="`custom form-field`">
    <div :class="`field-slot field`">
      <div :class="`customError`">
        <slot></slot>
        <!-- <pre>dirty : {{ fieldValidate?.$dirty }}</pre>
        <pre>model : {{ fieldValidate?.$model }}</pre> -->
      </div>
      <transition name="message" appear>
        <small v-if="fieldError" class="p-error mt-1 ms-1">
          <div v-if="!!fieldValidate?.required">
            {{ fieldValidate?.required?.$message }}
          </div>
          <div v-if="!!fieldValidate?.minLength">
            {{ fieldValidate?.minLength?.$message }}
          </div>
        </small>
      </transition>
    </div>
  </div>
  <div v-else-if="inline" :class="`p-2 form-field`">
    <div :class="[`d-flex justify-content-start gap-2 col-12 flex-wrap flex-sm-nowrap`]"> 
      <Label :for="field" :class="[{ required: !!fieldValidate?.required || required }, 'text-label inline-lable text-end text-xs-start']">
        {{ fieldLabel }} {{ !!fieldLabel ? ":" : "" }}
        <slot name="helpText"> </slot>
      </Label>
      <div :class="`field-slot field w-100`">
        <slot></slot>  
      </div>
      <transition name="message" appear>
        <div v-if="fieldError" class="p-error">
          <small v-if="!!fieldValidate?.required?.$invalid">{{ fieldValidate?.required?.$message }}</small>
          <small v-if="!!fieldValidate?.maxLength?.$invalid">{{ fieldValidate?.maxLength?.$message }}</small>
          <small v-if="!!fieldValidate?.minLength?.$invalid">{{ fieldValidate?.minLength?.$message }}</small>
          <small v-if="!!fieldValidate?.email?.$invalid">{{ fieldValidate?.email?.$message }}</small>
          <small v-if="!!fieldValidate?.sameAs?.$invalid">{{ fieldValidate?.sameAs?.$message }}</small>
          <small v-if="!!fieldValidate?.valid?.$invalid">{{ fieldValidate?.valid?.$message }}</small>
        </div>
        <!-- <div v-else="fieldError" class="">
          <small>&nbsp;</small>
        </div> -->
      </transition>
    </div>  
  </div>
  <div v-else :class="`p-2 form-field`">
    <div :class="[`d-flex flex-column`]"> 
      <Label :for="field" :class="[{ required: !!fieldValidate?.required || required }, 'text-label']">
        {{ fieldLabel }} {{ !!fieldLabel ? ":" : "" }}
        <slot name="helpText"> </slot>
      </Label>
      <div :class="`field-slot field`">
        <slot></slot>   
        <transition name="message" appear>
          <div v-if="fieldError" class="p-error">
            <small v-if="!!fieldValidate?.required?.$invalid">{{ fieldValidate?.required?.$message }}</small>
            <small v-if="!!fieldValidate?.maxLength?.$invalid">{{ fieldValidate?.maxLength?.$message }}</small>
            <small v-if="!!fieldValidate?.minLength?.$invalid">{{ fieldValidate?.minLength?.$message }}</small>
            <small v-if="!!fieldValidate?.email?.$invalid">{{ fieldValidate?.email?.$message }}</small>
            <small v-if="!!fieldValidate?.sameAs?.$invalid">{{ fieldValidate?.sameAs?.$message }}</small>
            <small v-if="!!fieldValidate?.valid?.$invalid">{{ fieldValidate?.valid?.$message }}</small>
          </div>
          <!-- <div v-else="fieldError" class="">
            <small>&nbsp;</small>
          </div> -->
        </transition>
      </div>
    </div>  
  </div>
</template>

<script lang="ts">
import { completeLabel } from "@/utils";

export default {
  components: {},
  name: "form-field-v2",
  props: {
    label: String,
    cols: { type: Object, default: [4, 8] },
    align: { type: String, default: "middle" },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    field: { type: String, default: "" },
    v: { type: Object, default: {} },
    floatLabel: { type: Boolean, default: false },
    for: { type: String, default: null },
    custom: { type: Boolean, default: false },
    inline: { type: Boolean, default: false },
  },
  methods: {
    setValidate() {
      // if (this.fieldValidate?.$path === 'maintainFund' && this.fieldError) debugger;
      if (this.fieldError || this.invalid)
        this.$nextTick(() => {
          this.$el.querySelector(".field-slot")?.classList.add("p-invalid");
          this.$el.querySelector(".field-slot .p-component.p-inputwrapper")?.classList.add("p-invalid");
          this.$el.querySelector(".field-slot > input")?.classList.add("p-invalid");
        });
      else
        this.$nextTick(() => {
          this.$el.querySelector(".field-slot")?.classList.remove("p-invalid");
          this.$el.querySelector(".field-slot .p-component.p-inputwrapper")?.classList.remove("p-invalid");
          this.$el.querySelector(".field-slot > input")?.classList.remove("p-invalid");
        });
    },
  },
  watch: {},
  data() {
    return {};
  },
  computed: {
    fieldError() {
      if (!!this.fieldValidate && this.fieldValidate?.$invalid && (this.fieldValidate?.$dirty || this.v?.$dirty)) return true;
      else return false;
    },
    fieldValidate() {
      return this.v[this.field];
    },
    fieldLabel() {
      return completeLabel(this.label, this.field);
    },
  },
  created() {},
  mounted() {
    this.setValidate();
  },
  updated() {
    this.setValidate();
  },
};
</script>

<style lang="scss">
// col-sm is min-width => 576px
@media (min-width: 576px) {
  div.form-field > .label {
    text-align: right !important;
  }
}

.text-label{
  font-size: 16px;
  font-weight: 600;
  color: #222222;
}
::v-deep(.p-inputtext){
  font-size: 16px;
  font-weight: 400;
  color: #222222;
  border-radius: 8px !important;
  padding: 8px, 16px, 8px, 16px;
}

.inline-lable{
  display: inline-flex;
  min-width: 8vw;
}
.message-enter-active,
.message-leave-active {
  transition: opacity 0.2s ease;
}

.message-enter-from,
.message-leave-to {
  opacity: 0;
  transition: opacity 0.2s ease;
}

.message-enter-to,
.message-leave-from {
  opacity: 1;
  transition: opacity 0.2s ease;
}
</style>
