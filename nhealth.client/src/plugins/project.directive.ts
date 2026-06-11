import moment from "moment/moment";
import { App } from "vue";

export function useDirective(app: App<Element>) {
  /**
   * v-format:[arg].[pattern]="{value}"
   * - arg (optional) -> date, datetime, time (default datetime)
   * - pattern (optional)
   *    - date - default dd/MM/yyyy
   *    - datetime - default dd/MM/yyyy HH:mm:ss
   *    - time - default HH:mm:ss
   */
  app.directive("format", (el, binding) => {
    if (!binding.value) {
      el.innerHTML = "";
    }
    const typeCase = ["date", "datetime", "time", "currency", "number"]
    try {
      const formatType = binding.arg || "datetime";
      if (!typeCase.includes(formatType)) {
        console.error("invalid arg for v-format");
      } else {
        if (formatType === "date" || formatType === "datetime" || formatType === "time") {
          // date

          let pattern: string = "";
          const momentDate = moment(binding.value);
          if (momentDate.isValid()) {
            if (Object.keys(binding.modifiers).length === 0) {
              // default mode
              if (formatType === "date") {
                pattern = "DD/MM/YYYY";
              } else if (formatType === "datetime") {
                pattern = "DD/MM/YYYY HH:mm";
              } else if (formatType !== "time") {
                pattern = "HH:mm:ss";
              }
            } else {
              pattern = Object.keys(binding.modifiers)[0];
              if (pattern.startsWith("[") && pattern.endsWith("]")) {
                pattern = pattern.substring(1, pattern.length - 1);
              }
            }

            el.innerHTML = momentDate.format(pattern);
          }
        } else if (formatType === "currency") {
          let currency = "THB";
          let locales = "th-TH";
          let digit = 2;
          const keys = Object.keys(binding.modifiers);
          for (let key of keys) {
            if (key.startsWith("currency")) {
              const match = /\[(\S+)\]/.exec(key);
              if (match && match[1]) {
                currency = match[1];
              }
            } else if (key.startsWith("digit")) {
              const match = /\[(\S+)\]/.exec(key);
              if (match && match[1]) {
                digit = parseInt(match[1]);
              }
            }
          }

          el.innerHTML = new Intl.NumberFormat(locales, {
            style: "currency",
            currency: currency,
            maximumFractionDigits: digit,
          }).format(binding.value);
        } else if (formatType === "number") {
          if( !isNaN( binding.value) ){ 
            el.innerHTML = Intl.NumberFormat().format(binding.value);
          }else  el.innerHTML = "0";
        }
      }
    } catch (err) {
      el.innerHTML = "";
    }
  });

  app.directive("dateFormat", (el, binding) => {
    // el.style.background = '#000';
    if (binding.modifiers.time) {
      el.innerHTML = moment(binding.value).format("HH:mm");
    } else if (binding.modifiers.formatDateTime) {
      el.innerHTML = moment(binding.value).format("DD/MM/YYYY HH:mm");
    } else {
      el.innerHTML = moment(binding.value).isValid() ? moment(binding.value).format("DD/MM/YYYY") : " ";
    }
  });
}
