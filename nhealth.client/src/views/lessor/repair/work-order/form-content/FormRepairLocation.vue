<template>
    <div class="row mx-0">
        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.location_date')" :label-class="['fw-bold']" path="location_date_time" :vee-validate="v$">
            <span class="text-disabled" v-if="isView">{{ !!modelValue.location_date_time ? moment(modelValue.location_date_time).format("DD/MM/YYYY HH:mm") : "-" }}</span>
            <Calendar v-else
                :modelValue="modelValue.location_date_time"
                @update:modelValue="updateValue('location_date_time', $event)"
                hour-format="24"
                :date-format="DATEFORMAT" 
                :placeholder="$t('repair.location_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                show-time
                show-icon
            />
            </FormField>                               
        </div> 

        <div class="col-12 col-lg-4">
            <!-- <FormField :label="$t('repair.repair_date')" :label-class="['fw-bold']" v-bind="isCompleted ? { path: 'repair_date', 'vee-validate': v$ } : {}" > -->
            <FormField :label="$t('repair.repair_date')" :label-class="['fw-bold']" path="repair_date" :vee-validate="v$">
            <span class="text-disabled" v-if="isView">{{ !!modelValue.repair_date ? moment(modelValue.repair_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
            <Calendar v-else
                :modelValue="modelValue.repair_date"
                @update:modelValue="updateValue('repair_date', $event)"
                hour-format="24"
                :date-format="DATEFORMAT" 
                :placeholder="$t('repair.repair_date', {pre: $t('cm.choose')})" 
                :disabled="isView"
                :class="[{ 'p-invalid' : v$['repair_date'].$invalid }]"
                show-time
                show-icon
            />
            </FormField>                               
        </div>

        <div class="col-12 col-lg-4"> 
            <FormField :label="$t('repair.repair_by')" :label-class="['fw-bold']" >
                <span class="text-disabled" v-if="isView">{{ snakeCaseToCapitalCase( modelValue.repair_by || "-" ) }}</span>
                <Dropdown v-else
                    :modelValue="modelValue.repair_by"
                    @update:modelValue="updateValue('repair_by', $event)"
                    :options="repairByOption"
                    :placeholder="$t('cm.value', { pre: $t('cm.choose') })"
                    :filter="false"
                    :disabled="isView"
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
                    reset-filter-on-hide
                    class="rounded-0"
                />
            </FormField>
        </div>

        <!-- #region Vendor and Location -->
        <div class="col-12">
            <NHealthBlockUI :is-block="!vendorAllow"> 
                <Card class="position-relative bg-inside"  >
                    <template #content> 
                        <div class="row">
                            <div class="col-12 col-lg-4">
                                <FormField :label="$t('repair.vendor_name')" :label-class="['fw-bold']" v-bind="vendorRepair ? { path: 'vendor_id', 'vee-validate': v$ } : {}" >
                                    <span class="text-disabled" v-if="isView">{{ snakeCaseToCapitalCase( modelValue.repair_vendor_name || "-") }}</span> 
                                    <Dropdown v-else
                                        :modelValue="modelValue.vendor_id"
                                        @update:modelValue="updateValue('vendor_id', $event)"
                                        :options="vendorOption"
                                        :placeholder="$t('cm.value', { pre: $t('cm.choose') })"
                                        :filter="false"
                                        option-label="name"
                                        option-value="code"
                                        style="height: 40px;"
                                        reset-filter-on-hide
                                        class="rounded-0"
                                        :disabled="!vendorAllow || isView"
                                    />
                                </FormField>
                            </div>
                            <div class="col-12 col-lg-8">
                                <FormField :label="$t('repair.repair_location')" :label-class="['fw-bold']" >
                                    <div class="d-flex flex-wrap" style="height: 40px; gap: 4.75rem; row-gap: 1.75rem;">
                                    <template v-for="(opt, index) of repairLocationOption">
                                        <div class="d-flex align-items-center gap-2" style="height: 40px;">
                                            <RadioButton 
                                                :modelValue="modelValue.repair_location"
                                                @update:modelValue="updateValue('repair_location', $event)"
                                                :input-id="`${opt.code}-${index}`"
                                                :name="opt.name" 
                                                :value="opt.code"
                                                :disabled="(!vendorAllow  || !modelValue.vendor_id) || isView"
                                            />
                                            
                                            <label :for="`${opt.code}-${index}`" class="ml-2 pointer"> {{ snakeCaseToCapitalCase(opt.name || "-") }}</label>
                                        </div>
                                    </template>
                                    </div>
                                </FormField>
                            </div>
                        </div>
                        <transition name="slide" appear> 
                            <template v-if="externalLocation">
                                <FormRepairDeliveryExternal ref="formRepairDeliveryExternal"
                                    :model-value="modelValue" 
                                    @update:model-value="(newData) => emit('update:modelValue', newData)"
                                    :mode="mode" v-if="externalLocation" :is-view="isView" :info="info" />
                            </template>
                        </transition>
                    </template>
                </Card>                
            </NHealthBlockUI> 
        </div>
        <!-- #endregion -->
    </div>     
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { dateTimeNoSeconds, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, onMounted, PropType, ref } from "vue";
import { useDataOptionService } from "@/services/data-options.service";
import { useVendorService } from "@/services/vendor.service";
import { Option } from "@/services/model/common.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { EmptyExternalValue, RepairWorkOrderRecordReq, RepairWorkOrderRes } from "@/services/model/repair.model";
import { REPAIR_LOCATION, REPAIRBY } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import moment from "moment";
import NHealthBlockUI from "@/components/layout/NHealthBlockUI.vue";
import FormRepairDeliveryExternal from "./FormRepairDeliveryExternal.vue";
const DATEFORMAT = "dd/mm/yy";
 
const toast = toastMsg();
const notification = useNotification(); 

const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true }, 
  info: { type: Object as PropType<RepairWorkOrderRes>, required: true }, 
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false },
  isView: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
  (e: "update:modelValue", source: any): void | Promise<void>;
}>();

