import { GetCartListRes } from "./model/cart.model";
import { AxiosResponse } from "axios";
import { ServerPaginationRes } from "./model/common.model";
import { useHttp } from "./http.service";

export const useCartService = () => {
  const { http } = useHttp();

  async function getList(criteria) {
    return (
      await http.request({
        method: "post",
        url: "api/Cart",
        data: criteria,
      })
    ).data;
  }

  async function getCartItem(uuid): Promise<ServerPaginationRes<GetCartListRes>> {
    return (
      await http.request({
        method: "get",
        url: `api/Cart/${uuid}`,
      })
    ).data;
  }

  async function putCartItem(data): Promise<ServerPaginationRes<GetCartListRes>> {
    return (
      await http.request({
        method: "put",
        url: `api/Cart`,
        data: data,
      })
    ).data;
  }

  async function deleteCart(uuid) {
    return await http.request({
      method: "delete",
      url: "api/Cart",
      data: uuid,
    });
  }

  async function checkoutCart(data) {
    return await http.request({
      method: "post",
      url: "api/Cart/checkout",
      data: data,
    });
  }

  async function checkoutPlaceOrder(data) {
    return await http.request({
      method: "post",
      url: "api/Cart/place_order",
      data: data,
    });
  }

  async function getCartItemAmount(): Promise<ServerPaginationRes<GetCartListRes>> {
    return (
      await http.request({
        method: "get",
        url: `api/Cart/count_items`,
      })
    ).data;
  }

  async function postAddCartItem(data): Promise<ServerPaginationRes> {
    return (
      await http.request({
        method: "post",
        url: `api/Cart/add`,
        data: data,
      })
    ).data;
  }

  return {
    getList,
    deleteCart,
    checkoutCart,
    checkoutPlaceOrder,
    getCartItem,
    putCartItem,
    getCartItemAmount,
    postAddCartItem,
  };
};
