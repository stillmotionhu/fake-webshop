export default function useDetectOutsideClick(
  component: Readonly<ShallowRef<Element | null>>,
  callback: Function,
) {
  if (!component) {
    return;
  }

  const listener = (event: Event): void => {
    if (
      component.value === null ||
      (event.target !== component.value &&
        event.composedPath().includes(component.value))
    ) {
      return;
    }

    callback();
  };

  onMounted(() => window.addEventListener("click", listener));
  onUnmounted(() => window.removeEventListener("click", listener));

  return { listener };
}
