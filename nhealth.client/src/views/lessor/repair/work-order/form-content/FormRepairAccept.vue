<template>
    <div class="row mx-0">
        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.accept_date')" :label-class="['fw-bold']" path="receive_date" :vee-validate="v$">
            <span class="text-disabled" v-if="(formValue.repair_status !== 'new' || isView)">{{ !!modelValue.receive_date ? moment(modelValue.receive_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
            <Calendar v-else
                id="form-24h" 
                :modelValue="modelValue.receive_date"
                @update:modelValue="updateValue('receive_date', $event)"             
                :placeholder="$t('repair.accept_date', {select: $t('cm.choose')})"
                :disabled="(formValue.repair_status !== 'new' || isView) "
                hour-format="24"
                dateFormat="dd/mm/yy" 
                show-time
                show-icon
            />
            </FormField>                               
        </div>  
        <div class="col-12 col-lg-4">                             
            <FormField :label="$t('repair.team')" :label-class="['fw-bold']" v-bind="isCompleted ? { path: 'team_id', 'vee-validate': v$ } : {}"> 
                <span class="text-disabled" v-if="isView">{{ modelValue.team || "-" }}</span>
                <Dropdown v-else
                    :modelValue="modelValue.team_id"
                    @update:modelValue="updateValue('team_id', $event)"                     
                    :options="teamOption"
                    :placeholder="$t('repair.team', {pre: $t('cm.choose')})"
                    :filter="true"
                    :showClear="true" 
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
                    reset-filter-on-hide
                    :disabled="isView" 
                    :class="[{ 'p-invalid' : v$['team_id'].$invalid }]" 
                /> 
            </FormField>
        </div>
        <div class="col-12 col-lg-4"> 
            <FormField :label="$t('repair.engineer')" :label-class="['fw-bold']" v-if="!isView">
                <div class="flex-md-fill input-group-right field--search">
                    <Dropdown 
                        v-model="engineerSeleted"             
                        :options="engineerOptionWrap"
                        :placeholder="$t('repair.engineer', { pre: $t('cm.choose') })"
                        :filter="true"
                        option-label="name"
                        style="height: 40px; max-width: calc(100% - 40px);"
                        reset-filter-on-hide
                        class="rounded-0"
                    />
                    <Button icon="pi pi-plus" style="height: 40px" severity="primary" @click.prevent="() => handleAddEngineer()"  />
                </div> 
            </FormField>
        </div>
        <div class="col-12 col-lg-12"> 
            <!-- <label class="me-3 fw-bold mb-2">{{$t("repair.title.engineer_list")}}</label> -->
            <!-- <FormField :label="$t('repair.title.engineer_list')" :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]" v-bind="isCompleted ? { path: 'engineers', 'vee-validate': v$ } : {}">  -->
            <FormField :label="$t('repair.title.engineer_list')" :label-class="[`fw-bold required`]" path="engineers" :vee-validate="v$"> 
                <Card :class="`section-card ${v$['engineers'].$invalid ? 'p-invalid border' : ''} `" >
                    <template #header>
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                            <span class="text-sm text-400 font-bolds section-txt-h" >{{$t('cm.list')}}</span> 
                        </div>
                    </template>
                    <template #content>
                    <div class="row">
                        <div class="col-12">
                            <div class="container pb-2">
                                <DataTable :value="engineerSource" tableStyle="" :paginator="false" id="wd-tb-engineer" striped-rows  > 
                                    <Column field="engineer_name" :header="$t('repair.engineer_name')"></Column>
                                    <Column :header="$t('cm.action')" class="text-end" style="width: 100px; text-align: end;">
                                    <template #body="{ data }">
                                        <div class="w-100 d-inline-flex gap-2 justify-content-end align-items-end">
                                            <Button 
                                                size="small" 
                                                icon="pi pi-trash" 
                                                class="bn-in-tb" style="width: 1.8rem; height: 1.8rem;"
                                                outlined severity="danger" 
                                                @click.prevent="() => handleDelEngineer(data)" 
                                                v-if="!isView"
                                            />
                                        </div>
                                    </template>
                                    </Column>

                                    <template #empty>
                                        <div class="col-12 d-flex justify-content-center">
                                            <span class="text-empty" v-if="!isView" >Please Choose value</span>
                                            <span class="text-empty" v-else >Empty Data.</span>
                                        </div>
                                    </template>
                                </DataTable>                                         
                            </div>
                        </div>
                    </div> 
                    </template>
                </Card>
            </FormField> 
        </div>
    </div>     
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { dateTimeNoSeconds, toastMsg } from "@/utils";
import { computed, onMounted, PropType, ref } from "vue"; 
import { useDataOptionService } from "@/services/data-options.service";
import { Option } from "@/services/model/common.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { RepairEngineer, RepairWorkOrderRecordReq, RepairWorkOrderRes } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import moment from "moment";
const dateFormat = "dd/mm/yy";
const toast = toastMsg();
const notification = useNotification();

const props = defineProps({
  infoValue: { type: Object as PropType<RepairWorkOrderRes>, required: true },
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
    formValue.value = {
      ...newValue,
      request_date: props.infoValue.request_date,
    };
    
    // v$.value.$reset();
    emit('update:modelValue', { ...newValue });
};

const visible = ref<boolean>(false);
const actionMode = ref<string | undefined>(undefined);
const formValue = ref<RepairWorkOrderRecordReq & { request_date?: any }>({});

const engineerSeleted = ref<Option | null>(null);
const engineerSource = ref<RepairEngineer[]>([]);

const dataOptionService = useDataOptionService(); 
const engineerOption = ref<Option[]>([]); 
const teamOption = ref<Option[]>([]); 
const isCompleted = computed<boolean>( () => !!props.modelValue.closed_date && props.mode === 'record' );
 
const role = ref({
  receive_date: { 
    required,
    valid: helpers.withMessage(
      "[Accept date] should be greater than to [Request date].",
      (value: any, vm: any) => {
        if (!value || !vm.request_date) return true;
        var receiveDate = new Date(value);
        receiveDate.setSeconds(0, 0);
        return receiveDate > new Date(vm.request_date);
      }
    ),
  },
  team_id: { required: requiredIf(isCompleted) },  
  engineers: {
    valid: helpers.withMessage(
      "The value is required",
      (value: any, vm: any) => {
        // if( !value ) return true;
        // console.log( value, vm )
        // return !(isCompleted.value && value?.length < 1);
        return !(value?.length < 1);
      }
    ),
  }, 
});


const formRules = computed<ValidationArgs>(() => {
  return role;
}); 

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });
     
const engineerOptionWrap = computed<Option[]>(() => {
    if (engineerSource.value?.length > 0) {
        return engineerOption.value.filter((option:Option) => !engineerSource.value.some( s => s.engineer_uuid === option.code ));
    } else {
        return engineerOption.value;
    }
});

defineExpose({
  update,
  getValue,
});

onMounted(async () => {
    try {
        const [
            engineerOptionsRes,
            teamOptionsRes,
        ] = await Promise.all([ 
            dataOptionService.getAssetRepairEngineer(), 
            dataOptionService.getTeam(), 
        ]);
                    
        engineerOption.value = engineerOptionsRes.data.data;
        teamOption.value = teamOptionsRes.data.data;


        if(!!props.modelValue.receive_date)
            props.modelValue.receive_date = new Date( moment( props.modelValue.receive_date ).format("YYYY/MM/DD HH:mm") );

        // formValue.value.repair_status = props.modelValue.repair_status;
        // formValue.value.sub_status = props.modelValue.sub_status;
        // formValue.value.team = props.modelValue.team;
        // formValue.value.team_id = props.modelValue.team_id;
        // formValue.value.uuid = props.modelValue.uuid;
        engineerSource.value = props.modelValue.engineers as any;
        formValue.value = {
          ...props.modelValue,
          request_date: props.infoValue.request_date,
      };
        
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
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                }
            }, 200);
            // toast.error("Please fill in required fields.");
            return;
        }
 
        formValue.value.engineers = engineerSource.value;
        formValue.value.team = dataOptionService.getOptionNameWithCode( teamOption.value, Number(formValue.value.team_id));
        const payload = { 
            uuid: formValue.value.uuid,
            receive_date: dateTimeNoSeconds(formValue.value.receive_date),
            team: formValue.value.team,
            team_id: formValue.value.team_id,
            engineers: formValue.value.engineers
        }

        return payload;
    } catch ( err ) {
        notification.error({ error:err });
    }
}