const updateValue = async (key: string, value:any) => {
    if( key === "repair_by" && value === REPAIRBY.SelfRepair){
        props.modelValue.repair_location = REPAIR_LOCATION.Internal;
        props.modelValue.vendor_id = null;
    }
    // console.log( key, value);
    if( key === "vendor_id" ) {
        await setVendorData( value );
    }

    // if( key === "repair_location" && value ===  REPAIR_LOCATION.Internal){
    //     props.modelValue.vendor_id = null;
    // }
 
    if (value instanceof Date) {
        value.setSeconds(0, 0);
    }

    const newValue = { ...props.modelValue, [key]: value };
    formValue.value = {...newValue};
    emit('update:modelValue', { ...newValue }); 
};

const formValue = ref<RepairWorkOrderRecordReq>({});
 

const dataOptionService = useDataOptionService();
const vendorService = useVendorService();

const repairByOption = ref<Option[]>([]);  
const repairLocationOption = ref<Option[]>([]);  
const vendorOption = ref<(Option & {uuid?: string | null })[]>([]); 

const formRepairDeliveryExternal = ref<typeof FormRepairDeliveryExternal | null>(null);

const isCompleted = computed<boolean>( () => (!!props.modelValue.closed_date || !!props.modelValue.cannot_repair)  && props.mode === 'record' );

const vendorRepair = computed<boolean>( () => props.modelValue.repair_by === REPAIRBY.Vendor );

// const role = ref({ 
//   location_date_time: { 
//     required,
//     valid: helpers.withMessage(
//       "[Location date] should be greater than to [Accept date].",
//       (value: any, vm: any) => {   
//         if( !value ) return true; 
//         return new Date(value) >= new Date(vm.receive_date)
//       }
//     ),
//   },
//   repair_date: {
//     required: requiredIf(isCompleted),
//     valid: helpers.withMessage(
//       "[Repair date] should be greater than to [Location date].",
//       (value: any, vm: any) => {
//         if( !value || !vm.location_date_time ) return true; 
//         // console.log( value, new Date( moment( vm.location_date_time ).format("YYYY-MM-DD") ) )
//         // return new Date( moment( value ).format("YYYY-MM-DD") ) > new Date( moment( vm.location_date_time ).format("YYYY-MM-DD") )
//         return new Date(value) >= new Date(vm.location_date_time)
//       }
//     ),
//   },
//   vendor_id: { required: requiredIf(vendorRepair) }
// });

// const dynamicRole = computed( ()=> {

//  });

const formRules = computed<ValidationArgs>(() => {
  const rules: any = {
    location_date_time: {
      required,
      valid: helpers.withMessage(
        "[Location date] should be greater than [Accept date].",
        (value: any, vm: any) => {
          if (!value || !vm.receive_date) return true;
          // Compare dates down to minute level - location must be in a different (later) minute
          const locationDate = new Date(value);
          const receiveDate = new Date(vm.receive_date);
          
          // Set seconds and milliseconds to 0 for minute-level comparison
        //   locationDate.setSeconds(0, 0);
        //   receiveDate.setSeconds(0, 0);
          // console.log("Location date:", value, "Receive date:", vm.receive_date);
          return locationDate.getTime() > receiveDate.getTime();
        }
      ),
    },
    vendor_id: { required: requiredIf(vendorRepair) }
  };

  const repairDateValidators: any = {
    valid: helpers.withMessage(
      "[Repair date] should be greater than [Location date].",
      (value: any, vm: any) => {
        if (!value || !vm.location_date_time) return true;
        // Compare using timestamps for second precision 
        const cpFormat = "YYYY/MM/DD HH:mm"; 
        return new Date( moment(value).format(cpFormat) ) > new Date(moment(vm.location_date_time).format(cpFormat));
        // return new Date(value).getTime() > new Date(vm.location_date_time).getTime();
      }
    ),
  };
   
  
  if (isCompleted.value) {
    repairDateValidators.required = required; // Add required rule only if isCompleted is true
  }

  rules.repair_date = repairDateValidators;
  return rules;
});

