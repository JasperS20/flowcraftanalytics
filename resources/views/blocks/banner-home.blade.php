<div {!! get_block_wrapper_attributes(['class' => 'alignfull']) !!}>
	@if ($image)
		<div class="{{ $blockClassName }}__image-container">
			{!! $image !!}
		</div>
	@endif

	<div class="{{ $blockClassName }}__container">
		<div class="{{ $blockClassName }}__content">
			{!! $content !!}
		</div>
	</div>
</div>
