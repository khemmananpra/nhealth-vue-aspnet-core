<template>
    <div class="row mx-0">
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.budget_year')" :label-class="['fw-bold']" v-bind="isCompleted ? { path: 'budget_year', 'vee-validate': v$ } : {}" >
                <span class="text-disabled" v-if="isView">{{!!modelValue.budget_year ? moment(modelValue.budget_year).format("YYYY") : "-" }}</span>
                <Calendar v-else
                    :modelValue="modelValue.budget_year"
                    @update:modelValue="updateValue('budget_year', $event)"
                    view="year"
                    dateFormat="yy"
                    :placeholder="$t('repair.budget_year', { pre: $t('cm.choose') })" 
                    :disabled="isView"
                    show-icon
                />
            </FormField>
        </div>
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.spare_parts_cost')" :label-class="['fw-bold']" path="total_spare_parts_cost" >
                <!-- <InputText
                    :value="numberWithComma( modelValue.spare_parts_cost )" 
                    :placeholder="$t('repair.spare_parts_cost', {pre: $t('cm.input')})" disabled 
                /> -->
                <InputText 
                    :value="numberWithComma(calculateSparePartsCost(modelValue))" 
                    :placeholder="$t('repair.spare_parts_cost', {pre: $t('cm.input')})" disabled 
                />
            </FormField>
        </div>
    </div>
    <div class="row mx-0">
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.labor_cost')" :label-class="['fw-bold']" path="labor_cost" >
                <InputNumber 
                    :modelValue="modelValue.labor_cost"
                    @update:modelValue="updateValue('labor_cost', $event)"
                    :placeholder="$t('repair.labor_cost', {pre: $t('cm.input')})" 
                    :disabled="isView"
                />
            </FormField>
        </div>
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.outside_wages')" :label-class="['fw-bold']" path="outside_wages"  >
                <InputNumber 
                    :modelValue="modelValue.outside_wages"
                    @update:modelValue="updateValue('outside_wages', $event)"
                    :placeholder="$t('repair.outside_wages', {pre: $t('cm.input')})"
                    :disabled="isView" 
                />
            </FormField>
        </div>
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.third_party_contract_cost')" :label-class="['fw-bold']" path="third_party_contract_cost" >
                <InputNumber 
                    :modelValue="modelValue.third_party_contract_cost"
                    @update:modelValue="updateValue('third_party_contract_cost', $event)"
                    :placeholder="$t('repair.third_party_contract_cost', {pre: $t('cm.input')})"
                    :disabled="isView" 
                />
            </FormField>
        </div>
    </div>    
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { numberWithComma, toastMsg } from "@/utils";
import { computed, onBeforeMount, onMounted, PropType, ref } from "vue";  
import { RepairWorkOrderRecordReq } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { required, requiredIf } from "@vuelidate/validators";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import InputText from "primevue/inputtext";
import moment from "moment";
import Calendar from "primevue/calendar";
const toast = toastMsg();
const notification = useNotification(); 

const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false },  
  isView: { type: Boolean, default: false },  
});

const emit = defineEmits<{
    (e: "on:save", source: any): void | Promise<void>;
    (e: "update:modelValue", source: any): void | Promise<void>;
}>();

const updateValue = (key: string, value:any) => {
    const newValue = { ...props.modelValue, [key]: value };
    formValue.value = { ...newValue };
    // v$.value.$reset();
    emit('update:modelValue', { ...newValue });

    // Create a new state object based on the current local formValue,
    // const newFormState = { ...formValue.value };
    // newFormState[key] = value;
    // formValue.value = newFormState;
    // emit('update:modelValue', { ...newFormState });
};

const isCompleted = computed<boolean>( () => (
    (!!props.modelValue.closed_date || !!props.modelValue.cannot_repair) && 
    !props.modelValue.cancel_work_order   && props.mode === 'record' 
) )

const formValue = ref<RepairWorkOrderRecordReq>({});

const role = ref({ 
  budget_year: { required: requiredIf(isCompleted) }, 
});

const formRules = computed<ValidationArgs>(() => {
  return role;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });
defineExpose({
  update,
  getValue,
});

onBeforeMount(() => {
  if ( !!props.modelValue.budget_year ) {
    formValue.value = { ...props.modelValue } 
    const initialBudgetYear = props.modelValue.budget_year;
    props.modelValue.budget_year = initialBudgetYear ? new Date(`${initialBudgetYear}-01-01`) : undefined;
    
    
    formValue.value = {...props.modelValue};
  } else formValue.value = {...props.modelValue};
}); 

onMounted(async () => {
    try {  
        // console.log(  props.modelValue.budget_year );
        // props.modelValue.budget_year = !!props.modelValue.budget_year ? new Date(String(props.modelValue.budget_year)) : undefined;

        // formValue.value = { ...props.modelValue } 
        // const initialBudgetYear = props.modelValue.budget_year;
        // props.modelValue.budget_year = initialBudgetYear ? new Date(`${initialBudgetYear}-01-01`) : undefined;
 
        
        // formValue.value = {...props.modelValue};
        // console.log( props.modelValue );
        // const initialBudgetYear = props.modelValue.budget_year;
        // props.modelValue.budget_year = null; //initialBudgetYear ? new Date(String(initialBudgetYear)) : undefined;
 
        // formValue.value = {...props.modelValue};
    } catch (e) {}
});

function update(data: RepairWorkOrderRecordReq) {
    formValue.value = data;
}

async function getValue() {
    try {  

        const valid = await v$.value.$validate();
        if (!valid) {
            const [ err ] = v$.value.$errors || [];
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                } 
            }, 200);
            return;
        }
        const payload = { 
            uuid: formValue.value.uuid, 
            // spare_parts_cost: formValue.value.spare_parts_cost,
            labor_cost: formValue.value.labor_cost,
            outside_wages: formValue.value.outside_wages,
            // budget_year: formValue.value.budget_year,
            budget_year: (!!formValue.value.budget_year && moment(formValue.value.budget_year).format("YYYY")) || null,
            third_party_contract_cost: formValue.value.third_party_contract_cost,
        }
        // const payload = { 
        //     ...formValue.value
        // }

        return payload;
    } catch ( err ) {
        notification.error({ error:err });
    }
}

function calculateSparePartsCost(record: RepairWorkOrderRecordReq): number | null {
  if (!record.spare_parts || record.spare_parts.length === 0) return null;

  const validParts = record.spare_parts.filter(p => p.price != null && p.qty != null);
  if (validParts.length === 0) return null;

  return validParts.reduce((sum, p) => sum + (p.price! * p.qty!), 0);
}

</script>

<style lang="scss" >
</style>
  