<template>
<Dialog
  :draggable="false"
  :style="{ width: '65vw', marginTop: '60px', height: '100vh' }"
  :breakpoints="{ '1299px': '85vw', '575px': '90vw' }"
  :header="$t('repair.title.inspection.check_list')"
  :visible="visible"
  @update:visible="updateVisible"
  @after-hide="afterVisible"
  position="top"
  class="check-list-dialog"
  :content-props="{id: 'insp-modal-content'}"
  modal 
>
  <Loader :is-loading="loading" loading-text=""></Loader>
  <div class="container-xl container-fluid service-request-form-layout">
    <!-- <Divider align="left" type="solid" class="my-2 mb-0"> <b>{{ $t("pm_cal.tester") }}</b> </Divider> -->
    <div class="row">
      <div class="col-12 col-md-6 col-lg-4">
        <FormField row-column :label="$t('repair.inspection.date')" :label-class="['fw-bold']" path= "inspection_date" :vee-validate="v$"  >
          <span class="text-disabled" v-if="isView">{{ !!formValue.inspection_date ? moment(formValue.inspection_date).format("DD/MM/YYYY") : "-" }}</span> 
          <Calendar v-else
              :modelValue="formValue.inspection_date"
              @update:modelValue="handleInspValueUpdate('inspection_date', $event)"  
              date-format="dd/mm/yy" 
              :placeholder="$t('repair.inspection.date', {pre: $t('cm.choose')})"
              :disabled="isView"
              show-icon
          />
        </FormField>
      </div>
      <div class="col-12 col-lg-4">                             
        <FormField row-column :label="$t('repair.inspection.class')" :label-class="['fw-bold']" path= "repair_inspection_class" :vee-validate="v$" > 
            <span class="text-disabled" v-if="isView">{{ formValue.repair_inspection_class || "-" }}</span>
            <Dropdown v-else 
                :modelValue="formValue.repair_inspection_class"
                @update:modelValue="handleInspValueUpdate('repair_inspection_class', $event)"                
                :options="repairInspectionClassOption"
                :placeholder="$t('repair.inspection.class', {pre: $t('cm.choose')})"
                :filter="true"
                :showClear="true" 
                :disabled="isView"
                option-label="name"
                option-value="code"
                style="height: 40px;"
                reset-filter-on-hide
            /> 
        </FormField>
      </div>
      <div class="col-12 col-lg-4">                             
        <FormField row-column :label="$t('repair.inspection.type')" :label-class="['fw-bold']" path= "repair_inspection_type" :vee-validate="v$" > 
            <span class="text-disabled" v-if="isView">{{ formValue.repair_inspection_type || "-" }}</span>
            <Dropdown v-else 
                :modelValue="formValue.repair_inspection_type"
                @update:modelValue="handleInspValueUpdate('repair_inspection_type', $event)"                   
                :options="repairInspectionTypesOption"
                :placeholder="$t('repair.inspection.type', {pre: $t('cm.choose')})"
                :filter="true"
                :showClear="true" 
                :disabled="isView"
                option-label="name"
                option-value="code"
                style="height: 40px;"
                reset-filter-on-hide
            /> 
        </FormField>
      </div>              
    </div>
  </div>
  <Divider align="left" type="solid"></Divider>
  <NHealthBlockUI :is-block="!allowAction">
    <div class="container-xl container-fluid service-request-form-layout py-3">
      <div class="row">
        <div class="col-12 col-md-12"> 
          <table class="w-100 p-datatable">
            <colgroup>
              <col style="width: 40px;">
              <col style="min-width: 40px; max-width: 40%;">
              <col style="width: 10%; max-width: 10%;" >
              <col style="width: 10%; max-width: 10%;" >
              <col style="width: 10%; max-width: 10%;" >
              <col style="width: 30%; max-width: 30%;" >
            </colgroup>
            <thead class="p-datatable-thead">
              <tr>
                <th class="align-top"  colspan="2">{{ $t('pm_cal.tb.checklist_recoed') }}</th>
                <th class="align-top" >
                  <div class="d-flex gap-2">
                    <Checkbox v-if="!isView" v-model="checkPassAll" variant="filled" binary class="my-check-pass" @update:model-value="handleCheckedAll"  /> 
                    <span>{{ $t('pm_cal.tb.pass') }}</span>
                  </div>
                </th>
                <th class="align-top" >{{ $t('pm_cal.tb.fail') }}</th>
                <th class="align-top" >{{ $t('pm_cal.tb.none') }}</th>
                <th class="align-top" >{{ $t('pm_cal.tb.remark') }}</th>
              </tr>
            </thead>
            <tbody class="p-datatable-tbody">
              <template v-if="subjectSource.length < 1">
                <tr class="p-datatable-emptymessage">
                  <td colspan="6"><span class="text-empty">Data checklist is empty.</span></td>
                </tr>
              </template>
              <template v-for="(sub, index) of subjectSource">
                <tr class="my-subject-tr">
                  <td colspan="6">{{ sub.subject_name }}</td>
                </tr>
                <template v-for="(d, ind) of sub.detail"> 
                  <tr 
                    :class="[
                      (sub.is_show_class_type ? 'my-detail-tr-input': 'my-detail-tr'), 
                      (sub.is_show_class_type && ind % 2 === 0 ? 'row-odd bd-bottom-0' : '')
                    ]" >
                    <td class="align-top">{{ ind + 1 }}</td>
                    <td class="align-top">{{ d.detail_name }} <b>{{  !!d.const_of && !!d.const_value ? `( ${d.const_operator} ${d.const_value} ${d.const_unit} )` : '' }}</b></td>
                    <td class="align-top">
                      <!-- <template v-if="isView"> 
                        <i v-if="!!d.result && d.result[0] === 'pass'" class="pi pi-check" ></i> 
                      </template> -->
                      <Checkbox 
                        v-model="d.result" 
                        inputId="result-pass" 
                        name="checklist-result" 
                        value="pass"
                        class="my-check-pass"
                        variant="outlined"
                        :disabled="isView"
                        @change="(v:any) => handleChecked(['pass'], d, sub?.subject_id || 0)"
                      />
                    </td>
                    <td class="align-top">
                      <Checkbox
                        v-model="d.result" 
                        inputId="result-not-pass" 
                        name="checklist-result" 
                        value="not_pass" 
                        class="my-check-fail"
                        :disabled="isView"
                        @change="(v:any) => handleChecked(['not_pass'], d, sub?.subject_id || 0)"
                      >
                        <template #icon="{checked}">
                          <i v-if="checked" class="pi pi-times text-white" ></i>
                        </template>
                      </Checkbox>
                    </td>
                    <td class="align-top">
                      <Checkbox
                        v-model="d.result" 
                        inputId="result-none" 
                        name="checklist-result" 
                        value="none" 
                        class="my-check-none"
                        :disabled="isView"
                        @change="(v:any) => handleChecked(['none'], d, sub?.subject_id || 0)"
                      >
                        <template #icon="{checked}">
                          <i v-if="checked" class="pi pi-minus text-white" ></i>
                        </template>
                      </Checkbox>
                    </td>
                    <td class="align-top">
                      <template v-if="isView"> {{ d.remark }}</template>
                      <InputText v-else v-model="d.remark" :placeholder="$t('pm_cal.remark', {pre: $t('cm.input')})" style="height: 32px" />
                    </td>
                  </tr>

                  <tr :class="[(sub.is_show_class_type && ind % 2 === 0 ? 'row-odd' : '')]" v-if="!!d.const_of && !!d.const_value"  >
                    <td class="align-top">&nbsp;</td>
                    <td class="align-top" :colspan="device.isMobile.value ? 5: 1">
                      <div class="d-flex align-items-center gap-3 result-tb-const">
                        <span class="text-nowrap fw-bold"> {{ $t('repair.text.result') }}</span>
                          <template v-if="isView"> {{  numberWithComma( d.inspection_result  || "-" ) }}</template>
                          <InputText v-else v-model="d.inspection_result" :placeholder="$t('repair.inspection.result', {pre: $t('cm.input')})" style="height: 32px; width: 180px;" />
                        <span  class="text-nowrap fw-bold" v-if="!!d.const_unit"> {{ d.const_unit }}</span>
                        <span  class="text-nowrap fw-bold" v-else >&nbsp;</span>
                      </div>
                    </td>
                    <td class="align-top" colspan="4" v-if="!device.isMobile.value" >&nbsp;</td>
                  </tr>
                </template>

              </template>
            </tbody>
          </table>
        </div>
      </div>
      <div class="row p-2 p-md-4" v-if="device.isMobile.value">
        <Card  style="background-color: #d3d3d378;">
          <template #content>
              <div class="row m-0">
                <div class="col-12 col-md-4">
                    <FormField :label="$t('repair.inspection.approver')" :label-class="['fw-bold']"> 
                        <span class="text-disabled" v-if="isView">{{ formValue.repair_inspection_type || "-" }}</span>
                        <Dropdown v-else 
                            v-model="formValue.approve_uuid"               
                            :options="repairInspectionApproveOption"
                            :placeholder="$t('repair.inspection.approver', {pre: $t('cm.choose')})"
                            :filter="true"
                            :showClear="true" 
                            :disabled="isView"
                            option-label="name"
                            option-value="code"
                            style="height: 40px;"
                            reset-filter-on-hide
                        /> 
                    </FormField>  
                </div>
                <div class="col-12 col-md-4">
                  <FormField label="" :label-class="['fw-bold']" >
                      <Button 
                        severity="secondary" outlined 
                        :label="$t('repair.bn.inps_send_to_approve')" 
                        style="height: 38px;"
                        :disabled="!allowApprove"
                        @click.prevent="sendToApprove" 
                        v-if="!isView"
                      />
                      <!-- <Button 
                        severity="secondary" outlined 
                        :label="$t('repair.bn.recall')" 
                        style="height: 38px;"
                        :disabled="!allowRecall"
                        @click.prevent="recallApproval" 
                        v-if="isView && formValue.status === 'waiting_approve'" /> -->
                  </FormField>
                </div>
              </div>
          </template>
        </Card> 
      </div>
    </div>
  </NHealthBlockUI>

  <template #footer>
    <div class="row pt-4" style="row-gap: .75rem;">
      <div class="col-12 col-md-6 d-flex justify-content-start gap-3">
          <div class="d-flex align-items-center gap-3 w-100" v-if="!device.isMobile.value">
            <div class="d-flex gap-2 align-items-center w-100" v-if="isView">
              <span class="fw-bold" >{{ $t('repair.inspection.approver') }}: </span>
              <span class="text-disabled flex-grow-1" >{{ formValue.approve_name || "-" }}</span>
            </div>
            <Dropdown v-else 
                v-model="formValue.approve_uuid"               
                :options="repairInspectionApproveOption"
                :placeholder="$t('repair.inspection.approver', {pre: $t('cm.choose')})"
                :filter="true"
                :showClear="true" 
                :disabled="isView"
                option-label="name"
                option-value="code"
                style="height: 40px;"
                reset-filter-on-hide
            />  
            <Button 
              severity="secondary" outlined 
              :label="$t('repair.bn.inps_send_to_approve')" 
              style="height: 40px; width: 242px;" 
              @click.prevent="sendToApprove" 
              :disabled="!allowApprove" 
              v-if="!isView && formValue.status !== 'waiting_approve'"
            />
            <Button 
              severity="secondary" outlined 
              :label="$t('repair.bn.recall')" 
              style="height: 40px; width: 242px;" 
              @click.prevent="recallApproval" 
              v-if="isView && formValue.status === 'waiting_approve'"
            />
                      
          </div> 
      </div>
      <div class="col-12 col-md-6 d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" @click.prevent="() => submit(false)" v-if="!isView"/>
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="closeDialog" />
      </div>
    </div>
  </template>
