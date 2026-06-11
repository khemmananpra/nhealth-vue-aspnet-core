<template>
    <div class="card-service d-flex flex-column justify-content-center align-items-center p-5">
        <div class="n-smart-plus-box" style="width: 350px;">
            <span class="tx-n">N</span>
            <span class="tx-smart">Smart</span>
            <span class="tx-plus text-danger">Plus</span> 
        </div>
        <Card style="width: 350px;">
            <template #content>
                <slot />
            </template>
        </Card>
    </div>
    <!-- </NHealthPage> -->
</template>

<script setup lang="ts">  
 
</script>


<style lang="scss">
    .n-smart-plus-box { 
        display: flex;
        font-size: clamp(32px, 1.8vw, 2.6rem);
        font-weight: 600; 
        align-items: baseline;
        line-height: 1.52345;
        gap: 4px;
        .tx-n { 
            font-size: clamp(34px, 3vw, 3.2rem);
            font-weight: 900; 
            font-family: sans-serif;
        }
    }

    .not-found{ 
        font-size: 1.4rem;
        font-weight: 700;
        color: #868686;
    }
</style>