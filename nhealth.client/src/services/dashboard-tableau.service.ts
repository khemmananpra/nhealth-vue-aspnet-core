import { useHttp } from "@/services/http.service";
import { ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { TableauResponse } from "./model/dashboard-tableau.model";

export const useDashboardTableauService = () => {
  const { http } = useHttp();

  async function getManagementOverall(): Promise<AxiosResponse<ServerResponse<TableauResponse>>> {
    return await http.get("api/dashboard/tableau/portal/management/overall");
  }
  async function getManagementOperation(): Promise<AxiosResponse<ServerResponse<TableauResponse>>> {
    return await http.get("api/dashboard/tableau/portal/operation/overall");
  }
  return {
    getManagementOverall,
    getManagementOperation,
  };
};
