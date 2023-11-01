<script setup lang="ts">
import { string } from 'yup';
import { useSignUp } from 'vue-clerk';

const { handleSubmit } = useForm({
  validationSchema: {
    email: string().required().email(),
    password: string()
      .required()
      .min(8)
      .max(50)
      .matches(
        /.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?].*/,
        'Password must include a special character'
      )
      .matches(/.*[0-9].*/, 'Password must include a number'),
  },
});

const clerkError = ref<string | null>(null);

const { signUp, setActive } = useSignUp();

const loading = ref(false);

const signUpWithEmailAndPassword = handleSubmit(async ({ email, password }) => {
  loading.value = true;

  try {
    const result = await signUp.value?.create({
      emailAddress: email,
      password: password,
    });

    if (result?.status === 'complete') {
      console.log('Account created successfully');
      await setActive.value!({ session: result.createdSessionId });

      navigateTo('/');
    }
  } catch (error: any) {
    loading.value = false;
    clerkError.value = error.errors[0].longMessage;
  }
});

const socialLoading = ref('');
async function signUpWith(strategy: any) {
  socialLoading.value = strategy;

  try {
    await signUp.value?.authenticateWithRedirect({
      strategy,
      redirectUrl: '/sign-in',
      redirectUrlComplete: '/',
    });
  } catch (error: any) {
    socialLoading.value = '';

    clerkError.value = error.errors[0].longMessage;
  }
}
</script>

<template>
  <div class="flex h-full">
    <div class="w-full pb-16 lg:w-1/2">
      <VBanner
        v-if="clerkError"
        color="error"
        :text="clerkError"
        sticky
        closeable
        @click:close="clerkError = null"
      />
      <div class="pl-8 pt-8">
        <AppLogo />
      </div>

      <div class="mx-auto mt-12 max-w-[540px] px-8 md:mt-16">
        <v-heading-1>Sign up for free</v-heading-1>

        <v-text class="mt-2">
          <span>and receive</span>
          <span class="ml-1 font-semibold text-[#369350]">
            500 free credits
          </span>
        </v-text>

        <v-grid class="mt-10">
          <v-cell span-x="6">
            <button-social
              type="google"
              :loading="socialLoading === 'oauth_google'"
              @click="signUpWith('oauth_google')"
            />
          </v-cell>
          <v-cell span-x="6">
            <button-social
              type="microsoft"
              :loading="socialLoading === 'oauth_microsoft'"
              @click="signUpWith('oauth_microsoft')"
            />
          </v-cell>
          <v-cell span-x="6">
            <button-social
              type="github"
              :loading="socialLoading === 'oauth_github'"
              @click="signUpWith('oauth_github')"
            />
          </v-cell>
          <v-cell span-x="6">
            <button-social
              type="linkedin"
              :loading="socialLoading === 'oauth_linkedin_oidc'"
              @click="signUpWith('oauth_linkedin_oidc')"
            />
          </v-cell>
        </v-grid>

        <v-divider
          text="Or sign up with email"
          class="mb-12 mt-16"
        />

        <form @submit="signUpWithEmailAndPassword">
          <VeeTextField
            name="email"
            label="Email"
            placeholder="Enter your email"
            autocomplete="email"
          />

          <VeeTextField
            name="password"
            label="Password"
            placeholder="Create a password"
            type="password"
            autocomplete="current-password"
          />

          <v-button
            class="mt-8"
            color="listcleanser"
            text="Create Account"
            loading-text="Creating Account..."
            :loading="loading"
            block
          />
        </form>

        <v-text
          class="mt-8 block text-center"
          variant="body-2"
        >
          Already have an account?
          <nuxt-link
            to="sign-in"
            class="font-semibold text-[#369350]"
          >
            Log in
          </nuxt-link>
        </v-text>
      </div>
    </div>

    <!-- Feature Cards -->
    <div
      class="gradient-bg hidden w-1/2 flex-col items-center pt-28 text-white md:pt-32 lg:flex"
    >
      <v-heading-1 class="max-w-[400px] text-center !leading-normal text-white">
        <span class="text-emphasis relative inline-block text-[#06BE67]">
          Accurate
        </span>
        and
        <span class="text-emphasis relative inline-block text-[#06BE67]">
          reliable
        </span>
        email verification
      </v-heading-1>

      <div class="relative mt-16 max-w-[460px]">
        <div
          v-for="feature in [
            {
              title: '99% Deliverability Guarantee',
              icon: 'security-check.png',
              description:
                'Our 20+ point email verification engine is battle-tested and engineered to give you the most accurate and reliable results.',
            },
            {
              title: 'Private and secure',
              icon: 'lock-sync.png',
              description: `Our system's data is stored in ISO 27001 and SOC 2 certified facilities, and all data is transmitted with 256-bit TLS encryption.`,
            },
            {
              title: 'Top-notch support',
              icon: 'message-multiple.png',
              description:
                'Our customer support team is always ready to help and answer your questions quickly.',
            },
          ]"
          :key="feature.title"
          class="card-bg mt-6 rounded-xl p-6 pl-12"
        >
          <nuxt-img
            :src="`/images/feature-icons/${feature.icon}`"
            class="absolute left-[-5%] h-12 w-12"
          />
          <v-heading-3 class="text-gray-100">
            {{ feature.title }}
          </v-heading-3>

          <v-text
            class="mt-2 !text-[#94A5A8]"
            variant="body-2"
          >
            {{ feature.description }}
          </v-text>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.card-bg {
  background: linear-gradient(
    90deg,
    rgba(12, 27, 33, 0.88) 0%,
    rgba(1, 11, 15, 0.53) 100%
  );
}

.gradient-bg {
  background: #102730;
  background-image: radial-gradient(
      ellipse at 100% 20%,
      rgba(82, 245, 151, 0.25) -20%,
      rgba(82, 245, 151, 0) 60%
    ),
    radial-gradient(
      ellipse at 100% 75%,
      rgba(88, 204, 248, 0.3) -20%,
      rgba(88, 204, 248, 0) 60%
    );
}

.text-emphasis::before {
  content: '';
  position: absolute;
  background: #06be67;
  bottom: 0px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 0.375rem;
  border-radius: 0.25rem;
  opacity: 0.3;
}
</style>
