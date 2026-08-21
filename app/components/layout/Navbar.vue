<template>
	<a-layout-header
		class="navbar"
		:style="{
			background: '#fff',
			boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
			position: 'sticky',
			top: 0,
			zIndex: 1000,
			padding: 0,
			height: 'fit-content',
		}"
	>
		<div class="navbar-container border-b border-secondary leading-[46px]">
			<div class="navbar-info flex">
				<div class="text-14-medium mr-2 flex items-center cursor-pointer">
					<Icon name="ic:round-local-phone" size="16px" /> +84 938 55 8748
				</div>
				<div class="text-14-medium flex items-center cursor-pointer">
					<Icon name="ic:twotone-phone-android" size="16px" /> Tải ứng dụng
				</div>
			</div>
			<div class="navbar-functions">
				<a-dropdown>
					<div class="navbar-user">
                        <span v-if="isDesktop" class="user-text">
							Tiếng Việt
							<DownOutlined style="font-size: 10px; margin-left: 6px" />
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
		<div class="navbar-container">
			<!-- Left: Logo + Menu Button (mobile) -->
			<div class="navbar-left">
				<a-button
					v-if="!isDesktop"
					type="text"
					:icon="h(MenuOutlined)"
					@click="drawerOpen = true"
				/>
				<div class="navbar-logo" @click="navigate('/')">
					<div class="logo-icon">NL</div>
					<div class="text-16-bold mx-2">MyShop</div>
				</div>
			</div>

			<!-- Center: Menu (desktop only) -->
			<div v-if="isDesktop" class="navbar-menu">
				<a-menu mode="horizontal" :selectedKeys="[]">
					<a-menu-item v-for="item in menuItems" :key="item.key" @click="navigate(item.path)">
						{{ item.label }}
					</a-menu-item>
				</a-menu>
			</div>

			<!-- Right: Search + Actions -->
			<div class="navbar-actions">
				<a-input
					v-if="isDesktop"
					v-model:value="search"
					placeholder="Tìm kiếm..."
					style="width: 240px"
					:prefix="h(SearchOutlined)"
					@pressEnter="onSearch"
				/>

				<a-space :size="12">
					<a-button v-if="!isDesktop" type="text" :icon="h(SearchOutlined)" @click="onSearch" />

					<a-badge :count="3" size="small">
						<a-button type="text" :icon="h(ShoppingCartOutlined)" />
					</a-badge>

					<a-dropdown>
						<div class="navbar-user">
							<a-avatar size="small" :icon="h(UserOutlined)" />
							<span v-if="isDesktop" class="user-text">
								Xin chào, Khách
								<DownOutlined style="font-size: 10px; margin-left: 6px" />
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
				</a-space>
			</div>
		</div>

		<!-- Drawer for mobile menu -->
		<a-drawer title="MyShop" placement="left" :open="drawerOpen" @close="drawerOpen = false">
			<a-input
				v-model:value="search"
				placeholder="Tìm kiếm..."
				:prefix="h(SearchOutlined)"
				@pressEnter="onSearch"
				style="margin-bottom: 12px"
			/>

			<a-menu mode="inline" :selectedKeys="[]">
				<a-menu-item v-for="item in menuItems" :key="item.key" @click="navigate(item.path)">
					{{ item.label }}
				</a-menu-item>
			</a-menu>
		</a-drawer>
	</a-layout-header>
</template>

<script setup lang="ts">
import { ref, h, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
	MenuOutlined,
	SearchOutlined,
	ShoppingCartOutlined,
	UserOutlined,
	DownOutlined,
} from '@ant-design/icons-vue';

const router = useRouter();
const drawerOpen = ref(false);
const search = ref('');
const isDesktop = ref(true);

const menuItems = [
	{ key: 'home', label: 'Trang chủ', path: '/' },
	{ key: 'products', label: 'Sản phẩm', path: '/products' },
	{ key: 'pricing', label: 'Bảng giá', path: '/pricing' },
	{ key: 'about', label: 'Về chúng tôi', path: '/about' },
	{ key: 'contact', label: 'Liên hệ', path: '/contact' },
];

const onSearch = () => {
	console.log('Search:', search.value);
};

const navigate = (path: string) => {
	router.push(path);
	drawerOpen.value = false;
};

onMounted(() => {
	const handleResize = () => {
		isDesktop.value = window.innerWidth >= 992; // md breakpoint
	};
	handleResize();
	window.addEventListener('resize', handleResize);
});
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
	background: #1677ff;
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
	justify-content: center;
}

.navbar-actions {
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
</style>
