<script lang="ts">
	import type { CouncilSummary } from '$lib/council-summary';

	let { council }: { council: CouncilSummary } = $props();
</script>

<section id="council" class="border-t border-border/50 bg-background">
	<div class="mx-auto max-w-5xl px-6 py-24 md:py-32">
		<div
			class="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted-foreground"
		>
			<span class="font-mono">03</span>
			<span>The Council</span>
		</div>

		<h2 class="font-serif text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
			{council.name}.
			<span class="text-muted-foreground">{council.tagline}</span>
		</h2>

		<div class="mt-6 max-w-3xl space-y-5 text-lg text-muted-foreground">
			<p>{council.intro}</p>
		</div>

		<!-- Core Quorum: the three constitutional seats, named by role -->
		<div class="mt-12">
			<h3 class="font-mono text-xs uppercase tracking-wider text-foreground">
				{council.coreQuorum.heading}
			</h3>
			<p class="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
				{council.coreQuorum.blurb}
			</p>
			<div class="mt-6 grid gap-6 md:grid-cols-3">
				{#each council.coreQuorum.seats as seat (seat.role)}
					<div class="rounded-sm border border-border/60 bg-card/20 p-5">
						<h4 class="font-serif text-lg text-foreground">{seat.role}</h4>
						<p class="mt-3 text-sm leading-relaxed text-muted-foreground">{seat.note}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Faculty: counts and categories only, never names -->
		<div class="mt-12">
			<h3 class="font-mono text-xs uppercase tracking-wider text-foreground">
				{council.faculty.heading}
			</h3>
			<p class="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
				{council.faculty.blurb}
			</p>
			<div class="mt-6 rounded-sm border border-border/60 bg-card/20 p-6">
				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<span class="font-serif text-4xl text-foreground">{council.faculty.total}</span>
					<span class="text-sm text-muted-foreground">{council.faculty.totalNote}</span>
				</div>
				<ul class="mt-5 divide-y divide-border/40">
					{#each council.faculty.categories as cat (cat.label)}
						<li class="flex items-baseline justify-between gap-4 py-2.5">
							<span class="text-sm text-muted-foreground">{cat.label}</span>
							<span class="font-mono text-sm text-foreground">{cat.count}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Loop pointer + ratification gate: reuse, do not duplicate -->
		<div class="mt-12 grid gap-6 md:grid-cols-2">
			<div class="rounded-sm border border-border/60 bg-card/20 p-5">
				<h3 class="font-mono text-xs uppercase tracking-wider text-foreground">
					{council.loop.heading}
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-muted-foreground">{council.loop.blurb}</p>
				<div class="mt-4 flex flex-wrap gap-2">
					{#each council.loop.states as state (state)}
						<span
							class="rounded-sm border border-border/60 bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
							>{state}</span
						>
					{/each}
				</div>
			</div>
			<div class="rounded-sm border border-border/60 bg-card/20 p-5">
				<h3 class="font-mono text-xs uppercase tracking-wider text-foreground">
					{council.ratificationGate.heading}
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
					{council.ratificationGate.blurb}
				</p>
			</div>
		</div>

		<!-- Honest-N: real counts, no dressed-up maturity -->
		<div class="mt-8 rounded-sm border border-dashed border-border/70 bg-card/20 p-6">
			<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-foreground">
				<h3 class="font-serif text-xl">{council.honestN.heading}</h3>
				<span class="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
					{council.honestN.ratifiedDecisions} ratified . {council.honestN.categories} categories
				</span>
			</div>
			<p class="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
				{council.honestN.blurb}
			</p>
			<p class="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
				{council.honestN.note}
			</p>
		</div>
	</div>
</section>
