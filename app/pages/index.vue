<script setup lang="ts">
import { ref } from 'vue';
import { theme } from 'ant-design-vue';
import { useDarkMode } from '~/composables/useDarkMode';

const { useToken } = theme;
const { token } = useToken();

const inputValue = ref('');
const selectedValue = ref('option1');
const showModal = ref(false);

// Dark/Light Mode Toggle
const { isDark, toggleDark } = useDarkMode();
</script>

<template>
  <div class="p-8 bg-primary-gray-50 dark:bg-primary-gray-600 min-h-screen transition-colors">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-start justify-between">
        <div>
          <h1 class="text-48-bold text-gray-900 dark:text-white mb-2">Ant Design Vue Theme Demo</h1>
          <p class="text-16-regular text-gray-600 dark:text-gray-400">
            Dynamic theme that syncs with CSS variables in main.css
          </p>
        </div>

        <!-- Dark/Light Mode Toggle -->
        <div class="flex items-center gap-4">
          <a-button
            type="primary"
            size="large"
            class="flex items-center gap-2"
            @click="toggleDark()"
          >
            <span v-if="isDark">☀️ Light Mode</span>
            <span v-else>🌙 Dark Mode</span>
          </a-button>
        </div>
      </div>

      <!-- Dark Mode Info Card -->
      <a-card class="!mb-8" :title="`Current Mode: ${isDark ? 'Dark 🌙' : 'Light ☀️'}`">
        <div class="space-y-3">
          <p class="text-14-regular">
            <strong>Mode:</strong> {{ isDark ? 'Dark Mode' : 'Light Mode' }}
          </p>
          <p class="text-14-regular">
            <strong>Persistence:</strong> Saved in localStorage (key: 'vueuse-color-scheme')
          </p>
          <p class="text-14-regular">
            <strong>Tailwind CSS:</strong> Using
            <code class="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">.dark</code> class on
            &lt;html&gt; element
          </p>
          <p class="text-14-regular">
            <strong>Tailwind @theme inline:</strong> Color utilities automatically update with dark
            mode!
          </p>
          <p class="text-14-regular">
            <strong>Ant Design Vue:</strong> Using
            {{ isDark ? 'darkAlgorithm' : 'defaultAlgorithm' }}
          </p>
        </div>
      </a-card>

      <!-- @theme inline Demo Card -->
      <a-card class="!mb-8" title="🎨 @theme inline Demo - Colors Update Automatically!">
        <p class="text-14-regular mb-4">
          These colors use Tailwind utilities (without dark: prefix) and automatically update when
          you toggle dark mode:
        </p>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="p-4 bg-primary-blue-100 rounded-lg">
            <p class="text-12-bold text-primary-blue-900 mb-1">Blue 100 → 900</p>
            <p class="text-10-regular text-primary-blue-700">bg-primary-blue-100</p>
            <p class="text-10-regular text-primary-blue-700">text-primary-blue-900</p>
          </div>
          <div class="p-4 bg-primary-green-100 rounded-lg">
            <p class="text-12-bold text-primary-green-900 mb-1">Green 100 → 900</p>
            <p class="text-10-regular text-primary-green-700">bg-primary-green-100</p>
            <p class="text-10-regular text-primary-green-700">text-primary-green-900</p>
          </div>
          <div class="p-4 bg-primary-orange-100 rounded-lg">
            <p class="text-12-bold text-primary-orange-900 mb-1">Orange 100 → 900</p>
            <p class="text-10-regular text-primary-orange-700">bg-primary-orange-100</p>
            <p class="text-10-regular text-primary-orange-700">text-primary-orange-900</p>
          </div>
          <div class="p-4 bg-primary-red-100 rounded-lg">
            <p class="text-12-bold text-primary-red-900 mb-1">Red 100 → 900</p>
            <p class="text-10-regular text-primary-red-700">bg-primary-red-100</p>
            <p class="text-10-regular text-primary-red-700">text-primary-red-900</p>
          </div>
        </div>
      </a-card>

      <!-- Current Theme Tokens Display -->
      <a-card class="!mb-8" title="Current Theme Tokens">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div
              :style="{ backgroundColor: token.colorPrimary }"
              class="w-full h-20 rounded mb-2"
            ></div>
            <p class="text-12-medium">Primary</p>
            <p class="text-10-regular text-gray-500">{{ token.colorPrimary }}</p>
          </div>
          <div>
            <div
              :style="{ backgroundColor: token.colorSuccess }"
              class="w-full h-20 rounded mb-2"
            ></div>
            <p class="text-12-medium">Success</p>
            <p class="text-10-regular text-gray-500">{{ token.colorSuccess }}</p>
          </div>
          <div>
            <div
              :style="{ backgroundColor: token.colorWarning }"
              class="w-full h-20 rounded mb-2"
            ></div>
            <p class="text-12-medium">Warning</p>
            <p class="text-10-regular text-gray-500">{{ token.colorWarning }}</p>
          </div>
          <div>
            <div
              :style="{ backgroundColor: token.colorError }"
              class="w-full h-20 rounded mb-2"
            ></div>
            <p class="text-12-medium">Error</p>
            <p class="text-10-regular text-gray-500">{{ token.colorError }}</p>
          </div>
        </div>
      </a-card>

      <!-- Buttons Section -->
      <a-card class="!mb-8" title="Buttons">
        <a-space wrap>
          <a-button type="primary">Primary Button</a-button>
          <a-button>Default Button</a-button>
          <a-button type="dashed">Dashed Button</a-button>
          <a-button type="text">Text Button</a-button>
          <a-button type="link">Link Button</a-button>
          <a-button type="primary" danger>Danger Button</a-button>
          <a-button type="primary" disabled>Disabled Button</a-button>
        </a-space>

        <a-divider />

        <a-space wrap>
          <a-button type="primary" size="large">Large</a-button>
          <a-button type="primary">Default</a-button>
          <a-button type="primary" size="small">Small</a-button>
        </a-space>
      </a-card>

      <!-- Form Controls Section -->
      <a-card class="!mb-8" title="Form Controls">
        <a-space direction="vertical" style="width: 100%" :size="16">
          <div>
            <label class="text-14-medium mb-2 block">Input</label>
            <a-input
              v-model:value="inputValue"
              placeholder="Enter some text"
              style="width: 300px"
            />
          </div>

          <div>
            <label class="text-14-medium mb-2 block">Select</label>
            <a-select v-model:value="selectedValue" style="width: 300px">
              <a-select-option value="option1">Option 1</a-select-option>
              <a-select-option value="option2">Option 2</a-select-option>
              <a-select-option value="option3">Option 3</a-select-option>
            </a-select>
          </div>

          <div>
            <label class="text-14-medium mb-2 block">Checkbox</label>
            <a-checkbox>Checkbox Option</a-checkbox>
          </div>

          <div>
            <label class="text-14-medium mb-2 block">Radio</label>
            <a-radio-group>
              <a-radio value="a">Radio A</a-radio>
              <a-radio value="b">Radio B</a-radio>
              <a-radio value="c">Radio C</a-radio>
            </a-radio-group>
          </div>

          <div>
            <label class="text-14-medium mb-2 block">Switch</label>
            <a-switch default-checked />
          </div>
        </a-space>
      </a-card>

      <!-- Alerts Section -->
      <a-card class="!mb-8" title="Alerts">
        <a-space direction="vertical" style="width: 100%" :size="12">
          <a-alert message="Success Alert" type="success" show-icon closable />
          <a-alert message="Info Alert" type="info" show-icon closable />
          <a-alert message="Warning Alert" type="warning" show-icon closable />
          <a-alert message="Error Alert" type="error" show-icon closable />
        </a-space>
      </a-card>

      <!-- Tags Section -->
      <a-card class="!mb-8" title="Tags">
        <a-space wrap>
          <a-tag color="default">Default</a-tag>
          <a-tag color="success">Success</a-tag>
          <a-tag color="processing">Processing</a-tag>
          <a-tag color="error">Error</a-tag>
          <a-tag color="warning">Warning</a-tag>
          <a-tag color="blue">Blue</a-tag>
          <a-tag color="green">Green</a-tag>
          <a-tag color="orange">Orange</a-tag>
          <a-tag color="red">Red</a-tag>
        </a-space>
      </a-card>

      <!-- Modal Section -->
      <a-card class="!mb-8" title="Modal">
        <a-button type="primary" @click="showModal = true">Open Modal</a-button>

        <a-modal v-model:open="showModal" title="Custom Themed Modal" @ok="showModal = false">
          <p class="text-14-regular">
            This modal uses the custom theme colors from your design system.
          </p>
          <p class="text-14-regular">
            Notice how the primary button color matches your blue-600 token.
          </p>
        </a-modal>
      </a-card>

      <!-- Table Section -->
      <a-card title="Table">
        <a-table
          :columns="[
            { title: 'Name', dataIndex: 'name', key: 'name' },
            { title: 'Age', dataIndex: 'age', key: 'age' },
            { title: 'Address', dataIndex: 'address', key: 'address' },
          ]"
          :data-source="[
            { key: '1', name: 'John Doe', age: 32, address: 'New York' },
            { key: '2', name: 'Jane Smith', age: 28, address: 'London' },
            { key: '3', name: 'Bob Johnson', age: 35, address: 'Sydney' },
          ]"
        />
      </a-card>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
