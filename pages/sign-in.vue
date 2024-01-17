<script setup lang="ts">
import { string } from 'yup';
import { useSignIn } from 'vue-clerk';

definePageMeta({ layout: 'auth' });

useSeoMeta({ title: 'Sign in - ListCleanser' });


const { handleSubmit } = useForm({
  validationSchema: {
    email: string().required().email(),
    password: string().required(),
  },
});

const { signIn, setActive } = useSignIn();

const signInWithEmailAndPasswordCb = async ({ email, password }: any) => {
  const result = await signIn.value?.create({
    identifier: email,
    password: password,
  });

  if (result?.status === 'complete') {
    await setActive.value!({ session: result.createdSessionId });
    navigateTo('/');
  }
};

const {
  execute: signInWithEmailAndPassword,
  error: clerkError,
  pending: loading,
} = useAsyncClerk(handleSubmit(signInWithEmailAndPasswordCb));

const socialLoading = ref('');
async function signInWith(strategy: any) {
  socialLoading.value = strategy;

  try {
    await signIn.value?.authenticateWithRedirect({
      strategy,
      redirectUrl: '/sign-up',
      redirectUrlComplete: '/',
    });
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
  } finally {
    socialLoading.value = '';
  }
}
</script>

<template>
  <div>
    <VExpandTransition>
      <VBanner
        v-if="clerkError"
        color="error"
        :text="clerkError"
        sticky
        closeable
        @click:close="clerkError = ''"
      />
    </VExpandTransition>

    <div class="si-gradient-bg h-[700px]">
      <div class="p-8">
        <AppLogo
          light
          size="lg"
        />
      </div>

      <div
        class="mx-auto bg-white px-8 py-12 pb-16 sm:mt-12 sm:max-w-[490px] sm:rounded-xl sm:p-16 sm:shadow-lg"
      >
        <div class="mx-auto max-w-[400px]">
          <v-heading-1>Sign in</v-heading-1>

          <AuthFormButtonGrid
            :social-loading="socialLoading"
            @click:github="signInWith('oauth_github')"
            @click:google="signInWith('oauth_google')"
            @click:linkedin="signInWith('oauth_linkedin_oidc')"
            @click:microsoft="signInWith('oauth_microsoft')"
          />

          <v-divider
            text="Or sign in with email"
            class="mb-9 mt-12 text-xs uppercase"
            style="--v-divider-color: #d0d5dd"
          />

          <form @submit="signInWithEmailAndPassword">
            <VeeTextField
              name="email"
              label="Email"
              placeholder="Enter your email"
              autocomplete="email"
            />

            <VeeTextField
              name="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
              autocomplete="current-password"
              class="mt-6"
            >
              <template #labelHint>
                <nuxt-link
                  to="reset-password"
                  class="text-sm font-semibold text-[#369350]"
                >
                  Forgot password?
                </nuxt-link>
              </template>
            </VeeTextField>

            <v-button
              class="mt-8"
              color="listcleanser"
              text="Sign In"
              loading-text="Signing in..."
              :loading="loading"
              block
            />
          </form>
        </div>
      </div>

      <v-text
        class="mt-8 block text-center"
        variant="body-2"
      >
        Don’t have an account yet?
        <nuxt-link
          to="sign-up"
          class="font-semibold text-[#369350]"
        >
          Sign up
        </nuxt-link>
      </v-text>
    </div>
  </div>
</template>

<style>
.si-gradient-bg {
  background: #102730;
  background-image: radial-gradient(
      ellipse at 35% 10%,
      rgba(82, 245, 151, 0.25) -10%,
      rgba(82, 245, 151, 0) 50%
    ),
    radial-gradient(
      ellipse at 80% 10%,
      rgba(88, 204, 248, 0.3) -20%,
      rgba(88, 204, 248, 0) 60%
    );
}
</style>