async function handleAddEngineer(){
    const newData = engineerSeleted.value; 
    const { code:engineer_uuid, name:engineer_name } = newData as any;
    if( !!newData ){
        engineerSource.value.push( { engineer_uuid, engineer_name } ); 
        engineerSeleted.value = null;
        
        updateValue("engineers", engineerSource.value);
    } 
}

async function handleDelEngineer(data:RepairEngineer){
    try {
        const result = await notification.deleteConfirm();
        if(!result.isConfirmed) return;

        const { engineer_uuid } = data;
        if( !!engineer_uuid ){
            engineerSource.value = engineerSource.value.filter( (f:RepairEngineer) => f.engineer_uuid !== engineer_uuid); 

            updateValue( 'engineers', engineerSource.value );
        }
    } catch ( err ) {
        notification.error({ error:err })
    }
}

</script>

<style lang="scss" >
    
    #wd-tb-engineer {
        &.p-datatable .p-datatable-header { 
            padding-inline: .5rem 1rem;
            padding-block: .5rem .5rem; 
            color: rgb(131, 131, 129);
            font-weight: 500;
            font-size: 12px;
        }        
    }
    // #wd-tb-engineer table.p-datatable-table th,
    // #wd-tb-engineer table.p-datatable-table td {
    //   font-size:clamp(10px, .9vw, 12px);
    // }
    #wd-tb-engineer.p-datatable .p-datatable-tbody tr.p-datatable-emptymessage td {
        background: #ffffff;
        text-align: center;
        font-style: italic;
        font-weight: 700;
        height: 32px !important;
    }
 
</style>

<style lang="scss" scoped >
    
    :deep(.p-calendar-disabled input:disabled) {
        border-right: 1px solid #b3b3b3 !important;
    }
 
</style>
  