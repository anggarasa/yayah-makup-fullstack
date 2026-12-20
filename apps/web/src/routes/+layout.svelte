<script lang="ts">
 import './layout.css';
 import { onMount } from 'svelte';
 import { goto } from '$app/navigation';
 import { resolve } from '$app/paths';
 import favicon from '#lib/assets/favicon.svg';
 import { Footer, Navbar, Toaster } from '#lib/components/index.ts';
 import { auth, setupAuth, theme, toast } from '#lib/stores/index.ts';
 import type { LayoutProps } from './$types';
 let { children }: LayoutProps = $props();
 const links = [
  { href: '/', label: 'Beranda' }, { href: '/#layanan', label: 'Layanan' },
  { href: '/#paket', label: 'Paket' }, { href: '/#portofolio', label: 'Portofolio' }, { href: '/inquiry', label: 'Inquiry' }
 ];
 onMount(() => { const stopTheme=theme.init(); setupAuth(()=>{ toast.warning('Sesi berakhir','Silakan masuk kembali.'); void goto(resolve('/login')); }); void auth.init(); return ()=>stopTheme(); });
</script>
<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div class="flex min-h-dvh flex-col"><Navbar {links} /><main class="flex-1">{@render children()}</main><Footer /></div><Toaster />
