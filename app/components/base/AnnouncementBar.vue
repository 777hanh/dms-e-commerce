<script setup lang="ts">
const announcementMessage = '🎉 Giảm giá 50% cho khách hàng thân thiết trong tháng này';
const handleClick = () => {
	alert('Goodbye World!');
};
</script>

<template>
	<div>
		<a-alert type="info" class="w-full rounded-[0px]! p-3! text-center">
			<template #description>
				<div class="flex items-center justify-center gap-2">
					<p>{{ announcementMessage }}</p>
					<a-button
						type="link"
						class="flex h-auto! border-none! p-0! leading-1! outline-none!"
						@click="handleClick"
						><Icon name="ic:baseline-arrow-forward" size="16px"
					/></a-button>
				</div>
			</template>
		</a-alert>
	</div>
</template>
