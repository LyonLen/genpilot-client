<template>
  <div
    v-if="isOnlineSvg"
    :style="{ '--svg-icon-url': `url(${icon})` }"
    class="svg-icon svg-icon-online"
    :class="className"
  />
  <svg
    v-else
    class="svg-icon"
    :style="{ width: `${size}px`, height: `${size}px`, color: `${color}` }"
    :class="className||''"
    aria-hidden="true"
  >
    <use :xlink:href="`#icon-${icon}`" />
  </svg>
</template>

<script lang="ts" setup>
import { computed } from "vue";

const props = defineProps<{
  icon: string;
  className?: string;
  size?: number | string;
  color?: string;
}>();

const isOnlineSvg = computed(() => /^(https?:)/.test(props.icon));
</script>

<style scoped lang="less">
.svg-icon {
  width: 1em;
  height: 1em;
  fill: currentColor;
  overflow: hidden;
  color: inherit;

  &:focus {
    outline: none;
  }
}

.svg-icon-online {
  background-color: currentColor;
  mask-image: var(--svg-icon-url);
  -webkit-mask-image: var(--svg-icon-url);
  mask-size: cover;
  -webkit-mask-size: cover;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
  mask-position: center;
  -webkit-mask-position: center;
}
</style>

