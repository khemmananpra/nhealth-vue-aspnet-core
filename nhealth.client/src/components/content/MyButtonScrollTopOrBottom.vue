<template>
    <div class="go-to-top">
        <Button 
            v-show="showButton" 
            @click="scrollToTop"
            icon="pi pi-arrow-up"
        />
        <Button 
            v-show="showButton" 
            @click="scrollToBottom"
            icon="pi pi-arrow-down"
        />
    </div>
</template>
  
  <script setup lang="ts"> 
  import { onMounted, onUnmounted, ref } from "vue"; 
  const emit = defineEmits<{
    (e: "on:close"): void | Promise<void>;
    (e: "on:add"): void | Promise<void>; 
    }>();

    
    const showButton = ref(false);
    // ตรวจจับการ scroll
    const handleScroll = () => {
        const maxScrollY = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        showButton.value = window.scrollY > 100 && window.scrollY < (maxScrollY - 65); // แสดงปุ่มเมื่อเลื่อนลงเกิน 100px
    };
    
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }; 
    
    const scrollToBottom = () => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }; 

    onMounted(() => {
      window.addEventListener("scroll", handleScroll);
    });

    onUnmounted(() => {
      window.removeEventListener("scroll", handleScroll);
    });
  </script>
  
  <style lang="scss"> 
    .go-to-top {
      position: fixed;
    //   bottom: 60px;
    //   right: clamp(20px, 9vw, 15rem);
      bottom: 5px;
      right: clamp(-4px, 0.7vw, 12rem);
    //   right: clamp(20px, 2vw, 5rem);
      padding: 10px 15px;
      font-size: 16px;
    //   width: 2.8rem !important;
    //   height: 2.8rem !important;
      color: white;
      display: flex;
      flex-direction: column;
      row-gap: 4px;
      button{
        background-color: #1557b7;
        border: none;
        border-radius: 50%;    
        box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
        width: 2.5rem !important;
        height: 2.5rem !important;
      }

      cursor: pointer;
      transition: opacity 0.3s ease-in-out;
      z-index: 999
    }

    .go-to-top button:hover {
      background-color: #0056b3;
    } 
  </style>