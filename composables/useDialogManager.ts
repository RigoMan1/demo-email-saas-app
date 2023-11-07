type DialogState<T extends string> = { [K in T]: boolean };
type DialogCloseCallback<T extends string> = Map<T, (() => void)[]>;

interface DialogManager<T extends string> {
  dialogs: Ref<DialogState<T>>;
  openDialog: (dialog: T) => void;
  closeDialog: (dialog: T) => void;
  closeAllDialogs: () => void;
  onCloseDialog: (dialog: T, cb: () => void) => void;
}

export function useDialogManager<T extends string>(initialDialogs: DialogState<T>): DialogManager<T> {
  const dialogs = ref(initialDialogs) as Ref<DialogState<T>>;
  const closeCallbacks: DialogCloseCallback<T> = new Map();

  function closeAllDialogs() {
    for (const dialog in dialogs.value) {
      closeDialog(dialog as T);
    }
  }

  function openDialog(dialog: T) {
    closeAllDialogs();
    dialogs.value[dialog] = true;
  }

  function closeDialog(dialog: T) {
    if (dialogs.value[dialog] && closeCallbacks.has(dialog)) {
      closeCallbacks.get(dialog)?.forEach(cb => cb());
    }

    dialogs.value[dialog] = false;
  }

  function onCloseDialog(dialog: T, cb: () => void) {
    if (!closeCallbacks.has(dialog)) {
      closeCallbacks.set(dialog, []);
    }
    closeCallbacks.get(dialog)?.push(cb);
  }

  return {
    dialogs,
    openDialog,
    closeDialog,
    closeAllDialogs,
    onCloseDialog,
  }
}