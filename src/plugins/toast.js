import { useToast } from "vue-toastification";

let toastInstance;

export function getToast() {
  if (!toastInstance) {
    toastInstance = useToast();
  }
  return toastInstance;
}
