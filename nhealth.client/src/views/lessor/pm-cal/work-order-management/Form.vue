<template>
  <NHealthPage :title="$t(titleComp)" :on-load="onLoad" :loading="setLoading" >
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="row mx-0">
              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.work_order')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.work_order_no }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.code')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.code || "-" }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.asset_id')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.asset_id || '-' }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.serial')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.serial_no || "-" }}</span>
                </FormField>
              </div>

              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.type_name')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.asset_type_name_en }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.category_name')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.category_name_en || "-" }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.brand_name')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.brand_name_en || '-' }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.model_name')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.model_name || "-" }}</span>
                </FormField>
              </div>

              <div class="col-12 col-md-3">
                <FormField :label="$t('report.department')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.department_name || "-" }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.risk_level')" :label-class="['fw-bold']">
                  <span class="text-description">{{ criteriaValue.risk_level || "-" }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('report.current_status')" :label-class="['fw-bold']">
                  <span class="text-description">{{ snakeCaseToCapitalCase(currentStatus || "-") }}</span>
                </FormField>
              </div>

            </div>
          </template>
        </Card>
      </div>
    </div>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="row mx-0">
              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.plan_action')" :label-class="['fw-bold']">
                  <span class="text-description">{{ (criteriaValue?.plan_action || "-").toUpperCase() }}</span>
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('asset.pm.plan_type')" :label-class="['fw-bold']">
                  <span class="text-description">{{ snakeCaseToCapitalCase(criteriaValue.plan_type || "-") }}</span> 
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.team')" :label-class="['fw-bold']">
                  <!-- <span class="text-description">{{ criteriaValue.team_name || '-' }}</span> -->
                  <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.team_name || "-" }}</span>
                  <Dropdown
                    v-model="criteriaValue.team_id"
                    :options="teamOption"
                    :placeholder="$t('pm_cal.work_order_status', { pre: $t('cm.select') })"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 32px"
                    reset-filter-on-hide
                    v-else
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-3">
                <FormField :label="$t('pm_cal.vendor')" :label-class="['fw-bold']">
                  <!-- <span class="text-description">{{ criteriaValue.vendor_name || "-" }}</span> -->
                  <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.vendor_name || "-" }}</span>
                  <Dropdown
                    v-model="criteriaValue.vendor_id"
                    :options="vendorOption"
                    :placeholder="$t('pm_cal.vendor', { pre: $t('cm.select') })"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 32px"
                    reset-filter-on-hide
                    v-else
                  />   
                </FormField>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>


    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.work_order_status')" path="status" :vee-validate="v$" :label-class="['fw-bold']" >
                    <span v-if="isApproveProcess || (isPmAction && isCompleted)" class="text-description">{{ snakeCaseToCapitalCase(criteriaValue.status || "-")  }}</span>
                    <Dropdown
                      v-model="criteriaValue.status"
                      :options="workOrderStatusOption"
                      :placeholder="$t('pm_cal.work_order_status', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true"
                      @change="handleStatusChange"
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide
                      v-else
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.work_order_result')"  path="pm_cal_result" :vee-validate="v$" v-if="isCompleted && !isApproveProcess" :label-class="['fw-bold']">
                    <Dropdown
                      v-model="criteriaValue.pm_cal_result"
                      :options="workOrderResultOption"
                      :placeholder="$t('pm_cal.work_order_result', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true"
                      :disabled="noInput"
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.work_order_result')"  path="pm_cal_result" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ snakeCaseToCapitalCase(criteriaValue.pm_cal_result || "-")  }}</span>
                    <Dropdown
                      v-model="criteriaValue.pm_cal_result"
                      :options="workOrderResultOption"
                      :placeholder="$t('pm_cal.work_order_result', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true"
                      :disabled="noInput"
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide
                      v-else
                    />
                  </FormField>
                </div>
                                
                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.distribute_date')"  path="distribute_date" :vee-validate="v$" v-if="(isCompleted || isCannot || isCancel || isPending) && isProcess && !isApproveProcess" :label-class="['fw-bold']">
                    <Calendar 
                      v-model="criteriaValue.distribute_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.distribute_date', { pre: $t('cm.select') })"
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.distribute_date')"  path="distribute_date" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ (!!criteriaValue.distribute_date && moment(criteriaValue.distribute_date).format("YYYY/MM/DD")) || "-"  }}</span>
                    <Calendar 
                      v-model="criteriaValue.distribute_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.distribute_date', { pre: $t('cm.select') })"
                      v-else
                    />
                  </FormField>
                </div>
                
                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.date')"  path="pm_cal_date" :vee-validate="v$" v-if="isCompleted && !isApproveProcess" :label-class="['fw-bold']">
                    <Calendar 
                      v-model="criteriaValue.pm_cal_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.date', { pre: $t('cm.select') })"
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.date')"  path="pm_cal_date" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ !!criteriaValue.pm_cal_date && moment(criteriaValue.pm_cal_date).format("YYYY/MM/DD") || "-"  }}</span>
                    <Calendar 
                      v-model="criteriaValue.pm_cal_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.date', { pre: $t('cm.select') })"
                      v-else
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.complete_date')" path="completion_date" :vee-validate="v$" v-if="isCompleted && !isApproveProcess" :label-class="['fw-bold']">
                    <Calendar 
                      v-model="criteriaValue.completion_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.complete_date', { pre: $t('cm.select') })"
                      :disabled="noInput"
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.complete_date')" path="completion_date" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ !!criteriaValue.completion_date && moment(criteriaValue.completion_date).format("YYYY/MM/DD") || "-"  }}</span>
                    <Calendar 
                      v-model="criteriaValue.completion_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.complete_date', { pre: $t('cm.select') })"
                      :disabled="noInput"
                      v-else
                    />
                  </FormField>
                </div> 

                <div class="col-12 col-md-6" v-if="!isPmAction && isCompleted">
                  <FormField :label="$t('pm_cal.issue_date')"  path="issue_date" :vee-validate="v$" :label-class="['fw-bold']" v-if="isCompleted && !isApproveProcess">
                    <Calendar 
                      v-model="criteriaValue.issue_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.issue_date', { pre: $t('cm.select') })"
                      :disabled="noInput"
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.issue_date')"  path="issue_date" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ !!criteriaValue.issue_date && moment(criteriaValue.issue_date).format("YYYY/MM/DD") || "-"  }}</span>
                    <Calendar 
                      v-model="criteriaValue.issue_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.issue_date', { pre: $t('cm.select') })"
                      :disabled="noInput"
                      v-else
                    />
                  </FormField>
                </div>


                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.engineer')" path="engineer_by" :vee-validate="v$" :label-class="['fw-bold']" v-if="(isCompleted || isCannot || isCancel || isPending) && isProcess && !isApproveProcess">
                    <Dropdown
                      v-model="criteriaValue.engineer_by"
                      :options="engineerOptionWrap"
                      :placeholder="$t('pm_cal.engineer', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true"
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide 
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.engineer')" path="engineer_by" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.engineer_name || "-"  }}</span>
                    <Dropdown
                      v-model="criteriaValue.engineer_by"
                      :options="engineerOptionWrap"
                      :placeholder="$t('pm_cal.engineer', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true"
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide 
                      v-else
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.approver')" path="approve_by" :vee-validate="v$" :label-class="['fw-bold']" v-if="isCompleted && !isApproveProcess">
                    <Dropdown
                      v-model="criteriaValue.approve_by"
                      :options="approverOptionWrap"
                      :placeholder="$t('pm_cal.approver', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true" 
                      :disabled="noInput"
                      option-label="name"
                      option-value="code"
                      style="height: 40px" 
                      reset-filter-on-hide
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.approver')" path="approve_by" :label-class="['fw-bold']" v-else>
                    <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.approve_name || "-"  }}</span>
                    <Dropdown
                      v-model="criteriaValue.approve_by"
                      :options="approverOptionWrap"
                      :placeholder="$t('pm_cal.approver', { pre: $t('cm.select') })"
                      :filter="true"
                      :showClear="true" 
                      :disabled="noInput"
                      option-label="name"
                      option-value="code"
                      style="height: 40px" 
                      reset-filter-on-hide
                      v-else
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.reason')" path="reason" :label-class="['fw-bold']" v-bind="isCannot && isProcess ? {'vee-validate' : v$} : {}">
                    <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.reason || "-" }}</span>
                    <Dropdown
                      v-model="criteriaValue.reason"
                      :options="workOrderReasonOption"
                      :placeholder="$t('pm_cal.reason', { pre: $t('cm.select') })"
                      :showClear="true" 
                      option-label="name"
                      option-value="name"
                      style="height: 40px"
                      editable
                      reset-filter-on-hide
                      :disabled="!(criteriaValue.status === WORKORDER_STATUS.cannot)"
                      v-else
                    />
                  </FormField> 
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('pm_cal.cost')" :label-class="['fw-bold']">
                    <span v-if="isApproveProcess" class="text-description">{{ criteriaValue.pm_cal_cost || "-" }}</span>
                    <InputNumber class="w-100" v-model="criteriaValue.pm_cal_cost" :placeholder="`${$t('pm_cal.cost', {pre: $t('cm.enter')})}`" v-else />
                  </FormField>
                </div>

                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.remark')" path="remark" :vee-validate="v$" :label-class="['fw-bold']" v-if="(isCannot || isCancel) && isProcess">
                    <Textarea class="w-100" v-model="criteriaValue.remark" :placeholder="`${$t('pm_cal.remark', {pre: $t('cm.enter')})}`" :rows="3" />
                  </FormField>
                  <FormField :label="$t('pm_cal.remark')" path="remark" :label-class="['fw-bold']" v-else>
                    <pre v-if="isApproveProcess" class="text-description">{{ criteriaValue.remark || "-" }}</pre>
                    <Textarea class="w-100" v-model="criteriaValue.remark" :placeholder="`${$t('pm_cal.remark', {pre: $t('cm.enter')})}`" :rows="3" v-else />
                  </FormField>
                </div> 

                <div class="col-12 col-md-12" id="pm-cal-upload"> 
                    <MyFileUpload
                      ref="fileUploadImageRef"
                      file-type="image"
                      accept-files=".jpg,.jpeg,.png,.pdf" 
                      :initial-files="workOrderFileUpload"
                      :upload-function="onUploadCert"
                      :download-function="pmcalPlanService.downloadWorkOrderCert"
                      :disabled="isApproveProcess"
                      @on:deleted="handleRemoveFileUpload"
                      is-confirm-remove
                      v-if="( workOrderFileUpload.length > 0 && isApproveProcess ) || !isApproveProcess"
                      :class-name="['bd-required']"
                    >
                      <template #message>
                        <!-- <span class="text-danger" style="font-size: 0.8em">** Only one file with maximum upload size 3MB</span> -->
                        <span class="text-danger text-center" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</span>
                        <span class="text-danger text-center" style="font-size: 0.8em">* JPG, PNG, PDF</span>
                      </template>

                      <template #buttonDownload="{files}"> 
                        <div class="d-flex w-100s justify-content-start gap-2">
                          <!-- {{ files.result?.file_result }} -->
                          <template v-if="isCompleted && files.result?.file_result.length > 0 && files.result?.file_result[0]?.is_certificate === 'y'">
                            <Button
                              v-if="files.result?.status === 'success' || files.result?.status === 'error'"
                              icon="pi pi-download"
                              rounded
                              outlined 
                              size="small"
                              style="width: 30px !important; height: 30px !important"
                              class="px-0"
                              @click="handleDownloadOriginalCert(files.result?.file_result[0]?.uuid)"
                              :disabled="!(
                                (files.result?.file_result[0]?.download_count === 0) || 
                                useStrore.isPermission('portal_pm_work_order_approval_edit')
                              )"
                              v-tooltip.top="{ value: 'Download Original', showDelay: 80, hideDelay: 80 }"
                            />
                            <Button
                              v-if="files.result?.status === 'success' || files.result?.status === 'error'"
                              icon="material-symbols-outlined"
                              rounded
                              outlined 
                              size="small"
                              style="width: 30px !important; height: 30px !important"
                              class="px-0"
                              @click="handleDownloadCopyCert(files.result?.file_result[0]?.uuid)"
                              v-tooltip.top="{ value: 'Download Copy', showDelay: 80, hideDelay: 80 }"
                            >
                              <span class="material-symbols-outlined">file_copy</span>
                            </Button> 
                          </template>
                          <template v-else>
                            <Button
                              v-if="files.result?.status === 'success' || files.result?.status === 'error'"
                              icon="pi pi-download"
                              rounded
                              outlined 
                              size="small"
                              style="width: 30px !important; height: 30px !important"
                              class="px-0"
                              @click="handleDownloadFile(files.result?.file_result[0]?.uuid)"
                            />
                          </template>
                        </div>


                      </template>
                    </MyFileUpload>  
                </div>

              </div>              
            </div>
          </template>
        </Card>
      </div>
    </div>

    <div class="row" v-if="((criteriaValue.can_approve === 'y' && isApproveProcess) || (isApproved || APPROVED.includes(currentStatus))) && isPmAction" >
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-sm-6">
                  <FormField :label="$t('pm_cal.issue_date')"  path="issue_date" :label-class="['fw-bold']" v-if="isWaitingApprove && !isProcess">
                    <!-- <template #subfixLabel >
                      <small class="text-danger"><b>*</b>For approve</small>
                    </template> -->
                    <Calendar 
                      v-model="criteriaValue.issue_date" 
                      showIcon 
                      dateFormat="yy/mm/dd"
                      :placeholder="$t('pm_cal.issue_date', { pre: $t('cm.select') })"
                    />
                  </FormField>
                  <FormField :label="$t('pm_cal.issue_date')" path="issue_date" :label-class="['fw-bold']" v-else > 
                    <span class="text-description">{{ !!criteriaValue.issue_date && moment(criteriaValue.issue_date).format("YYYY/MM/DD") || "-"  }}</span>
                  </FormField> 
                </div>
                
                <div class="col-12 col-sm-6" v-if="isWaitingApprove && (criteriaValue.can_approve === 'y' && isApproveProcess)">
                  <FormField :label="$t('pm_cal.none_checklist')" path="show_none_checklist" :label-class="['fw-bold']">
                    <div class="d-flex align-items-center gap-2" style="height: 40px;">
                        <Checkbox v-model="showNone" inputId="show-none-1" name="show" :binary="true" :disabled="!isWaitingApprove" />
                        <label for="show-none-1" class="ml-2">{{$t('cm.show')}}</label>
                    </div>
                  </FormField>
                </div>

                <div class="col-12 col-sm-12">
                  <FormField :label="$t('pm_cal.reason')" path="approve_reason" :label-class="['fw-bold']" v-if="isWaitingApprove"> 
                    <!-- <template #subfixLabel >
                      <small class="text-danger"><b>*</b>For reject</small>
                    </template> -->
                    <Textarea class="w-100" v-model="criteriaValue.approve_reason" :placeholder="`${$t('pm_cal.reason', {pre: $t('cm.enter')})}`" :rows="3" />
                  </FormField>
                  <FormField v-else  :label="$t('pm_cal.reason')" path="approve_reason" :vee-validate="v$" :label-class="['fw-bold']">
                    <pre class="text-description">{{ criteriaValue.approve_reason || "-" }}</pre>
                  </FormField>


                </div>
              </div>
              <div class="row" style="row-gap: 8px;" v-if="useStrore.isPermission('portal_pm_work_order_approval_edit') && !isApproved && !isProcess" >
                <!-- button left -->
                <div class="col-12 col-sm-6 d-flex justify-content-start align-items-center gap-3">
                  &nbsp;
                </div>

                <!-- button right -->      
                <div class="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end align-items-center gap-3">
                  <Button :label="$t('cm.reject')" severity="danger" style="width: 100px;" @click.prevent="handleApprove(WORKORDER_STATUS.reject)" />
                  <Button 
                    severity="success" 
                    style="width: 100px;"
                    :label="$t('cm.approve')" 
                    @click.prevent="handleApprove(WORKORDER_STATUS.completed)" 
                    class="btn-success" 
                  /> 
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>

    <div class="row p-pm-cal-form" style="row-gap: 8px;">
      <!-- button left -->
      <div class="col-12 col-sm-6 d-flex justify-content-start align-items-center gap-3">
        <Button 
          :label="$t('pm_cal.bn.check_list')" 
          @click.prevent="showChecklist = true; 
          showDialogChecklist = true" 
          v-if="criteriaValue?.plan_action === PM_CAL_ACTION.pm && isProcess && !isApproveProcess"
        />
        <Button
          severity="secondary" 
          outlined 
          :label="$t('cm.preview')" 
          @click.prevent="handlePreviewCert"
          v-if="criteriaValue?.plan_action === PM_CAL_ACTION.pm && !!criteriaValue?.pm_cal_checklist_uuid && !isCompleted"
        />
        <Button
          severity="secondary" 
          outlined 
          :label="$t('pm_cal.bn.change_approver')" 
          @click.prevent="handleChangeApprover"
          v-if="
          criteriaValue?.plan_action === PM_CAL_ACTION.pm
          && criteriaValue?.status === WORKORDER_STATUS.waiting_approve
          && useStrore.isPermission('portal_pm_cal_work_order_manage_process')
          "
        />
        <!-- <Button
          severity="secondary" 
          outlined 
          :label="$t('pm_cal.bn.print_copy')" 
          @click.prevent="handlePrintCopyCert"
          v-if="criteriaValue?.plan_action === PM_CAL_ACTION.pm && !!criteriaValue?.pm_cal_checklist_uuid && isCompleted"
        /> -->
      </div>

      <!-- button right -->      
      <div class="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end align-items-center gap-3">
        <Button 
          severity="success" 
          :label="$t('pm_cal.bn.submit_to_approve')" 
          @click.prevent="onSubmitedToApprove" 
          class="btn-success"
          :disabled="criteriaValue?.status !== 'pending'"
          v-if="criteriaValue?.plan_action === PM_CAL_ACTION.pm && isProcess && !isApproveProcess"
        />
        <Button :label="$t('general.save')" @click.prevent="save(false)" v-if="isProcess && !isApproveProcess" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
      </div>

      <!-- <Signature /> -->
    </div>

  </NHealthPage>

  <transition name="bounce" appear>
    <template v-if="showDialogChecklist">
      <form-check-list
        v-model="showChecklist"
        :work-order-no="Number(criteriaValue.work_order_no)" 
        :category-id="Number(criteriaValue.category_id)" 
        @on:after-hide="showDialogChecklist = false"
        @on:submit="onCheckListSubmit"
        
      ></form-check-list> 
    </template> 
  </transition>

  <!-- <transition name="bounce" appear> -->
    <Dialog 
      :visible.sync="isModalVisible" 
      :draggable="false"
      :style="{ width: '30vw', marginTop: '60px' }"
      :breakpoints="{ '1199px': '60vw', '575px': '90vw' }"
      :header="$t('user.signature')"
      @update:visible="(e:any) => isModalVisible = e "
      position="top"
      modal
    >
    <div class="container-xl container-fluid service-request-form-layout">
      <Signature @on:save="(sign:any) => handleSignatured(sign)" />
    </div>
      <!-- <div class="d-flex gap-2">
        <Button label="Confirm" @click="confirmAction" />
        <Button label="Cancel" @click="cancelAction" />
      </div> -->
    </Dialog> 
  <!-- </transition> -->

