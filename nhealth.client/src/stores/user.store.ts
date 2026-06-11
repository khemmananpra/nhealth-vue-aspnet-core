import { useLocalStorage } from "@vueuse/core";
import * as jose from "jose";
import { Constant } from "@/utils/constant";
import { computed } from "vue";
import { parseJwt } from "@/utils";
import moment from "moment";

export const useUserStore = () => {
  const token = useLocalStorage<string | null>(Constant.STORAGE_KEY_TOKEN, null, {
    mergeDefaults: true,
  });

  const username = computed(() => {
    if (token.value) {
      const jwtDecode = parseJwt(token.value);
      return jwtDecode["upn"];
    }
    return "";
  });

  const roles = computed(() => {
    if (token.value) {
      const jwtDecode = parseJwt(token.value);
      return jwtDecode["role"] || [];
    }
    return [];
  });

  function isAuthorize(): boolean {
    return getBeforeExpiredInMinute() > 0;
  }

  function isPermission(...percode: string[]): boolean {
    if (token.value) {
      const jwtDecode = parseJwt(token.value);
      const role = jwtDecode["role"] || [];
      // console.log(role, roles.value);
      return roles.value.findIndex((f: string) => percode.includes(f)) > -1;
    } else return false;
  }

  function getBeforeExpiredInMinute(): number {
    if (typeof token.value === "string") {
      const jwt = jose.decodeJwt(token.value);
      const expireDate = moment.unix(jwt.exp!);
      return expireDate.diff(moment(), "minute");
    }

    return 0;
  }

  return {
    token,
    username,
    roles,
    isAuthorize,
    getBeforeExpiredInMinute,
    isPermission,
  };
};
