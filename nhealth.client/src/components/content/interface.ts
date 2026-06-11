// MyFileUpload

import { FileUploadImageRes, FileUploadRes } from "@/services/model/common.model";

export type FileItem = {
  original_file?: File;
  result: {
    status?: string;
  } & FileUploadRes &
    FileUploadImageRes;
  error_list?: any[];
};