const vendorAllow = computed<boolean>(() => {  
    return props.modelValue.repair_by === REPAIRBY.Vendor 
});

const externalLocation = computed<boolean>(() => {  
    return formValue.value.repair_location === REPAIR_LOCATION.External && formValue.value.repair_by === REPAIRBY.Vendor
});


const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });
 

defineExpose({
  update,
  getValue,
});

onMounted(async () => {
    try {
        const [
            repairByOptionsRes, 
            vendorOptionsRes, 
            repairLocationOptionsRes, 
        ] = await Promise.all([ 
            dataOptionService.getRepairBy(),  
            dataOptionService.getVendor(),
            dataOptionService.getRepairLocation(),
        ]);

        repairByOption.value = repairByOptionsRes.data.data; 
        repairLocationOption.value = repairLocationOptionsRes.data.data; 
        vendorOption.value = vendorOptionsRes.data.data; 

        if(!!props.modelValue.location_date_time)
            props.modelValue.location_date_time = new Date( moment( props.modelValue.location_date_time ).format("YYYY/MM/DD HH:mm") );

        if(!!props.modelValue.repair_date)
            props.modelValue.repair_date = new Date( moment( props.modelValue.repair_date ).format("YYYY/MM/DD HH:mm") );

        if(!!props.modelValue.vendor_id){
            await setVendorData( props.modelValue.vendor_id as any  );
        }

        // formValue.value.repair_status = props.modelValue.repair_status;
        // formValue.value.sub_status = props.modelValue.sub_status;

        // formValue.value.repair_date = props.modelValue.repair_date;
        props.modelValue.repair_location = props.modelValue.repair_location || REPAIR_LOCATION.Internal;
 
        props.modelValue.repair_by = (props.modelValue?.repair_by === REPAIRBY.RepairService || !props.modelValue?.repair_by) ? REPAIRBY.SelfRepair : props.modelValue?.repair_by;

        // formValue.value.receive_date = props.modelValue.receive_date;
        // formValue.value.uuid = props.modelValue.uuid;

        // formValue.value.repair_location = props.modelValue.repair_location || REPAIR_LOCATION.Internal;
        formValue.value = {...formValue.value, ...props.modelValue }; 
        v$.value.$reset();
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
            // console.log(err)
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                }
            }, 200);
            return;
        }

        const external = formValue.value.repair_location === REPAIR_LOCATION.External ?  await formRepairDeliveryExternal.value?.getValue() : {...EmptyExternalValue};
        if (!external) {
            // toast.error("Please fill in required fields.");
            return;
        }
        // const external = formValue.value.repair_location === REPAIR_LOCATION.External ?  await formRepairDeliveryExternal.value?.getValue() : {};
  
        formValue.value.repair_vendor_name = dataOptionService.getOptionNameWithCode( vendorOption.value, Number(formValue.value.vendor_id));

        const payload = {
            uuid: formValue.value.uuid,
            location_date_time: dateTimeNoSeconds(formValue.value.location_date_time),
            repair_date: formValue.value.repair_date,
            repair_by: formValue.value.repair_by, 
            repair_location: formValue.value.repair_location,
            vendor_id: formValue.value.repair_by === REPAIRBY.Vendor ? formValue.value.vendor_id : null,
            repair_vendor_name: formValue.value.repair_vendor_name,
            ...external,
        }

        return payload;
    } catch ( err ) {
        notification.error({ error:err });
    }
} 

async function setVendorData(id: number) {
    try {
        const op = vendorOption.value.find( (d) => Number(d.code) === Number(id) );
        if( !op ) {
            notification.error({ message: "Vendor code not found"})
            return;
        }

        const vendor = await vendorService.getById( op.uuid || "" );
        if( !vendor ) {
            notification.error({ message: "Vendor code not found"})
            return;
        }
        const { address, tel_no, vendor_name } = vendor.data.data;
        props.modelValue.vendor_addr = address;
        props.modelValue.vendor_tel = tel_no;
        props.modelValue.repair_vendor_name = vendor_name;        
    } catch (err){
        notification.error({message:"Get vendor data error", error:err});
    }

}

</script>

<style lang="scss" >
 
 
</style>

<style lang="scss" scoped >
    
    :deep(.p-calendar-disabled input:disabled) {
        border-right: 1px solid #b3b3b3 !important;
    }
 
</style>
