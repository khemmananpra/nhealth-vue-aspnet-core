import { TeamListReq, TeamListRes,  TeamsRequestInsert, TeamsRequestListRes } from "@/services/model/team.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";
import { useNotification } from "@/stores/notification.store";

export const useTeamService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification(); 

  async function getList(criteria: TeamListReq): Promise<AxiosResponse<ServerPaginationRes<TeamListRes>>> {
    return await http.request({
      method: "post",
      url: "/api/team/list",
      data: criteria,
    });
  } 

  async function createTeamsRequest(payload: TeamsRequestInsert): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/team/request",
      data: payload,
    });
  }  

  async function getTeamsRequestList(payload: any): Promise<AxiosResponse<ServerPaginationRes<TeamsRequestListRes>>> {
    return await http.request({
      method: "post",
      url: "/api/team/request/list",
      data: payload,
    });
  }

  async function downloadExcelReport(payload: TeamListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/team/download-report`,
        data: payload,
      });
      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  return {
    getList,
    createTeamsRequest,
    getTeamsRequestList,
    downloadExcelReport,
  };
};