</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import Signature from "@/components/content/MySignature.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormCheckList from "./FormCheckList.vue";
 
import { useNotification } from "@/stores/notification.store";
import { computed, ref } from "vue";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { PmCalWorkOrderManagement, PmCalWorkOrderManagementFileRes, PmCalWorkOrderManagementProcess } from "@/services/model/pm-cal.model";
import moment from "moment";
import { FileUploadImageResItem, Option } from "@/services/model/common.model";
import { useDataOptionService } from "@/services/data-options.service";

import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, requiredIf, helpers } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import { toastMsg, snakeCaseToCapitalCase } from "@/utils";
import { FileItem } from "@/components/content/interface";
import { useUserStore } from "@/stores/user.store";
import { useUserService } from "@/services/user.service";
import { Users } from "@/services/model/user.model";
import { AxiosError, AxiosResponse } from "axios";

const WORKORDER_STATUS = {
  pending: "pending",
  cancel: "cancel",
  cannot: "cannot",
  completed: "completed",
  open_work_order: "open_work_order",
  waiting_approve: "waiting_approve",
  reject: "reject",
}

const PM_CAL_ACTION = {
  pm: "pm",
  cal: "cal",
}

const APPROVE_PROCESS:string[] | null | undefined = ['waiting_approve', 'completed'];
const APPROVED:string[] | null | undefined = ['reject', 'completed'];
const IGNORE_STATUS:string[] | null | undefined = ['reject', 'open_work_order'];

