<template>
  <!-- document -->
  <!-- https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_release_notes.html#tableau-embedding-api-version-390 -->
  <!-- <div ref="tableauViz" style="width: 100%; height: 600px;"></div> -->
  <div ref="panelTableau" @fullscreenchange="fullScreenChange">
    <div class="container d-flex justify-content-end py-2">
      <Button 
        type="button" 
        v-if="showFullScreenButton" 
        @click="toggleFullScreen"
        style="width: 24px;"
      >
        <!-- <i class="pi pi-arrow-up-right-and-arrow-down-left-from-center" style="font-size: 2rem"></i> -->
        <span class="material-symbols-outlined" v-if="isFullScreen"> close_fullscreen </span>
        <span class="material-symbols-outlined" v-else> fullscreen </span>
        <!-- <i class="pi pi-arrow-down-left-and-arrow-up-right-to-center" style="font-size: 2rem" ></i> -->
      </Button>
    </div>
    <tableau-viz 
    id="tableauViz" 
      toolbar="hidden" 
      width="100%"
      :height="isFullScreen ? '100vh' : '600px'"
      :src="`https://nsmartplusdashboard.nhealth-asia.com${urlValue}`"
    >
      <slot />
    </tableau-viz>
  </div>
  <!-- <tableau-viz id="tableauViz"       
    style="width: 100%; min-height: 600px;"
    :src="`https://nsmartplusdashboard.nhealth-asia.com${urlValue}`"
    toolbar="bottom" hide-tabs>
  </tableau-viz> -->
  <!-- <object class="tableauViz" style="width: 100%; height: 600px; display:none;"> 
      <param name="path" :value="urlValue" /> 
  </object> -->
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onBeforeUnmount, computed } from 'vue';   
export default {
  name: 'MyTableau',
  props: {
    url: {
      type: String,
      required: true
    },
    showFullScreenButton: { type: Boolean, default: false },
  },
  data() {
    return {
      isFullScreen: false,
    }
  },
  setup(props) {
    const tableauViz = ref<HTMLElement | null>(null);
    const viz = ref<tableau.Viz | null>(null);
    const panelTableau = ref<HTMLElement | null>(null);

    const loadTableauScript = (): Promise<void> => {
      return new Promise((resolve, reject) => {
        if ((window as any).tableau) {  
          delete (window as any).tableau;
          (window as any).tableau = undefined; 
          // resolve();
          // return;
        }

        const script = document.createElement('script');
        // script.src = "https://public.tableau.com/javascripts/api/tableau-2.9.2.min.js"
        // script.src = "https://public.tableau.com/javascripts/api/tableau.embedding.3.9.0.js"
        // script.src = "https://nsmartplusdashboard.nhealth-asia.com/javascripts/api/viz_v1.js"
        script.src = "https://nsmartplusdashboard.nhealth-asia.com/javascripts/api/tableau.embedding.3.latest.min.js"
        script.type = "module"
        script.id = "scriptId";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Tableau script'));
        document.body.appendChild(script);
        
        // console.log( props.url );
      });
    };

    const urlValue = computed(()=> { 
      if(!props.url )  return "view";
      else return props.url;
    });
    // const initTableau = () => {
    //   if (tableauViz.value) {
    //     const vizUrl = props.url;
    //     const options = {
    //       hideTabs: true,
    //       width: '100%',
    //       height: '600px',
    //       onFirstInteractive: () => {
    //         console.log('Tableau visualization is interactive');
    //       }
    //     };
    //     viz.value = new (window as any).tableau.Viz(tableauViz.value, vizUrl, options);
    //     // viz.value = new TableauViz(tableauViz.value, vizUrl, options);
    //   }
    // };

    onMounted(async () => {
      try {
        await loadTableauScript();
        // initTableau();
      } catch (error) {
        console.error('Failed to load Tableau script', error);
      }
    });

    onBeforeUnmount(() => { 
      try {
        const scriptOld = document.getElementById('scriptId');
        if (!!scriptOld) {
          scriptOld.parentNode?.removeChild(scriptOld);
        }
      } catch (error) {
        console.error('Failed to load Tableau script', error);
      }
    });

    return {
      tableauViz,
      urlValue,
      panelTableau
    };
  },
  methods: {
    fullScreenChange(event) {
      this.isFullScreen = !this.isFullScreen;
    },
    toggleFullScreen() {
      // elem = elem || document.documentElement;
      // elem = document.getElementById("panel-tableau") as any;
      if (!document.fullscreenElement && !(document as any).mozFullScreenElement && !(document as any).webkitFullscreenElement && !(document as any).msFullscreenElement) {
        if (this.panelTableau?.requestFullscreen) {
          this.panelTableau.requestFullscreen();
        } else if (!!this.panelTableau?.msRequestFullscreen) {
          this.panelTableau?.msRequestFullscreen();
        } else if (!!this.panelTableau?.mozRequestFullScreen) {
          this.panelTableau?.mozRequestFullScreen();
        } else if (!!this.panelTableau?.webkitRequestFullscreen) {
          this.panelTableau.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (!!(document as any).msExitFullscreen) {
          (document as any).msExitFullscreen();
        } else if (!!(document as any).mozCancelFullScreen) {
          (document as any).mozCancelFullScreen();
        } else if (!!(document as any).webkitExitFullscreen) {
          (document as any).webkitExitFullscreen();
        }
      }
    }
  }
}
</script> 