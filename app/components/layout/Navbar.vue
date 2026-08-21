<template>
    <div class="w-full bg-white! border-b border-[#E5E5E5]">
        <div class="container mx-auto max-w-[1280px] flex items-center justify-between py-1 px-3 md:px-0">
            
            <div class="flex items-center">
                <div class="navbar-info hidden md:flex">
                    <a :href="`tel:${info.phone}`"
                        class="text-14-medium mr-4 flex cursor-pointer items-center text-gray-800!">
                        <Icon name="ic:round-local-phone" size="16px" class="mr-1" /> {{ info.phone }}
                    </a>
                    <div class="text-14-medium flex cursor-pointer items-center" @click="openModal = true">
                        <Icon name="ic:twotone-phone-android" size="16px" class="mr-1" /> Tải ứng dụng
                    </div>
                </div>

                <div class="flex md:hidden">
                    <a-dropdown :trigger="['click', 'hover']" placement="bottom" :open="visibleLocation"
                        @openChange="(e: any) => (visibleLocation = e)">
                        <div>
                            <span class="flex cursor-pointer items-center gap-1 text-gray-800">
                                <Icon name="mdi:map-marker" size="18px" class="text-gray-600" />
                                <span class="text-[13px] font-medium">{{ currentLocation?.label || 'TP. Hồ Chí Minh' }}</span>
                                <Icon name="mdi:chevron-down" size="16px" v-if="!visibleLocation" />
                                <Icon name="mdi:chevron-up" size="16px" v-else />
                            </span>
                        </div>
                        <template #overlay>
                            <a-menu>
                                <a-menu-item class="flex items-center gap-2" @click="changeLocation(location.key)"
                                    v-for="location in listLocation" :key="location.key">
                                    {{ location.label }}
                                </a-menu-item>
                            </a-menu>
                        </template>
                    </a-dropdown>
                </div>
            </div>

            <div class="navbar-functions flex items-center justify-end gap-3 md:gap-4">
                <div class="hidden md:flex">
                    <a-dropdown :trigger="['click', 'hover']" placement="bottom" :open="visibleLocation"
                        @openChange="(e: any) => (visibleLocation = e)">
                        <div>
                            <span class="flex cursor-pointer items-center gap-1">
                                <Icon name="mdi:map-marker-outline" size="20px" />
                                {{ currentLocation?.label }} - {{ currentLocation?.key }}
                                <Icon name="mdi:chevron-down" size="16px" v-if="!visibleLocation" />
                                <Icon name="mdi:chevron-up" size="16px" v-else />
                            </span>
                        </div>
                        <template #overlay>
                            <a-menu>
                                <a-menu-item class="flex items-center gap-2" @click="changeLocation(location.key)"
                                    v-for="location in listLocation" :key="location.key">
                                    {{ location.label }}
                                </a-menu-item>
                            </a-menu>
                        </template>
                    </a-dropdown>
                </div>

                <a-dropdown :trigger="['click', 'hover']" placement="bottom" :open="visibleLanguage"
                    @openChange="(e: any) => (visibleLanguage = e)">
                    <div>
                        <span class="flex cursor-pointer items-center gap-1">
                            <img class="flex w-5 rounded-sm" :src="currentLanguage?.icon" alt="Lang" />
                            <span class="hidden md:block">{{ currentLanguage?.label }} - {{ currentLanguage?.key }}</span>
                            <Icon name="mdi:chevron-down" size="16px" v-if="!visibleLanguage" />
                            <Icon name="mdi:chevron-up" size="16px" v-else />
                        </span>
                    </div>
                    <template #overlay>
                        <a-menu>
                            <a-menu-item class="flex items-center gap-2" @click="changeLanguage(language.key)"
                                v-for="language in listLanguage" :key="language.key">
                                {{ language.label }}
                            </a-menu-item>
                        </a-menu>
                    </template>
                </a-dropdown>

                <a-dropdown>
                    <div class="navbar-user">
                        <span class="text-14-medium flex cursor-pointer items-center gap-1">
                            <a-badge :count="2" size="small" :offset="[-2, 4]">
                                <Icon name="mdi:bell" size="20px" class="text-gray-600" />
                            </a-badge>
                            <span v-if="isDesktop">Thông báo</span>
                        </span>
                    </div>
                    <template #overlay>
                        <a-menu>
                            <a-menu-item key="profile">Hồ sơ</a-menu-item>
                            <a-menu-item key="orders">Đơn hàng</a-menu-item>
                            <a-menu-item key="logout">Đăng xuất</a-menu-item>
                        </a-menu>
                    </template>
                </a-dropdown>
            </div>

        </div>
    </div>

    <a-layout-header class="navbar sticky top-0 z-1000 h-fit! bg-white! p-0! shadow-sm transition-all duration-300">
        
        <div class="w-full border-b border-[#E5E5E5] px-3 md:px-0 py-2 md:py-3 bg-white">
            <div class="container mx-auto flex max-w-[1280px] items-center justify-between w-full">
                
                <div class="navbar-logo flex items-center cursor-pointer" @click="navigate('/')">
                    <img :src="logoImage" alt="logo" class="logo-icon bg-none h-8 w-8 md:h-10 md:w-10" />
                    <div class="text-[22px] font-bold md:text-24-bold mx-2 text-gray-900">KimTin</div>
                </div>

                <div v-if="isDesktop" class="flex-1 mx-6">
                    <a-input
                        class="input-search text-14-regular w-full rounded-xl! py-1! pr-1! pl-[13px]! text-[color:inherit]!"
                        v-model:value="search" placeholder="Tìm kiếm sản phẩm" compact @pressEnter="onSearch"
                        @search="onSearch">
                        <template #prefix>
                            <Icon name="mdi:search" size="20px" class="mr-1 text-gray-500" />
                        </template>
                        <template #suffix>
                            <a-button type="primary" class="rounded-xl! bg-[#3b82f6]" @click="onSearch">Tìm kiếm</a-button>
                        </template>
                    </a-input>
                </div>

                <div class="flex items-center justify-end gap-3 md:gap-5">
                    <div class="flex items-center gap-2 cursor-pointer" @click="$router.push('/cart')">
                        <a-badge :count="cartStore.totalItems" size="small" :offset="[0, 2]">
                            <a-button type="text" class="px-1!" :icon="h(ShoppingCartOutlined)" />
                        </a-badge>
                        <span v-if="isDesktop" class="user-text">Giỏ hàng</span>
                    </div>

                    <a-dropdown v-if="isDesktop">
                        <div class="navbar-user">
                            <a-avatar size="small" :icon="h(UserOutlined)" />
                            <span class="user-text">Xin chào, Khách</span>
                        </div>
                        <template #overlay>
                            <a-menu>
                                <a-menu-item key="profile" @click="navigateTo('/user/profile')">Hồ sơ</a-menu-item>
                                <a-menu-item key="purchase" @click="navigateTo('/user/purchase')">Mua hàng</a-menu-item>
                                <a-menu-item key="logout">Đăng xuất</a-menu-item>
                            </a-menu>
                        </template>
                    </a-dropdown>

                    <a-button v-if="!isDesktop" type="text" class="px-0! ml-1" :icon="h(MenuOutlined)" @click="drawerOpen = true" />
                </div>
            </div>
        </div>

        <div v-if="!isDesktop" class="w-full border-b border-[#E5E5E5] px-3 py-2 bg-white">
            <div class="container mx-auto max-w-[1280px] flex items-center w-full">
                <a-input
                    class="input-search text-14-regular w-full rounded-xl! py-1! pr-1! pl-[13px]! text-[color:inherit]!"
                    v-model:value="search" placeholder="Tìm kiếm sản phẩm" compact @pressEnter="onSearch"
                    @search="onSearch">
                    <template #prefix>
                        <Icon name="mdi:search" size="20px" class="mr-1 text-gray-500" />
                    </template>
                    <template #suffix>
                        <a-button type="primary" class="rounded-xl! bg-[#3b82f6]" @click="onSearch">Tìm kiếm</a-button>
                    </template>
                </a-input>
            </div>
        </div>
    </a-layout-header>

    <a-drawer title="KimTin Menu" placement="right" :open="drawerOpen" @close="drawerOpen = false">
        </a-drawer>

    <a-modal v-model:open="openModal" :title="null" :footer="null" :closable="false" style="top: 20px">
        <div class="flex items-center justify-center">
            <div class="flex w-1/2 cursor-pointer flex-col items-center justify-center gap-1"
                @click="handleDownloadApp(info.downloadApp.android)">
                <img :src="info.downloadApp.imgAndroid" alt="" class="max-w-32" />
                <p class="text-32-medium">Android</p>
            </div>
            <div class="flex w-1/2 cursor-pointer flex-col items-center justify-center gap-1"
                @click="handleDownloadApp(info.downloadApp.ios)">
                <img :src="info.downloadApp.imgIos" alt="" class="max-w-32" />
                <p class="text-32-medium">IOS</p>
            </div>
        </div>
    </a-modal>
