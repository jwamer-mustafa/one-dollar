// Experimental connection only. No signing or transfers.
const status = document.getElementById('walletStatus');
const button = document.getElementById('connect');
let app;
button.addEventListener('click', async () => {
 button.disabled=true;
 try {
  if (!app) {
   const [{createAppKit},{EthersAdapter},net] = await Promise.all([
    import('https://esm.sh/@reown/appkit@1.7.8'),
    import('https://esm.sh/@reown/appkit-adapter-ethers@1.7.8'),
    import('https://esm.sh/@reown/appkit@1.7.8/networks')]);
   app=createAppKit({adapters:[new EthersAdapter()],networks:[net.mainnet,net.bsc,net.xLayer],projectId:'fa709e2225d2b05878e705094a0abe61',metadata:{name:'VisualTruth One Dollar Project',description:'Independent filmmaking development funding preview',url:'https://jwamer-mustafa.github.io/one-dollar/',icons:[]},features:{analytics:false,email:false,socials:false}});
   app.subscribeAccount(a=>{status.textContent=a.isConnected?'Connected / متصل: '+a.address:'Not connected / غير متصل';});
  }
  await app.open();
 } catch(e){status.textContent='Connection unavailable / تعذر الاتصال: '+String(e.message||e);}
 finally{button.disabled=false;}
});
