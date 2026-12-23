<script>
  let { provider, large = false } = $props();
</script>

<span class="brand" class:large aria-hidden="true" style:--logo={'url("/store-logos/' + provider.logo + '.svg")'}></span>

<style>
  .brand { flex:none; width:21px; height:21px; background:white; mask:var(--logo) center / contain no-repeat; }
  .large { width:40px; height:40px; }
</style>
