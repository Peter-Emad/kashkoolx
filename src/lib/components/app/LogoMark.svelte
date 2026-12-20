<!--
  The KashkoolX mark: a notebook's binding and an X, on the favicon's orange
  tile, drawn inline so it scales with its box.
-->
<script lang="ts">
	interface Props {
		size?: number;
		class?: string;
	}

	let { size = 32, class: className = '' }: Props = $props();
</script>

<span
	class="grid shrink-0 place-items-center {className}"
	style="width: {size}px; height: {size}px; border-radius: {Math.round(
		(size * 15) / 64
	)}px; background: linear-gradient(135deg, #f5a524, #e2531d)"
	aria-hidden="true"
>
	<svg viewBox="0 0 64 64" width={size} height={size}>
		<g fill="#fff" opacity="0.9">
			<circle cx="13" cy="18" r="3.2" />
			<circle cx="13" cy="32" r="3.2" />
			<circle cx="13" cy="46" r="3.2" />
		</g>
		<path
			d="M26 19 L48 45 M48 19 L26 45"
			fill="none"
			stroke="#fff"
			stroke-width="7"
			stroke-linecap="round"
		/>
	</svg>
</span>
