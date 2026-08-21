<template>
  <a-layout style="min-height: 100vh">
    
    <!-- <AppHeader /> -->

    <a-layout-content style="padding: 20px 50px;">
      <div style="background: #fff; padding: 24px; min-height: 380px; border-radius: 8px;" class="container mx-auto max-w-[1280px]">
        
        <slot />
        
      </div>
    </a-layout-content>

    <AppFooter />

  </a-layout>
</template>