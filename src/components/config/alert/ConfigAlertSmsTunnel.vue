<template>
  <div>
    <praeco-form-item label="smstunnel_api_key" prop="smsTunnelApiKey" required>
      <el-input v-model="smsTunnelApiKey" :disabled="viewOnly" />
    </praeco-form-item>

    <praeco-form-item label="smstunnel_to" prop="smstunnelTo" required>
      <el-input v-model="smstunnelTo" :disabled="viewOnly" />
    </praeco-form-item>

    <praeco-form-item label="smstunnel_device_id" prop="smstunnelDeviceId">
      <el-input v-model="smstunnelDeviceId" :disabled="viewOnly" />
    </praeco-form-item>

    <praeco-form-item label="smstunnel_proxy" prop="smstunnelProxy">
      <el-input v-model="smstunnelProxy" :disabled="viewOnly" />
    </praeco-form-item>

    <praeco-form-item label="smstunnel_timeout" prop="smstunnelTimeout">
      <el-input-number v-model="smstunnelTimeout" :disabled="viewOnly" />
    </praeco-form-item>

    <praeco-form-item label="smstunnel_max_length" prop="smstunnelMaxLength">
      <el-input-number v-model="smstunnelMaxLength" :disabled="viewOnly" :min="1" />
    </praeco-form-item>
  </div>
</template>

<script>
export default {
  props: ['viewOnly'],

  computed: {
    smsTunnelApiKey: {
      get() {
        return this.$store.state.config.alert.smsTunnelApiKey;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNEL_API_KEY',
          value
        );
      }
    },

    smstunnelTo: {
      get() {
        return this.$store.state.config.alert.smstunnelTo;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNEL_TO',
          value
        );
      }
    },

    smstunnelDeviceId: {
      get() {
        return this.$store.state.config.alert.smstunnelDeviceId;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNEL_DEVICE_ID',
          value
        );
      }
    },

    smstunnelProxy: {
      get() {
        return this.$store.state.config.alert.smstunnelProxy;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNELPROXY',
          value
        );
      }
    },

    smstunnelTimeout: {
      get() {
        return this.$store.state.config.alert.smstunnelTimeout;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNELTIMEOUT',
          value
        );
      }
    },

    smstunnelMaxLength: {
      get() {
        return this.$store.state.config.alert.smstunnelMaxLength;
      },
      set(value) {
        this.$store.commit(
          'config/alert/UPDATE_SMSTUNNEL_MAX_LENGTH',
          value
        );
      }
    },
  },

  methods: {
  }
};
</script>

<style lang="scss" scoped>
</style>
