<template>
  <footer class="w-100">
    <div class="app-footer">
      <div class="app-footer__inner">
        <div class="container-fluid">
          <div class="row">
            <div class="col-12 col-lg-2 col-md-3 pb-3 py-md-0">
              <div class="rounded pa-2" style="width: fit-content">
                <Image
                  class="mes-1"
                  imageStyle="    
                  height: 34px;
                  cursor: pointer;"
                  src="/assets/Logo-NHealth3.png"
                  @click="onClickLogoNHealth"
                />
              </div>
            </div>
            <div class="col-12 col-lg-3 col-md-3 pb-3 py-md-0">
              <p class="heading">{{ $t("general.contact.us") }}</p>
              <p>{{ $t("general.contact.us.first") }}</p>
              <p>{{ $t("general.contact.us.second") }}</p>
              <p>{{ $t("general.contact.us.third") }}</p>
            </div>
            <div class="col-12 col-lg-1 col-md-1"></div>
            <div class="col-12 col-lg-1 col-md-1 pb-3 py-md-0">
              <p class="heading">{{ $t("general.about.us") }}</p>
              <p>{{ $t("general.our.story") }}</p>
            </div>
            <div class="col-12 col-lg-2 col-md-1"></div>
            <div class="col-12 col-lg-2 col-md-2 pb-3 py-md-0">
              <p class="heading">{{ $t("general.social.media") }}</p>
              <div class="d-inline-flex gap-2 align-items-center">
                <Image imageStyle="cursor: pointer" src="/assets/facebook.png" @click="onClickMediaFaceBook" />
                <Image imageStyle="cursor: pointer" src="/assets/instagram.png" @click="onClickMediaInstagram" />
                <Image imageStyle="cursor: pointer" src="/assets/line.png" @click="onClickMediaLine" />
                <div style="cursor: pointer" @click="onClickMediaYouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="m10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9c.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83c-.25.9-.83 1.48-1.73 1.73c-.47.13-1.33.22-2.65.28c-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44c-.9-.25-1.48-.83-1.73-1.73c-.13-.47-.22-1.1-.28-1.9c-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83c.25-.9.83-1.48 1.73-1.73c.47-.13 1.33-.22 2.65-.28c1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44c.9.25 1.48.83 1.73 1.73Z"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div class="col-1"></div>
          </div>
          <div class="row">
            <div class="col">
              <divider />
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6 d-inline-flex align-md-items-center justify-content-center justify-content-md-start">
              © {{ $t("general.copy.rights") }} {{ $t("general.version") }} {{ version }}
            </div>
            <div class="col-12 col-md-6 d-flex justify-content-center justify-content-md-end flex-column flex-md-row gap-1 align-items-md-center">
              <!--              <a href="#">Cookie Preferences</a>-->
              <!--              <div class="d-inline-flex align-items-center">-->
              <!--                <span class="mx-1"> | </span>-->
              <!--                <a href="#">Terms of Use</a>-->
              <!--              </div>-->
              <!--              <div class="d-inline-flex align-items-center">-->
              <!--                <span class="mx-1"> | </span>-->
              <!--                <a href="#">Site map</a>-->
              <!--              </div>-->
              <div class="d-inline-flex align-items-baseline justify-content-center gap-3">
                <span> {{ $t("general.language") }} </span>
                <Dropdown
                  class="p-dropdown-sm language border-0"
                  panelClass="language-option"
                  style="width: 90px"
                  v-model="$i18n.locale"
                  option-label="name"
                  option-value="code"
                  :options="[
                    { name: $t('cm.en'), code: 'en' },
                    { name: $t('cm.th'), code: 'th' },
                  ]"
                  placeholder="Select a Country"
                  @change="onLangChange()"
                >
                  <template #option="{ option }">
                    {{ option.name }}
                  </template>
                </Dropdown>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { Constant } from "@/utils/constant";
import { defineComponent } from "vue";

export default defineComponent({
  name: "NHealthFooter",
  components: {},
  setup() {
    const version = import.meta.env.VITE_APP_GIT_VERSION;
    return {
      version
    };
  },
  mounted(){
    const language = localStorage.getItem(Constant.SESSION_KEY_LOCALE);
    this.$i18n.locale = language || "en";
  },
  methods: {
    onLangChange() {
      localStorage.setItem(Constant.SESSION_KEY_LOCALE, this.$i18n.locale);
    },
    onClickLogoNHealth() {
      this.$router.push({ name: "home" });
    },
    onClickMediaFaceBook() {
      window.open("https://www.facebook.com/NHealth.Thailand", "_blank");
    },
    onClickMediaInstagram() {
      window.open("https://www.instagram.com/nhealth_asia/", "_blank");
    },
    onClickMediaLine() {
      window.open("https://page.line.me/nhealth?openQrModal=true", "_blank");
    },
    onClickMediaYouTube() {
      window.open("https://www.youtube.com/channel/UCUk55yAur0dHvgz5X1nAaaQ", "_blank");
    },
  },
});
</script>

<style>
.app-footer {
  /* height: 253px; */
  /* position: absolute;
  left: 0%;
  right: 0%;
  top: 0%; */
  bottom: 0;
  width: 100%;
  /*max-height: 261px;*/

  background: var(--primary-color); /*#1659a2; */
}

.app-footer__inner {
  padding: 40px 12px;
  color: #fff;
  font-size: 16px;
}

.app-footer__inner .heading {
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  /* identical to box height, or 120% */

  letter-spacing: 0.25px;
}

.app-footer__inner p {
  margin-bottom: 8px;
  line-height: 18px;
}

.app-footer__inner a {
  color: hsl(0deg 0% 100%);
  font-weight: 400;
}

.language.p-dropdown {
  border: 1px solid #ececec;
  border-radius: 4px !important;
  background: var(--primary-color);
  height: 30px;
}

.language.p-dropdown .p-dropdown-trigger {
  color: #fff;
  width: 20px;
  background: var(--primary-color);
}

.language.p-dropdown .p-inputtext {
  color: #ffffff;
  height: auto;
  font-weight: 600;
  /* text-transform: uppercase; */
}

/*.language.p-dropdown .p-dropdown-label {*/
/*  background: #005ba2;*/
/*  font-size: 16px;*/
/*}*/

/*.language.p-dropdown .pi {*/
/*  font-size: 14px;*/
/*}*/
</style>