const useStrore = useUserStore();
const notification = useNotification(); 
const toast = toastMsg();
const route = useRoute();
const router = useRouter();
const userService = useUserService();


const criteriaValue = ref<PmCalWorkOrderManagementProcess>({}); 
const action = ref<string>(route.params.action as string);
const hasData = ref<Boolean>(false)
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);

const dataOptionService = useDataOptionService();

const engineerOption = ref<Option[]>([]);
const approverOption = ref<Option[]>([]);

const workOrderStatusOption = ref<Option[]>([]);
const workOrderResultOption = ref<Option[]>([]);
const workOrderReasonOption = ref<Option[]>([]);
const teamOption = ref<Option[]>([]);
const vendorOption = ref<Option[]>([]);

const workOrderFileUpload = ref<FileItem[]>([]);
const setLoading = ref<boolean>(false);
const isModalVisible = ref<boolean>(false);
const modalResult = ref<any>(null);

const showNone = ref<boolean>(true);
const currentStatus = ref<string>("");
const userInfo = ref<Users | null>(null);
const isEngineer = ref<boolean>(false);
const isApprover = ref<boolean>(false);
const resultApprove = ref<string>("");

const isProcess = computed<boolean>(() => action.value === "process");
const isPmAction = computed<boolean>(() => String(criteriaValue.value.plan_action) === PM_CAL_ACTION.pm);
const isWaitingApprove = computed<boolean>(() => String(criteriaValue.value.status) === WORKORDER_STATUS.waiting_approve);
const isApproveProcess = computed<boolean>(() => (APPROVE_PROCESS.includes( String(criteriaValue.value.status) ) && String(criteriaValue.value.plan_action) === PM_CAL_ACTION.pm) || action.value === "approve" );
const isApproved = computed<boolean>(() => APPROVED.includes(String(criteriaValue.value.status)) );
const noInput = computed<boolean>(() => {
  if(String(criteriaValue.value.plan_action) === PM_CAL_ACTION.pm && String(criteriaValue.value.status) === WORKORDER_STATUS.pending )
    return false;

  if( String(criteriaValue.value.status) != WORKORDER_STATUS.completed ) return true;
  return false;
});

