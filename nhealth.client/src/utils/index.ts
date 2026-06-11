import { render, h } from "vue";
import { store } from "@/stores";
import { SweetAlertOptions } from "sweetalert2";
import Loader from "@/components/layout/Loader.vue";
import moment from "moment";
import { ResponseViewModel } from "@/model";
import { useToast } from "primevue/usetoast";
export const initCriteria = (v = {}, condition = {}) => {
  return Object.assign(
    {
      currentPage: 0,
      itemPerPage: 10,
      condition: condition,
    },
    v
  );
};

export const setLoad = (load) => {
  store.commit("load", load);
};

export const setPopup = (load) => {
  store.commit("popupLoad", load);
};

export const toastMsg = () => {
  let toast = useToast();
  const success = (detail:String, life:number = 5000) => toast.add({severity: "success",life:life, detail:detail}); 
  const info = (detail:string, life:number = 5000) => toast.add({severity: "info",life:life, detail:detail});
  const warning = (detail:string, life:number = 10000) => toast.add({severity: "warn",life:life, detail:detail});
  const error = (detail:string, life:number = 10000) => toast.add({severity: "error",life:life, detail:detail});

  return{
    toast,
    success,
    info,
    warning,
    error,
  }
}

export const loadingScreen = (isLoading = true, loadingText = null) => {
  // store.commit('load', isLoading);
  isLoading = store.state.isLoading ? isLoading : false;
  render(h(Loader as any, { isLoading, loadingText }), document.getElementById("loading") as any);
  // if (!isLoading && !store.state.isLoading) setLoad(true);
};

export const swalMsg = {
  fire: (obj: SweetAlertOptions) => store.state.swal(obj),
  error: (msg, fnc = (params) => {}) => {
    store.state.swal("Error", msg, "error").then((res) => {
      if (fnc) fnc(res);
    });
  },
  warn: (msg, fnc = (params) => {}) => {
    store.state.swal("Warning", msg, "warning").then((res) => {
      if (fnc) fnc(res);
    });
  },
  success: (msg, fnc = (params) => {}) => {
    store.state.swal("Success", msg, "success").then((res) => {
      if (fnc) fnc(res);
    });
  },
  confirm: (msg, confirmTxt, fnc = (params) => {}) => {
    store.state
      .swal({
        title: "Confirmation",
        text: msg,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: confirmTxt,
      })
      .then((result) => {
        if (fnc) fnc(result);
      });
  },
  result: (res: ResponseViewModel, msg: string, fnc = (params) => {}) => {
    if (res.result) {
      if (!msg) msg = res?.message ? res.message : "Complete";
      store.state.swal("Success", msg, "success").then((res) => {
        if (fnc) fnc(res);
      });
    } else {
      store.state.swal("Error", res?.message, "error");
    }
  },
};

export const checkDateTimeFormat = (dateTime) => {
  if (typeof dateTime === "number") return false;
  else if (String(dateTime).length < 10) return false;

  return RegExp(/(\d{4})-(\d{2})-(\d{2})(T|\s)(\d{2}):(\d{2}):(.+)/).test(dateTime) || RegExp(/(\d{4})-(\d{2})-(\d{2})/).test(dateTime);
  // return RegExp(/(\d{4})-(\d{2})-(\d{2})(T|\s)(\d{2}):(\d{2}):(.+)/).test(dateTime);
};

export const checkDateFormat = (date) => {
  if (typeof date === "number") return false;
  else if (String(date).length < 10) return false;

  return RegExp(/(\d{4})-(\d{2})-(\d{2})/).test(date);
};

export const dateFormat = (data, format = "YYYY-MM-DD") => {
  return moment(data).format(format);
};

export const dateTimeFormat = (data) => {
  return moment(data).format("YYYY-MM-DD HH:mm:ss");
};

export const dateTimeNoSeconds = ( d?:string|Date|null) => {
  try {
    if( !d ) return null; 
    const date = new Date( d! );
    return new Date( moment(date).format("YYYY-MM-DD HH:mm:00") );
  } catch (e){
    console.error(`Date Time Convert error ${e}`)
    return d;
  }
};

export const numberWithComma = (value, digits = 2, isnull = 0) => {
  if (isNaN(Number(value)) || value === null) return isnull !== 0 ? isnull : isnull.toFixed(digits);
  else
    return Number(value)
      .toFixed(digits)
      .replace(/\B(?=\d+\.\d*)(?=(\d{3}?)+(?!\d))/g, ",");
};

export const numberWithCommaOrNull = (value, digits = 2) => {
  if (isNaN(Number(value)) || value === null) return null;
  else
    return Number(value)
      .toFixed(digits)
      .replace(/\B(?=\d+\.\d*)(?=(\d{3}?)+(?!\d))/g, ",");
};

export const completeLabel = (label, field) => {
  if (!!label && label !== "") return label;
  const fieldName = field;
  const newFieldName = fieldName.split(/(?=[A-Z])/).join(" ");
  return "" + String(newFieldName).charAt(0).toUpperCase() + String(newFieldName).replace(/_/g, " ").slice(1) + "";
};

export const touch = (newValue, oldValue) => {
  Object.keys(newValue[0]).forEach((key) => {
    if (newValue[1][key] && oldValue[0][key] !== newValue[0][key]) {
      newValue[1][key].$model = newValue[0][key];
    }
  });
};

export const parseJwt = (token:any) => { 
  if( !token ) return;
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join("")
  );

  return JSON.parse(jsonPayload);
};

export const random = (length = 8) => {
  return Math.random().toString(16).substr(2, length);
};

function unique(item: (number | string)[]): (number | string)[] {
  function onlyUnique(value, index, array) {
    return array.indexOf(value) === index;
  }

  return item.filter(onlyUnique);
}

function isZeroUUID(uuid: string): boolean {
  return uuid === '00000000-0000-0000-0000-000000000000'
}

export function getShortMonth(monthIndex:number): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[monthIndex];
}

export const snakeCaseToCapitalCase = (value:string):string => (value?.split("_") || []).map( str => str.charAt(0).toUpperCase() + str.slice(1) ).join(" ");

export function removeExtension(filename:string) {
  const lastDotIndex = filename.lastIndexOf('.'); // หาตำแหน่งสุดท้ายของจุด
  if (lastDotIndex === -1) return filename; // ถ้าไม่มีส่วนขยายไฟล์
  return filename.substring(0, lastDotIndex); // ตัดตั้งแต่ต้นจนถึงก่อนจุดสุดท้าย
}

export default {
  initCriteria,
  swalMsg,
  toastMsg,
  dateFormat,
  dateTimeFormat,
  checkDateTimeFormat,
  checkDateFormat,
  numberWithComma,
  numberWithCommaOrNull,
  completeLabel,
  touch,
  parseJwt,
  loadingScreen,
  setLoad,
  setPopup,
  random,
  unique,
  isZeroUUID,
  snakeCaseToCapitalCase,
  getShortMonth,
  dateTimeNoSeconds,
  removeExtension,
};
