<template>
  <div :class="refId">
    <FileUpload
      :customUpload="false"
      :ref="refId"
      :accept="accept"
      :previewWidth="previewWidth"
      :url="url"
      :name="name"
      :multiple="multiple"
      @select="select"
      @removeUploadedFile="onRemoveUploadFile"
    >
      <template #header="{ chooseCallback, uploadCallback, clearCallback, files }">
        <div class="d-flex justify-content-between p-2">
          <div class="d-inline-flex align-items-center gap-2">
            <!-- <Button
              @click="chooseCallback()"
              icon="pi pi-folder"
              class="p-button p-button-sm p-component me-2"
              label="Browse"
              :hidden="autoUpload"
            ></Button> -->
            <Button
              @click="onUploader(fileObject, uploadCallback)"
              class="p-button p-button-sm p-component p-button-success me-2"
              label="Upload"
              icon="pi pi-upload"
              :disabled="!files || files.length === 0"
              :hidden="!$.attrs.onUploader || !showUploadButton || autoUpload"
            ></Button>
            <Button
              @click="chooseCallback()"
              icon="pi pi-plus"
              label="Choose"
              severity="secondary"
              size="small"
              outlined
              :disabled="viewOnly"
            ></Button>
            <Button
              @click="clearCallback()"
              icon="pi pi-times"
              class="p-button p-button-sm p-button-danger me-2"
              label="Clear"
              :disabled="!files || files.length === 0"
              :hidden="!showClearButton || autoUpload"
            ></Button>
          </div>
        </div>
      </template>

      <template v-if="!autoUpload" #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback }">
        <template v-if="files.length > 0">
          <div class="row p-fileupload-file" v-for="(file, index) of files" :key="file.name + file.type + file.size">
            <div class="col-sm-12 col-md-1">
              <component :is="getFileIcon(file.name)" />
            </div>
            <div class="col-sm-12 col-md-10 p-fileupload-file-name font-semibold">
              {{ file.name }}<br />
              <div class="fw-bold mt-2 middle-left">{{ formatSize(file.size) }}<Badge class="ms-2" value="Pending" severity="warning" /></div>
            </div>

            <div class="col-sm-12 col-md-1 p-fileupload-file-actions">
              <Button icon="pi pi-times" @click="removeFileCallback(index)" class="p-button-outlined p-button-danger p-button-rounded" />
            </div>
          </div>
        </template>

        <template v-if="uploadedFiles.length > 0">
          <div class="row p-fileupload-file" v-for="(file, index) of uploadedFiles" :key="file.name + file.type + file.size">
            <div class="col-sm-12 col-md-1">
              <component :is="getFileIcon(file.name)" />
            </div>
            <div class="col-sm-12 col-md-10 p-fileupload-file-name font-semibold">
              {{ file.name }}<br />
              <div class="fw-bold mt-2 middle-left">{{ formatSize(file.size) }}<Badge class="ms-2" value="Success" severity="success" /></div>
            </div>

            <!-- <div class="col-sm-12 col-md-1 p-fileupload-file-actions">
              <Button
                icon="pi pi-times"
                @click="onRemoveUploadedFile(file, index, removeUploadedFileCallback)"
                class="p-button-outlined p-button-danger p-button-rounded"
              />
            </div> -->
          </div>
        </template>
      </template>
      <!-- @click="onRemoveServerFile(index, removeFileCallback)" -->

      <template v-else #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback }">
        <!------------------------------------------- uploaded Image File ---------------------------------------------->

        <template v-if="image && (uploadedFiles.length > 0 || files.length > 0)">
          <div class="row">
            <div class="col-12 middle">
              <div class="d-flex align-items-center justify-content-center flex-column drag-content-custom">
                <i class="pi pi-cloud-upload" />
                <p class="mt-1 mb-0">Drag and drop files here.</p>
                <div class="row text-danger message-info">
                  <p class="mt-1 mb-0 text-center" v-for="(message, index) of messageInfomation">{{ message }}</p>
                </div>
              </div>
            </div>
            <div class="col-sm-12">
              <div class="box-result">
                <table class="attach-result">
                  <thead>
                    <tr>
                      <th style="width: 60px">&nbsp;</th>
                      <th colspan="2">FileName</th>
                      <th colspan="3">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <template v-for="(file, index) of uploadedFiles" :key="index + file.name + file.size" style="border: 1px #dee2e6 solid">
                      <tr>
                        <td>
                          <Button
                            icon="pi pi-trash"
                            class="p-button-outlined p-button-danger p-button-sm p-button-icon"
                            @click="removeUploadedFileCallback(index)"
                          />
                        </td>
                        <td>
                          <div class="align-items-center middle-left">
                            <component :is="getFileIcon(file.name)" /> &nbsp;
                            <span class="font-semibold text-center ms-2 text-nowrap overflow-hidden text-truncate">{{ file.name }}</span>
                          </div>
                        </td>
                        <td>Size : {{ formatSize(file.size || 0) }}</td>
                        <td>
                          <Badge v-if="file.uploaded" value="Uploaded" severity="info" />
                          <Badge v-else-if="!file.progress" value="On Progress" severity="warning" />
                          <Badge v-else-if="!file.result" value="Error" severity="danger" />
                          <Badge v-else value="Success" severity="success" />
                        </td>
                        <td>
                          <strong v-if="!file.result && file.detail" class=""> {{ file.detail }} </strong>
                        </td>
                        <td><i class="pi pi-download text-info" :hidden="true" @click="downloadImage(file)" style="font-size: 1rem"></i></td>
                      </tr>
                      <tr class="row-progress" v-if="!file.progress">
                        <td colspan="6">
                          <ProgressBar mode="indeterminate" style="position: relative; height: 2px; top: -2px"></ProgressBar>
                        </td>
                      </tr>
                    </template>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </template>

        <template v-if="excel">
          <div class="d-flex align-items-center justify-content-left drag-content-custom">
            <i class="pi pi-cloud-upload border-2 border-circle p-3 text-1xl text-400 border-400" />
            <p class="mt-1 mb-0 text-custom" style="font: 1em sans-serif">Drag and drop files here.</p>
          </div>
          <slot name="DownloadTemplateExcel"> </slot>
          <div class="p-3" v-if="uploadedFiles.length > 0">
            <table class="table-files mt-1">
              <tr>
                <th>FileName</th>
                <th>Result</th>
              </tr>
              <template v-for="(file, index) in uploadedFiles" :key="index">
                <tr>
                  <td>
                    <div class="align-items-center middle-left">
                      <component :is="getFileIcon(file.name)" /> &nbsp;
                      <span class="font-semibold text-center ms-2">{{ file.name }}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <Button
                        v-if="file.excelListError?.length > 0"
                        icon="pi pi-exclamation-triangle"
                        class="p-button-danger ms-2"
                        label="Error Detail"
                        @click="visible = true"
                      />

                      <Button v-else-if="!file.progress" icon="pi pi-hourglass" label="On Progress" class="p-button-warning ms-2" />
                      <Button v-else icon="pi pi-check" label="Pass" class="p-button-success ms-2" />
                      <Dialog v-model:visible="visible" modal header="Error List" :style="{ width: '50vw' }">
                        <div class="ml-1 mt-2">
                          <DataTable :value="file.excelListError">
                            <Column header="No." headerStyle="width:3em" headerClass="text-center" bodyClass="text-center">
                              <template #body="slotProps">
                                {{ slotProps.index + 1 }}
                              </template>
                            </Column>
                            <Column field="cell" header="Cell"></Column>
                            <Column field="detail" header="Detail"></Column>
                          </DataTable>
                        </div>
                      </Dialog>
                    </div>
                  </td>
                </tr>
                <tr v-if="!file.progress">
                  <td colspan="2">
                    <ProgressBar mode="indeterminate" style="position: relative; margin: auto"></ProgressBar>
                  </td>
                </tr>
              </template>
            </table>
          </div>
        </template>
      </template>

      <!-- <template #empty>
        <p>Drag and drop files to here to upload.</p>
      </template> -->
      <template #empty v-if="!excel">
        <slot name="EmptyTop"> </slot>
        <div class="d-flex align-items-center justify-content-center flex-column drag-content-custom">
          <i class="pi pi-cloud-upload border-2 border-circle p-1 text-400 border-400" />
          <p class="mt-1 mb-0" style="font: 1em sans-serif">Drag and drop files here.</p>
          <div class="row text-danger message-info">
            <p class="mt-1 mb-0 text-center" v-for="(message, index) of messageInfomation">{{ message }}</p>
          </div>
        </div>
        <slot name="EmptyBottom"> </slot>
      </template>
    </FileUpload>
  </div>