</template>

<script setup lang="ts">
import { ref, h, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import {
    MenuOutlined,
    SearchOutlined,
    ShoppingCartOutlined,
    UserOutlined,
    DownOutlined,
} from '@ant-design/icons-vue';
import logoImage from '~/assets/images/logo.png';
import { useCartStore } from '@/stores/useCartStore';
import { useThemeStore } from '@/stores/themeStore';
import { useCommonStore } from '@/stores/commonStore';

const cartStore = useCartStore();
const { getNumberProductInCart } = storeToRefs(cartStore);
const router = useRouter();

const themeStore = useThemeStore();
const { isDesktop } = storeToRefs(themeStore);

const commonStore = useCommonStore();
const { changeLanguage, changeLocation } = commonStore;
const { info, listLanguage, currentLanguage, listLocation, currentLocation } =
    storeToRefs(commonStore);

const drawerOpen = ref(false);
const search = ref('');

const menuItems = [
    { key: 'home', label: 'Trang chủ', path: '/' },
    { key: 'products', label: 'Sản phẩm', path: '/products' },
    { key: 'pricing', label: 'Bảng giá', path: '/pricing' },
    { key: 'about', label: 'Về chúng tôi', path: '/about' },
    { key: 'contact', label: 'Liên hệ', path: '/contact' },
];

const openModal = ref(false);
const visibleLanguage = ref(false);
const visibleLocation = ref(false);

const onSearch = () => {
    console.log('Search:', search.value);
};

const navigate = (path: string) => {
    router.push(path);
    drawerOpen.value = false;
};

const handleDownloadApp = (url: string) => {
    window.open(url, '_blank');
    openModal.value = false;
};
</script>

<style lang="scss" scoped>
.navbar-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
}

.navbar-left {
    display: flex;
    align-items: center;
    gap: 12px;
}

.navbar-logo {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.logo-icon {
    width: 36px;
    height: 36px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
}

.logo-text {
    margin-left: 10px;
    font-weight: 700;
}

.navbar-menu {
    flex: 1;
    display: flex;
    justify-content: start;
    align-items: center;
}

.navbar-actions {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 12px;
}

.navbar-user {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.user-text {
    margin-left: 8px;
}

.input-search {
    :deep(.ant-input-wrapper.ant-input-group) {
        border-radius: inherit;
    }

    :deep(.ant-input-affix-wrapper) {
        border-radius: inherit;
    }

    :deep(.ant-input-group-addon) {
        padding: 0;
        border: none;
    }
}
</style>