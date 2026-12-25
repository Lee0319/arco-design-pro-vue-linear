<template>
  <a-input-number
    v-if="type === 'number'"
    :style="{ width: '80px' }"
    size="small"
    :default-value="(defaultValue as number)"
    @change="handleChange"
  />
  <a-radio-group
    v-else-if="type === 'radioButton'"
    :default-value="(defaultValue as string)"
    size="small"
    type="button"
    @change="handleChange"
  >
    <a-radio v-for="item in options" :key="item.value" :value="item.value">
      {{ item.label }}
    </a-radio>
  </a-radio-group>
  <a-switch
    v-else
    :default-checked="(defaultValue as boolean)"
    size="small"
    @change="handleChange"
  />
</template>

<script lang="ts" setup>
  import { PropType } from 'vue';

  const props = defineProps({
    type: {
      type: String,
      default: '',
    },
    name: {
      type: String,
      default: '',
    },
    defaultValue: {
      type: [String, Boolean, Number],
      default: '',
    },
    options: {
      type: Array as PropType<{ label: string; value: string }[]>,
      default: () => [],
    },
  });
  const emit = defineEmits(['inputChange']);
  const handleChange = (value: unknown) => {
    emit('inputChange', {
      value,
      key: props.name,
    });
  };
</script>
