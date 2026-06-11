<template> 
    <NHealthPage :title="$t('repair.title.inspection.approve_form')" :on-load="onLoad" :loading="setLoading" > 
        <div class="row" style="row-gap: 1.25rem;"> 
            <!-- #region asset detail -->
            <div class="col-12">
                <Card>
                <template #content>
                    <div class="row mx-0"> 
                        <!-- #region repair work order 1 -->
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.date')" :label-class="['fw-bold']">
                                <span class="text-description">{{ !!infoValue.request_date ? moment(infoValue.request_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.work_order')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.work_order_no || "-" }}</span>
                            </FormField>
                        </div>                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.repair_status || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.sub_status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.sub_status || "-") }}</span>
                            </FormField>
                        </div>                                                        
                        <!-- #endregion -->

                        <!-- #region repair work order 2 -->
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.asset_id')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.asset_id || '-' }}</span>
                            </FormField>
                        </div>                             
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.code')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.code || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.type_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.asset_type_name_en }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.category_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.category_name_en || "-" }}</span>
                            </FormField>
                        </div>
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 3 --> 
 
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.brand_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.brand_name_en || '-' }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.model_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.model_name || "-" }}</span>
                            </FormField>
                        </div>
                        
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.risk_level')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.risk_level }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                                <FormField :label="$t('repair.serial')" :label-class="['fw-bold']">
                                    <span class="text-description">{{ infoValue.serial_no || "-" }}</span>
                                </FormField>
                        </div> 

                        <!-- #endregion -->
                            
                        <!-- #region repair work order 4 -->
                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.type')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.request_type || "-") }}</span>
                            </FormField>
                        </div>  
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.urgent_status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.urgent_status || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.supplier_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.supplier || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.warranty')" :label-class="['fw-bold']">
                                <!-- <span class="text-description">{{ !!infoValue.warranty_end_date ? moment(infoValue.warranty_end_date).format("YYYY-MM-DD") : "-" }}</span> -->
                                {{ !!infoValue.warranty_end_date ? `${$t(`repair.${infoValue.warranty}`)} ${moment(infoValue.warranty_end_date).format("DD/MM/YYYY")}` : "-" }}
                            </FormField>
                        </div> 
                            
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 5 -->
                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.department')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.request_department || "-" }}</span>
                            </FormField>
                        </div>  
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.request_name || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.contact.name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.contact_name || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.contact.phone')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.contact_tel_no || "-" }}</span>
                            </FormField>
                        </div> 
                            
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 6 -->
                            
                        <div class="col-12">
                            <FormField :label="$t('repair.cause_of_failure')" :label-class="['fw-bold']">
                                <pre class="text-description text-pre min-h-25" style="min-height: 103px;" >{{ infoValue.symptom || '-' }}</pre>
                            </FormField>
                        </div>
                            
                        <!-- #endregion -->
                            
                        <!-- #region Insspection Detail --> 
                        <div class="col-12" > 
                            <!-- <Divider align="left" type="solid" class="my-2 mb-0"> <b>{{ $t("pm_cal.tester") }}</b> </Divider> -->
                            <div class="row">
                                <div class="col-12 col-lg-3">
                                    <FormField row-column :label="$t('repair.inspection.date')" :label-class="['fw-bold']" >
                                        <span class="text-disabled" >{{ !!inspValue.inspection_date ? moment(inspValue.inspection_date).format("DD/MM/YYYY") : "-" }}</span>  
                                    </FormField>
                                </div>
                                <div class="col-12 col-lg-3">
                                    <FormField row-column :label="$t('repair.inspection.name')" :label-class="['fw-bold']" >
                                        <span class="text-disabled" >{{ snakeCaseToCapitalCase(inspValue.inspection_name || "-") }}</span>  
                                    </FormField>
                                </div>             
                            <!-- </div> 
                            <div class="row">  -->
                                <!-- <div class="col-12 col-lg-3">                             
                                    <FormField row-column :label="$t('repair.inspection.class')" :label-class="['fw-bold']" > 
                                        <span class="text-disabled" >{{ inspValue.repair_inspection_class || "-" }}</span> 
                                    </FormField>
                                </div>
                                <div class="col-12 col-lg-3">                             
                                    <FormField row-column :label="$t('repair.inspection.type')" :label-class="['fw-bold']" > 
                                        <span class="text-disabled" >{{ inspValue.repair_inspection_type || "-" }}</span> 
                                    </FormField>
                                </div> -->
                                <div class="col-12 col-lg-3">                             
                                    <FormField row-column :label="`${$t('repair.inspection.class')} / ${$t('repair.inspection.type')}`" :label-class="['fw-bold']" > 
                                        <span class="text-disabled" >
                                            {{ inspValue.repair_inspection_class || "-" }} / {{ inspValue.repair_inspection_type || "-" }}
                                        </span> 
                                    </FormField>
                                </div>              
                                <div class="col-12 col-lg-3">                             
                                    <FormField row-column :label="$t('repair.inspection.status')" :label-class="['fw-bold']" > 
                                        <div class="text-disabled border-0 bg-white" > 
                                            <TagInspectionStatus :status="inspValue.status ?? ''" /> 
                                        </div> 
                                    </FormField>
                                </div>              
                            </div> 
                            <Divider align="left" type="solid" class="my-2" ></Divider> 
                            <div class="row service-request-form-layout py-3">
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
                                                    disabled 
                                                />
                                                </td>
                                                <td class="align-top">
                                                    <Checkbox
                                                        v-model="d.result" 
                                                        inputId="result-not-pass" 
                                                        name="checklist-result" 
                                                        value="not_pass" 
                                                        class="my-check-fail"
                                                        disabled 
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
                                                        disabled
                                                    >
                                                        <template #icon="{checked}">
                                                        <i v-if="checked" class="pi pi-minus text-white" ></i>
                                                        </template>
                                                    </Checkbox>
                                                </td>
                                                <td class="align-top"><span class="remark">{{ d.remark }}</span></td>
                                            </tr>

                                            <tr :class="[(sub.is_show_class_type && ind % 2 === 0 ? 'row-odd' : '')]" v-if="!!d.const_of && !!d.const_value"  >
                                                <td class="align-top">&nbsp;</td>
                                                <td class="align-top" :colspan="device.isMobile.value ? 5: 1">
                                                    <div class="d-flex align-items-center gap-3 result-tb-const">
                                                        <span class="text-nowrap fw-bold"> {{ $t('repair.text.result') }}</span>
                                                        <span > {{  numberWithComma( d.inspection_result  || "-" ) }}</span>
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
                            </div> 
                        </div> 
                        <!-- #endregion -->
                    </div>
                </template>
                </Card> 
            </div> 
            <!-- #endregion -->  
            <div class="col-12" v-if="(!!inspValue.status && inspValue.status != REPAIR_INSP_STATUS.InProcess)">
                <Card>
                    <template #content>
                        <div class="row">
                            <div class="col-12">
                                <FormField :label="$t('cm.reason')" :label-class="['fw-bold']" v-bind="judgToReject ? { path:'reason', 'vee-validate':v$ } : {}" > 
                                    <div v-if="!statusIsWatingApprove || !canBeAction" class="text-description text-pre" style="min-height: 103px; line-height: 1.454;" v-html="formValue.reason || '-'"></div> 
                                    <Textarea v-else class="w-100" v-model="formValue.reason" :placeholder="`${$t('cm.reason', {pre: $t('cm.enter')})}`" :rows="3" />
                                </FormField> 
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
        </div>


        <!-- #region Button action -->
        <div class="row" style="row-gap: 8px;">
            <div class="d-flex w-100 justify-content-between">
                <!-- #region button left -->
                <div class="d-flex justify-content-start align-items-center gap-3">
                    <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
                </div>
                <!-- #endregion -->
                
                <!-- #region button right -->      
                <div class="d-flex justify-content-start justify-content-sm-end align-items-center gap-3" v-if="prmissionApprove"> 
                    <template v-if="canBeAction">
                        <Button :label="$t('general.approve')" style="width: 128px" @click.prevent="()=>handleApprove('approve')"  />
                    </template>
                    <template v-if="canBeAction">
                        <Button severity="danger" :label="$t('general.reject')"  style="width: 128px" @click.prevent="()=>handleApprove('reject')" />
                    </template>
                </div>
                <!-- #endregion --> 
             </div>
                
        </div>  
        <!-- #endregion -->
    </NHealthPage>

    <MyButtonScrollTopOrBottom />
