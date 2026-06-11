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
    >
      <template #header="{ chooseCallback, uploadCallback, clearCallback, files }">
        <div class="flex flex-wrap justify-content-between align-items-center flex-1 gap-2">
          <div class="flex gap-2">
            <Button
              @click="chooseCallback()"
              icon="pi pi-folder"
              class="p-button p-button-sm p-component me-2"
              label="Browse"
              :hidden="autoUpload"
            ></Button>
            <Button
              @click="onUploader(fileObject, uploadCallback)"
              class="p-button p-button-sm p-component p-button-success me-2"
              label="Upload"
              icon="pi pi-upload"
              :disabled="!files || files.length === 0"
              :hidden="!$.attrs.onUploader || !showUploadButton || autoUpload"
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
            <div class="col-sm-4 middle">
              <div class="d-flex align-items-center justify-content-center flex-column drag-content-custom">
                <i class="pi pi-cloud-upload" />
                <p class="mt-1 mb-0" style="font: 1em sans-serif">Drag and drop files here.</p>
                <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* Maximum upload size 3 MB.per item.</p>
                <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* JPG, PNG, WebP, GIF</p>
                <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* Image Size 640*640 px (Recommend 1000 px)</p>
              </div>
            </div>
            <div class="col-sm-8">
              <div class="row p-3">
                <div class="col-sm-7 col-md-7"><b>File Name</b></div>
                <div class="col-sm-5 col-md-5"><b>Status</b></div>
              </div>

              <div v-for="(file, index) of uploadedFiles" :key="index + file.name + file.size" style="border: 1px #dee2e6 solid">
                <div class="row middle-left">
                  <div class="col-sm-7 col-md-7">
                    <div class="row">
                      <div class="col-sm-1 col-md-1">
                        <Button icon="pi pi-trash" @click="removeUploadedFileCallback(index)" class="p-button-outlined p-button-danger" />
                      </div>
                      <div class="col-sm-8 middle-left">
                        <div class="ms-4 align-items-center middle-left">
                          <component :is="getFileIcon(file.name)" /> &nbsp;
                          <span class="font-semibold text-center ms-2">{{ file.name }}</span>
                        </div>
                      </div>
                      <div class="col-sm-3 middle-right" style="text-align: right">Size : {{ formatSize(file.size || 0) }}</div>
                    </div>
                  </div>
                  <div class="col-sm-5 col-md-5">
                    <div class="row">
                      <div class="col-sm-4 col-md-4 middle-left">
                        <!-- <i v-if="file['detail'] != 'pass'" class="pi pi-times text-danger" style="font-size: 2rem"></i>
                        <i v-else class="pi pi-check text-success" style="font-size: 2rem"></i> -->
                        <Badge v-if="!file.progress" class="ms-2" value="On Progress" severity="warning" />
                        <Badge v-else-if="!file.result" class="ms-2" value="Error" severity="danger" />
                        <Badge v-else class="ms-2" value="Success" severity="success" />
                      </div>
                      <div class="col-sm-7 col-md-7">
                        <strong v-if="!file.result && file.detail" class=""> {{ file.detail }} </strong>
                      </div>
                      <div class="col-sm-1 col-md-1">
                        <i class="pi pi-download text-info" :hidden="true" @click="downloadImage(file)" style="font-size: 1rem"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="!file.progress" class="row">
                  <div class="col-sm-12 col-md-12">
                    <ProgressBar mode="indeterminate" style="position: relative; margin: auto"></ProgressBar>
                  </div>
                </div>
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
          <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</p>
          <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* JPG, PNG, WebP, GIF</p>
          <p class="mt-1 mb-0 text-danger" style="font-size: 0.8em">* Image Size 640*640 px (Recommend 1000 px)</p>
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
  name: "upload-form",
  props: {
    ref: { type: String },
    name: { type: String },
    url: { type: String },
    accept: { type: String },
    layout: { type: String },
    multiple: { type: Boolean, default: false },
    image: { type: Boolean, default: false },
    excel: { type: Boolean, default: false },
    autoClear: { type: Boolean, default: false },
    autoUpload: { type: Boolean, default: false },
    showUploadButton: { type: Boolean, default: true },
    showClearButton: { type: Boolean, default: true },
    component: { type: String, default: "" },
    labelUpload: { type: String, default: "Upload" },
    fileLimit: { type: Number, default: 1 },
    serverFiles: { type: Object, default: [] },
    showResult: { type: Boolean, default: true },
    previewWidth: {
      type: Number,
      default: 50,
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
    removeUploadFile(event) {
      this.$emit("onRemoveUploadFile", event);
    },
    downloadImage(event) {
      //debugger;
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

      $event.files.forEach(async (file, index) => {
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
              }, 1000);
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
            }, 1000);
          }
        });
      });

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
.p-fileupload {
  box-shadow: none !important;
}
::v-deep(.p-fileupload-buttonbar) {
  background-color: #fff;
}
::v-deep(.p-fileupload-content) {
  border-style: dashed;
  // border-width: 3px;
}
::v-deep(.p-invalid) {
  .p-fileupload-content {
    border-color: #ea002b !important;
    transition: border-color 1s;
  }
}
.text-custom {
  font-size: 1.8rem;
}
.drag-content {
  color: #c2c7cb;
  i {
    font-size: 4.8rem;
  }
  p {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol" !important;
    font-size: 1.4rem;
  }
}
.drag-content-custom {
  color: #c2c7cb;
  i {
    font-size: 1.8rem;
  }
  p {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol" !important;
    font-size: 1.4rem;
  }
}

.cp-filelist {
  box-shadow: 0.9px 0.5px 1.5px 0.4px rgba(0, 0, 0, 0.103);
  box-shadow: 0.9px 0.5px 1.5px 0.4px #00000047;
  padding: 6px 8px;
  border-radius: 4px;
  background-color: #ffffff;
  .filelist-detail {
    width: clamp(50%, 75%, 80%);
    span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      ///max-width: clamp(50%, 60%, 70%);
    }
  }
  .filelist-action {
    width: clamp(20%, 25%, 50%);
  }
}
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
</style>
