import { InjectionKey } from "vue";
import { createStore, Store } from "vuex";
import { useCartService } from "@/services/cart.service";

const cartService = useCartService();

export interface State {
  cart_amount: Number;
}

// define injection key
export const key: InjectionKey<Store<State>> = Symbol();

export const useCartStore = createStore<State>({
  state: {
    cart_amount: 0,
  },
  mutations: {
    cartAmount(state) {
      cartService.getCartItemAmount().then((res) => {
        state.cart_amount = res.data?.total;
      });
    },
  },
});