const isCompleted = computed<boolean>(() => {
  if( String(criteriaValue.value.status) === WORKORDER_STATUS.completed ) return true; 

  return false;  
}); 

const isCompletedCal = computed<boolean>(() => {
  // console.log( criteriaValue.value.plan_action )
  if( String(criteriaValue.value.status) === WORKORDER_STATUS.completed && String(criteriaValue.value.plan_action) === PM_CAL_ACTION.cal ) return true; 

  return false;  
}); 
const isCancel    = computed<boolean>(() => String(criteriaValue.value.status) === WORKORDER_STATUS.cancel);
const isCannot    = computed<boolean>(() => String(criteriaValue.value.status) === WORKORDER_STATUS.cannot);
const isPending   = computed<boolean>(() => String(criteriaValue.value.status) === WORKORDER_STATUS.pending);

const titleComp   = computed<string>(() => {
  const act = action.value;
  if( act === 'process' ) return 'pm_cal.title.work_order_management_process'
  else if ( act === 'approve' )  return 'pm_cal.title.work_order_management_approve'
  else return 'pm_cal.title.work_order_management_review'
});

const showChecklist = ref<boolean>(false);
const showDialogChecklist = ref<boolean>(false);

const formRules = computed<ValidationArgs>(() => ({
  status: { required },
  pm_cal_result:  { required: requiredIf( isCompleted ) },
  engineer_by:    { required: requiredIf( 
    [WORKORDER_STATUS.completed, WORKORDER_STATUS.cancel, WORKORDER_STATUS.cannot,WORKORDER_STATUS.pending].includes(String(criteriaValue.value.status)) 
  )},
  approve_by:     { required: requiredIf( isCompleted ) },
  distribute_date:{ required: requiredIf( 
    [WORKORDER_STATUS.completed, WORKORDER_STATUS.cancel, WORKORDER_STATUS.cannot,WORKORDER_STATUS.pending].includes(String(criteriaValue.value.status))
  )},
  issue_date:     { 
    required: requiredIf( isCompletedCal ) || requiredIf( ( criteriaValue.value.can_approve === 'y' && isWaitingApprove ) ),
    valid: helpers.withMessage(
      "[Issue date] should be greater than or equal to [completed date].",
      (value: any, vm: any) => { 
        if( !isCompleted.value ) return true;

        return ( vm.status === WORKORDER_STATUS.completed && ( new Date(value) >= new Date(vm.completion_date) ) )
      }
    ),
  },
  completion_date:{ required: requiredIf( isCompleted ) },
  pm_cal_date:    { required: requiredIf( isCompleted ) },
  reason:         { required: requiredIf( [WORKORDER_STATUS.cannot].includes(String(criteriaValue.value.status)) )},
  remark:         { required: requiredIf( [WORKORDER_STATUS.cancel, WORKORDER_STATUS.cannot].includes(String(criteriaValue.value.status)) )}, 
}));

