<script lang="ts">
	// Phase 3 stub. Per-decision-category agreement-rate over the last
	// 20 decisions. High (90%+) auto-handles, medium (70-89%) flags for
	// spot-check, low (below 70%) re-escalates. This component will be
	// implemented when the trust-meter calculation node ships in Phase 3.
</script>

<div
	class="rounded-sm border border-dashed border-border/70 bg-card/20 p-5 text-sm text-muted-foreground"
>
	<strong class="font-mono text-xs uppercase tracking-wider text-foreground"
		>3 records . 3 categories . meter not yet open</strong
	>
	<p class="mt-2">
		Per-category agreement-rate bars: how often the council's lean matched the human's actual
		verdict. High-trust categories handle autonomously; medium flag for spot-check; low
		re-escalate. Subcategorization prevents trust inflation.
	</p>
	<p class="mt-2">
		Today the calibration log holds 3 records across 3 categories, every one still at the
		human-reviewed stage. A meter drawn from a sample that small would read as maturity that has
		not been earned, so it stays closed. It opens once enough ratified decisions accumulate to
		make a per-category rate honest.
	</p>
</div>