</Dialog>    
</template>

<script setup lang="ts">
import Loader from "@/components/layout/Loader.vue"

import { useNotification } from "@/stores/notification.store";
import { computed, onMounted, ref } from "vue";
import { RepairInspectionDetail, RepairInspectionSubject, RepairWorkOrderInspectionReq } from "@/services/model/repair.model";

import { usePmCalAssetService } from "@/services/pm-cal.service";
import { useRepairAssetService } from "@/services/repair.service";
import { toastMsg, snakeCaseToCapitalCase, numberWithComma } from "@/utils";
import { AxiosError } from "axios";
import { Option } from "@/services/model/common.model";
import moment from "moment";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useDataOptionService } from "@/services/data-options.service";
import NHealthBlockUI from "@/components/layout/NHealthBlockUI.vue";
import { useDevice } from "@/stores/device.store";

  const STATUS_FOR_APPROVE = ["in_process", "reject"];
  const device = useDevice();
  const notification = useNotification(); 
  const toast = toastMsg();

  const dataOptionService = useDataOptionService(); 

  const formValue = ref<RepairWorkOrderInspectionReq & {
      status?: string | null; 
      approve_name?: string | null;
      approve_uuid?: string | null;
    }>({});

  const allowAction = computed<boolean>(() => (
    !!formValue.value.repair_inspection_class && 
    !!formValue.value.repair_inspection_type &&
    !!formValue.value.inspection_date 
  ));

  const allowApprove = computed<boolean>(() => (
    (!formValue.value.status || STATUS_FOR_APPROVE.includes( formValue.value.status || "" ) ) && allowAction.value && !!formValue.value.approve_uuid
  ));

  const allowRecall = computed<boolean>(() => (
    formValue.value.status === "pending_approve" && allowAction.value
  ));

  const role = ref({ 
    inspection_date: { required }, 
    repair_inspection_class: { required },
    repair_inspection_type: { required },
  });

  const formRules = computed<ValidationArgs>(() => {
    return role;
  });

  const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

  const repairService = useRepairAssetService();
  const repairInspectionTypesOption = ref<Option[]>([]);
  const repairInspectionClassOption = ref<Option[]>([]);
  const repairInspectionApproveOption = ref<Option[]>([]);

  const subjectSource = ref<RepairInspectionSubject[]>([]);
  const constantOf = ref<string[]>([]);
  
  const checkPassAll = ref<boolean>(false);
  const loading = ref<boolean>(false);
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false
    },
    isView: {
      type: Boolean,
      default: false
    },
    code: { type: String },
  });
  
  // const emit = defineEmits(['update:modelValue']);
  const emit = defineEmits<{
    (e: "update:modelValue", row: boolean): void | Promise<void>;
    (e: "on:after-hide", row: any): void | Promise<void>;
    (e: "on:submit", row: any): void | Promise<void>;
  }>();

  const visible = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value)
  });
  
  const updateVisible = (value:boolean) => {
    visible.value = value; 
  };
  
  const afterVisible = () => {
    // console.log( value )
    emit('on:after-hide', false);
  };
  
  const closeDialog = () => {
    visible.value = false;  
  };

  const submit = async (noneSubmit = false) => {
    try {
      loading.value = true;
      // console.log( noneSubmit );
      const valid = await v$.value.$validate();
      if (!valid) {
          const [ err ] = v$.value.$errors || [];
          setTimeout(() => {
              const mcontent = document.getElementById("insp-modal-content"); 
              const fcs = document.getElementById(`form-field-${err.$property}`); 
              if(!!fcs && !!mcontent){

                mcontent.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
              } 
          }, 200);
          return;
      }
      
      const detail = subjectSource.value.flatMap( (im:RepairInspectionSubject) => im.detail?.map( (m:RepairInspectionDetail) => ({
        id: m.id, 
        inspection_result: m.inspection_result,
        remark: m.remark,
        subject_id: m.subject_id,
        result: String(m.result),
        const_operator: m.const_operator,
        const_value: m.const_value,
        const_unit: m.const_unit,
      })));

      // console.log( detail );

      // return;
      
      // const checkListNotYet = detail.some( (s:any) => !s.result || s.length === 0 );
      if( !detail.some(s => ["pass","not_pass","none"].includes( s?.result ?? "" ) ) ){
        notification.error({message:"Can't submit because checklist detail is empty."});
        return;
      }

      const payload = { 
        repair_history_uuid: formValue.value.repair_history_uuid,
        repair_inspection_class: formValue.value.repair_inspection_class,
        repair_inspection_type: formValue.value.repair_inspection_type,
        repair_inspection_uuid: formValue.value.repair_inspection_uuid,
        inspection_date: formValue.value.inspection_date,
        detail,
      }
      
      // console.log( payload );
      const result = await notification.confirm("Are you sure for submit work order checklist?");
      if( !result.isConfirmed ) return;

      
      const res = await repairService.saveRepairInspection( payload );

      const { data:response } = res.data;
      
     
      
      // return;
      if( !!noneSubmit ) return response;

      emit('on:submit', response); 
      toast.success(`Submit repair inspection success.`)
      updateVisible(false);
    } catch( e ) {
      notification.error( {error :e})
    } finally { 
      // console.log( loading.value, !noneSubmit  );
      if( !noneSubmit ) loading.value = false;
      // console.log( loading.value  );
      
    }

  }
 
  onMounted(async () => {
    await onLoad();
  });

  const onLoad = async () => {
    try {  
      loading.value = true;
      const [
          repairInspectionOptionClassRes, 
          repairInspectionOptionTypeRes,
          repairInspectionApproveOptionTypeRes,
      ] = await Promise.all([
        dataOptionService.getRepairInspectionClass(),
        dataOptionService.getRepairInspectionType(),
        dataOptionService.getRepairInspectionApprove(),
      ]);

      repairInspectionClassOption.value = repairInspectionOptionClassRes.data.data;
      repairInspectionTypesOption.value = repairInspectionOptionTypeRes.data.data;
      repairInspectionApproveOption.value = repairInspectionApproveOptionTypeRes.data.data;

      initial();
    } catch ( e ) {
        console.log( e );
    } finally { loading.value = false; }
  }

  async function initial(){ 
    try { 
      const res = await repairService.getRepairWorkOrderInspection( props.code || "" );
      const { data } = res.data;
      const {
        repair_history_uuid,
        repair_inspection_class,
        repair_inspection_type,
        uuid,
        inspection_date,
        detail,
        status,
        approver,
        approve_name,
        approve_uuid,
      } = data;

      formValue.value =  { 
        repair_history_uuid, 
        repair_inspection_class, 
        repair_inspection_type, 
        repair_inspection_uuid: uuid, 
        status,
        approver,
        approve_name,
        approve_uuid,
        inspection_date: !!inspection_date ? new Date(inspection_date || "") : null
       };
      // checklistRemark.value = remark;
      // toolingSource.value = tooling as ToolingForWorkOrderRes[]; 
      const keyMap = new Map( (detail ?? [] ).map( (item:RepairInspectionDetail) => [item.subject_id, item] ) );
      
      const subject = Array.from( keyMap.values() ).map((m: RepairInspectionSubject) => ({
        subject_id: m.subject_id,
        subject_name: m.subject_name,
        is_show_class_type: !!m.is_show_class_type,
        detail: detail
          ?.filter((val: RepairInspectionDetail) => !!val.subject_id && val.subject_id === m.subject_id)
          ?.map((m: RepairInspectionDetail) => {

            return ({ ...m, result: [m.result] })
          }),
      }) as RepairInspectionSubject);

      v$.value.$reset();
      
      constantOf.value =  (detail ?? [] ).filter( f => !!f.const_of ).map( m => m.const_of ) as string[];

      subjectSource.value = subject;

      handleUpdateCheckedAll();
    } catch( e ) {
      if( e instanceof AxiosError ){
        const { data: {message} } = e.response as any;
        await notification.swal.fire("Error", message, "error");
      } else await notification.swal.fire("Error", "Error request.", "error");
      console.log( e );
      updateVisible(false);
    }
  }

  function handleChecked( v:any, data:RepairInspectionDetail, id:number | null ) {
    subjectSource.value.map( (sub:RepairInspectionSubject) => {
      if( sub.subject_id === id ){
        const newDetail = sub.detail?.map( (m:RepairInspectionDetail) => {
          return m.uuid === data.uuid ? {...m, result: (m.result as any)?.length < 1 ? [] : v } : {...m}
        });
        sub.detail = newDetail;
        return sub;
      } else return sub;
    });

    handleUpdateCheckedAll();
  }

  function handleCheckedAll( v:any ){
    if(v){
      subjectSource.value.map( (sub:RepairInspectionSubject) => { 
        const newDetail = sub.detail?.map( (m:RepairInspectionDetail) => ({...m, result: ['pass'] }) ) as any;
        sub.detail = newDetail as RepairInspectionDetail[];
        return sub;
      });
    } else {
      subjectSource.value.map( (sub:RepairInspectionSubject) => { 
        const newDetail = sub.detail?.map( (m:RepairInspectionDetail) => ({...m, result: [] }) ) as any;
        sub.detail = newDetail;
        return sub;
      });
    }
  }

  function handleUpdateCheckedAll() {
    const passAll = subjectSource.value.some( (s:RepairInspectionSubject) => s?.detail?.some( (sd:RepairInspectionDetail) => String(sd.result) !== "pass" ));


    checkPassAll.value = !passAll;
  }

  async function handleInspValueUpdate(key:string, e: any) {
      // console.log( key, formValue.value.inspection_date, e)
      if( key === 'inspection_date' && !!formValue.value.inspection_date) return;
      // console.log( key, formValue.value.inspection_date, e)
      const alreadyResult = formValue.value[key] != e 
        ? subjectSource.value.some( (s:RepairInspectionSubject) => s.detail?.some( (d:RepairInspectionDetail) => !!d.inspection_result ) ) 
        : false;

      const mes = "Inspection results are out. Changing the Class or Type of the data will clear the original data.";
      const confirms = !!alreadyResult ? await notification.confirm(mes, {icon: 'warning'}) : {isConfirmed: true};
      if( !confirms.isConfirmed ) return;

      const newValue = { ...formValue.value, [key]: e };
      formValue.value = { ...newValue }; 

      if( allowAction.value )
        await handleGetInspectionConstantValue();
  }

  async function handleGetInspectionConstantValue() {
    const payload = {
      repair_inspection_class: formValue.value.repair_inspection_class,
      repair_inspection_type: formValue.value.repair_inspection_type,
      const_of_list: constantOf.value,
    }
    const res = await repairService.getRepairInspectionConst( payload );
    const { data:constRes } = res.data;
    
    const subList =  subjectSource.value.filter( f => f.is_show_class_type ).map( m => m.subject_id );

    const dataMap = new Map( subjectSource.value.map( (items) => [items.subject_id, items]) );
    subList.forEach( id => {
      const subject = dataMap.get(id); 
      if( !subject ) return;

      for( const val of constantOf.value ){
        const dt = subject.detail?.find( d => d.const_of === val );
        const cv = constRes?.find( d => d.const_of === val );
        if( !!dt ){
          dt.const_operator = cv?.const_operator || null;
          dt.const_unit = cv?.const_unit || null;
          dt.const_value = cv?.const_value || null;
          dt.inspection_result = null;
        }
 
      }  
    })

    // console.log(subjectSource.value);
  }

  async function sendToApprove(){
    try {

      const submitRes = await submit(true);

      const payload = {
        uuid: submitRes?.uuid,
        approver_uuid: formValue.value.approve_uuid,
      }
      const sendToApproveRes = await repairService.sendToApproveRepairInspection(payload); 
      const { data: response} = sendToApproveRes.data;
      emit('on:submit', response);
      toast.success(`Submit repair inspection success.`)
      updateVisible(false);
    } catch( ex ) {
      console.log( ex );
    } finally { loading.value = false; }
  }

  async function recallApproval() {
    try {
      loading.value = true;
      
      const result = await notification.confirm("Are you sure you want to recall this approval request?");
      if (!result.isConfirmed) return;
      
      const uuid = formValue.value.repair_history_uuid;
      if (!uuid) {
        notification.error({ message: "Repair history uuid is empty." });
        return;
      }
      
      const res = await repairService.recallRepairInspectionApproval(uuid);
      const { data: response } = res.data;
      
      formValue.value.status = response.status;
      
      emit('on:submit', response);
      toast.success(`Recall repair inspection approval success.`);
      updateVisible(false);
    } catch (ex) {
      notification.error({ error: ex });
      console.log(ex);
    } finally { 
      loading.value = false; 
    }
  }

  function getApprove(code: string){
    const eng = repairInspectionApproveOption.value.find( f => f.code === code);

    // const { name } = eng as any;
    return eng?.name || null;
  }
  
  </script>
  
  <!-- #region Style -->
  <style lang="scss" >
    .check-list-dialog {
      .p-dialog-header {
        border-bottom: 1px solid #eee !important;
      }

      .p-datatable .p-datatable-tbody tr.p-datatable-emptymessage td {
        height: 32px !important;
        background-color: #ffffff;
        color: #bfbfbf;
        .text-empty {
          font-size: 10px;
        }
      }
      
      .p-datatable .p-datatable-tbody tr td {
        font-size: clamp(10px, .9vw, 13px); 
        word-break: break-all;
        word-wrap: break-word;
        text-wrap: balance;
      }
      
      .p-datatable .p-datatable-thead {
        position: sticky;
        top: -15px;
        z-index: 2;
      }

      .p-datatable .p-datatable-thead > tr > th {
        border-radius: 0px !important;
        background: #f8f9fa !important;
        transition: box-shadow 0.2s;
        .p-column-title { 
          font-size: clamp(10px, .9vw, 13px);
        }
      }

      .my-check-fail.p-checkbox-focused,
      .my-check-pass.p-checkbox-focused,
      .my-check-none.p-checkbox-focused{
        .p-checkbox-box{
          outline: 0px !important;
          border-color: var(--danger-color); 
          border-color: #ced4da; 
          box-shadow: none;
        }
      }

      .my-check-pass {
        .p-checkbox-box.p-highlight {
          border-color: var(--success-color);
          background: var(--success-color);
        }

        .p-checkbox-box.p-highlight:hover {
          border-color: var(--success-color);
          background: var(--success-color);
          color: #ffffff;
        }

        .p-checkbox-box:hover {
          border-color: var(--success-color); 
        }
      }

      .my-check-fail {
        .p-checkbox-box.p-highlight {
          border-color: var(--danger-color);
          background: var(--danger-color);
        }

        .p-checkbox-box.p-highlight:hover {
          border-color: var(--danger-color);
          background: var(--danger-color);
          color: #ffffff;
        }

        .p-checkbox-box:hover {
          border-color: var(--danger-color); 
        }
      }

      .my-check-none {
        .p-checkbox-box.p-highlight {
          border-color: var(--bluegray-600);
          background: var(--bluegray-600);
        }

        .p-checkbox-box.p-highlight:hover {
          border-color: var(--bluegray-600);
          background: var(--bluegray-600);
          color: #ffffff;
        }

        .p-checkbox-box:hover {
          border-color: var(--bluegray-600); 
        }
      }

      .check-list-dialog .my-check-pass .p-checkbox-box.p-highlight {
        border-color: var(--success-color);
        background: var(--success-color);
      }
      .p-checkbox .p-checkbox-box {
        border: 2px solid #ced4da;
        background: #ffffff;
        width: 22px;
        height: 22px;
        color: #495057;
        border-radius: 6px;
      }
    }
  </style>
  
  <style lang="scss" scoped>
    .option-title{
      font-weight: 600;
    }

    .option-sub{
      font-weight: 500;
      color: #757575;
      font-size: 10px;
      span{
        font-size: 10px; 
      }
    }

    .my-subject-tr {
      background-color: #757575;
      td {
        background-color: #16161626;
        color: rgb(0, 0, 0);
        font-weight: 600;
      }
    }

    .my-detail-tr {
      td {
        text-wrap: balance;
        word-wrap: break-word;
        line-height: 1.9;
        ::placeholder {
          color: rgb(116, 116, 116);
          opacity: .2; /* Firefox */
        }

        ::-ms-input-placeholder { /* Edge 12 -18 */
          color: rgb(116, 116, 116);
          opacity: .2;
        }
      } 
    }

    tr.my-detail-tr:nth-child(odd) {
      td {
        background-color: #fbfafa;
      } 
    }

    tr.row-odd{
      td {
        background-color: #fbfafa;
      }
    } 

    tr.bd-bottom-0{
      td {
        border-bottom-color: #fbfafa ;
      }
    } 

    .result-tb-const {
      span{
        min-width: 1rem;
      }
    }
  </style>
  <!-- #endregion -->