const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true, $scope: false });
 

async function onLoad() {
  try { 
    await initial();
    // console.log( criteriaValue.value );
    const { plan_action } = criteriaValue.value
    const [
      workOrderResultRes, 
      workOrderStatusRes, 
      workOrderReasonRes, 

      engineerOptionRes,
      approverOptionRes,

      teamOptionRes,
      vendorOptionRes,
      userInfoRes,
    ] = await Promise.all([
      dataOptionService.getAssetPmCalWorkOrderResult(), 
      dataOptionService.getAssetPmCalWorkOrderStatus(plan_action || null),
      dataOptionService.getAssetPmCalWorkOrderReason(),
      dataOptionService.getAssetPmCalEngineer(),
      dataOptionService.getAssetPmCalApprover(),
      dataOptionService.getTeam(),
      dataOptionService.getVendor(),
      userService.getUser(),
    ]);

    workOrderResultOption.value = workOrderResultRes.data.data;
    workOrderStatusOption.value = workOrderStatusRes.data.data;
    workOrderReasonOption.value = workOrderReasonRes.data.data;
    
    engineerOption.value = engineerOptionRes.data.data;
    approverOption.value = approverOptionRes.data.data;

    
    teamOption.value = teamOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    
    
    // if( !(isCompleted.value || isCompletedCal.value) ){
    //   criteriaValue.value.engineer_by = !engineerOption.value.some( s => s.code === criteriaValue.value.engineer_by ) ? null : criteriaValue.value.engineer_by;
    //   criteriaValue.value.approve_by = !approverOption.value.some( s => s.code === criteriaValue.value.approve_by ) ? null : criteriaValue.value.approve_by;
    // }
    
    if( isProcess.value ) {

      criteriaValue.value.engineer_by = !engineerOption.value.some( s => s.code === criteriaValue.value.engineer_by ) ? null : criteriaValue.value.engineer_by;
      criteriaValue.value.approve_by = !approverOption.value.some( s => s.code === criteriaValue.value.approve_by ) ? null : criteriaValue.value.approve_by;
      
      userInfo.value = userInfoRes.data.data;
      isEngineer.value = engineerOption.value.some( s => s.code === userInfo.value?.uuid );
      isApprover.value = approverOption.value.some( s => s.code === userInfo.value?.uuid );

      // const sameRole = criteriaValue.value.engineer_by === criteriaValue.value.approve_by;
      criteriaValue.value.engineer_by = !!isEngineer.value && !criteriaValue.value.engineer_by ? (userInfo.value?.uuid || null) : criteriaValue.value.engineer_by;
      criteriaValue.value.approve_by = userInfo.value?.uuid === criteriaValue.value.approve_by && criteriaValue.value.engineer_by === userInfo.value?.uuid ? null : criteriaValue.value.approve_by;
    }

    // console.log( criteriaValue.value.approve_by, criteriaValue.value );
    if( isApproveProcess.value ) {
      criteriaValue.value.approve_name = await getApprove(  criteriaValue.value.approve_by ?? ""  );
      criteriaValue.value.engineer_name = await getEngineer(  criteriaValue.value.engineer_by ?? ""  );
    }
    // console.log(  criteriaValue.value.engineer_by, isEngineer.value )
  } catch (err) {
    notification.error({ error: err });
  }
}

