import { ref } from "@vue/runtime-core";
import { useMediaQuery } from "@vueuse/core";

export const useDevice = () => {
  const mobileScreenSize = ref(768)
  const isMobileScreen = useMediaQuery(`(max-width: ${mobileScreenSize.value}px)`)

  function isElementMobileSize(element: HTMLElement | null): boolean {
    if (element) {
      return element.clientWidth < mobileScreenSize.value;
    }
    return false;
  }

  return {
    isMobile: isMobileScreen,
    isElementMobileSize,
  }
}