import { useHttp } from "@/services/http.service";
import {
  DeliveryAddresses, 
  DeliveryAddressesRes,
} from "@/services/model/delivery-address.model";
import { ServerResponse } from "@/services/model/common.model";

import { AxiosResponse } from "axios";

export const useDeliveryAddressService = () => { 
  const { http } = useHttp();
  
  async function create(payload: DeliveryAddresses): Promise<AxiosResponse<ServerResponse<DeliveryAddresses>>> {
    return await http.request({
      method: 'post',
      url: 'api/Address',
      data: payload,
    })
  } 
  
  async function update(payload: DeliveryAddresses): Promise<AxiosResponse<ServerResponse<DeliveryAddresses>>> {
    return await http.request({
      method: 'put',
      url: 'api/Address',
      data: payload,
    })
  }

    async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/Address/${id}`
    });
  }
  
  async function getById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/Address/${id}`
    });
  }

  async function setDefault(id: string): Promise<AxiosResponse<ServerResponse<DeliveryAddressesRes[]>>> {
    return await http.request({
      method: "put",
      url: `api/address/setdefault/${id}`
    });
  }

  async function getDeliveryAddressList(): Promise<AxiosResponse<ServerResponse<DeliveryAddressesRes[]>>> {
    return await http.request({
      method: "get",
      url: "api/Address"
    });
  }


  return { 
    deleteById,
    create,
    update, 
    getById,
    setDefault,
    getDeliveryAddressList,
  };
};