async function initial(){
  if (!!route.params.code) {
    const { code } = route.params;
    const res = await pmcalPlanService.getPmCalWorkOrderManagement(String(code)).catch(e => console.log(e)) as any;
    
    criteriaValue.value = res.data.data;
    criteriaValue.value.distribute_date = !!criteriaValue.value.distribute_date ? new Date(String(criteriaValue.value.distribute_date)) : null;
    criteriaValue.value.issue_date = !!criteriaValue.value.issue_date ? new Date(String(criteriaValue.value.issue_date)) : null;
    criteriaValue.value.completion_date = !!criteriaValue.value.completion_date ? new Date(String(criteriaValue.value.completion_date)) : null;
    criteriaValue.value.pm_cal_date = !!criteriaValue.value.pm_cal_date ? new Date(String(criteriaValue.value.pm_cal_date)) : null;
    currentStatus.value = String(criteriaValue.value.status);
    
    if( IGNORE_STATUS?.includes(currentStatus.value) && !isApproveProcess.value ){
      criteriaValue.value.status = null;
    }

    // console.log( !isProcess, isProcess.value  );
    if( !isProcess.value ){
      criteriaValue.value.approve_reason = null;
    }

    showNone.value = criteriaValue.value.show_none_checklist === 'y'; 
    const files = (criteriaValue.value.files || []).map( (m:PmCalWorkOrderManagementFileRes) => ({ 
      result: {
        status: "default",
        file_result: [
          {
            ...m,
            uuid: m.file_uuid,
            result: true,
            file_name: m.file_name,
          },
        ],
      }, 
    }));

    workOrderFileUpload.value = files;
  }
} 

const engineerOptionWrap = computed(() => {
  const filters = engineerOption.value.filter((option) => option.code !== criteriaValue.value.approve_by);
  if (criteriaValue.value.approve_by === criteriaValue.value.engineer_by && isProcess.value ) {
    criteriaValue.value.engineer_by = null;
  }
  return filters;
});

const approverOptionWrap = computed(() => {
  const filters = approverOption.value.filter((option) => option.code !== criteriaValue.value.engineer_by);
  if (criteriaValue.value.approve_by === criteriaValue.value.engineer_by && isProcess.value ) {
    criteriaValue.value.approve_by = null;
  }
  return filters;
});

function clear() {
  criteriaValue.value = { };
  hasData.value = false;
  dataTableRef.value?.search({ page_index: 0 });
}
 
async function save(isApprove:boolean = false) { 

  const valid = await v$.value.$validate();
  if (!valid) {
    toast.error("Please fill in required fields.");
    return;
  }

  const { status, issue_date, completion_date, pm_cal_checklist_uuid } =  criteriaValue.value;

  if( status === WORKORDER_STATUS.completed && ((issue_date || 0) < (completion_date || 0)) ){
    toast.error("[Issue date] should be greater than or equal to [completed date].");
    return;
  }

 
  const result = !isApprove ? await notification.confirm("Are you sure for submit action?") : {isConfirmed: true}; 
  if( !result.isConfirmed ) return;

  try { 
    handleLoading(true);
    const { work_order_no } = criteriaValue.value;
    const files = fileUploadImageRef.value?.getFiles() as FileItem[];
    
    const fileResult = files.flatMap( (m:FileItem) => {
      const { result:{file_result} } = m; 
      return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, work_order_no }));;
    });

    const payload = {
      work_order_no,
      uuid: criteriaValue.value.uuid,
      pm_cal_result: criteriaValue.value.pm_cal_result,
      engineer_by: criteriaValue.value.engineer_by,
      approve_by: criteriaValue.value.approve_by,
      distribute_date: criteriaValue.value.distribute_date,
      status: !!isApprove ? WORKORDER_STATUS.waiting_approve : criteriaValue.value.status,
      issue_date: criteriaValue.value.issue_date,
      completion_date: criteriaValue.value.completion_date,
      pm_cal_date: criteriaValue.value.pm_cal_date,
      pm_cal_cost: criteriaValue.value.pm_cal_cost,
      remark: criteriaValue.value.remark,
      reason: criteriaValue.value.reason,
      team_id: criteriaValue.value.team_id,
      vendor_id: criteriaValue.value.vendor_id,
      files: fileResult,
      pm_cal_checklist_uuid,
    } as PmCalWorkOrderManagement;

    pmcalPlanService.pmCalWorkOrderManagement( payload ).then( res => {
      !isApprove && toast.success( "Save success!" );

      // back();
    }).catch( err => {
      notification.error({ error: err });
    })

    // console.log( criteriaValue.value, fileResult );
  } catch ( e ) {
    console.log( e );
  } finally {
    handleLoading(false);
  }
}

async function onSubmitedToApprove() {
    await removeError();

    const form = criteriaValue.value;
    const { pm_cal_checklist_uuid } = form;
    let isRequired = false;
    const fillEmpty = ['pm_cal_result', 'approve_by', 'pm_cal_date', 'completion_date']?.filter( s => !form[s] );
    if( fillEmpty?.length > 0 ){
      fillEmpty.forEach( (e, i) => {
        const elm = document.querySelector(`#form-field-${e}`) as HTMLElement | null;
        if( !!elm ) {
          elm.tabIndex = i;
          elm?.classList.add('field-not-empty');
          elm.insertAdjacentHTML('afterend', `<div class="d-error d-flex flex-column gap-0 pt-1"><span class="p-error">The value is required</span></div>`);

          if( i > 0 ) return;

          if (!elm.matches(':focus')) {
            elm.focus({ preventScroll: true })
            setTimeout( () => elm.tabIndex = -1 , 400 )
          }
        } else {
          console.log( e )
        }
      }); 
      isRequired = true;
    }

    const files = fileUploadImageRef.value?.getFiles() as FileItem[];
    if( files?.length < 1 && !pm_cal_checklist_uuid && isPmAction ){ 
      const elm = document.querySelector(`#pm-cal-upload`) as HTMLElement | null;
      if( !!elm ){ 
        elm?.classList.add('field-not-empty');
        elm.insertAdjacentHTML('afterend', `<div class="d-error d-flex flex-column gap-0 pt-1"><span class="p-error">The value is required</span></div>`);
 

        if (!elm.matches(':focus')) {
          elm.focus({ preventScroll: true })
          setTimeout( () => elm.tabIndex = -1 , 400 )
        } 
      }
      isRequired = true; 
    }

    if( isRequired ) {
      await notification.alert('', {
        html: `
          <div class="alert-popup">
            <p>Ensure these fields are filled before clicking "Submit to Approve"</p>
            <ui>
              <li>Status</li>
              <li>Distribute Date</li>
              <li>Completed Date</li>
              <li>Engineer</li>
              <li>Result</li>
              <li>Approver</li>
              <li>Upload at least one file or complete a checklist</li> 
            </ui>
          </div>
        `,
        icon: 'warning'
      });
      setTimeout( async () => { await removeError(); }, 5000 );
      return;
    }

    try { 
        let ingoreChecklist = { isConfirmed : false };
        if( !pm_cal_checklist_uuid && isPmAction ){
          ingoreChecklist = await notification.confirm( '', {
            html: `<span>You haven't completed the checklist yet. <br /> Do you want to proceed with the approval request?</span>`
          }); 
          if( !ingoreChecklist.isConfirmed ) return;
        }  
        const result = !!ingoreChecklist?.isConfirmed ? ingoreChecklist : await notification.confirm("Do you want to submit send to approve it?");

        if( !result.isConfirmed ) return;
        await save(true);
        
        toast.success("Submit to Approve Success");
        back();
    } catch (err) {
        notification.error({ error: err });
    }  


}

