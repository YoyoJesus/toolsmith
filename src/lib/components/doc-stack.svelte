<div class="relative mx-auto h-[22rem] max-w-5xl sm:h-[26rem]" aria-hidden="true">
	<!-- Email signature -->
	<a
		href="https://email.toolsmith.online"
		tabindex="-1"
		class="sheet absolute top-24 left-0 hidden w-[19rem] rounded-xl bg-paper p-5 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] md:block lg:left-6"
		style="--r: -5deg; --d: 250ms"
	>
		<div class="border-b border-black/10 pb-3 text-[0.7rem] text-black/45">Re: Thursday's review</div>
		<p class="mt-3 text-[0.72rem] leading-5 text-black/60">Thanks, see you then.</p>
		<div class="mt-4 flex items-center gap-3 border-l-2 border-[#5f8f2f] pl-3">
			<div class="grid size-9 place-items-center rounded-full bg-[#1f2a21] text-[0.7rem] font-semibold text-paper">JR</div>
			<div>
				<p class="text-[0.8rem] font-semibold">Jordan Reyes</p>
				<p class="text-[0.68rem] text-black/55">Product Designer, Northwind</p>
				<p class="text-[0.68rem] text-[#4c7a22]">jordan@northwind.co</p>
			</div>
		</div>
	</a>

	<!-- Resume -->
	<a
		href="https://resume.toolsmith.online"
		tabindex="-1"
		class="sheet absolute top-0 left-1/2 z-10 w-[17rem] -translate-x-1/2 rounded-md bg-paper px-6 pt-7 pb-10 text-ink shadow-[0_40px_100px_-20px_rgb(0_0_0/0.8)] sm:w-[20rem]"
		style="--d: 100ms"
	>
		<p class="text-[1.05rem] font-semibold tracking-[-0.02em]">Jordan Reyes</p>
		<p class="text-[0.62rem] text-black/50">Cleveland, OH &nbsp; jordan@northwind.co</p>
		<div class="mt-5 border-b border-black/15 pb-1 text-[0.62rem] font-semibold">Experience</div>
		{#each [['Product Designer', 'Northwind', '2023 to now'], ['UX Intern', 'Cedar Labs', '2022']] as [role, org, date]}
			<div class="mt-2.5 flex justify-between text-[0.64rem]">
				<span><b class="font-semibold">{role}</b>, {org}</span><span class="text-black/45">{date}</span>
			</div>
			<div class="mt-1.5 space-y-1">
				<div class="h-1 w-[92%] rounded-full bg-black/10"></div>
				<div class="h-1 w-[78%] rounded-full bg-black/10"></div>
			</div>
		{/each}
		<div class="mt-5 border-b border-black/15 pb-1 text-[0.62rem] font-semibold">Education</div>
		<div class="mt-2.5 flex justify-between text-[0.64rem]">
			<span><b class="font-semibold">B.S. Design</b>, Kent State</span><span class="text-black/45">2023</span>
		</div>
		<div class="mt-5 border-b border-black/15 pb-1 text-[0.62rem] font-semibold">Skills</div>
		<div class="mt-2.5 space-y-1">
			<div class="h-1 w-[85%] rounded-full bg-black/10"></div>
			<div class="h-1 w-[60%] rounded-full bg-black/10"></div>
		</div>
	</a>

	<!-- Business card -->
	<a
		href="https://card.toolsmith.online"
		tabindex="-1"
		class="sheet absolute top-36 right-0 hidden aspect-[3.5/2] w-[18rem] flex-col justify-between rounded-lg bg-[#1f2a21] p-5 text-paper shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/10 md:flex lg:right-6"
		style="--r: 6deg; --d: 400ms"
	>
		<div class="flex items-start justify-between">
			<div>
				<p class="text-[0.95rem] font-semibold tracking-[-0.02em]">Jordan Reyes</p>
				<p class="text-[0.65rem] text-paper/60">Product Designer</p>
			</div>
			<span class="size-5 rounded-full bg-primary"></span>
		</div>
		<div class="text-[0.62rem] leading-4 text-paper/70">
			<p>jordan@northwind.co</p>
			<p>(216) 555 0142</p>
		</div>
	</a>

	<div class="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-background to-transparent"></div>
</div>
