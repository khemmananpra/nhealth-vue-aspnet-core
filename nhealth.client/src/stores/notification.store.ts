import Swal, { SweetAlertOptions, SweetAlertResult } from "sweetalert2";
import { AxiosError } from "axios";

function formatValidationErrorsToHTML(errorsObj: Record<string, string[]>): string {
  const errorItems: string[] = [];

  for (const field in errorsObj) {
    if (Array.isArray(errorsObj[field])) {
      errorsObj[field].forEach((message) => {
        errorItems.push(`<li>${message}</li>`);
      });
    }
  }

  if (errorItems.length === 0) return '';

  return `<ul style="list-style: none; font-size: 0.875em;" class="text-danger">${errorItems.join('')}</ul>`;
}

export const useNotification = () => {

  const swal = Swal.mixin({
    confirmButtonColor: "#184483",
    cancelButtonColor: "#e83630"
  });

  function success(message: string): void {
    void swal.fire("Success", message, "success");
  }

  function error(param: { message?: string; error?: any }): void {
    let message: string = "Unknown Error";
    if (param.message) {
      message = param.message;
    } else if (param.error) {
      if (param.error instanceof AxiosError) {
        const { response, message: axiosMessage } = param.error;
        console.error(response);
        if (response) {
          if (response.data?.message && Array.isArray(response.data.message)) {
            message = response.data.message.join("<br/>");
          } else if ( !!response.data?.errors ) {
            message = formatValidationErrorsToHTML(response.data.errors);
          } else {
            message = response.data?.message || "This request has been error.";
          }
        } else {
          message = axiosMessage;
        }
      } else if (param.error instanceof Error) {
        message = param.error.message;
      }

      if (import.meta.env.DEV) {
        console.error(param.error);
      }
    }

    void swal.fire("Error", message, "error");
  }

  async function warn(message: string): Promise<SweetAlertResult>{
    return await swal.fire("Warning", message, "warning");
  }

  async function info(message: string, title?: string | null): Promise<SweetAlertResult>{
    return await swal.fire(title || "", message, "info");
  }

  async function alert(message: string, option?: SweetAlertOptions): Promise<SweetAlertResult> {
    return await swal.fire({
      title: "Alert",
      text: message,
      showConfirmButton: true,
      showCancelButton: false,
      backdrop: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      confirmButtonText: "Ok",
      ...option
    });
  }

  async function confirm(message: string, option?: SweetAlertOptions): Promise<SweetAlertResult> {
    return await swal.fire({
      title: "Confirmation",
      text: message,
      showConfirmButton: true,
      showCancelButton: true,
      backdrop: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      confirmButtonText: "Ok",
      ...option
    });
  }

  async function deleteConfirm(message: string = 'Do you want to delete this record?') {
    return await swal.fire({
      title: 'Delete Confirmation',
      icon: 'question',
      text: message,
      confirmButtonColor: '#E41D3D',
      confirmButtonText: 'Delete',
      cancelButtonColor: '#1659A2',
      showCancelButton: true,
      showConfirmButton: true,
      backdrop: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
    })
  }

  return {
    swal,
    success,
    error,
    warn,
    info,
    alert,
    confirm,
    deleteConfirm,
  };
};