async function onUploadCert(file: File) {
  return pmcalPlanService.uploadCert(file)
  .then((res) => {
    const { data: f } = res.data as any; 
    // console.log( f );
    // formValue.value.file_uuid = f.file_uuid;
    return f;
  })
  .catch(() => ({ file_result: [{ result: false }] }));
}

async function back(){

  if( !!router.options.history.state.back ) void router.back();

  if( action.value === 'approve' )
    void router.push({ name: "lessor-pm-cal-work-order-approvement" });
  else 
    void router.push({ name: "lessor-pm-cal-work-order-management" });
}

function onCheckListSubmit(result:any){
  // console.log( result ); 
  const { pm_cal_checklist_uuid } = result;

  criteriaValue.value.pm_cal_checklist_uuid = pm_cal_checklist_uuid;
  // fileUploadImageRef.value?.add({
  //   result: {
  //       status: "default",
  //       file_result: [ result ],
  //     }, 
  // })
}

async function handleRemoveFileUpload(file:FileItem){
  try {
    const { work_order_no } = criteriaValue.value;
    const { result:{file_result:[f]} } = file; 
    void pmcalPlanService.deleteCertPmCalWorkOrder({file_uuid: f.uuid || null, work_order_no}).catch((err) => {
      console.log(err);
    });
  } catch( e ){
    console.log( e )
  }

}

function handleStatusChange({originalEvent, value}){
  criteriaValue.value.pm_cal_result = undefined;

  switch( value ){
    case WORKORDER_STATUS.cannot : break;
    default: criteriaValue.value.reason = null; break;
  }
}

function handleDownloadFile(uuid: string | null) { 
  void pmcalPlanService.downloadExportWorkOrderCert(uuid || "").catch((err) => {
    //console.log(err);
  });

}

async function handleDownloadOriginalCert(uuid: string | null) { 
  handleLoading(true);
  try {
    // const { work_order_no } = criteriaValue.value;
    void await pmcalPlanService.downloadWorkOrderOriginalCert(uuid || "")

    updateCountDownload(String(uuid));
  } finally {
    handleLoading(false);
  }

}

async function handleDownloadCopyCert(uuid: string | null) { 
 
  handleLoading(true);
  try {
    // const { work_order_no } = criteriaValue.value;
    void await pmcalPlanService.downloadWorkOrderCopyCert(uuid || "")

  } finally {
    handleLoading(false);
  }

}

async function handlePreviewCert() { 
  handleLoading(true);
  try {
    const { work_order_no } = criteriaValue.value;
    await pmcalPlanService.previewCertWorkOrderManagement( {work_order_no, show_none: showNone.value} )

  } finally {
    handleLoading(false);
  }

}

async function handlePrintCopyCert() { 
  handleLoading(true);
  try {
    const { work_order_no } = criteriaValue.value;
    await pmcalPlanService.downloadCopyCertWorkOrderManagement( {work_order_no, show_none: showNone.value} )

  } finally {
    handleLoading(false);
  }

}

async function handleValidateAction(form:any, filedValidate:string[] = []){ 
  return new Promise( async(r) => {
    const fillEmpty = filedValidate?.filter( s => !form[s] );
    if( fillEmpty?.length > 0 ){
        fillEmpty.forEach( (e, i) => {
          const elm = document.querySelector(`#form-field-${e}`) as HTMLElement | null;
          if( !!elm ){
            elm.tabIndex = i;
            const firstChild = elm?.firstElementChild;

            if (firstChild && firstChild.tagName === 'SPAN') {
              firstChild?.classList.add('field-not-empty');
            } else {
              firstChild?.classList.add('this-field-not-empty');
            }

            elm.insertAdjacentHTML('afterend', `<div class="d-error d-flex flex-column gap-0 pt-1"><span class="p-error">The value is required</span></div>`);  
            if( i > 0 ) return;
            if (!elm.matches(':focus')) {
              elm.focus({ preventScroll: true })
              setTimeout( () => elm.tabIndex = -1 , 400 )
            } 
          } else {
            console.log( e )
          }
        });

        await notification.warn(`Please fill in required fields.`);
        setTimeout( async () => { await removeError(); }, 5000 );
        r(false);
    } else  r(true)
  })

}

function removeError() {
  return new Promise( r => {
    const elm = document.querySelectorAll(`.field-not-empty`);
    const ths = document.querySelectorAll(`.this-field-not-empty`);
    const lable_error = document.querySelectorAll(`.d-error`);
    elm.forEach(el => {
      el.classList.remove('field-not-empty');  
    });
    ths.forEach(el => { 
      el.classList.remove('this-field-not-empty'); 
    });
            
    lable_error.forEach(el => {
        el.remove();
    });

    r(true);
  })
}

