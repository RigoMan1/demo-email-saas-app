import { noop, until } from '@vueuse/shared'
import type { Ref, UnwrapRef } from 'vue-demi'
import { ref, shallowRef } from 'vue-demi'

interface ClerkErrorDetail {
  code: string;
  message: string;
  longMessage: string;
  meta: {
    paramName: string;
  };
}

interface ClerkErrorResponse {
  status: number;
  clerkError: boolean;
  errors: ClerkErrorDetail[];
}

function isClerkErrorResponse(response: any): response is ClerkErrorResponse {
  return response.clerkError;
}


export interface UseAsyncStateReturnBase<Data, Params extends any[], Shallow extends boolean> {
  state: Shallow extends true ? Ref<Data> : Ref<UnwrapRef<Data>>
  isReady: Ref<boolean>
  pending: Ref<boolean>
  error: Ref<any>
  execute: (...args: Params) => Promise<Data>
}

export type UseAsyncStateReturn<Data, Params extends any[], Shallow extends boolean> =
  UseAsyncStateReturnBase<Data, Params, Shallow>
  & PromiseLike<UseAsyncStateReturnBase<Data, Params, Shallow>>

export interface UseAsyncStateOptions<Shallow extends boolean, D = any> {
  /**
   * Execute the promise right after the function is invoked.
   *
   * When set to false, you will need to execute it manually.
   *
   * @default false
   */
  immediate?: boolean

  /**
   * Callback when error is caught.
   */
  onError?: (e: any) => void

  /**
   * Callback when success is caught.
   * @param {D} data
   */
  onSuccess?: (data: D) => void

  /**
   * Sets the state to initialState before executing the promise.
   *
   * This can be useful when calling the execute function more than once (for
   * example, to refresh data). When set to false, the current state remains
   * unchanged until the promise resolves.
   *
   * @default true
   */
  resetOnExecute?: boolean

  /**
   * Use shallowRef.
   *
   * @default true
   */
  shallow?: Shallow
  /**
   *
   * An error is thrown when executing the execute function
   *
   * @default false
   */
  throwError?: boolean
}

/**
 * Reactive async state. Will not block your setup function and will trigger changes once
 * the promise is ready.
 *
 * @param promise         The promise / async function to be resolved
 * @param initialState    The initial state, used until the first evaluation finishes
 * @param options
 */
export function useAsyncClerk<Data, Params extends any[] = [], Shallow extends boolean = true>(
  promise: Promise<Data> | ((...args: Params) => Promise<Data>),
  options?: UseAsyncStateOptions<Shallow, Data>,
  initialState?: Data,
): UseAsyncStateReturn<Data, Params, Shallow> {
  const {
    immediate = false,
    onError = noop,
    onSuccess = noop,
    resetOnExecute = true,
    shallow = true,
    throwError,
  } = options ?? {}
  const state = shallow ? shallowRef(initialState) : ref(initialState)
  const isReady = ref(false)
  const pending = ref(false)
  const error = shallowRef<unknown | undefined>(undefined)

  async function execute(...args: any[]) {
    if (resetOnExecute)
      state.value = initialState
    error.value = undefined
    isReady.value = false
    pending.value = true

    const _promise = typeof promise === 'function'
      ? promise(...args as Params)
      : promise

    try {
      const data = await _promise
      state.value = data
      isReady.value = true
      onSuccess(data)
    }
    catch (e) {
      if (isClerkErrorResponse(e)) {
        const clerkError = e.errors[0].longMessage;
        error.value = clerkError
        onError(clerkError)
        if (throwError)
          throw clerkError
      } else {
        error.value = e
        onError(e)
        if (throwError)
          throw e
      }
    }
    finally {
      pending.value = false
    }

    return state.value as Data
  }

  if (immediate)
    execute()

  const shell: UseAsyncStateReturnBase<Data, Params, Shallow> = {
    state: state as Shallow extends true ? Ref<Data> : Ref<UnwrapRef<Data>>,
    isReady,
    pending,
    error,
    execute,
  }

  function waitUntilIsLoaded() {
    return new Promise<UseAsyncStateReturnBase<Data, Params, Shallow>>((resolve, reject) => {
      until(pending).toBe(false)
        .then(() => resolve(shell))
        .catch(reject)
    })
  }

  return {
    ...shell,
    then(onFulfilled, onRejected) {
      return waitUntilIsLoaded()
        .then(onFulfilled, onRejected)
    },
  }
}