</template>
      
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";

import { useNotification } from "@/stores/notification.store";
import { computed, ref } from "vue";
import { useRepairAssetService } from "@/services/repair.service";
import moment from "moment";

import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, requiredIf } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import { toastMsg, snakeCaseToCapitalCase, numberWithComma } from "@/utils"; 
import { useUserService } from "@/services/user.service";
import { Users } from "@/services/model/user.model";
import { RepairInspectionDetail, RepairInspectionJudgmentReq, RepairInspectionSubject, RepairWorkOrderInfo, REPAIR_INSP_STATUS, RepairInspection } from "@/services/model/repair.model"; 
import Button from "primevue/button"; 
import { useDevice } from "@/stores/device.store";
import MyButtonScrollTopOrBottom from "@/components/content/MyButtonScrollTopOrBottom.vue";
import TagInspectionStatus from "./content/TagInspectionStatus.vue";
import { useUserStore } from "@/stores/user.store";
 
const userStrore = useUserStore(); 
const notification = useNotification(); 
const toast = toastMsg();
const route = useRoute();
const router = useRouter();
const device = useDevice();
const userService = useUserService(); 

const infoValue = ref<RepairWorkOrderInfo & {warranty?: string | null} >({});

const inspValue = ref<RepairInspection & {
    status?: string | null;
    approve_name?: string | null;
    approve_uuid?: string | null;
    inspection_name?: string | null;
}>({});