</template>

<script lang="ts">
import { httpService } from "@/services";
import { swalMsg } from "@/utils";
import { h } from "vue";

export default {
  name: "upload-form-v2",
  props: {
    ref: { type: String },
    name: { type: String },
    url: { type: String },
    accept: { type: String },
    layout: { type: String },
    viewOnly: { type: Boolean, default: false },
    multiple: { type: Boolean, default: false },
    image: { type: Boolean, default: false },
    excel: { type: Boolean, default: false },
    autoClear: { type: Boolean, default: false },
    autoUpload: { type: Boolean, default: false },
    showUploadButton: { type: Boolean, default: false },
    showClearButton: { type: Boolean, default: true },
    component: { type: String, default: "" },
    labelUpload: { type: String, default: "Upload" },
    fileLimit: { type: Number, default: 1 },
    serverFiles: { type: Object, default: [] },
    previewWidth: {
      type: Number,
      default: 50,
    },
    messageInfomation: {
      type: Object,
      default: ["* Maximum upload size 3 MB. per item.", "* JPG, PNG, WebP, GIF", "* Image Size 640*640 px (Recommend 1000 px)"],
    },
  },
  watch: {},
  data() {
    return {
      fileObject: {},
      uploaded: false,
      uploadedFile: [],
      visible: false,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.fileObject = this.$refs[this.refId];
      if (this.$.attrs.onSetFiles) {
        this.$.attrs.onSetFiles(this.fileObject);
      }
    });
  },
  beforeUnmount() {},
  computed: {
    refId() {
      if (!this.ref) return "fileUpload_".concat(Math.random().toString(10).replace("0.", ""));
      else return this.ref;
    },
    forceDisableUploadBtn() {
      if (!this.autoClear && this.uploaded) return true;
      else return false;
    },
  },
  methods: {
    getFileIcon(file_name) {
      let iClass = "";
      if (/(png|jpg|jpeg)$/g.test(file_name)) iClass = "fs-2 fa fa-file-image text-warning";
      else if (/(xlx|xlsx)$/g.test(file_name)) iClass = "fs-2 fa fa-file-excel text-success";
      else if (/(doc|docx)$/g.test(file_name)) iClass = "fs-2 fa fa-file-word text-primary";
      else if (/(ppt|pptx)$/g.test(file_name)) iClass = "fs-2 fa fa-file-powerpoint text-danger";
      else if (/(pdf)$/g.test(file_name)) iClass = "fs-2 fa fa-file-pdf text-danger";
      else if (/(csv)$/g.test(file_name)) iClass = "fs-2 fa fa-file-csv text-success";
      else iClass = "fs-2 fa fa-file";
      return h(`i`, { class: iClass });
    },
    setState(state) {
      this.uploaded = state;
    },
    browse(event) {
      event.choose();
      this.setState(false);
    },
    select(event) {
      this.setState(false);
      if (this.autoUpload) {
        this.onUploader(event);
      }
      // debugger;
    },
    onRemoveUploadFile(event) {
      this.$emit("onRemoveUploadFile", event);
    },
    downloadImage(event) {
      this.$emit("onDownloadImage", event);
    },
    // async onUploading(event, callback) {
    //   if (this.uploadFn) {
    //     await this.uploadFn(event, callback);
    //   }
    // },
    async onUploader(event, callback) {
      const $event = event;
      if (!this.$.attrs.onUploader) {
        swalMsg.warn("No function to upload.");
        return;
      }

      if (this.v) {
        const result = await this.v.$validate();
        if (!result) {
          swalMsg.warn(!this.vMsg ? this.vMsg : "Please fill the criteria data remaining");
          return;
        }
      }

      if (!this.multiple) {
        this.fileObject.uploadedFiles = [];
      }
      const selectFiles = event.files as File[];
      for (const file of selectFiles) {
        const index = this.fileObject.uploadedFiles.findIndex((item) => item.name === file.name);
        if (index == -1) {
          this.fileObject.uploadedFiles.push({
            idx: index,
            name: file.name,
            size: file.size,
            type: file.type,
          });
          const formData = new FormData();
          formData.append("files", file);

          await this.$.attrs.onUploader(formData).then((res) => {
            let file_result = [];
            if (typeof res.data?.file_result === "object") {
              if (Array.isArray(res.data?.file_result)) file_result = res.data?.file_result;
              else file_result = [res.data?.file_result];
            }

            this.fileObject.files = [];
            if (res.result) {
              (file_result || []).forEach((file) => {
                // debugger;
                if (this.excel) {
                  file.excelListError = file.excel_fail.reduce((a, v) => {
                    return [...a, ...v];
                  }, []);
                }

                setTimeout(() => {
                  this.fileObject.uploadedFiles = this.fileObject.uploadedFiles.map((e) => {
                    file.detail = String(file.detail).replace(file.file_name + " : ", "");
                    if (e.idx === index)
                      return {
                        name: file.file_name,
                        size: file.file_size,
                        type: file.file_type,
                        progress: "finished",
                        ...file,
                      };
                    else return e;
                  });
                }, 400);
              });
              // console.log(this.fileObject.uploadedFiles);
              // console.log(this.fileObject.files);
            } else {
              setTimeout(() => {
                this.fileObject.uploadedFiles = this.fileObject.uploadedFiles.map((e) => {
                  if (e.idx === index)
                    return {
                      progress: "finished",
                      result: false,
                      detail: res?.message,
                      ...e,
                    };
                  else return e;
                });
              }, 400);
            }
          });
        }
      }
      // $event.files.forEach(async (file, index) => {

      // });

      if (callback) callback();
      if (this.autoClear) $event.files = [];
      this.setState(true);
    },
    async onRemoveUploadedFile(file, index, removeUploadedFileCallback) {
      if (this.$.attrs.onRemover) {
        await this.$.attrs.onRemover(file, removeUploadedFileCallback, index);
      }
    },
    formatSize(bytes) {
      if (bytes === 0) {
        return "0 B";
      }

      let k = 1000,
        dm = 3,
        sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
        i = Math.floor(Math.log(bytes) / Math.log(k));

      return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep(.custom-progress-bar) {
  .p-progressbar-value {
    background-color: #f44336;
  }
}
// .p-fileupload {
//   box-shadow: none !important;
// }
// ::v-deep(.p-fileupload-buttonbar) {
//   background-color: #fff;
// }
// ::v-deep(.p-fileupload-content) {
//   border-style: dashed;
//   // border-width: 3px;
// }
// ::v-deep(.p-invalid) {
//   .p-fileupload-content {
//     border-color: #ea002b !important;
//     transition: border-color 1s;
//   }
// }
.text-custom {
  font-size: 1.8rem;
}
.box-result {
  max-height: 26vh;
  overflow: auto;
  padding: 0px 1.1rem;
}
/* width */
.box-result::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

/* Track */
.box-result::-webkit-scrollbar-track {
  box-shadow: inset 0 0 5px #f5f5f5;
  border-radius: 8px;
}

/* Handle */
.box-result::-webkit-scrollbar-thumb {
  background: #dbdbdb;
  border-radius: 8px;
}

.drag-content-custom {
  color: #c2c7cb;
  i {
    font-size: 1.8rem;
  }
}

// .cp-filelist {
//   box-shadow: 0.9px 0.5px 1.5px 0.4px rgba(0, 0, 0, 0.103);
//   box-shadow: 0.9px 0.5px 1.5px 0.4px #00000047;
//   padding: 6px 8px;
//   border-radius: 4px;
//   background-color: #ffffff;
//   .filelist-detail {
//     width: clamp(50%, 75%, 80%);
//     span {
//       white-space: nowrap;
//       overflow: hidden;
//       text-overflow: ellipsis;
//       ///max-width: clamp(50%, 60%, 70%);
//     }
//   }
//   .filelist-action {
//     width: clamp(20%, 25%, 50%);
//   }
// }
.table-files {
  border-collapse: collapse;
  width: 100%;
  table-layout: fixed;
  tr {
    th {
      background: #fff !important;
      white-space: nowrap;
      color: #343a40 !important;
      font-size: 11pt;
      // font-weight: 800 !important;
      padding: 6px !important;
    }

    td {
      padding: 10px !important;
    }
  }
}

table.attach-result {
  border-collapse: collapse;
  width: 100%;
  tr {
    border-bottom: 2px solid #dbdde5;
  }
  th {
    background: #fff !important;
    white-space: nowrap;
    color: #343a40 !important;
    font-size: 11pt;
    // font-weight: 800 !important;
    padding: 6px !important;
    position: sticky;
    top: 0;
    z-index: 1080;
  }
  td {
    padding: 4px;
    white-space: nowrap;
  }
  tr.row-progress {
    border: none !important;
    td {
      padding: 0px;
    }
    ::v-deep(.p-fileupload-content .p-progressbar) {
      top: -4px;
    }
    .p-fileupload .p-progressbar {
      //height: 0.05rem !important;
      background: #f4f9ff;
    }
    ::v-deep(.p-progressbar .p-progressbar-value) {
      background: var(--primary-color) !important;
    }
    ::v-deep(.p-progressbar-indeterminate .p-progressbar-value::before) {
      -webkit-animation: p-progressbar-indeterminate-anim 4.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      animation: p-progressbar-indeterminate-anim 4.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    }

    ::v-deep(.p-progressbar-indeterminate .p-progressbar-value::after) {
      -webkit-animation: p-progressbar-indeterminate-anim-short 4.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
      animation: p-progressbar-indeterminate-anim-short 4.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
    }
  }
}
</style>
