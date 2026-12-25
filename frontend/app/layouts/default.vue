<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <AppFooter />
    <FloatingBar />
    <ContactModal />
    <CookieConsent />
    <ToastHost />
  </div>
</template>
