<template>
  <FileUpload
    :name="name"
    :url="url"
    :auto="autoUpload"
    :ref="refId"
    :multiple="true"
    :accept="accept"
    :maxFileSize="maxSize"
    @upload="onUploaded"
    @error="onError"
    @select="onSelectedFiles"
    @before-upload="onBeforeUpload"
    @before-send="onBeforeSend"
    @removeUploadedFile="onRemoveUoloadFile"
    @clear="onClear"
    class="file-custom"
  >
    <template #header="{ uploadedFiles, chooseCallback, uploadCallback, clearCallback, files }">
      <div class="d-flex flex-wrap justify-content-between align-items-center flex-1 gap-2">
        <div class="d-flex gap-2">
          <Button v-show="showBrowse" @click="chooseCallback()" icon="pi pi-paperclip" class="p-button-rounded"></Button>
          <Button
            v-show="showUpload && !autoUpload"
            @click="uploadCallback()"
            icon="pi pi-cloud-upload"
            class="p-button-rounded p-button-success"
            :disabled="!files || files.length === 0"
          ></Button>
          <Button
            v-show="showClear && !autoUpload"
            @click="clearCallback()"
            icon="pi pi-times"
            class="p-button-rounded p-button-danger"
            :disabled="!files || files.length === 0"
          ></Button>
        </div>
      </div>
    </template>
    <template #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback }">
      <div v-if="files.length > 0">
        <div class="d-flex flex-wrap p-3 gap-2 p-component">
          <div
            v-for="(file, index) of files"
            :key="file.name + file.type + file.size"
            class="cp-filelist w-100 d-flex align-items-center justify-content-between"
          >
            <div class="filelist-detail d-flex align-items-center gap-3">
              <!-- <img role="presentation" :alt="file.name" :src="file['objectURL']" width="100" height="50" class="shadow-2" /> -->
              <i v-if="/(png|jpg|jpeg)$/g.test(file.name)" class="pi pi-image text-warning" style="font-size: 2rem"></i>
              <i v-else-if="/(xlx|xlsx)$/g.test(file.name)" class="pi pi-file-excel text-success" style="font-size: 2rem"></i>
              <i v-else-if="/(pdf)$/g.test(file.name)" class="pi pi-file-pdf text-danger" style="font-size: 2rem"></i>
              <i v-else-if="/(doc|docx)$/g.test(file.name)" class="pi pi-file-word text-primary" style="font-size: 2rem"></i>
              <i v-else-if="/(accdb)$/g.test(file.name)" class="fa-regular fa-file-powerpoint" style="font-size: 2rem; color: #740d3d"></i>
              <i v-else class="pi pi-file" style="font-size: 2rem"></i>
              <span class="font-semibold">{{ file.name }}</span>
              <div>
                <strong class="text-nowrap">{{ formatSize(file.size) }}</strong>
              </div>
            </div>
            <div class="filelist-action d-flex align-items-center justify-content-end gap-3">
              <Badge :value="updateValue" :severity="updateValue === 'Pending' ? 'warning' : 'info'" />
              <Button
                icon="pi pi-times"
                @click="onRemoveTemplatingFile(file, removeFileCallback, index)"
                class="p-button-outlined p-button-danger p-button-rounded"
              />
            </div>
          </div>
        </div>
      </div>
      <div v-if="fileTemp?.length > 0">
        <div
          class="d-flex flex-wrap p-3 gap-2 p-componentd-flex flex-wrap p-3 mb-3 gap-2 p-component border border-0 border-bottom border-3 border-success"
        >
          <div
            v-for="(file, index) of fileTemp"
            :key="file.name + file.type + file.size"
            class="cp-filelist w-100 d-flex align-items-center justify-content-between"
          >
            <div class="filelist-detail d-flex align-items-center gap-3">
              <i v-if="/(png|jpg|jpeg)$/g.test(file.name)" class="pi pi-image text-warning" style="font-size: 2rem"></i>
              <i v-else-if="/(xlx|xlsx)$/g.test(file.name)" class="pi pi-file-excel text-success" style="font-size: 2rem"></i>
              <i v-else-if="/(pdf)$/g.test(file.name)" class="pi pi-file-pdf text-danger" style="font-size: 2rem"></i>
              <i v-else-if="/(doc|docx)$/g.test(file.name)" class="pi pi-file-word text-primary" style="font-size: 2rem"></i>
              <i v-else-if="/(accdb)$/g.test(file.name)" class="fa-regular fa-file-powerpoint" style="font-size: 2rem; color: #740d3d"></i>
              <i v-else class="pi pi-file" style="font-size: 2rem"></i>
              <span class="font-semibold">{{ file.name }}</span>
              <div>
                <strong class="text-nowrap">{{ formatSize(file.size) }}</strong>
              </div>
            </div>
            <div class="filelist-action d-flex align-items-center justify-content-end gap-3">
              <Badge value="Uploaded" severity="info" />
              <Button icon="pi pi-times" @click="onRemoveTempFile(index)" class="p-button-outlined p-button-danger p-button-rounded" />
            </div>
          </div>
        </div>
      </div>
      <div v-if="uploadedFiles.length > 0">
        <div class="d-flex flex-wrap p-3 gap-2">
          <div
            v-for="(file, index) of uploadedFiles"
            :key="file.name + file.type + file.size"
            class="cp-filelist w-100 d-flex align-items-center justify-content-between"
          >
            <div class="filelist-detail d-flex align-items-center gap-3">
              <i v-if="/(png|jpg|jpeg)$/g.test(file.name)" class="pi pi-image text-warning" style="font-size: 2rem"></i>
              <i v-else-if="/(xlx|xlsx)$/g.test(file.name)" class="pi pi-file-excel text-success" style="font-size: 2rem"></i>
              <i v-else-if="/(pdf)$/g.test(file.name)" class="pi pi-file-pdf text-danger" style="font-size: 2rem"></i>
              <i v-else-if="/(doc|docx)$/g.test(file.name)" class="pi pi-file-word text-primary" style="font-size: 2rem"></i>
              <i v-else-if="/(accdb)$/g.test(file.name)" class="fa-regular fa-file-powerpoint" style="font-size: 2rem; color: #740d3d"></i>
              <i v-else class="pi pi-file" style="font-size: 2rem"></i>
              <span class="font-semibold">{{ file.name }}</span>
              <div>
                <strong class="text-nowrap">{{ formatSize(file.size) }}</strong>
              </div>
            </div>
            <div class="filelist-action d-flex align-items-center justify-content-end gap-3">
              <Badge :value="checkError ? 'Upload Fail' : 'Completed'" :severity="checkError ? 'danger' : 'success'" />
              <Button icon="pi pi-times" @click="removeUploadedFileCallback(index)" class="p-button-outlined p-button-danger p-button-rounded" />
            </div>
          </div>
        </div>
      </div>
    </template>
    <template #empty>
      <div class="d-flex align-items-center justify-content-center flex-column drag-content">
        <i class="pi pi-cloud-upload" />
        <p class="mt-4 mb-0">Drag and drop files to here to upload.</p>
      </div>
    </template>
  </FileUpload>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  props: {
    ref: { type: String },
    url: { type: String },
    name: { type: String },
    accept: { type: String },
    component: { type: String, default: "" },
    labelUpload: { type: String, default: "Upload" },
    autoClear: { type: Boolean, default: false },
    autoUpload: { type: Boolean, default: false },
    fileLimit: { type: Number, default: 1 },
    removeFn: { type: Function, default: undefined },
    uploadFn: { type: Function, default: undefined },
    previewWidth: {
      type: Number,
      default: 50,
    },
    showBrowse: { type: Boolean, default: false },
    showUpload: { type: Boolean, default: false },
    showClear: { type: Boolean, default: false },
    fileTemp: { type: Object },
    maxSize: { type: Number, default: 1000000 },
  },
  data() {
    return {
      uploadedFiles: [],
      files: [],
      totalSize: 0,
      totalSizePercent: 0,
      updateValue: ref("Pending"),
      statusUpload: { status: "", statusText: "" },
      checkError: true,
    };
  },
  computed: {
    refId() {
      if (!this.ref) return "fileUpload_".concat(Math.random().toString(10).replace("0.", ""));
      else return this.ref;
    },
  },
  methods: {
    onRemoveTemplatingFile(file, onFileRemove, index) {
      onFileRemove(index);
      this.totalSize -= parseInt(this.formatSize(file.size));
      this.totalSizePercent = this.totalSize / 10;
    },
    onClearTemplatingUpload(clear) {
      clear();
      this.totalSize = 0;
      this.totalSizePercent = 0;
    },
    onSelectedFiles(event) {
      this.files = event.files;
      this.files.forEach((file) => {
        this.totalSize += parseInt(this.formatSize(file.size));
      });
      this.$emit("onSelectedFiles", event);
    },
    onError(event) {
      this.statusUpload = { status: event.xhr["status"], statusText: event.xhr["statusText"] };

      this.checkError = Number(String(this.statusUpload["status"])) !== 200;
      this.$emit("onError", { event: event, status: this.statusUpload });
    },
    onAdvancedUpload() {},
    uploadEvent(callback) {
      this.totalSizePercent = this.totalSize / 10;
      callback();
    },
    onUploaded(event) {
      this.totalSize = 0;
      this.totalSizePercent = 0;
      this.updateValue = "Pending";

      this.statusUpload = { status: event.xhr["status"], statusText: event.xhr["statusText"] };
      this.checkError = Number(String(this.statusUpload["status"])) !== 200;
      this.$emit("onUploaded", event);
    },
    onRemoveUoloadFile(event) {
      this.$emit("onRemoveUoloadFile", event);
    },
    onRemoveTempFile(index) {
      const del = this.fileTemp.splice(index, 1)[0];
      let event = {
        file: del,
        files: this.fileTemp,
      };
      this.$emit("onRemoveUoloadFile", event);
    },
    async onBeforeUpload(event) {
      this.updateValue = !this.auto ? "Pending" : "Uploading...";
      this.$emit("onBeforeUpload", event);
    },
    onBeforeSend(event) {
      this.$emit("onBeforeSend", event);
    },
    onClear(event) {
      this.$emit("onClear", event);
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
<style lang="scss">
.p-invalid .p-fileupload-content {
  border-color: #ea002b !important;
  transition: border-color 1s;
}
</style>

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
  border-width: 3px;
}
::v-deep(.p-invalid) {
  .p-fileupload-content {
    border-color: #ea002b !important;
    transition: border-color 1s;
  }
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
</style>
