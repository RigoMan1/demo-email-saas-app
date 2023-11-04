<script setup lang="ts">
const showBanner = ref(true);

const emailSent = ref(false);
const isResending = ref(false);
function resendEmail() {
  isResending.value = true;
  return new Promise((resolve) => {
    setTimeout(() => {
      isResending.value = false;
      resolve('success');
    }, 1000);
  });
}

const resendCount = ref(0);

const MAX_RESEND_COUNT = 3;
const DELAYS = [60, 180, 600];

const timer = useCountdownTimer(0, false);

const handleResendEmail = async () => {
  if (resendCount.value > MAX_RESEND_COUNT) return;

  const result = await resendEmail();
  if (result === 'success') {
    emailSent.value = true;

    setTimeout(() => {
      emailSent.value = false;

      const time = new Date();
      const expiryTimestamp = time.setSeconds(
        time.getSeconds() + DELAYS[resendCount.value]
      );
      resendCount.value += 1;
      if (resendCount.value <= MAX_RESEND_COUNT) {
        timer.restart(expiryTimestamp);
      }
    }, 1000);
  }
};

const countdown = computed(() => {
  const seconds = String(timer.seconds.value).padStart(2, '0');
  const minutes = timer.minutes.value;

  return minutes ? `${minutes}:${seconds}` : seconds;
});
</script>

<template>
  <VExpandTransition>
    <VBanner
      v-show="showBanner"
      class="h-[4.625rem] bg-primary-600 !p-0 text-white"
      closeable
      @click:close="showBanner = false"
    >
      <div class="flex items-center justify-center">
        <template v-if="isResending">
          <VProgressCircular
            class="mr-2"
            indeterminate
          />
          <v-text>Re-sending the verification email...</v-text>
        </template>
        <template v-else-if="emailSent">
          <v-icon
            class="mr-2"
            name="i-heroicons-solid-check-circle"
          />
          <v-text>Sent! Check your inbox.</v-text>
        </template>
        <template v-else>
          <VAvatar
            size="lg"
            class="mr-4 bg-white bg-opacity-20"
            icon="i-heroicons-exclamation-triangle"
          />

          <div class="text-left">
            <v-text variant="subtitle-1">
              Verify your email to receive 500 free credits.
            </v-text>
            <v-text
              v-if="timer.isRunning.value"
              variant="body-2"
              class="mt-1"
            >
              Don’t see the email? You can re-send it in
              <span class="inline-block text-center font-bold">
                {{ countdown }}
              </span>
              seconds.
            </v-text>
            <v-text
              v-else-if="
                !timer.isRunning.value && resendCount <= MAX_RESEND_COUNT
              "
              variant="body-2"
              class="mt-1"
            >
              <span>Don’t see the email?</span>
              <v-button
                variant="link"
                unstyled
                class="rounded px-1 underline transition-opacity hover:opacity-80"
                @click="handleResendEmail"
              >
                Click here
              </v-button>
              <span>to re-send.</span>
            </v-text>
            <v-text
              v-if="resendCount > MAX_RESEND_COUNT"
              variant="body-2"
              class="mt-1"
            >
              Don’t see the email?
              <v-button
                variant="link"
                unstyled
                class="rounded underline transition-opacity hover:opacity-80"
                @click="handleResendEmail"
              >
                Contact support
              </v-button>
            </v-text>
          </div>
        </template>
      </div>
    </VBanner>
  </VExpandTransition>
</template>