const formValue = ref<RepairInspectionJudgmentReq>({});

const subjectSource = ref<RepairInspectionSubject[]>([]);

const repairService = useRepairAssetService();

const setLoading = ref<boolean>(false); 

const userInfo = ref<Users | null>(null);  

const prmissionApprove = computed<boolean>( () => userStrore.isPermission('portal_repair_inspection_approve') ); 
const statusIsWatingApprove = computed<boolean>( () => inspValue.value.status === REPAIR_INSP_STATUS.WaitingApprove ); 
const canBeAction = computed<boolean>( () => inspValue.value.approver === userInfo.value?.username && statusIsWatingApprove.value );
const judgToReject = computed<boolean>( () => judgmentResult.value === false );

const role = ref({ 
    reason: { 
        required: helpers.withMessage("Please enter reason for reject repair inspection.",requiredIf(judgToReject) )
    }, 
});

const formRules = computed<ValidationArgs>(() => {
  return role;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false }); 
 
const judgmentResult = ref(true);
const loading = ref<boolean>(false);

async function onLoad() {
    try {  
      loading.value = true;
      const [
          userRes,  
      ] = await Promise.all([
        userService.getUser(), 
      ]);

      userInfo.value = userRes.data.data;
      await initial();
    } catch ( e ) {
        console.log( e );
    } finally { loading.value = false; }
}

async function initial(){
    if (!!route.params.code) {
        const { code } = route.params;
        const res = await repairService.getRepairWorkOrderInfoToApproveInspection(String(code)).catch(e => console.log(e)) as any;
        
        const { repair_data, inspection_data, reason } = res.data.data;

        infoValue.value = repair_data;   

        inspValue.value =  { 
            ...inspection_data,
            inspection_date: !!inspection_data.inspection_date ? new Date(inspection_data.inspection_date || "") : null
        };

        formValue.value.uuid = inspValue.value.uuid;
        formValue.value.reason = !statusIsWatingApprove.value ? reason : null;
        initial_inspection(inspection_data.detail);
    }
}

function initial_inspection(detail:RepairInspectionDetail[]){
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
    subjectSource.value = subject;
}
 
async function handleApprove(appreveResult:string){
    try {
        judgmentResult.value = (appreveResult === 'approve');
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

        const result = await notification.confirm(`Are you sure for ${appreveResult} inspection repair work order no ${infoValue.value.work_order_no}`);
        if( !result.isConfirmed ) return;        
        
        await handleLoading(true);
        const payload = {
            reason: formValue.value.reason,
            result: appreveResult,
            uuid: formValue.value.uuid
        }

        await repairService.approveInspection( payload ); 
        toast.success(`${snakeCaseToCapitalCase( appreveResult )} repair inspection success.`);
        back();
    } catch( e ) {
      notification.error( {error :e})
    } finally { 
        await handleLoading(false);
    }
} 


function handleLoading( load: boolean = false ){ 
    return new Promise( r => {
      if( load ){
        setLoading.value = true;
        r( true );
      } else {
        setTimeout( () => {
          setLoading.value = false;
          r( false );
        }, 600 );
      }    
    });
}

async function back(){ 
    void router.push({ name: "lessor-repair-inspection-approve" });
} 
  
</script>

<style lang="scss">
.field-not-empty > :first-child,
.this-field-not-empty
{
    /* styles ที่ต้องการ */
    border: 1px solid red;
}

.p-button.p-component.p-button-icon-only.p-datepicker-trigger{
  border-radius: 4px;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.p-calendar-w-btn .p-inputtext {
  border-radius: 4px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s;
}

.fade-enter-from, .fade-leave-to {
    opacity: 0;
} 

.p-calendar-disabled input:disabled {
    border-right: 1px solid #b3b3b3 !important;
}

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

.p-datatable .p-datatable-tbody tr td .remark {
  font-size: clamp(10px, .9vw, 13px); 
  word-break: break-all;
  word-wrap: break-word;
  text-wrap: balance;
}
</style>
      