  <template>
  <Dialog
    :draggable="false"
    :style="{ width: '55vw', marginTop: '60px' }"
    :breakpoints="{ '1299px': '85vw', '575px': '90vw' }"
    :header="$t('pm_cal.title.check_list')"
    :visible="visible"
    @update:visible="updateVisible"
    @after-hide="afterVisible"
    position="top"
    class="check-list-dialog"
    modal 
  >
    <Loader :is-loading="loading" loading-text=""></Loader>
    <div class="container-xl container-fluid service-request-form-layout">
      <!-- <Divider align="left" type="solid" class="my-2 mb-0"> <b>{{ $t("pm_cal.tester") }}</b> </Divider> -->
      <div class="row mb-3" style="row-gap: .5rem;">
        <div class="col-12 col-md-6 pe-4"> 
          <label :class="`fw-bold ${ toolingSource.length < 1 && 'required'}`">{{ $t('pm_cal.tester') }}</label>
          <div class="flex-md-fill input-group-right field--search">
              <Dropdown
                v-model="toolingSeleted"
                :options="toolingOptionWrap"
                :placeholder="$t('cm.value', { pre: $t('cm.select') })"
                :filter="true"
                option-label="name"
                style="height: 40px; max-width: calc(100% - 40px);"
                reset-filter-on-hide
                class="rounded-0"
              >
                <template #value="{ value, placeholder }"> 
                  <div v-if="!!value" class="d-flex flex-row gap-2 align-items-center">
                    <div class="option-sub d-flex">
                      <Tag severity="secondary" :value="value.code"></Tag>
                    </div>
                    <div class="option-title">{{ value.category_name }}</div>
                  </div>
                  <span v-else> {{ placeholder }} </span>
                </template>
                <template #option="{ option, index}"> 
                  <div class="d-flex flex-row gap-2 align-items-center">
                    <div class="option-title" style="text-overflow: ellipsis; max-width: calc(100% - 80px); overflow: hidden;">{{ option.category_name }}</div>
                    <div class="option-sub d-flex">
                      <Tag severity="secondary" :value="option.code"></Tag>
                    </div>
                  </div>
                </template>
              </Dropdown>
              <Button icon="pi pi-plus" style="height: 40px" severity="primary" @click="handleAddTooling" />
          </div>
        </div>
        <div class="col-12 col-md-6 pe-4">
          <div class="d-flex flex-column flex-wrap align-items-start gap-4" style="row-gap: 5px !important">
            <label class="fw-bold required">{{ $t('pm_cal.checklist') }}</label>
            <div class="d-flex gap-5 align-items-baseline flex-wrap flex-grow-1">
              <div class="d-flex align-items-center gap-2">
                <RadioButton
                  v-model="formValue.checklist_by"
                  inputId="checklist-by-nhtalth"
                  name="checklist-by"
                  value="nhealth"
                />
                <label for="checklist-by-nhtalth" class="ml-2">N Health</label>
              </div>
              <div class="d-flex align-items-center gap-2 flex-grow-1">
                <RadioButton
                  v-model="formValue.checklist_by"
                  inputId="checklist-by-hospital"
                  name="checklist-by"
                  value="hospital"
                />
                <label for="repair-hospital" class="ml-2">Hospital</label> 
              </div>
            </div>
          </div>          
        </div> 
      </div>
      <div class="row">
         <div class="col-12 col-md-12">
          <DataTable :value="toolingSource" tableStyle="" :paginator="false"> 
            <Column field="category_name" :header="$t('pm_cal.category_name')"></Column>
            <Column field="code" :header="$t('pm_cal.code')"></Column>
            <Column field="serial_no" :header="$t('pm_cal.serial_no')"></Column>
            <Column field="calibrated_date" :header="$t('pm_cal.calibrated_date')">
              <template #body="{ data }">
                <span v-format:date="data.calibrated_date"></span>
              </template>
            </Column>
            <Column field="certificate_no" :header="$t('pm_cal.certificate_no')"></Column>
            <Column header="">
              <template #body="{ data }">
                <div class="d-inline-flex gap-2 justify-content-center align-items-center" style="width: 100px">
                  <Button size="small" icon="pi pi-trash" outlined severity="danger" @click.prevent="() => onDelete(data)" />
                </div>
              </template>
            </Column>

            <template #empty>
                <div class="col-12 d-flex justify-content-center">
                    <span class="text-empty">Please Choose value tooling</span>
                </div>
            </template>
          </DataTable>
        </div>       
      </div>

      <Divider align="left" type="solid"></Divider>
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
                    <Checkbox v-model="checkPassAll" variant="filled" binary class="my-check-pass" @update:model-value="handleCheckedAll"  /> 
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
                <tr class="my-detail-tr" v-for="(d, ind) of sub.detail">
                  <td class="align-top">{{ ind + 1 }}</td>
                  <td class="align-top">{{ d.detail_name }}</td>
                  <td class="align-top">
                    <Checkbox 
                      v-model="d.result" 
                      inputId="result-pass" 
                      name="checklist-result" 
                      value="pass"
                      class="my-check-pass"
                      variant="outlined"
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
                      @change="(v:any) => handleChecked(['none'], d, sub?.subject_id || 0)"
                    >
                      <template #icon="{checked}">
                        <i v-if="checked" class="pi pi-times text-white" ></i>
                      </template>
                    </Checkbox>
                  </td>
                  <td class="align-top">
                    <InputText v-model="d.remark" :placeholder="$t('pm_cal.remark', {pre: $t('cm.enter')})" style="height: 32px" />
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>

      <Divider align="left" type="solid"></Divider>
      <div class="row">
        <div class="col-12 col-md-12">
          <label class="fw-bold">{{ $t('pm_cal.remark') }}</label>
          <Textarea v-model="formValue.remark" :rows="3" />
        </div>
      </div>
    </div>
    <template #footer>
      <div class="row pt-4">
        <div class="col-12 d-flex justify-content-end gap-3">
          <Button :label="$t('general.save')" @click.prevent="submit" />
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
  import { 
    ToolingForWorkOrderRes, 
    PmCalWorkOrderCheckListDetailRes,
    PmCalWorkOrderCheckListSubject, 
    PmCalWorkOrderCheckListRes 
  } from "@/services/model/pm-cal.model";

  import { usePmCalAssetService } from "@/services/pm-cal.service";
  import { toastMsg, snakeCaseToCapitalCase } from "@/utils";
  import { AxiosError } from "axios";
  const notification = useNotification(); 
  const toast = toastMsg();

  const formValue = ref<PmCalWorkOrderCheckListRes>({});
  const pmcalPlanService = usePmCalAssetService();
  const toolingOption = ref<ToolingForWorkOrderRes[]>([]);

  // const checklistSeleted = ref<string>("nhealth");
  
  const checklistRemark = ref<string | null | undefined>("");
  const toolingSeleted = ref<ToolingForWorkOrderRes | null>(null);
  const toolingSource = ref<ToolingForWorkOrderRes[]>([]);

  const subjectSource = ref<PmCalWorkOrderCheckListSubject[]>([]);
  const checkPassAll = ref<boolean>(false);
  const loading = ref<boolean>(false);
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false
    },
    workOrderNo: { type: Number },
    categoryId: { type: Number },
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

  const submit = async () => {
    try {
      loading.value = true;
      if( toolingSource.value.length < 1 ){
        notification.error({message:"Please Choose value tooling"});
        return;
      }
      
      const detail = subjectSource.value.flatMap( (im:PmCalWorkOrderCheckListSubject) => im.detail?.map( m => ({
        pm_cal_checklist_detail_id : m.pm_cal_checklist_detail_id,
        result : String(m.result),
        remark : m.remark
      })));

      // console.log( detail );

      // return;
      
      // const checkListNotYet = detail.some( (s:any) => !s.result || s.length === 0 );
      if( detail.filter(v=>v?.result === "pass" || v?.result === "not_pass").length < 1 ){
        notification.error({message:"Can't submit because checklist detail is empty."});
        return;
      }

      const tooling = toolingSource.value.map( (tl:ToolingForWorkOrderRes) => ({ toolings_calibration_history_uuid: tl.toolings_calibration_history_uuid }));

      const payload = {
        work_order_no: props.workOrderNo,
        remark: formValue.value.remark,
        checklist_by: formValue.value.checklist_by,
        pm_cal_checklist_uuid: formValue.value.pm_cal_checklist_uuid,
        detail,
        tooling
      }
      
      const result = await notification.confirm("Are you sure for submit work order checklist?");
      if( !result.isConfirmed ) return;

      const res = await pmcalPlanService.submitCheckListWorkOrderManagement( payload );

      const { data:response } = res.data; 
      emit('on:submit', response);
      
      toast.success(`Submit checklist for work order ${props.workOrderNo} success.`)
      updateVisible(false);
    } catch( e ) {
      notification.error( {error :e})
    } finally { loading.value = false; }

  }
  
  const toolingOptionWrap = computed<ToolingForWorkOrderRes[]>(() => {
    if (toolingSource.value?.length > 0) {
      return toolingOption.value.filter((option:ToolingForWorkOrderRes) => !toolingSource.value.some( s => s.uuid === option.uuid ));
    } else {
      return toolingOption.value;
    }
  });
 
  onMounted(async () => {
    await onLoad();
  });

  const onLoad = async () => {
    try {  
      loading.value = true;
      const [
          toolingSourceRes, 
      ] = await Promise.all([
          pmcalPlanService.toolingForWorkOrderManagement(),
      ]);
      toolingOption.value = toolingSourceRes.data.data;

      initial();
    } catch ( e ) {
        console.log( e );
    } finally { loading.value = false; }
  }

  async function initial(){ 
    try { 
      const res = await pmcalPlanService.checkListForWorkOrderManagement( { work_order_no: props.workOrderNo, category_id: props.categoryId } );
      const { data } = res.data;
      const { remark, detail, tooling } = data;
      formValue.value = data;
      checklistRemark.value = remark;
      toolingSource.value = tooling as ToolingForWorkOrderRes[];

      const subject = Array.from( 
        new Map( detail?.map((item:PmCalWorkOrderCheckListDetailRes) => [item.subject_id, item]) ).values() 
      ).map( (m:PmCalWorkOrderCheckListDetailRes) => {
        return {
          subject_id: m.subject_id,
          subject_name: m.subject_name,
          detail: detail?.filter( (val:PmCalWorkOrderCheckListDetailRes) => ( !!m.subject_id && val.subject_id === m.subject_id ) ).map( (m:any) => ({...m, result:[m.result]}))
        } as PmCalWorkOrderCheckListSubject
      });

      // console.log( subject );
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

  async function handleAddTooling(){
    const newData = toolingSeleted.value; 
    if( !!newData ){
      toolingSource.value = [...toolingSource.value, (newData as ToolingForWorkOrderRes)]; 
      toolingSeleted.value = null;
    } 
  }

  async function onDelete(data:ToolingForWorkOrderRes){
    try {
      const result = await notification.deleteConfirm();
      if(!result.isConfirmed) return;

      const { uuid } = data;
      if( !!uuid ){
        toolingSource.value = toolingSource.value.filter( (f:ToolingForWorkOrderRes) => f.uuid !== uuid);  
      }
    } catch ( err ) {
      notification.error({ error:err })
    }
  }

  function handleChecked( v:any, data:PmCalWorkOrderCheckListDetailRes, id:number | null ) {
    subjectSource.value.map( (sub:PmCalWorkOrderCheckListSubject) => {
      if( sub.subject_id === id ){
        const newDetail = sub.detail?.map( (m:PmCalWorkOrderCheckListDetailRes) => {
          return m.pm_cal_checklist_detail_id === data.pm_cal_checklist_detail_id ? {...m, result: (m.result as [])?.length < 1 ? [] : v } : {...m}
        });
        sub.detail = newDetail;
        return sub;
      } else return sub;
    });

    handleUpdateCheckedAll();
  }

  function handleCheckedAll( v:any ){
    if(v){
      subjectSource.value.map( (sub:PmCalWorkOrderCheckListSubject) => { 
        const newDetail = sub.detail?.map( (m:PmCalWorkOrderCheckListDetailRes) => ({...m, result: ['pass'] }) );
        sub.detail = newDetail;
        return sub;
      });
    } else {
      subjectSource.value.map( (sub:PmCalWorkOrderCheckListSubject) => { 
        const newDetail = sub.detail?.map( (m:PmCalWorkOrderCheckListDetailRes) => ({...m, result: [] }) );
        sub.detail = newDetail;
        return sub;
      });
    }
  }

  function handleUpdateCheckedAll() {
    const passAll = subjectSource.value.some( (s:PmCalWorkOrderCheckListSubject) => s?.detail?.some( (sd:PmCalWorkOrderCheckListDetailRes) => String(sd.result) !== "pass" ));


    checkPassAll.value = !passAll;
  }

  </script>
  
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
  </style>
  