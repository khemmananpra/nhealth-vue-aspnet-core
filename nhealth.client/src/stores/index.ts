import { InjectionKey } from "vue";
import { createStore, Store } from "vuex";
import Swal from "sweetalert2";

// define your typings for the store state
export interface State {
  swal: typeof Swal["fire"];
  isLoading: boolean;
  isPopupMsg: boolean;
}

// define injection key
export const key: InjectionKey<Store<State>> = Symbol();

export const store = createStore<State>({
  state: {
    swal: null,
    isLoading: true,
    isPopupMsg: true,
  },
  mutations: {
    useSwal(state, payload) {
      state.swal = payload;
    },
    load(state, payload) {
      state.isLoading = payload;
    },
    popupLoad(state, payload) {
      state.isPopupMsg = payload;
    },
  },
});