function updateCountDownload(uuid:string = ""){ 
  // criteriaValue.value.files = criteriaValue.value.files?.map( (m:PmCalWorkOrderManagementFileRes) => {
  //   if( uuid === m.file_uuid){
  //     m.download_count = Number(m.download_count) + 1;
  //   } 
  //   return m;
  // });
  
  const file = fileUploadImageRef.value?.getFiles();

  const index =  file?.findIndex( (f:FileItem) => {
    const { result:{file_result:[fs]} } = f;  
    return fs.file_uuid === uuid;
  });

  
  const newFile = file[index] as any;
  
  newFile.result.file_result[0].download_count = Number(newFile.result?.file_result[0]?.download_count) + 1; 
  // console.log( index, newFile );
  fileUploadImageRef.value?.update(index, newFile); 
}

async function getEngineer(engineer_by: string){
  const eng = engineerOption.value.find( f => f.code === engineer_by);
  if( !eng?.name && !!engineer_by ) {
    const res = await userService.getById( engineer_by )
    const { data } = res.data as any; 
    return data?.full_name_en || null;
  } else return eng?.name || null;
}

async function getApprove(approve_by: string){ 
  // debugger;
  const app = approverOption.value.find( f => f.code === approve_by );
  // console.log( app );
  if( !app?.name && !!approve_by ) {
    const res = await userService.getById( approve_by )
    const { data } = res.data as any; 
    return data?.full_name_en || null;
  } else return app?.name || null;
}

function handleLoading( load: boolean = false ){ 
  // const scrollTop = window.scrollY || document.documentElement.scrollTop;
  return new Promise( r => {
    if( load ){
      // window.scrollTo({ top: 0, behavior: 'smooth' });
      setLoading.value = true;
      r( true );
    } else {
      setTimeout( () => {
        setLoading.value = false;
        r( false );
      }, 600 );
      // window.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }    
  })

}

function title(){
  const act = action.value;
  if( act === 'process' ) return 'pm_cal.title.work_order_management_process'
  else if ( act === 'approve' )  return 'pm_cal.title.work_order_management_approve'
  else return 'pm_cal.title.work_order_management_review'
}

async function handleApprove(result:string){
  await removeError();
  // const valid = await v$.value.$validate();
  if ( !["completed", "reject"].includes(result) ) {
    toast.error("Result invalid.");
    return;
  }

  resultApprove.value = result;
  const { uuid, has_signature, approve_reason, issue_date, completion_date, pm_cal_checklist_uuid } =  criteriaValue.value;

  if( result === 'completed') {
    const res = await handleValidateAction(criteriaValue.value, ['issue_date']);
    if( !res ) return;

    if( (issue_date || 0) < (completion_date || 0) ){
      toast.error("[Issue date] should be greater than or equal to [completed date].");
      return;
    }
  }

  if( result === 'reject') {
    const res = await handleValidateAction(criteriaValue.value, ['approve_reason']);
    if( !res ) return;
  }

  if( WORKORDER_STATUS.completed === result && has_signature === 'n'){
    const r = await signSignature(); 
    // if( r === "canceled") return;
    return;
  }


  const payload = {
    uuid,
    status: result,
    show_none_checklist: !showNone.value ? 'n' : 'y',
    approve_reason,
    issue_date 
  }

  let ingoreChecklist = { isConfirmed : false };
  if( !pm_cal_checklist_uuid && result == 'completed' ){
    ingoreChecklist = await notification.confirm( '', {
      html: `<span >This work order no ${criteriaValue.value.work_order_no} doesn't have a checklist.  <br/> Do you want to proceed with the approval?</span>`
    }); 
    if( !ingoreChecklist.isConfirmed ) return;
  }
  // console.log( payload );
  const textResult = result === 'completed' ? "approve" : "reject"
  const confirmed = !!ingoreChecklist?.isConfirmed ? ingoreChecklist : await notification.confirm(`Are you sure for ${textResult} work order no ${criteriaValue.value.work_order_no}?`); 
  if( !confirmed.isConfirmed ) return;

  try {
    handleLoading(true);
    await pmcalPlanService.approveWorkOrderManagement(payload).catch( err => {
      notification.error({ error: err });
    });

    back();
  } finally {
    handleLoading(false);
  }

}

function signSignature() {
  isModalVisible.value = true;
  return new Promise((resolve) => {
    modalResult.value = resolve;
  });
}

async function handleSignatured(signature:any) {
  if( !signature ) return;


  const result = await notification.confirm("Are you sure for submit signatrue?"); 
  if( !!result?.isConfirmed ) {
    userService.updateSignatrue({ signature }).then( _ => { 
      toast.success("Save signagure done."); 
      criteriaValue.value.has_signature = 'y';

      isModalVisible.value = false;
      handleApprove(resultApprove.value);
    }).catch( e => {
      // console.log( e );
      notification.error({message:"Request error.", error:e});
    });
  }
}

async function handleChangeApprover(){
  const result = await notification.confirm("Do you want to go back and make changes?"); 
  if( !result.isConfirmed ) return;

  try {
    handleLoading(true);
    const { uuid } = criteriaValue.value;
    pmcalPlanService.changeApproveWorkOrderManagement(uuid).then( async(res) => { 
      action.value = 'process';
      criteriaValue.value.status = WORKORDER_STATUS.pending;
      criteriaValue.value.approve_by = null;
      await handleLoading(false);
    }).catch( async( e:AxiosError ) => {
      const res = e.response as AxiosResponse;
      notification.error({message: res.data?.message || "",  error: e})
      await handleLoading(false);
    })
  } catch {
    handleLoading(false);
  }

}

</script>

<style lang="scss">
.field-not-empty > :first-child,
.this-field-not-empty
{
    /* styles ที่ต้องการ */
    border: 1px solid red; 
    border-radius: 5px;
    &.p-calendar.p-calendar-w-btn{
      input.p-inputtext {
        border: 0px solid !important;
      }
    } 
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

.alert-popup {
  ui {
    width: 100%;
    justify-content: flex-start;
    text-align: start;
    font-size: 1rem; 
    li {
      width: 100%;
      padding-inline: 1rem;
    }
  }
}
 
.p-inputwrapper input.p-inputtext {
    line-height: 10px !important;
    height: 38px;
} 

.p-pm-cal-form{
  .p-button.p-component{
    min-width: 100px;
  }
}
</style>
