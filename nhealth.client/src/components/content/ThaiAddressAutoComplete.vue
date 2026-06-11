<template>
    <AutoComplete
        class="p-fluid"
        v-model="selectedAddress"
        :suggestions="filteredAddress"
        @complete="resultsFromSearch($event)" 
        :placeholder="placeholder"
        :completeOnFocus="selectedAddress"  
        :inputId="input"
    >                       
        <template #option="slotProps">
            <div class="flex align-items-center option-content"> 
                <div class="ml-2 d-flex gap-2 option-item">
                    <span v-if="slotProps.option.province">
                        <span v-html="slotProps.option.province.replaceAll(selectedAddress?.toString(), `<strong class='text-primary'>${selectedAddress}</strong>` )"></span>
                    </span>
                    <span v-if="slotProps.option.amphoe" class="d-flex align-items-center">
                        <i class="pi pi-angle-double-right me-2"></i>
                        <span v-html="slotProps.option.amphoe.replaceAll(selectedAddress?.toString(), `<strong class='text-primary'>${selectedAddress}</strong>` )"></span>
                    </span>
                    <span v-if="slotProps.option.district" class="d-flex align-items-center">
                        <i class="pi pi-angle-double-right me-2"></i>
                        <span v-html="slotProps.option.district.replaceAll(selectedAddress?.toString(), `<strong class='text-primary'>${selectedAddress}</strong>` )"></span>
                    </span>
                    <span v-if="slotProps.option.zipcode" class="d-flex align-items-center">
                        <i class="pi pi-angle-double-right me-2"></i>
                        <span v-html="slotProps.option.zipcode?.toString().replaceAll(selectedAddress?.toString(), `<strong class='text-primary'>${selectedAddress}</strong>` )"></span>
                    </span> 
                </div>
            </div>
        </template>
    </AutoComplete>   
</template>
<script lang="ts"> 
    import { searchAddressByDistrict, searchAddressByAmphoe, searchAddressByProvince, searchAddressByZipcode } from 'thai-address-database'
    export default {
        name: 'ThailandAddressAutocomplete',
        props: {
            value: {type: [String, Number]},
            type: {type: String},
            label: {type: String},
            placeholder: {type: String, default:"Enter Province, District, Sub-District or Postal Code"},
            color: {type: String},
            size: {type: String, default: 'default'},
            input: {type: String}
        },
        data(){
            return{
                selectedAddress: false,
                filteredAddress:undefined, 
            }
        },
        watch:{
            selectedAddress(newQuestion, oldQuestion){
                if( newQuestion && typeof newQuestion === 'object' ){  
                    this.selectedAddress = this.type === 'all' ? null : this.selectedAddress;
                    //this.filteredAddress = [newQuestion];
                    this.setSelectedValue(newQuestion);
                }
            },
            value (value) {
                //if (value !== this.currentValue) {
                    this.selectedAddress = !!value
                //}
            }
        },
        methods:{
            resultsFromSearch(event) {
                if (this.type) {
                    if (this.type === 'district') return this.resultsFromSearchByDistrict(event)
                    else if (this.type === 'amphoe') return this.resultsFromSearchByAmphoe(event)
                    else if (this.type === 'province') return this.resultsFromSearchByProvince(event)
                    else if (this.type === 'zipcode') return this.resultsFromSearchByZipcode(event)
                    else if (this.type === 'all') return this.resultsFromSearchByAllAddtess(event)
                } else {
                    this._errorLog('type is undefined.')
                    return []
                }
            },            
            resultsFromSearchByAllAddtess(event) {
                setTimeout(() => {
                    let _Province = searchAddressByProvince(event.query.trim());
                    let _Amphoe = searchAddressByAmphoe(event.query.trim());
                    let _Distinct = searchAddressByDistrict(event.query.trim());
                    let _ZipCode = searchAddressByZipcode(event.query.trim());
                    let _filter = [..._Province, ..._Amphoe, ..._Distinct, ..._ZipCode];
                    _filter = [...new Set(_filter.map((m: any) => JSON.stringify(m)))].map((ms: any) => JSON.parse(ms));
                    this.filteredAddress = [..._filter];
                }, 10);
            }, 
            resultsFromSearchByDistrict (event) {
                setTimeout(() => { 
                    let _Distinct = searchAddressByDistrict(event.query.trim()); 
                    let _filter = [..._Distinct]; 
                    this.filteredAddress = [..._filter];
                }, 10);                 
            },
            resultsFromSearchByAmphoe (event) {
                setTimeout(() => { 
                    let _Amphoe = searchAddressByAmphoe(event.query.trim()); 
                    let _filter = [..._Amphoe]; 
                    this.filteredAddress = [..._filter];
                }, 10);                 
            },
            resultsFromSearchByProvince (event) {
                setTimeout(() => {
                    let _Province = searchAddressByProvince(event.query.trim(), 100); 
                    let _filter = [..._Province]; 
                    this.filteredAddress = [..._filter];
                }, 10);                 
            },
            resultsFromSearchByZipcode (event) {
                setTimeout(() => {
                    let _ZipCode = searchAddressByZipcode(event.query.trim());
                    let _filter = [..._ZipCode]; 
                    this.filteredAddress = [..._filter];
                }, 10);                 
            },
            setSelectedValue (address) {

                this.$emit('selectOption', address);
            },
        }
    }
</script>