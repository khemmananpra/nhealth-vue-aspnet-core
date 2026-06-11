<template>
    <div class="row">
      <div class="col-12 px-2 px-md-5">
        <template v-for="(list, ind) in props.formDeliveryAddress" :key="fileIndex">
          <Card class="mb-2" type="button" :style="{ backgroundColor: `${ value == list.uuid ? '#423de12e' : ''}` }" @click="value = list.uuid">
            <template #content>
              <div class="row py-3 align-items-md-start align-items-start" style="overflow-wrap: anywhere;">
                <div class="col-1 py-2">
                  <div class="d-flex flex-wrap gap-3 justify-content-center justify-content-sm-end">
                    <div class="d-flex align-items-center">
                        <RadioButton v-model="value" inputId="addr1" :value="list.uuid" />
                        <label for="addr1" class="ml-2"></label>
                    </div> 
                  </div>              
                </div>
                <div class="col-11 py-2">
                  <div class="row align-items-start align-items-sm-start"> 
                    <label class="fws-bold col-sm-12 col-md-12 text-start text-md-start py-1 h4">{{list.address_name}}</label> 
                    <!-- <div class="col-sm-12 col-md-10 text-start py-1"> -->
                      <!-- <div class="d-flex gap-3 align-items-center "> -->
                        <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                        <!-- <span class="ps-2" >{{list.address_name}}</span>  -->
                      <!-- </div> -->
                    <!-- </div>    -->
                  </div> 
                  <div class="row align-items-start align-items-sm-start"> 
                      <label class="fw-bold col-4 col-md-2 text-end text-md-start py-1">Contact<span class="d-none d-md-inline-block ml-1">&nbsp;Name</span>:</label> 
                      <div class="col-8 col-md-4 text-start py-1">
                        <div class="d-flex gap-3 align-items-center ">
                          <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                          <span class="ps-2" >{{list.contract_name}}</span> 
                        </div>
                      </div>   
                      <label class="fw-bold col-4 col-md-2 text-end py-1">Phone:</label> 
                      <div class="col-8 col-md-4 text-start py-1">
                        <div class="d-flex gap-3 align-items-center">
                          <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                          <span class="ps-2" >{{ list.tel_no }}</span> 
                        </div>
                      </div>   
                      <label class="fw-bold col-4 col-md-2 text-end text-md-start py-1">Address:</label> 
                      <div class="col-8 col-md-10 text-start py-1">
                        <div class="d-flex gap-3 align-items-center">
                          <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                          <span class="ps-2" >{{ list.full_address }}</span> 
                        </div>
                      </div>                       
                  </div>    
                </div> 
              </div>              
            </template>
          </Card>

        </template>        
      </div>
    </div>
</template>
  
  <script setup lang="ts">   
  import { PropType, computed } from "vue"; 
  const emit = defineEmits<{
    (e: "on:close"): void | Promise<void>;
    (e: "on:add"): void | Promise<void>; 
    (e: "update:modelValue", value: any): void | Promise<void>;  
    }>();
 
  const props = defineProps({ 
    // function
    //searchFunction: { type: Function as PropType<<T>(criteria: any) => Promise<ServerResponse<any> | ServerPaginationRes<T>>>, required: false },
    // data
    formDeliveryAddress: { type: Array as PropType<Object[]>, default: [] }, 
    //
    modelValue: { type: String, default: null },
  });

  const value = computed({
    get() {
      return props.modelValue
    },
    set(value) {
      emit('update:modelValue', value)
    }
  })
  
  function onClickBack() {
    emit("on:close");
  }
  </script>
  